import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{Dn as t,E as n,En as r,Gt as i,Hr as a,Ht as o,J as s,Jt as c,Kt as l,Lt as u,Mr as d,Nr as f,Rt as p,Sr as m,Tr as h,V as g,_,ai as v,at as y,c as b,ft as x,h as ee,i as te,ii as ne,in as re,k as ie,l as S,lr as ae,lt as C,mn as w,mr as oe,nt as T,oi as se,pn as ce,q as le,s as ue,tn as de,u as fe,ut as pe,yn as E,z as me,zt as he}from"./three.core-DmEIKn_3.js";import{t as ge}from"./SkeletonUtils-CHxfGqZJ.js";import{t as _e}from"./BufferGeometryUtils-DG8TY50e.js";import{t as ve}from"./lil-gui.esm-BsdZdNnU.js";import{n as ye,t as be}from"./HDRLoader-DyfA5Iyk.js";import{t as xe}from"./GLTFLoader-Do_NaIGn.js";import{t as Se}from"./createRuntime-CRAiC2my.js";var Ce=e({CAST_ANIMATIONS:()=>we,CastShape:()=>Te,DEFAULT_SETTINGS:()=>je,ELEMENTS:()=>Ee,ELEMENT_META:()=>De,applySettings:()=>Me,castShapeOf:()=>ke,resetSettings:()=>Ne,settings:()=>D,snapsToTarget:()=>Oe,snapshotSettings:()=>Pe,zoneRadiusOf:()=>Ae}),we=[`cast1`,`cast2`,`cast3`],D={global:{timeScale:1,speed:1,lifetime:1,glow:1,shaderIntensity:1,noiseStrength:1,noiseFrequency:1,noiseSpeed:1,turbulence:1,randomness:1,particleCount:1,particleLifetime:1,particleSpeed:1,particleSize:1,emissionRate:1,lightIntensity:1,lightRadius:1,distortion:1,fresnel:1,opacity:1,animationSpeed:1,cameraShake:1,explosionIntensity:1},aim:{shaftWidth:.42,headLength:2.6,headWidth:1.35,round:.12,startOffset:.9,edge:.09,edgeGlow:2.6,softness:.06,fill:.3,fillFalloff:1.1,opacity:1,stripes:.55,stripeSharp:.62,stripeDepth:.55,scrollSpeed:2.4,pulse:.28,pulseSpeed:2.2,noise:.45,noiseScale:1.6,noiseSpeed:.35,crystals:.55,crystalScale:2.4,baseRing:.62,baseRingWidth:.06,tipGlyph:.9,tipGlyphSize:1.15,tipSpin:.45,rangeArc:.55,reveal:.055,colorCore:`#ecfbff`,colorEdge:`#3fb4ff`,colorInvalid:`#ff6a5c`,height:.035},zone:{boundary:.34,boundaryGlow:1.8,boundaryBias:.35,liner:.05,softness:.05,fill:.22,fillFalloff:1.5,rings:2,ringWidth:.05,ringSpeed:.35,crawl:.75,crawlScale:1.3,crawlSpeed:.45,noise:.4,noiseScale:1.2,ticks:24,tickLength:.42,tickWidth:.2,tickSpin:.06,sweep:.55,sweepSpeed:.4,core:.85,coreSize:.4,crosshair:.5,crosshairLength:1.1,pulse:.22,pulseSpeed:2,reach:.7,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.03,reachLead:.9,reachSegments:192,opacity:1,reveal:.07,snap:1.18,height:.035,colorCore:`#eaf7ff`,colorEdge:`#7c6bff`,colorInvalid:`#ff6a5c`},character:{castBlendIn:.12,castBlendOut:.3,turnToAim:!0,turnRate:2e-4,castLean:.34,castRecoil:.16,castSettle:2.6},dummies:{enabled:!0,count:6,radius:13,minRadius:5,separation:2.4,height:1.78,bodyRadius:.42,watch:!0,turnRate:.02,corpseTime:4.5,dissolveTime:1.3,respawnDelay:2,hit:{enabled:!0,radius:1.5,zoneScale:1,impulse:6,lift:3.4,spin:1.4},look:{color:`#1b2029`,roughness:.78,metalness:.15,rimColor:`#6fd2ff`,rimPower:2.6,rimEmissive:1.5,edgeColor:`#8fe6ff`,edgeEmissive:6,edgeWidth:.12,dissolveDetail:9},ragdoll:{gravity:-19,damping:.06,iterations:7,brace:.45,radius:.075,friction:.75,bounce:.06,sleep:.03}},slice:{enabled:!0,height:.6,tilt:16,separation:.09,split:1.8,upper:{impulse:.78,lift:.72,spin:.55},lower:{impulse:.22,lift:.1,spin:.2},collide:{enabled:!0,radius:.09,bounce:.2,friction:.45,maxPush:.05},interiorColor:`#2a1a14`,interiorEmissive:.35,edgeColor:`#b9ff72`,edgeEmissive:4,edgeWidth:.014},shark:{range:20,minRange:0,speed:70,cooldown:6,castAnim:`cast2`,zoneRadius:1.1,snapRadius:2.4,showTime:3.6,fadeTime:2.4,rockDelay:.34,rockRise:.09,hangTime:.44,emergeTime:.22,flightTime:.9,diveTime:.55,rockHeight:1.75,rockWidth:1,rockHold:1.1,rockSink:.75,rockChips:26,rockGrit:70,rockDust:16,rockShake:.32,rockDamp:.35,dustCoat:.6,kick:{impulse:.8,lift:10,spin:1.9},hangGrip:.07,texScale:2.6,texAmount:1,normalScale:1.3,stoneRough:1,stoneRoughFloor:.34,stoneAO:1,dustCoatSharp:1.5,dustCoatScale:1.2,stoneDesat:.3,stoneGrade:.6,colorStoneGrade:`#4f5350`,colorStone:`#5b5e59`,colorStoneDeep:`#1d201e`,colorDustCoat:`#8a857c`,colorDust:`#4d473f`,portalRadius:1.55,portalSpan:4.6,openTime:.36,closeDelay:.5,closeTime:.9,wellDepth:10,depthFog:.42,wellRays:1,abyssGlow:.3,swirl:1.1,closeSwirl:7,ripple:.04,rippleScale:1.1,rippleSpeed:.9,clarity:.6,sheen:1.2,gloss:.75,reflection:.5,caustic:.45,foam:.55,foamWidth:.16,churnDecay:1.8,lip:.12,wetReach:1.75,wetDark:.75,cracks:1,crackReach:2,crackGlow:.9,rune:.75,runeRadius:1.32,runeSpin:.35,warpScale:1.4,warpSpeed:.8,warpStrength:.9,portalLight:14,portalLightRadius:7,length:4.6,biteHeight:2.6,emergeDepth:3.4,diveDepth:6.5,diveDrift:.35,socketDepth:.08,deathRoll:0,rollTime:.6,thrashRoll:28,thrashRate:2.2,thrashTime:.9,biteSnap:.07,grabJoint:`Spine`,wetness:1,sharkRim:.5,sharkRimPower:3,colorRim:`#7fe9ff`,dissolveDepth:2.4,crownHeight:2.5,crownRadius:.8,crownSpread:.6,crownTime:1.05,crownOpacity:.6,entryScale:1.35,sprayCount:220,spraySpeed:9.5,mistCount:22,dripRate:80,splashShake:.3,splashLight:60,splashFlash:.05,biteSpray:90,biteShake:.4,biteLight:45,biteFlash:.06,colorShallow:`#0b4553`,colorDeep:`#010a10`,colorFoam:`#e9fbff`,colorGlow:`#3fd8ff`,colorRune:`#7ff3ff`,colorWet:`#06090b`,colorMist:`#cdefff`,colorReticle:`#5fe3ff`,colorLocked:`#c8f8ff`,lightIntensity:16,lightRadius:9,lightColor:`#5fe3ff`},wolf:{range:20,minRange:0,speed:70,cooldown:6,castAnim:`cast3`,zoneRadius:1.1,snapRadius:2.4,showTime:3.2,fadeTime:1.4,sigilTime:.4,riftDelay:.08,openTime:.42,liftDelay:.5,hangTime:.42,farRiftLead:.42,closeDelay:.3,closeTime:.5,riftRadius:1.4,riftHeight:1.45,riftSpan:6,riftFacing:.7,riftSwirl:1.4,riftRim:1.5,filaments:1,nebula:1,riftStars:1,runeSpin:.04,warp:.8,riftSigilRadius:1.6,riftShake:.28,riftLight:16,riftLightRadius:8,closeFlash:.04,sigilRadius:2.5,sigilGlow:1,column:1,columnRadius:.6,lift:{impulse:.3,lift:5,spin:1.4},hangGrip:.08,liftShake:.18,length:3.2,biteHeight:2.1,runSpeed:10,stride:3.4,gaitBlend:.08,footHeight:.05,leapTime:.62,biteAt:.42,arcPitch:.55,minArc:9,runUp:2.5,runOut:3,socketDepth:.05,biteSnap:.06,grabJoint:`Spine`,carryDrop:.75,carryGrip:.14,thrashRoll:18,thrashRate:2.6,thrashTime:.7,echoes:3,echoLag:.045,echoOpacity:.32,flareGlow:1,rim:1.5,rimPower:2.2,wire:1,wireWidth:1.1,flow:.9,flowSpeed:1.6,flowBands:3.5,innerStars:1,furDetail:.55,fill:1,scanlines:.12,seam:2.6,seamWidth:.14,halo:.9,haloWidth:.05,haloPower:2,stainTime:.45,preyRim:2.4,preyEdge:3,preySeam:3,consumeDepth:1.2,crossSparks:140,footDust:1,landShake:.22,trailRate:160,eyeTrail:70,biteSparks:150,biteShake:.42,biteLight:50,biteFlash:.07,colorDeep:`#0a2a72`,colorCore:`#2f7dff`,colorRim:`#3fd2ff`,colorWire:`#7febff`,colorPrey:`#8fd0ff`,colorStar:`#ffffff`,colorHot:`#eafdff`,colorVoid:`#05030f`,colorNebula:`#6a35e0`,colorNebulaHot:`#ff5adf`,colorGold:`#ffc45e`,colorReticle:`#6fe6ff`,colorLocked:`#d6fbff`,lightIntensity:10,lightRadius:9,lightColor:`#6fdcff`},chains:{range:18,minRange:0,speed:60,cooldown:7,castAnim:`cast3`,zoneRadius:1.1,snapRadius:2.4,showTime:4.2,fadeTime:2.4,portalStagger:.045,portalOpen:.32,fireDelay:.3,fireStagger:.06,flightTime:.17,wrapTime:.16,liftTime:.5,strainStart:1.1,ratchets:3,ratchetPeriod:.36,ratchetSnap:.07,tearStagger:.11,recoilTime:.34,dragDelay:.3,dragTime:.75,closeDelay:.12,closeTime:.32,portalRadius:.4,floorPortalRadius:.62,portalDistance:2.9,portalSpread:.7,portalJitter:.22,portalMinHeight:.6,groundSpan:1.3,blades:7,irisOpen:1,portalSpin:.7,tunnelDepth:2.4,tunnelSpeed:.5,runeGlow:1.3,lineGlow:2.6,halo:.6,voidOpacity:.97,igniteFlash:1,warpStrength:.6,warpSwirl:.45,portalLight:9,portalLightRadius:5,linkLength:.13,linkThickness:1,hookSize:.32,curl:.9,whip:.3,whipWaves:2.2,sag:.18,vibration:.022,vibrationFreq:23,jerkWave:.16,wrapTurns:2.6,wrapReach:1,wrapRadius:1,runeScale:3.5,chainRuneGlow:1.1,heatGlow:2.2,crackScale:26,metalness:.85,roughness:.42,ironEnv:1.2,colorIron:`#2b2521`,hangHeight:1.75,reach:1,grip:.12,waistGrip:.22,catchTime:.12,kick:{impulse:.6,lift:2.4,spin:.4},stretch:.16,reachGain:.28,seamStrain:1,jerkShake:.14,strainRumble:.035,ratchetLight:25,tearShake:.24,tearLight:30,tearFlash:.04,bloodCount:130,bloodSpeed:5.5,goreCount:9,emberCount:55,mistCount:8,recoilDepth:1.4,tear:{tearNoise:.26,tearNoiseScale:15,tearEdge:.07,colorMeat:`#4a0709`,meatGlow:.35,colorSeam:`#ffa53a`,seamGlow:6.5,veins:1,portalRimGlow:6,portalRimWidth:.05},sealRadius:1.9,sealGlow:1.3,sealDraw:.55,bloodPool:1.15,bloodGrow:1.6,sparkRate:40,emberRate:26,smokeRate:7,colorGold:`#ffb547`,colorCore:`#fff0d2`,colorHeat:`#ff6a1c`,colorDeep:`#b3121c`,colorVoid:`#030102`,colorLacquer:`#0e0a08`,colorBlood:`#5c040a`,colorBloodDark:`#160003`,colorEmber:`#ffa040`,colorSmoke:`#1c0b0b`,colorReticle:`#ffb547`,colorLocked:`#fff0d2`,lightIntensity:14,lightRadius:9,lightColor:`#ffa947`},dragon:{range:22,minRange:0,speed:46,cooldown:9,castAnim:`cast3`,zoneRadius:5.5,fadeTime:6.5,fuseEmbers:260,portalOpen:.6,arriveTime:1.75,traceTime:4.2,departTime:2,spreadDelay:.35,spreadTime:3.2,portalHeight:12.5,portalBack:8,portalRadius:3.6,portalTilt:.6,portalSpin:1.3,portalIntensity:2.2,portalVoid:.92,portalShake:.3,portalLight:60,portalLightRadius:20,revealWidth:.4,revealGlow:9,wingspan:8.5,altitude:3.6,orbitRadius:1.12,lag:.42,idleWeight:.3,flapRate:1.2,flapAmplitude:.42,climbRate:1.28,climbAmplitude:.86,diveSweep:.75,dihedral:.08,bank:.7,bob:.22,tailSway:.14,neckCurl:.2,aimLimit:1.5,snarlJaw:.44,breathJaw:.5,inwardShake:.55,inwardFlash:.06,underGlow:.9,dragonRim:.45,dragonRimPower:3,colorRim:`#ff6a24`,breathWidth:.16,breathSpread:1.25,breathCore:.34,breathSpeed:19,breathBend:.45,breathNoiseScale:1.4,breathShred:1.5,breathIntensity:2,breathPuffs:110,splashRate:70,breathSparks:60,throatGlow:1.6,breathLight:32,breathShake:.15,ringHeight:2.3,ringThick:.3,ringGrow:.45,ringFlare:1.1,ringNoiseScale:1.2,ringRise:1.8,ringShred:1.35,ringIntensity:1.7,ringBand:.55,ringEmbers:70,closeShake:.4,closeFlash:.1,closeLight:90,frontHeight:1.9,frontWobble:.65,frontWidth:.4,frontGlow:2.6,heatReach:1.6,blazeHeight:1.45,blazeWidth:1.05,blazeBurn:2,blazeSustain:.35,blazeLeap:.8,blazeIntensity:.7,blazeNoiseScale:1.6,fieldPuffs:12,fieldEmbers:120,smokeRate:16,smokeOpacity:.5,eruptionShake:.65,eruptionFlash:.16,eruptionLight:140,eruptionEmbers:260,charDark:.94,crackScale:1.15,crackWidth:.05,crackGlow:1.7,groundEmbers:1.6,ash:.6,colorChar:`#050201`,colorAsh:`#4b4541`,colorHot:`#ff5f12`,colorCrack:`#ff5c16`,burn:{stain:1.4,onset:.55,rate:.42,flames:34,look:{color:`#0d0705`,rimColor:`#ff5a14`,rimEmissive:2.6,edgeColor:`#ffc266`,edgeEmissive:7,edgeWidth:.16}},burnHit:{impulse:1.6,lift:2.4,spin:1.1},heatHaze:.1,hazeHeight:4.5,lingerEmbers:60,tempCore:3400,tempEdge:1400,emissionCurve:2.4,palette:.35,colorCore:`#fff1c8`,colorMid:`#ff8a1e`,colorEdge:`#ff360a`,colorEmber:`#2a0702`,lightIntensity:18,lightRadius:12,lightColor:`#ff7a26`,lightGutter:.3,lightGutterSpeed:13,fieldLight:14,fieldLightRadius:16},gyro:{range:20,minRange:0,speed:34,cooldown:8,castAnim:`cast2`,zoneRadius:6,fuseSparks:160,fuseArcs:18,summonTime:1.6,chargeTime:1.1,stormTime:5,overloadTime:.9,departTime:1.2,size:3.4,arriveDrop:2.6,landAt:.82,departRise:0,revealWidth:.22,revealGlow:4.5,revealColor:`#a46bff`,columnRadius:2,columnIntensity:1.1,moteRate:220,moteSize:.09,moteSwirl:3.2,formShake:.4,formFlash:.06,spinRate:1,spinSummon:5,spinStorm:1.8,spinDepart:7,strikeKick:2.5,yawSpeed:.12,sway:0,bobAmplitude:0,bobRate:.35,rimColor:`#9a6bff`,rimStrength:.2,rimPower:3.2,gemGlow:3,coreSize:3.2,coreIntensity:1.6,coreRays:7,coreFlicker:.35,starRate:90,starSize:.16,starReach:1.1,crawlRate:9,chargeRumble:.05,sigilIntensity:1.1,sigilSpin:.35,sigilFill:.14,strikeInterval:.45,chainJumps:1,chainRange:4.5,chainDelay:.12,idleStrikeRate:2.4,aimHeight:.6,boltWidth:.15,boltCore:.16,boltJag:.2,boltArch:.12,boltForks:3,boltLife:.38,boltLeader:.045,boltRestrikes:3,boltIntensity:3,impactSparks:46,strikeShake:.22,strikeFlash:.05,strikeLight:60,strikeLightRadius:9,hit:{impulse:8.5,lift:4,spin:1.6},novaBolts:10,novaShake:.6,novaFlash:.16,novaLight:120,colorCore:`#ffffff`,colorBolt:`#dccbff`,colorGlow:`#7b3dff`,colorArc:`#62d6ff`,colorStar:`#efe4ff`,colorSigil:`#9b6bff`,colorSigilGold:`#ffcf7a`,lightIntensity:11,lightRadius:12,lightColor:`#a77bff`,lightGutter:.35},tome:{range:20,minRange:0,speed:30,cooldown:8,castAnim:`cast1`,zoneRadius:6,conjureTime:.85,flySpeed:11,flyMin:.6,flyMax:1.5,growTime:.65,openTime:1.1,judgeTime:3.2,closeTime:1.3,conjureSize:.55,conjureHeight:1.55,conjureReach:.8,conjureSide:.45,conjureMotes:180,moteSize:.06,moteSwirl:3,edgeWidth:.08,edgeGlow:6,colorEdge:`#5fb6ff`,flyArc:2.2,flySpin:1,flyTilt:.35,flyTrail:160,size:2.3,hoverHeight:1.15,hoverBob:.06,bobRate:.4,yawSpeed:.22,glyphGlow:4,rimStrength:.25,holoHeight:1.7,holoRadius:2.3,planets:4,orbitSpeed:.9,orbitWidth:.014,orbitIntensity:1.4,planetSize:.6,planetIntensity:1.3,planetRegrow:.8,coreSize:1.7,coreIntensity:1.6,fanRadius:1.25,fanIntensity:1.2,fanMotes:90,starRate:80,starSize:.09,starReach:1.2,openFlash:.05,strikeInterval:.3,idleStrikeRate:1.5,cometFlight:.42,cometArc:.18,cometSize:.7,cometIntensity:1.6,trailDensity:18,beamWidth:.07,beamIntensity:2.4,aimHeight:.6,impactSparks:40,strikeShake:.18,strikeFlash:.04,strikeLight:50,strikeLightRadius:8,hit:{impulse:7,lift:5,spin:1.4},finaleShake:.45,finaleFlash:.12,finaleLight:90,sigilIntensity:1.1,sigilSpin:.4,colorCore:`#ffffff`,colorGlow:`#2a7dff`,colorLine:`#5ab6ff`,colorSpark:`#e4f5ff`,colorStar:`#cfe9ff`,colorSigil:`#3a86ff`,colorDeep:`#0a2470`,lightIntensity:10,lightRadius:11,lightColor:`#4f9dff`},reliquary:{range:18,minRange:0,speed:30,cooldown:9,castAnim:`cast3`,zoneRadius:3,snapRadius:2.4,fadeTime:2.4,drawTime:.6,archAt:.2,archGrow:1.15,haloAt:.85,haloRise:.75,haloStagger:.1,cubeStagger:.035,bindAt:1.55,whipTime:.42,wrapTime:.3,hoistTime:.95,igniteAt:2.75,igniteTime:1.5,finaleDelay:.25,diveTime:.38,dragTime:.7,witherDelay:.45,witherTime:1.9,saplingGrow:1.3,sigilIntensity:1,sigilSpin:.5,archSpan:2.7,archHeight:4.7,archBehind:.35,archRadius:.3,archTipRadius:.07,archFlare:.9,archTwist:.55,archTwine:.3,archSway:.05,vines:1,vineRadius:.06,vineTurns:.45,curls:8,curlLength:1.25,curlRadius:.06,groundRoots:4,groundLength:1.9,eruptShake:.22,barkBump:.1,moss:.22,lichen:.35,veinGlow:1,sapGlow:1,sapSpeed:1,tipGlow:5,barkRim:.35,barkEnv:.15,taper:.55,leafSize:.3,leafTranslucency:1,haloHeight:2.35,haloRadius:1.8,haloSpan:296,haloSway:.08,slabs:4,slabThickness:1,slabDropStagger:.08,sinkSpeed:.25,cubes:13,cubeRadius:1.12,cubeSize:.21,cubeSpan:240,cubeTumble:.55,converge:.22,patina:.4,glyphGlow:1,carveDepth:1,stoneRim:.45,stoneEnv:1.1,auraIntensity:1,sproutRadius:1.25,tendrilRadius:.055,wrapTurns:2.6,wrapRadius:.07,spreadArms:.82,armsUp:.6,spreadLegs:.3,legsDown:.95,bindShake:.12,overgrow:1,hit:{impulse:.6,lift:2.4,spin:.3},look:{color:`#1d1810`,rimColor:`#3fffd0`,rimEmissive:2.2,edgeColor:`#b8fff0`,edgeEmissive:6,edgeWidth:.08},dragDepth:2.6,finaleLeaves:110,finaleSpores:150,finaleDirt:14,finaleShake:.55,finaleFlash:.12,finaleLight:80,saplingHeight:1.1,saplingRadius:.05,saplingGlow:1,sporeRate:70,leafFall:14,colorBarkDark:`#2a2119`,colorBark:`#7d6c5b`,colorMoss:`#5c8a2c`,colorLichen:`#2fb8a8`,colorVine:`#4f7a2a`,colorVein:`#3fffd0`,colorTip:`#e6fff8`,colorDry:`#5b5248`,colorLeaf:`#7fd23c`,colorLeafDark:`#24561a`,colorStoneDark:`#151c1c`,colorStone:`#3d4a48`,colorPatina:`#2a9e94`,colorGlyph:`#cfe9e4`,colorGlyphHot:`#bffff4`,colorSigil:`#2fe6c4`,colorAura:`#1fbfa5`,colorDirt:`#3a3026`,lightIntensity:12,lightRadius:11,lightColor:`#3fffd0`},amethyst:{range:18,minRange:0,speed:48,cooldown:7,castAnim:`cast2`,zoneRadius:3.2,snapRadius:2.4,fadeTime:1.6,drawTime:.45,socketStagger:.07,socketOpen:.3,riseTime:.55,riseStagger:.08,hoverTime:.55,aimTime:.4,launchStagger:.09,flightTime:.2,finaleDelay:.08,afterTime:.9,stones:6,socketRadius:.55,circleIntensity:1.1,circleSpin:.5,stoneSize:1.35,stoneSizeVariance:.18,hoverHeight:2.1,hoverVariance:.45,hoverBob:.08,hoverSpin:.9,riseOvershoot:.25,windup:.55,tremble:.025,flightSpin:9,stopShort:.18,aimHeight:.95,stoneCloud:1,stoneVeins:1,stoneInner:.35,stoneRim:.55,stoneEnv:1.4,chargeGlow:1,shards:14,shardSize:.2,shardSpeed:6.5,shardLife:2.4,chipCount:40,sparkCount:34,dustCount:6,impactShake:.14,impactLight:26,hit:{impulse:2.5,lift:3,spin:.9},shove:3.2,shoveLift:1.2,finaleLift:6.5,finaleShards:22,finaleShake:.5,finaleFlash:.12,finaleLight:90,colorDeep:`#2a0b45`,colorStone:`#7a3aa8`,colorPale:`#e2c6f5`,colorGlow:`#b56bff`,colorVein:`#fff1ff`,colorCircle:`#9a5cff`,colorSocket:`#e0b3ff`,colorCharge:`#ff7af0`,colorSpark:`#f6d9ff`,colorDust:`#6b4a85`,lightIntensity:10,lightRadius:9,lightColor:`#b06bff`},lance:{range:22,minRange:0,speed:120,cooldown:5,castAnim:`cast1`,zoneRadius:1.2,snapRadius:2.4,chargeTime:.42,beamTime:1,collapseTime:.35,fadeTime:.9,handHeight:1.3,handForward:.5,handFollow:.65,muzzle:.2,handSize:.6,handIntensity:.7,handLight:8,gatherRate:60,handSigilSize:.7,handSigilOffset:.35,handSigilIntensity:.6,coreRadius:.16,beamRadius:.42,glowRadius:.9,coreIntensity:1.6,beamIntensity:.9,glowIntensity:.28,startTaper:.35,taperLength:1.8,impactBulge:.5,wobble:.03,streakFrequency:.55,streakSpeed:34,pulse:.05,pulseSpeed:22,aimHeight:1,trailRate:30,arcRate:5,arcIntensity:1.1,ribbons:4,ribbonRadius:.5,ribbonRadiusVariance:.45,ribbonTwist:.14,ribbonSpin:5,ribbonWidth:.045,ribbonFlare:1,ribbonFlareLength:3,ribbonBehind:1.6,ribbonBulge:.8,ribbonIntensity:.75,novaSize:2.4,novaIntensity:1,burstSize:2.4,impactSparks:160,impactEmbers:40,sprayRate:120,emberRate:30,impactShake:.3,impactFlash:.04,impactLight:30,fireShake:.08,fireLight:10,beamRumble:.035,hit:{impulse:7,lift:3.2,spin:1.2},push:9,pushLift:2,disintegrate:!0,burnStart:.35,burn:{color:`#0d1a33`,rimColor:`#7fe6ff`,rimEmissive:4,edgeColor:`#e6f6ff`,edgeEmissive:9},sigilRadius:2.6,sigilIntensity:.55,sigilSpin:.25,colorCore:`#ffffff`,colorBeam:`#7fe6ff`,colorSheath:`#3d7dff`,colorGlow:`#5a34ff`,colorRibbonA:`#c46bff`,colorRibbonB:`#5fd0ff`,colorRibbonC:`#ff74d4`,colorSparkA:`#ff9a4a`,colorSparkB:`#ff6fd0`,colorSparkC:`#7fd8ff`,colorSigil:`#8fd4ff`,colorSigilGold:`#e8c27a`,lightIntensity:7,lightRadius:12,lightColor:`#8fc8ff`},camera:{distance:30,minDistance:3.5,maxDistance:30,zoomSpeed:1,zoomDamping:.002,minPolar:.35,maxPolar:1.32,fov:46,targetHeight:1.35,damping:.06,autoFrame:.35,panDeadZone:.7,panSpeed:5,panRange:10,panRecenter:.35},environment:{sunIntensity:2.6,sunColor:`#e8f3ff`,sunAzimuth:2.95,sunElevation:.6,ambientIntensity:.14,ambientColor:`#8ea8d8`,hemiIntensity:.36,hemiSkyColor:`#bdd7ff`,hemiGroundColor:`#3a4552`,rimIntensity:1.1,rimColor:`#9ec2ff`,rimAzimuth:5.45,rimElevation:.35,envIntensity:.32,backgroundColor:`#121820`,fogEnabled:!0,fogColor:`#121820`,fogNear:26,fogFar:135,shadowBias:-8e-4,shadowRadius:2.2,floorColor:`#191f27`,floorTint:`#232b35`,floorRoughness:.88,floorSheen:.34,floorPool:.8,dustAmount:.85,contactShadow:.55},hall:{enabled:!0,castle:!1,castleFade:2.4,castleEdge:`#ff7a2e`,castleEmbers:1,groundDepth:-3.8,lightIntensity:1,godRays:1,runeGlow:1,candleGlow:1,carpetBrightness:.35,motion:1},post:{enabled:!0,exposure:1.05,vignette:.52,chromaticAberration:.4,contrast:1.12,saturation:1.08,temperature:-.03,lift:-.008,gain:1,grain:.045,distortion:.045,flashStrength:1}},Te=Object.freeze({LINE:`line`,ZONE:`zone`}),Ee=[`shark`,`chains`,`dragon`,`gyro`,`amethyst`,`tome`,`reliquary`,`lance`,`wolf`],De={shark:{label:`Abyssal Maw`,accent:`#3fd8ff`,key:`K`,hint:`Abyssal Maw — a rock kicks the target up, a shark takes it under`,cast:Te.ZONE,snap:!0},chains:{label:`Chains of Penance`,accent:`#ffb547`,key:`L`,hint:`Chains of Penance — chains from portals all round it tear the target apart`,cast:Te.ZONE,snap:!0},dragon:{label:`Dragonfire Circle`,accent:`#ff5a1f`,key:`I`,hint:`Dragonfire Circle — a dragon draws a ring of fire, and the fire takes everything inside it`,cast:Te.ZONE},gyro:{label:`Stormheart Gyroscope`,accent:`#a77bff`,key:`O`,hint:`Stormheart Gyroscope — a gyroscope condenses over the circle and strikes everyone in it with lightning`,cast:Te.ZONE},amethyst:{label:`Amethyst Verdict`,accent:`#c07bff`,key:`U`,hint:`Amethyst Verdict — amethyst points rise round the target and crush it`,cast:Te.ZONE,snap:!0},tome:{label:`Astral Tome`,accent:`#4f9dff`,key:`;`,hint:`Astral Tome — a tome flies to the circle, opens an orrery over it, and its planets fall on everyone inside`,cast:Te.ZONE},reliquary:{label:`Wildroot Reliquary`,accent:`#3fffd0`,key:`'`,hint:`Wildroot Reliquary — roots arch over the target, hang it in a ring of runestones and drag it into the earth`,cast:Te.ZONE,snap:!0},lance:{label:`Starbreaker Lance`,accent:`#7fe6ff`,key:`Y`,hint:`Starbreaker Lance — a beam from your hands into one target, blasting it away and burning it to light`,cast:Te.ZONE,snap:!0},wolf:{label:`Astral Fang`,accent:`#5fe8ff`,key:`B`,hint:`Astral Fang — a wolf of starlight leaps out of a rift, takes the target and carries it into another`,cast:Te.ZONE,snap:!0}};function Oe(e){return De[e]?.snap===!0}function ke(e){return De[e]?.cast??Te.LINE}function Ae(e){return ke(e)===Te.ZONE?D[e]?.zoneRadius??0:0}var je=structuredClone(D);function Me(e,t=D){for(let n of Object.keys(e)){let r=e[n];r&&typeof r==`object`&&!Array.isArray(r)?t[n]&&typeof t[n]==`object`&&Me(r,t[n]):n in t&&(t[n]=r)}return t}function Ne(){Me(structuredClone(je))}function Pe(){return structuredClone(D)}var Fe=(e,t,n)=>e<t?t:e>n?n:e,O=e=>Fe(e,0,1),Ie=(e,t,n)=>e+(t-e)*n,k=(e,t,n)=>{let r=O((n-e)/(t-e||1e-6));return r*r*(3-2*r)},Le=(e,t,n,r)=>Ie(t,e,n**+r),A={linear:e=>e,inQuad:e=>e*e,outQuad:e=>e*(2-e),inOutQuad:e=>e<.5?2*e*e:-1+(4-2*e)*e,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>{if(e===0||e===1)return e;let t=2*Math.PI/3;return 2**(-10*e)*Math.sin((e*10-.75)*t)+1},pop:e=>Math.sin(Math.min(1,e)*Math.PI)**.6},Re=new Map;function j(e){let t=Re.get(e);return t||(t=new _(e),Re.set(e,t)),t}var M=Object.freeze({WORLD:0,VFX:1,DISTORTION:2,CONTACT:3,SHAPED:4}),ze=Object.freeze({IDLE:`idle`,TRAVEL:`travel`,IMPACT:`impact`,FADE:`fade`,DONE:`done`}),Be=new v(0,1,0),Ve=class{constructor(e,t){this.element=e,this.ctx=t,this.group=new T,this.group.name=`Ability:${e}`,this.group.layers.set(M.VFX),this.group.matrixAutoUpdate=!1,this.phase=ze.IDLE,this.origin=new v,this.direction=new v(0,0,1),this.side=new v(1,0,0),this.length=1,this.front=0,this.u=0,this.position=new v,this.age=0,this.impactTime=0,this.fadeTime=0,this.light=null,this.lightColor=new _,this.lightBoost=0,this.createShaders(),this.createParticles()}get config(){return D[this.element]}get isActive(){return this.phase!==ze.IDLE&&this.phase!==ze.DONE}get isFinished(){return this.phase===ze.DONE}get instanceCount(){return 0}get cameraWeight(){return O(1-this.u*.4)}get handlesOwnHits(){return!1}createShaders(){}createParticles(){}onSpawn(){}onTravel(e){}onImpact(){}onFade(e,t){}onDestroy(){}get impactDuration(){return 1.1}get fadeDuration(){return 1.2}lightShimmer(){return .9+.1*Math.sin(this.age*9.3)*Math.sin(this.age*3.7)}spawn(e,t,n){this.origin.set(e.x,0,e.z),this.direction.copy(t).setY(0).normalize(),this.side.crossVectors(this.direction,Be).normalize(),this.length=Math.max(.1,n),this.front=0,this.u=0,this.age=0,this.impactTime=0,this.fadeTime=0,this.lightBoost=0,this.phase=ze.TRAVEL,this.position.copy(this.origin),this.light=this.ctx.lights.acquire(),this.group.visible=!0,this.onSpawn()}pointAt(e,t){return t.copy(this.origin).addScaledVector(this.direction,e*this.length)}advance(e){let t=this.config.speed*D.global.speed,n=A.outQuad(O(this.age/.08));this.front+=t*n*e;let r=this.u;return this.u=O(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&r<1}update(e){if(this.isActive)switch(this.age+=e,this.phase){case ze.TRAVEL:{let t=this.advance(e);this.onTravel(e),this._updateLight(e,1),t&&(this.phase=ze.IMPACT,this.impactTime=0,this.onImpact());break}case ze.IMPACT:{this.impactTime+=e;let t=O(this.impactTime/this.impactDuration);this.onFade(e,t),this._updateLight(e,1-A.inQuad(t)*.45),t>=1&&(this.phase=ze.FADE,this.fadeTime=0);break}case ze.FADE:{this.fadeTime+=e;let t=O(this.fadeTime/this.fadeDuration);this.onFade(e,1+t),this._updateLight(e,(1-t)*.35),t>=1&&(this.phase=ze.DONE);break}default:break}}_updateLight(e,t){if(!this.light)return;let n=this.config;this.lightColor.copy(j(n.lightColor));let r=this.lightShimmer();this.ctx.lights.set(this.light,this.position,this.lightColor,n.lightIntensity*t*r+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}destroy(){this.onDestroy(),this.ctx.lights.release(this.light),this.light=null,this.group.visible=!1,this.phase=ze.IDLE}dispose(){this.group.parent?.remove(this.group)}},N=`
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
`,He=`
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
`,P={uTime:{value:0},uDelta:{value:0},uResolution:{value:new ne(1,1)},uSceneDepth:{value:null},uCameraNear:{value:.1},uCameraFar:{value:400},uEnvMap:{value:null},uLightDir:{value:new v(.45,.78,.44).normalize()},uShaderIntensity:{value:1},uGlobalGlow:{value:1}};function F(e={}){return{uTime:P.uTime,uResolution:P.uResolution,uSceneDepth:P.uSceneDepth,uCameraNear:P.uCameraNear,uCameraFar:P.uCameraFar,uLightDir:P.uLightDir,uShaderIntensity:P.uShaderIntensity,uGlobalGlow:P.uGlobalGlow,...e}}var I=Object.freeze({SOFT:0,SMOKE:1,STREAK:2,LEAF:3,CHIP:4,RING:5,BUBBLE:6,DROPLET:7,GLINT:8}),Ue={start:3,origin:3,velocity:3,color:3,spawn:1,life:1,size:1,seed:1,spin:1};new _;var We=new v,Ge=class{constructor({name:e,capacity:t=2e3,shape:n=I.SOFT,additive:r=!0,curl:i=!1,stretch:a=!1,swirl:o=!1,lit:s=!1,softFade:c=.6}){this.name=e,this.capacity=t,this.cursor=0;let u=new pe;u.setAttribute(`position`,new S(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),u.setAttribute(`uv`,new S(new Float32Array([0,0,1,0,1,1,0,1]),2)),u.setIndex(new S(new Uint16Array([0,1,2,0,2,3]),1)),this.data={},this.attributes={};for(let[e,n]of Object.entries(Ue)){let r=new Float32Array(t*n),i=new C(r,n).setUsage(me);this.data[e]=r,this.attributes[e]=i,u.setAttribute(`a${e[0].toUpperCase()}${e.slice(1)}`,i)}this.data.life.fill(0),u.instanceCount=t,u.boundingSphere=new f(new v,1e4),this.geometry=u;let d={SHAPE:n};i&&(d.USE_CURL=``),a&&(d.USE_STRETCH=``),o&&(d.USE_SWIRL=``),s&&(d.USE_LIT=``),this.material=new h({defines:d,transparent:!0,depthWrite:!1,depthTest:!0,blending:r?2:1,side:2,toneMapped:!1,uniforms:F({uGravity:{value:new v(0,-4.5,0)},uDrag:{value:.9},uTurbulence:{value:.6},uTurbFrequency:{value:.45},uTurbSpeed:{value:.35},uSwirl:{value:0},uSwirlExpand:{value:.4},uSpeedScale:{value:1},uSizeScale:{value:1},uLifeScale:{value:1},uEndSize:{value:.4},uSizeIn:{value:.08},uFadeIn:{value:.08},uFadeOut:{value:.55},uOpacity:{value:1},uGlow:{value:1},uStretch:{value:.15},uSoftFade:{value:c},uColor0:{value:new _(1,1,1)},uColor1:{value:new _(1,.7,.3)},uColor2:{value:new _(.6,.15,.05)},uColor3:{value:new _(.08,.06,.06)},uLightDir:{value:new v(.4,.8,.35).normalize()},uSoftness:{value:1}}),vertexShader:Ke,fragmentShader:qe}),this.mesh=new l(u,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.set(M.VFX),this.mesh.renderOrder=r?12:10,this.mesh.name=`Particles:${e}`,this._ranges=[],this._dirty=!1,this._lastSpawn=-1/0,this._maxLife=0}get object3D(){return this.mesh}get uniforms(){return this.material.uniforms}emit(e,t){if(e<=0)return;e=Math.min(e,this.capacity);let{position:n,radius:r=0,direction:i=null,speed:a=1,speedVariance:o=.35,spread:s=.5,inherit:c=null,anchor:l=null,size:u=.2,sizeVariance:d=.4,life:f=1,lifeVariance:p=.3,spin:m=0,tint:h=null,time:g=0}=t,_=this.data;this._lastSpawn=Math.max(this._lastSpawn,g);for(let t=0;t<e;t++){let e=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this._markDirty(e);let t=e*3,v=0,y=0,b=0;if(r>0){let e=r*Math.cbrt(Math.random()),t=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),i=Math.sin(n);v=e*i*Math.cos(t),y=e*Math.cos(n),b=e*i*Math.sin(t)}_.start[t+0]=n.x+v,_.start[t+1]=n.y+y,_.start[t+2]=n.z+b;let x=l??n;_.origin[t+0]=x.x,_.origin[t+1]=x.y,_.origin[t+2]=x.z,i?We.copy(i):We.set(0,1,0),s>0&&(We.x+=(Math.random()-.5)*2*s,We.y+=(Math.random()-.5)*2*s,We.z+=(Math.random()-.5)*2*s),We.normalize().multiplyScalar(a*(1+(Math.random()-.5)*2*o)),c&&We.add(c),_.velocity[t+0]=We.x,_.velocity[t+1]=We.y,_.velocity[t+2]=We.z,_.spawn[e]=g,_.life[e]=Math.max(.05,f*(1+(Math.random()-.5)*2*p)),this._maxLife=Math.max(this._maxLife,_.life[e]),_.size[e]=Math.max(.001,u*(1+(Math.random()-.5)*2*d)),_.seed[e]=Math.random(),_.spin[e]=(Math.random()-.5)*2*m,h?(_.color[t+0]=h.r,_.color[t+1]=h.g,_.color[t+2]=h.b):(_.color[t+0]=1,_.color[t+1]=1,_.color[t+2]=1)}}hasLive(e){return e<=this._lastSpawn+this._maxLife*this.uniforms.uLifeScale.value}sync(e,t){t&&(this._lastSpawn=Math.max(this._lastSpawn,e));let n=this.hasLive(e);return this.mesh.visible=n,n}countLive(e){let{spawn:t,life:n}=this.data,r=this.uniforms.uLifeScale.value,i=0;for(let a=0;a<this.capacity;a++){let o=e-t[a];o>=0&&o<=n[a]*r&&i++}return i}_markDirty(e){this._dirty=!0;let t=this._ranges,n=t[t.length-1];n&&e===n[0]+n[1]?n[1]++:t.push([e,1])}flush(){if(!this._dirty)return!1;for(let[e,t]of Object.entries(Ue)){let n=this.attributes[e];n.needsUpdate=!0,n.clearUpdateRanges?.();for(let[e,r]of this._ranges)n.addUpdateRange?.(e*t,r*t)}return this._ranges.length=0,this._dirty=!1,!0}setGradient(e,t,n,r){let i=this.uniforms;i.uColor0.value.copy(e),i.uColor1.value.copy(t),i.uColor2.value.copy(n),i.uColor3.value.copy(r??n)}reset(){this.data.life.fill(0),this.data.spawn.fill(-1e4);for(let e of Object.keys(Ue))this.attributes[e].needsUpdate=!0;this._ranges.length=0,this._dirty=!1,this.cursor=0,this._lastSpawn=-1/0,this._maxLife=0,this.mesh.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}},Ke=`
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
`,qe=`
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
  ${He}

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
`,Je=class{constructor(e){this.scene=e,this.systems=new Map,this.live=!1}get(e,t){let n=this.systems.get(e);return n||(n=new Ge({name:e,...t}),this.systems.set(e,n),this.scene.add(n.object3D)),n}flush(e){let t=!1;for(let n of this.systems.values()){let r=n.flush();n.sync(e,r)&&(t=!0)}this.live=t}countLive(e){let t=0;for(let n of this.systems.values())t+=n.countLive(e);return t}reset(){for(let e of this.systems.values())e.reset();this.live=!1}dispose(){for(let e of this.systems.values())this.scene.remove(e.object3D),e.dispose();this.systems.clear()}},L=class{constructor(e=30){this.rate=e,this._accumulator=0}tick(e,t=this.rate){this._accumulator+=t*D.global.emissionRate*e;let n=Math.floor(this._accumulator);return this._accumulator-=n,Math.min(n,240)}reset(){this._accumulator=0}},Ye=class{constructor(e,t=null,n=0){this.factory=e,this.reset=t,this.free=[],this.activeCount=0;for(let t=0;t<n;t++)this.free.push(e())}acquire(){let e=this.free.pop()??this.factory();return this.activeCount++,e}release(e){e&&(this.reset?.(e),this.free.push(e),this.activeCount=Math.max(0,this.activeCount-1))}dispose(e){e&&this.free.forEach(e),this.free.length=0,this.activeCount=0}},R=Object.freeze({SCORCH:0,RIPPLE:1,CRACK:2,SHOCKWAVE:3,DUSTRING:4,FOAM:5,FROST:6,ARC:7}),Xe=`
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
`,Ze=`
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
  ${He}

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
`,Qe=class{constructor(e){this.group=new T,this.group.name=`GroundDecals`,e.add(this.group),this.geometry=new w(1,1).rotateX(-Math.PI/2),this.active=[],this.pools=new Map}_poolFor(e){let t=this.pools.get(e);return t||(t=new Ye(()=>this._createDecal(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_createDecal(e){let t=e===R.RIPPLE||e===R.SHOCKWAVE||e===R.ARC,n=new h({defines:{DECAL:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:t?2:1,toneMapped:!1,uniforms:F({uAge:{value:0},uSeed:{value:Math.random()},uIntensity:{value:1},uWidth:{value:.12},uRadius:{value:1},uColorA:{value:new _(.1,.06,.05)},uColorB:{value:new _(1,.5,.15)}}),vertexShader:Xe,fragmentShader:Ze}),r=new l(this.geometry,n);return r.layers.set(M.VFX),r.renderOrder=t?8:6,r.frustumCulled=!1,{mesh:r,material:n,type:e,age:0,life:1,radius:1,growth:0}}prewarm(){let e=Object.values(R).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.type).release(t)}}spawn(e,t,n={}){let{radius:r=2,life:i=2,colorA:a=null,colorB:o=null,intensity:s=1,width:c=.12,growth:l=0,height:u=.02}=n,d=this._poolFor(e).acquire(),f=d.material.uniforms;return d.age=0,d.life=Math.max(.05,i),d.radius=r,d.growth=l,f.uAge.value=0,f.uSeed.value=Math.random(),f.uIntensity.value=s,f.uWidth.value=c,f.uRadius.value=r,a&&f.uColorA.value.copy(a),o&&f.uColorB.value.copy(o),d.mesh.position.set(t.x,u,t.z),d.mesh.rotation.y=Math.random()*Math.PI*2,d.mesh.scale.setScalar(r*2),d.mesh.visible=!0,this.group.add(d.mesh),this.active.push(d),d}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=n.age/n.life;n.material.uniforms.uAge.value=r,n.growth!==0&&n.mesh.scale.setScalar(n.radius*2*(1+n.growth*r)),r>=1&&(this.active.splice(t,1),this._poolFor(n.type).release(n))}}clear(){for(let e of this.active)this._poolFor(e.type).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},$e=Object.freeze({FIRE:0,WATER:1,AIR:2,EARTH:3,FROST:4,STORM:5}),et=`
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
`,tt=`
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
  ${He}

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
`,nt=class{constructor(e){this.group=new T,this.group.name=`Bursts`,e.add(this.group),this.geometry=new y(1,4),this.pools=new Map,this.active=[]}_poolFor(e){let t=this.pools.get(e);return t||(t=new Ye(()=>this._create(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_create(e){let t=new h({defines:{BURST_MODE:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uAge:{value:0},uSeed:{value:Math.random()},uDisplace:{value:.45},uTurbulence:{value:1},uIntensity:{value:1},uFresnel:{value:1},uOpacity:{value:1},uColorA:{value:new _(1,.9,.6)},uColorB:{value:new _(1,.45,.1)},uColorC:{value:new _(.4,.08,.03)}}),vertexShader:et,fragmentShader:tt}),n=new l(this.geometry,t);return n.layers.set(M.VFX),n.renderOrder=14,n.frustumCulled=!1,{mesh:n,material:t,mode:e,age:0,life:1,radius:1,endRadius:2}}prewarm(){let e=Object.values($e).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.mode).release(t)}}spawn(e,t,n={}){let{radius:r=.4,endRadius:i=3,life:a=.9,intensity:o=1,opacity:s=1,fresnel:c=1,displace:l=.45,turbulence:u=1,colorA:d=null,colorB:f=null,colorC:p=null,squash:m=1}=n,h=this._poolFor(e).acquire(),g=h.material.uniforms;return h.age=0,h.life=Math.max(.05,a),h.radius=r,h.endRadius=i,h.squash=m,g.uAge.value=0,g.uSeed.value=Math.random()*10,g.uIntensity.value=o,g.uOpacity.value=s,g.uFresnel.value=c,g.uDisplace.value=l,g.uTurbulence.value=u,d&&g.uColorA.value.copy(d),f&&g.uColorB.value.copy(f),p&&g.uColorC.value.copy(p),h.mesh.position.copy(t),h.mesh.scale.setScalar(r),h.mesh.visible=!0,this.group.add(h.mesh),this.active.push(h),h}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.material.uniforms.uAge.value=r;let i=n.radius+(n.endRadius-n.radius)*A.outQuint(r);n.mesh.scale.set(i,i*n.squash,i),r>=1&&(this.active.splice(t,1),this._poolFor(n.mode).release(n))}}clear(){for(let e of this.active)this._poolFor(e.mode).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},rt=Object.freeze({head:`Head_019`,jaw:`Jaw_020`,mid:`Spine03_04`,tail:`TailMid_06`,finBase:`FirstDorsalFin01_012`,finTip:`FirstDorsalFin02_013`}),it=Object.freeze({breach:`Breach`,swim:`Swim`}),at=.5,ot=new ue,st=new ue,ct=new v,lt=new v,ut=new v,dt=new i;function ft(e,t=null){if(e===t)return null;if(e.isMesh&&!e.isSkinnedMesh)return e;for(let n of e.children){let e=ft(n,t);if(e)return e}return null}function pt(e,{length:t=4.6}={}){let n=e.scene,r=new Map((e.animations??[]).map(e=>[e.name,e])),i=r.get(it.breach)??null,a=r.get(it.swim)??null;i||console.warn(`[SharkRig] the export carries no Breach clip — the shark will hold its pose`);let o=n.getObjectByName(`SharkRock`),s=n.getObjectByName(`SharkRockChip`),c=o?.geometry??null,l=s?.geometry??null;o?.parent?.remove(o),s?.parent?.remove(s);let u=1;c&&(c.computeBoundingBox(),u=Math.max(.05,c.boundingBox.max.y),c.computeVertexNormals()),l&&(l.computeBoundingBox(),l.computeVertexNormals());let d=new te(n);a&&d.clipAction(a).play(),d.update(0),n.updateMatrixWorld(!0);let f=[];n.traverse(e=>{e.isSkinnedMesh&&f.push(e)}),ot.makeEmpty();for(let e of f)e.computeBoundingBox(),st.copy(e.boundingBox).applyMatrix4(e.matrixWorld),ot.union(st);ot.isEmpty()&&ot.setFromObject(n);let p=n.getObjectByName(rt.head),m=n.getObjectByName(rt.tail),h=n.getObjectByName(rt.finBase),g=n.getObjectByName(rt.finTip),_=new v(0,0,1);p&&m&&_.subVectors(p.getWorldPosition(ct),m.getWorldPosition(lt)).normalize();let y=new v(0,1,0);h&&g&&y.subVectors(g.getWorldPosition(ct),h.getWorldPosition(lt)),y.addScaledVector(_,-y.dot(_)).normalize();let b=new v().crossVectors(y,_).normalize();dt.makeBasis(b,y,_).transpose();let x=new E().setFromRotationMatrix(dt),ee=1/0,ne=-1/0,re=1/0,ie=-1/0;for(let e=0;e<8;e++){ut.set(e&1?ot.max.x:ot.min.x,e&2?ot.max.y:ot.min.y,e&4?ot.max.z:ot.min.z);let t=ut.dot(_),n=ut.dot(y);ee=Math.min(ee,t),ne=Math.max(ne,t),re=Math.min(re,n),ie=Math.max(ie,n)}let S=t/Math.max(.001,ne-ee),ae=ot.getCenter(new v),C=new T;C.name=`SharkPivot`,C.position.copy(ae).negate(),C.add(n);let w=new T;w.name=`Shark`,w.scale.setScalar(S),w.quaternion.copy(x),w.add(C),w.updateMatrixWorld(!0),d.stopAllAction(),d.uncacheRoot(n);for(let e of f)e.frustumCulled=!1;return n.traverse(e=>{e.isMesh&&(e.frustumCulled=!1)}),{source:w,breach:i,swim:a,bones:rt,length:t,girth:(ie-re)*S,rockGeometry:c,chipGeometry:l,rockHeight:u}}function mt(e){let t=ge(e.source);t.name=`Shark`;let n=new te(t),r=null;e.breach&&(r=n.clipAction(e.breach),r.setLoop(p,1),r.clampWhenFinished=!0);let i=null;e.swim&&(i=n.clipAction(e.swim),i.setLoop(he,1/0));let a=[];t.traverse(e=>{e.isMesh&&a.push(e)});let o=t.getObjectByName(e.bones.head),s=t.getObjectByName(e.bones.jaw),c=s?ft(s):null,l=o?ft(o,s):null,u=e=>e?(e.geometry.computeBoundingBox(),e.geometry.boundingBox.getCenter(new v)):new v;return{root:t,mixer:n,breach:r,swim:i,meshes:a,head:o,jaw:s,upperTeeth:l,lowerTeeth:c,upperCentre:u(l),lowerCentre:u(c),mid:t.getObjectByName(e.bones.mid),tail:t.getObjectByName(e.bones.tail)}}function ht(e,t,n=null){let r=e.onBeforeCompile;e.onBeforeCompile=function(e,n){r&&r.call(this,e,n),t.call(this,e,n)};let i=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=function(){return`${i()}|${n??t.toString()}`},e}function gt(e,t,n){return e.includes(t)?e.replace(t,n):(console.warn(`[shaderPatch] token not found: ${t}`),e)}var _t={map:`./textures/cathedral/color.jpg`,normalMap:`./textures/cathedral/normal.jpg`,roughnessMap:`./textures/cathedral/roughness.jpg`,aoMap:`./textures/cathedral/ao.jpg`},vt=2.6,yt=null;function bt(){if(yt)return yt;let e=new a,t={amount:0,loaded:0},n={};for(let[r,i]of Object.entries(_t)){let a=e.load(i,()=>{t.loaded++,t.loaded>=4&&(t.amount=1)});a.wrapS=oe,a.wrapT=oe,a.anisotropy=8,r===`map`&&(a.colorSpace=m),n[r]=a}return yt={...n,state:t},yt}var xt=`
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
`;function St(){let e=bt();return{uTime:P.uTime,uAlbedoMap:{value:e.map},uNormalMap:{value:e.normalMap},uRoughMap:{value:e.roughnessMap},uAOMap:{value:e.aoMap},uTexAmount:{value:0},uTexScale:{value:1/vt},uNormalScale:{value:1.35},uStoneRough:{value:1},uStoneFloor:{value:.34},uStoneAO:{value:1},uDustCoat:{value:0},uDustSharp:{value:1.6},uDustScale:{value:1.4},uColorStone:{value:new _(.62,.6,.57)},uColorStoneDeep:{value:new _(.24,.23,.22)},uColorDust:{value:new _(.78,.74,.68)},uColorGrade:{value:new _(.78,.77,.74)},uDesat:{value:.35},uGrade:{value:.4}}}function Ct(e,t,n){let r=bt().state.amount*O(t.texAmount);e.uTexAmount.value+=(r-e.uTexAmount.value)*.25,e.uTexScale.value=1/Math.max(.05,t.texScale),e.uNormalScale.value=t.normalScale,e.uStoneRough.value=t.stoneRough,e.uStoneFloor.value=t.stoneRoughFloor,e.uStoneAO.value=t.stoneAO,e.uDustSharp.value=t.dustCoatSharp,e.uDustScale.value=t.dustCoatScale*n.noiseFrequency,e.uColorStone.value.copy(j(t.colorStone)),e.uColorStoneDeep.value.copy(j(t.colorStoneDeep)),e.uColorDust.value.copy(j(t.colorDustCoat)),e.uColorGrade.value.copy(j(t.colorStoneGrade)),e.uDesat.value=t.stoneDesat,e.uGrade.value=t.stoneGrade}var wt=`
  #define SW_TAU 6.283185307179586

  /* The vortex: sampling turned harder toward the middle, so it shears. */
  vec2 swWind(vec2 p, float rad, float radius, float spin) {
    float rn = clamp(rad / max(radius, 1e-3), 0.0, 1.0);
    return rot2(spin * (0.3 + 0.7 / (0.2 + rn))) * p;
  }

  float swHeight(vec2 p, float rad, float radius, float spin, float churn, vec4 splash,
                 float time, float speed, float scale, float seed, float detail) {
    vec2 sp = swWind(p, rad, radius, spin);
    float h = snoise(vec3(sp * scale, time * speed + seed)) * 0.6;
    h += snoise(vec3(sp * scale * 2.7 + 7.0, time * speed * 1.6 + seed)) * 0.3 * detail;
    // White water: the surface torn up where something has just gone through it.
    h += snoise(vec3(p * scale * 4.0, time * 3.2 + seed * 2.0)) * churn * 1.1 * detail;

    // The ring the crossing throws out.
    float sd = length(p - splash.xy);
    float ringR = splash.z * 3.4;
    float ring = sin((sd - ringR) * 10.0) * exp(-pow((sd - ringR) * 2.4, 2.0));
    h += ring * exp(-splash.z * 1.4) * splash.w * 1.6;
    return h;
  }

  vec2 swEquirect(vec3 d) {
    float u = atan(d.z, d.x) * 0.15915494309 + 0.5;
    float v = asin(clamp(d.y, -1.0, 1.0)) * 0.31830988618 + 0.5;
    return vec2(u, v);
  }
`,Tt=`
  varying vec2 vUv;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vViewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Et=`
  uniform float uTime;
  uniform float uQuad;        // metres the quad spans
  uniform float uRadius;      // the water, now — the hole in the floor is exactly this
  uniform float uFull;        // the water when fully open: the stain and the rune are sized off it
  uniform float uOpen;        // 0..1 how far the summons is drawn
  uniform float uSpin;        // accumulated vortex turn, radians
  uniform float uChurn;       // 0..1 white water
  uniform vec4  uSplash;      // x, z (local metres), age (s), strength
  uniform float uDry;         // 0..1 the stain drying off the stone
  uniform float uFade;
  uniform float uSeed;

  uniform float uRipple;
  uniform float uRippleScale;
  uniform float uRippleSpeed;
  uniform float uClarity;
  uniform float uSheen;
  uniform float uGloss;
  uniform float uEnvStrength;
  uniform float uCaustic;
  uniform float uFoam;
  uniform float uFoamWidth;
  uniform float uAbyssGlow;
  uniform float uLip;
  uniform float uWetReach;
  uniform float uWetDark;
  uniform float uCracks;
  uniform float uCrackReach;
  uniform float uCrackGlow;
  uniform float uRune;
  uniform float uRuneRadius;
  uniform float uRuneSpin;

  uniform vec3 uColorShallow;
  uniform vec3 uColorDeep;
  uniform vec3 uColorFoam;
  uniform vec3 uColorGlow;
  uniform vec3 uColorRune;
  uniform vec3 uColorWet;

  uniform sampler2D uEnvMap;
  uniform vec3  uLightDir;
  uniform float uGlobalGlow;

  varying vec2 vUv;
  varying vec3 vViewDir;

  ${N}
  ${wt}

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuad;
    float rad = length(p);
    vec2 dir = rad > 1e-4 ? p / rad : vec2(1.0, 0.0);
    float ang = atan(p.y, p.x);

    float full = max(uFull, 1e-3);
    float R = uRadius;
    float outer = full * max(uWetReach, uRuneRadius + 0.12);
    if (rad > outer) discard;

    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.13, footprint);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uLightDir);

    vec3 color = vec3(0.0);
    float alpha = 0.0;
    vec3 glow = vec3(0.0);

    /* ---------------------------------------------------------------- */
    /* the water                                                         */
    /* ---------------------------------------------------------------- */
    if (rad < R) {
      float h = swHeight(p, rad, R, uSpin, uChurn, uSplash, uTime, uRippleSpeed, uRippleScale, uSeed, detail) * uRipple;
      // Calm at the wall, where the stone holds it.
      h *= smoothstep(0.0, 0.35, R - rad);

      // World-space gradient off the screen derivatives (see InkPoolMaterial).
      vec2 dpx = dFdx(p);
      vec2 dpy = dFdy(p);
      float det = dpx.x * dpy.y - dpx.y * dpy.x;
      vec2 grad = vec2(0.0);
      if (abs(det) > 1e-9) {
        float hx = dFdx(h);
        float hy = dFdy(h);
        grad = vec2(hx * dpy.y - hy * dpx.y, -hx * dpy.x + hy * dpx.x) / det;
      }
      // p is (world x, world z), so the gradient is (dh/dx, dh/dz).
      vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
      float NdotV = clamp(dot(N, V), 0.0, 1.0);
      float fres = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

      // Looking down into it: lit shallows at the wall, the abyss in the middle.
      float depthK = smoothstep(0.0, R * 0.9, R - rad);
      vec3 body = mix(uColorShallow, uColorDeep, depthK);

      // Light coming up out of the abyss, turned with the vortex.
      vec2 wp = swWind(p, rad, R, uSpin * 1.6);
      float veins = pow(1.0 - abs(snoise(vec3(wp * 0.9, uTime * 0.25 + uSeed))), 4.0);
      float abyss = (0.35 + 0.65 * veins) * (1.0 - smoothstep(0.0, R, rad) * 0.6) * uAbyssGlow * uOpen;

      // Caustics in the lit shallows.
      vec2 cp = wp * 2.3;
      float c1 = snoise(vec3(cp, uTime * 0.55 + uSeed));
      float c2 = snoise(vec3(cp * 1.47 + 13.0, -uTime * 0.44 + uSeed));
      float caustic = pow(clamp(1.0 - abs(c1 + c2) * 0.9, 0.0, 1.0), 6.0) * uCaustic * detail;

      vec3 refl = texture2D(uEnvMap, swEquirect(reflect(-V, N))).rgb * uEnvStrength;
      vec3 H = normalize(L + V);
      float spec = pow(clamp(dot(N, H), 0.0, 1.0), mix(20.0, 260.0, uGloss)) * uSheen;

      // Foam on the wall, and the white water the crossing tore up.
      float foamBand = smoothstep(uFoamWidth, 0.0, R - rad);
      float foamBreak = snoise01(vec3(dir * 6.0, uTime * 0.6 + uSeed)) * 0.6 + 0.4;
      float churnFoam = smoothstep(0.6, 0.86, snoise01(vec3(p * 2.6, uTime * 1.7 + uSeed * 3.0))) * uChurn;
      float foam = clamp(foamBand * foamBreak * uFoam + churnFoam * 0.75, 0.0, 1.0);

      color = mix(body, refl, fres);
      color = mix(color, uColorFoam, foam * 0.7);
      glow = uColorGlow * (abyss * 0.6 + caustic * 0.5 * (1.0 - depthK * 0.6)) + vec3(1.0) * spec;
      alpha = mix(uClarity, 1.0, fres);
      alpha = max(alpha, foam);
    }

    /* ---------------------------------------------------------------- */
    /* the lip: the cut edge of the stone, and the meniscus on it         */
    /* ---------------------------------------------------------------- */
    float rim = rad - R;
    if (rim >= 0.0 && R > 0.002) {
      // Torn, not cut: the edge wanders off the circle by a few centimetres.
      float torn = (snoise(vec3(dir * 5.0, uSeed)) * 0.5 + 0.5) * uLip;
      float lip = 1.0 - smoothstep(torn * 0.4, torn, rim);
      float meniscus = exp(-rim * rim / 0.0004) * (0.3 + 0.7 * snoise01(vec3(dir * 9.0, uTime * 0.8))) * 0.6;
      color = mix(uColorWet * 0.35, uColorFoam, meniscus * 0.8);
      alpha = max(lip * 0.95, meniscus);
      glow += uColorGlow * lip * 0.08 * uOpen + uColorFoam * meniscus * 0.25;
    }

    /* ---------------------------------------------------------------- */
    /* the stone around it: wet, cracked, written on                      */
    /* ---------------------------------------------------------------- */
    if (rad >= R) {
      float t = rad / full;

      // The stain, ragged, darkest at the lip and drying from its edge in.
      float edge = uWetReach * (0.85 + 0.3 * fbm3(vec3(dir * 2.2, uSeed * 3.0)));
      float wet = (1.0 - smoothstep(edge - 0.35 - uDry * 0.6, edge - uDry * 0.6, t)) * uWetDark;
      wet *= smoothstep(0.0, 0.2, uOpen + (1.0 - uDry) * 0.5);
      wet *= 1.0 - uDry;

      // Cracks run out from the hole along the bearing it tore the floor on.
      float f = ang / SW_TAU * 11.0 + snoise(vec3(rad * 0.9, uSeed, 0.0)) * 0.45;
      float line = abs(fract(f) - 0.5) / 11.0 * SW_TAU * rad;
      float keep = step(0.45, hash11(floor(f) + uSeed * 31.0));
      float reach = 1.0 - smoothstep(uCrackReach * 0.5, uCrackReach, t);
      float crack = (1.0 - smoothstep(0.0, 0.02 + 0.015 * reach, line)) * keep * reach * uCracks;
      crack *= smoothstep(0.0, 0.3, uOpen + (1.0 - uDry) * 0.2);

      // The rune the portal is drawn with: two rings, a band of glyph marks
      // between them turning one way and an outer tick ring the other.
      float rr = uRuneRadius;
      float ringA = exp(-pow((t - rr) * full / 0.035, 2.0));
      float ringB = exp(-pow((t - rr + 0.13) * full / 0.022, 2.0));
      float band = smoothstep(rr - 0.11, rr - 0.1, t) * (1.0 - smoothstep(rr - 0.025, rr - 0.015, t));
      float ga = ang + uTime * uRuneSpin;
      float slot = floor(ga / SW_TAU * 28.0);
      float cell = fract(ga / SW_TAU * 28.0);
      float glyph = step(0.3, hash11(slot + uSeed)) * (step(0.15, cell) - step(0.85, cell))
                  * step(0.5, fract(t * full * 9.0 + hash11(slot * 3.1) * 2.0));
      float ticks = step(0.92, fract((ang - uTime * uRuneSpin * 0.6) / SW_TAU * 64.0))
                  * smoothstep(rr + 0.02, rr + 0.025, t) * (1.0 - smoothstep(rr + 0.07, rr + 0.075, t));
      float rune = (ringA + ringB * 0.7 + glyph * band * 0.8 + ticks * 0.6) * uRune;
      float pulse = 0.75 + 0.25 * sin(uTime * 4.0 - t * 6.0);

      vec3 stone = uColorWet;
      // A wet floor is a mirror at a graze: the sky lies on it.
      float graze = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);
      vec3 sky = texture2D(uEnvMap, swEquirect(reflect(-V, vec3(0.0, 1.0, 0.0)))).rgb * uEnvStrength;
      vec3 wetColor = mix(stone, sky, graze * 0.35);

      float a = max(wet, crack * 0.9);
      if (rad > R) {
        color = mix(color, wetColor, wet);
        color = mix(color, vec3(0.0), crack * 0.6);
        alpha = max(alpha, a);
      }
      glow += uColorGlow * crack * uCrackGlow * pulse + uColorRune * rune * pulse * 1.6;
      alpha = max(alpha, clamp(rune * 0.9, 0.0, 1.0));
    }

    color += glow * uGlobalGlow;
    alpha = clamp(alpha, 0.0, 1.0) * uFade;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;function Dt(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:F({uQuad:{value:8},uRadius:{value:0},uFull:{value:1.6},uOpen:{value:0},uSpin:{value:0},uChurn:{value:0},uSplash:{value:new se(0,0,10,0)},uDry:{value:0},uFade:{value:1},uSeed:{value:0},uRipple:{value:.06},uRippleScale:{value:1.2},uRippleSpeed:{value:.9},uClarity:{value:.62},uSheen:{value:1},uGloss:{value:.7},uEnvStrength:{value:.7},uCaustic:{value:.6},uFoam:{value:.8},uFoamWidth:{value:.25},uAbyssGlow:{value:.5},uLip:{value:.14},uWetReach:{value:1.7},uWetDark:{value:.7},uCracks:{value:1},uCrackReach:{value:1.9},uCrackGlow:{value:1.2},uRune:{value:1},uRuneRadius:{value:1.3},uRuneSpin:{value:.3},uColorShallow:{value:new _},uColorDeep:{value:new _},uColorFoam:{value:new _},uColorGlow:{value:new _},uColorRune:{value:new _},uColorWet:{value:new _},uEnvMap:P.uEnvMap}),vertexShader:Tt,fragmentShader:Et});return e.userData.sync=t=>{let n=D.shark,r=D.global,i=e.uniforms;i.uQuad.value=t.quad,i.uRadius.value=t.radius,i.uFull.value=t.full,i.uOpen.value=t.open,i.uSpin.value=t.spin,i.uChurn.value=t.churn,i.uSplash.value.copy(t.splash),i.uDry.value=t.dry,i.uFade.value=t.fade*r.opacity,i.uSeed.value=t.seed,i.uRipple.value=n.ripple*r.noiseStrength,i.uRippleScale.value=n.rippleScale*r.noiseFrequency,i.uRippleSpeed.value=n.rippleSpeed*r.noiseSpeed,i.uClarity.value=n.clarity,i.uSheen.value=n.sheen*r.shaderIntensity,i.uGloss.value=n.gloss,i.uEnvStrength.value=n.reflection*r.fresnel,i.uCaustic.value=n.caustic*r.shaderIntensity,i.uFoam.value=n.foam,i.uFoamWidth.value=n.foamWidth,i.uAbyssGlow.value=n.abyssGlow*r.shaderIntensity,i.uLip.value=n.lip,i.uWetReach.value=n.wetReach,i.uWetDark.value=n.wetDark,i.uCracks.value=n.cracks,i.uCrackReach.value=n.crackReach,i.uCrackGlow.value=n.crackGlow*r.glow,i.uRune.value=n.rune*t.rune*r.shaderIntensity,i.uRuneRadius.value=n.runeRadius,i.uRuneSpin.value=n.runeSpin,i.uColorShallow.value.copy(j(n.colorShallow)),i.uColorDeep.value.copy(j(n.colorDeep)),i.uColorFoam.value.copy(j(n.colorFoam)),i.uColorGlow.value.copy(j(n.colorGlow)),i.uColorRune.value.copy(j(n.colorRune)),i.uColorWet.value.copy(j(n.colorWet)),i.uGlobalGlow.value=r.glow},e}var Ot=`
  varying vec2 vUv;
  varying float vViewZ;
  void main() {
    vUv = uv;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vViewZ = view.z;
    gl_Position = projectionMatrix * view;
  }
`,kt=`
  uniform float uTime;
  uniform float uQuad;
  uniform float uRadius;
  uniform float uSpin;
  uniform float uChurn;
  uniform vec4  uSplash;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uStrength;
  uniform float uSeed;
  uniform float uShaderIntensity;
  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  varying vec2 vUv;
  varying float vViewZ;

  ${N}
  ${He}
  ${wt}

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuad;
    float rad = length(p);
    float mask = smoothstep(uRadius * 1.04, uRadius * 0.8, rad);
    if (mask < 0.004 || uRadius < 0.01) discard;

    // Something solid in front of the water: leave its pixels alone.
    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, gl_FragCoord.xy / uResolution));
    float sceneZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    mask *= 1.0 - smoothstep(0.04, 0.12, sceneZ - vViewZ);
    if (mask < 0.004) discard;
    vec2 sp = swWind(p, rad, uRadius, uSpin);
    float nx = snoise(vec3(sp * uScale, uTime * uSpeed + uSeed));
    float ny = snoise(vec3(sp * uScale + vec2(23.1, 7.9), uTime * uSpeed + uSeed + 5.0));
    float sd = length(p - uSplash.xy);
    float ringR = uSplash.z * 3.4;
    float ring = exp(-pow((sd - ringR) * 2.4, 2.0)) * exp(-uSplash.z * 1.4) * uSplash.w;
    vec2 away = sd > 1e-3 ? (p - uSplash.xy) / sd : vec2(0.0);
    vec2 offset = clamp(vec2(nx, ny) * (0.6 + uChurn) + away * ring * 1.5, vec2(-1.0), vec2(1.0));
    gl_FragColor = vec4(offset * 0.5 + 0.5, uStrength * uShaderIntensity * mask, mask);
  }
`;function At(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:F({uQuad:{value:8},uRadius:{value:0},uSpin:{value:0},uChurn:{value:0},uSplash:{value:new se(0,0,10,0)},uScale:{value:1.5},uSpeed:{value:.8},uStrength:{value:1},uSeed:{value:0}}),vertexShader:Ot,fragmentShader:kt});return e.userData.sync=t=>{let n=D.shark,r=D.global,i=e.uniforms;i.uQuad.value=t.quad,i.uRadius.value=t.radius,i.uSpin.value=t.spin,i.uChurn.value=t.churn,i.uSplash.value.copy(t.splash),i.uSeed.value=t.seed,i.uScale.value=n.warpScale*r.noiseFrequency,i.uSpeed.value=n.warpSpeed*r.noiseSpeed,i.uStrength.value=n.warpStrength*r.distortion*t.open},e}var jt=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Mt=`
  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uDensity;
  uniform float uRays;
  uniform float uAbyssGlow;
  uniform float uSeed;
  uniform vec3  uColorShallow;
  uniform vec3  uColorDeep;
  uniform vec3  uColorGlow;
  uniform float uGlobalGlow;
  varying vec3 vWorld;

  ${N}

  void main() {
    float d = max(0.0, -vWorld.y);
    vec2 q = vWorld.xz - uCentre.xz;
    float ang = atan(q.y, q.x);
    float fog = 1.0 - exp(-d * uDensity);

    vec3 color = mix(uColorShallow * 0.55, uColorDeep * 0.35, fog);

    // Shafts of daylight down the walls, drifting.
    float shaft = snoise01(vec3(ang * 3.0, d * 0.12 - uTime * 0.15, uSeed));
    shaft = pow(shaft, 4.0) * exp(-d * 0.55) * uRays;
    // The abyss, glowing up out of the bottom.
    float r = length(q) / max(uRadius, 1e-3);
    float abyss = smoothstep(2.5, 9.0, d) * (1.0 - r * 0.6) * uAbyssGlow;
    abyss *= 0.6 + 0.4 * snoise01(vec3(q * 1.2, uTime * 0.3 + uSeed));

    color += (uColorShallow * shaft + uColorGlow * abyss * 0.6) * uGlobalGlow;
    gl_FragColor = vec4(color, 1.0);
  }
`;function Nt(){let e=new h({side:2,toneMapped:!1,uniforms:F({uCentre:{value:new v},uRadius:{value:1},uDensity:{value:.45},uRays:{value:1},uAbyssGlow:{value:.5},uSeed:{value:0},uColorShallow:{value:new _},uColorDeep:{value:new _},uColorGlow:{value:new _}}),vertexShader:jt,fragmentShader:Mt});return e.userData.sync=t=>{let n=D.shark,r=D.global,i=e.uniforms;i.uCentre.value.set(t.x,0,t.z),i.uRadius.value=Math.max(.01,t.radius),i.uSeed.value=t.seed,i.uDensity.value=n.depthFog,i.uRays.value=n.wellRays*r.shaderIntensity,i.uAbyssGlow.value=n.abyssGlow*r.shaderIntensity,i.uColorShallow.value.copy(j(n.colorShallow)),i.uColorDeep.value.copy(j(n.colorDeep)),i.uColorGlow.value.copy(j(n.colorGlow))},e}var Pt=`
  uniform float uTime;
  uniform float uAge;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uSpread;
  uniform float uSeed;
  varying float vK;
  varying float vAng;
  varying vec3  vNormal;
  varying vec3  vViewDir;

  ${N}

  void main() {
    float k = position.y;
    float ang = atan(position.z, position.x);
    vec2 ring = vec2(cos(ang), sin(ang));

    float n = snoise(vec3(ring * 1.8, uSeed));
    float fingers = snoise01(vec3(ring * 5.5, uSeed * 2.0));
    float t = uAge;

    // Up fast, hang, fall back.
    float rise = sin(min(1.0, t * 1.8) * 1.5707963) * (1.0 - smoothstep(0.45, 1.0, t) * 0.75);
    float h = uHeight * rise * (0.7 + 0.45 * n) * (0.65 + 0.7 * pow(fingers, 2.0) * k);
    float r = uRadius * (1.0 + uSpread * t) + k * k * uRadius * (0.35 + 0.6 * t) * (0.8 + 0.4 * n);
    // The sheet wobbles as it climbs.
    r += snoise(vec3(ring * 3.0, k * 2.0 + uTime * 2.0 + uSeed)) * 0.06 * uRadius * k;

    vec3 p = vec3(ring.x * r, k * h, ring.y * r);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vK = k;
    vAng = ang;
    vNormal = normalize(mat3(modelMatrix) * vec3(ring.x, 0.35, ring.y));
    vViewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ft=`
  uniform float uTime;
  uniform float uAge;
  uniform float uSeed;
  uniform float uOpacity;
  uniform vec3  uColorShallow;
  uniform vec3  uColorFoam;
  uniform vec3  uColorGlow;
  uniform float uGlobalGlow;
  varying float vK;
  varying float vAng;
  varying vec3  vNormal;
  varying vec3  vViewDir;

  ${N}

  void main() {
    vec2 ring = vec2(cos(vAng), sin(vAng));
    // Torn into fingers from the top down as it ages.
    float tear = snoise01(vec3(ring * 9.0, vK * 3.0 - uAge * 2.0 + uSeed));
    float cut = mix(1.15, 0.15, uAge);
    float body = smoothstep(cut + 0.05, cut - 0.15, vK + tear * 0.55);
    // Thinning sheet: streaks of foam running up it.
    float streak = snoise01(vec3(ring * 22.0, vK * 1.5 - uTime * 2.5 + uSeed));
    float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.0);

    float foam = smoothstep(0.55, 0.95, vK + streak * 0.35) + streak * 0.25;
    vec3 color = mix(uColorShallow * 1.4, uColorFoam, clamp(foam + fres * 0.4, 0.0, 1.0));
    color += uColorGlow * (1.0 - vK) * 0.25 * uGlobalGlow;

    float alpha = body * (0.12 + 0.5 * foam + 0.3 * fres) * (1.0 - smoothstep(0.55, 1.0, uAge)) * uOpacity;
    alpha *= smoothstep(0.0, 0.08, vK + 0.02);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;function It(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:F({uAge:{value:1},uRadius:{value:1},uHeight:{value:2},uSpread:{value:.5},uSeed:{value:0},uOpacity:{value:1},uColorShallow:{value:new _},uColorFoam:{value:new _},uColorGlow:{value:new _}}),vertexShader:Pt,fragmentShader:Ft});return e.userData.sync=t=>{let n=D.shark,r=D.global,i=e.uniforms;i.uAge.value=t.age,i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uSpread.value=n.crownSpread,i.uSeed.value=t.seed,i.uOpacity.value=n.crownOpacity*r.opacity,i.uColorShallow.value.copy(j(n.colorShallow)),i.uColorFoam.value.copy(j(n.colorFoam)),i.uColorGlow.value.copy(j(n.colorGlow))},e}function Lt(e){let t={uWet:{value:1},uFogDensity:{value:.6},uCaustic:{value:1},uRim:{value:.6},uRimPower:{value:3},uColorShallow:{value:new _},uColorDeep:{value:new _},uColorRim:{value:new _},uTime:P.uTime};return ht(e,e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSharkWorld;`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
vSharkWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3 vSharkWorld;
           uniform float uWet;
           uniform float uFogDensity;
           uniform float uCaustic;
           uniform float uRim;
           uniform float uRimPower;
           uniform vec3  uColorShallow;
           uniform vec3  uColorDeep;
           uniform vec3  uColorRim;
           uniform float uTime;
           ${N}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.3 + 0.04, uWet * step(0.0, vSharkWorld.y));`).replace(`#include <opaque_fragment>`,`{
             float rimK = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), uRimPower);
             outgoingLight += uColorRim * rimK * uRim;
             float sub = -vSharkWorld.y;
             if (sub > 0.0) {
               float fog = 1.0 - exp(-sub * uFogDensity);
               vec3 water = mix(uColorShallow, uColorDeep, clamp(sub * 0.3, 0.0, 1.0));
               float c1 = snoise(vec3(vSharkWorld.xz * 1.7, uTime * 0.6));
               float c2 = snoise(vec3(vSharkWorld.xz * 2.5 + 11.0, -uTime * 0.5));
               float caustic = pow(clamp(1.0 - abs(c1 + c2) * 0.9, 0.0, 1.0), 6.0) * exp(-sub * 0.7) * uCaustic;
               outgoingLight = mix(outgoingLight * (1.0 + caustic * 2.0), water, fog);
             }
           }
           #include <opaque_fragment>`)},`shark-body`),e.userData.sync=e=>{let n=D.shark,r=D.global;t.uWet.value=e.wet*n.wetness,t.uFogDensity.value=n.depthFog,t.uCaustic.value=n.caustic*r.shaderIntensity,t.uRim.value=n.sharkRim*r.fresnel,t.uRimPower.value=n.sharkRimPower,t.uColorShallow.value.copy(j(n.colorShallow)),t.uColorDeep.value.copy(j(n.colorDeep)),t.uColorRim.value.copy(j(n.colorRim))},e}function Rt(e){let t=new de({color:16777215,roughness:.95,metalness:0}),n={...St(),uDamp:{value:.35},uSeed:{value:Math.random()*10},uColorDamp:{value:new _(.03,.04,.045)}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRockWorld;
varying vec3 vRockNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         {
           vec4 rp = vec4(transformed, 1.0);
           vec3 rn = objectNormal;
           #ifdef USE_INSTANCING
             rp = instanceMatrix * rp;
             rn = mat3(instanceMatrix) * rn;
           #endif
           vRockWorld = (modelMatrix * rp).xyz;
           vRockNormal = normalize(mat3(modelMatrix) * rn);
         }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         varying vec3 vRockWorld;
         varying vec3 vRockNormal;
         uniform float uTime;
         uniform float uDamp;
         uniform float uSeed;
         uniform vec3  uColorDamp;
         ${N}
         ${xt}`).replace(`#include <map_fragment>`,`#include <map_fragment>
         {
           vec3 wn = normalize(vRockNormal);
           Stone st = sampleStone(vRockWorld, wn, uSeed);
           applyDust(st, dustCoverage(vRockWorld, wn));
           // Damp where it came up out of the ground.
           float damp = (1.0 - smoothstep(0.0, 0.45, vRockWorld.y)) * uDamp;
           st.albedo = mix(st.albedo, uColorDamp, damp);
           st.rough = mix(st.rough, 0.45, damp);
           diffuseColor.rgb *= st.albedo;
           gStoneAO = mix(1.0, st.ao, uStoneAO);
           gStoneNormal = st.normal;
           gRoughness = st.rough;
         }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
         roughnessFactor = clamp(gRoughness * uStoneRough, uStoneFloor, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
         normal = normalize((viewMatrix * vec4(gStoneNormal, 0.0)).xyz) * faceDirection;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
         reflectedLight.indirectDiffuse *= gStoneAO;
         reflectedLight.indirectSpecular *= mix(1.0, gStoneAO, 0.6);`)},`shark-rock`),t.userData.uniforms=n,t.userData.sync=e=>{let t=D.shark,r=D.global;Ct(n,t,r),n.uDustCoat.value=e.dust*t.dustCoat,n.uDamp.value=t.rockDamp},t}var zt={uniform:{value:Array.from({length:8},()=>new se(0,0,0,0))},_used:Array(8).fill(!1),acquire(){let e=this._used.indexOf(!1);return e<0?-1:(this._used[e]=!0,this.uniform.value[e].set(0,0,0,0),e)},set(e,t,n,r){e<0||this.uniform.value[e].set(t,n,Math.max(0,r),0)},release(e){e<0||(this._used[e]=!1,this.uniform.value[e].set(0,0,0,0))}},Bt=Math.PI*2,Vt=32,Ht=2.2,Ut=new v(0,1,0),Wt=new v,Gt=new v,Kt=new v,qt=new v,Jt=new v,Yt=new v,Xt=new v,Zt=new v,Qt=new i,$t=new E,en=new E,tn=new v,z={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function nn(e,t,n,r,i,a,o,s){let c=a*a,l=c*a,u=2*l-3*c+1,d=l-2*c+a,f=-2*l+3*c,p=l-c;o.set(0,0,0).addScaledVector(e,u).addScaledVector(t,d*i).addScaledVector(n,f).addScaledVector(r,p*i);let m=6*c-6*a,h=3*c-4*a+1,g=-6*c+6*a,_=3*c-2*a;s.set(0,0,0).addScaledVector(e,m/i).addScaledVector(t,h).addScaledVector(n,g/i).addScaledVector(r,_)}var rn=class{constructor(e){this.centre=new v,this.seed=0,this.hole=-1,this.light=null,this.radius=0,this.open=0,this.spin=0,this.churn=0,this.dry=0,this.rune=0,this.splash=new se(0,0,10,0),this.crownAge=-1,this.crownScale=1,this.crownSeed=0,this._state={quad:8,radius:0,full:1,open:0,spin:0,churn:0,splash:this.splash,dry:0,fade:1,seed:0,rune:1};let t=new w(1,1);t.rotateX(-Math.PI/2),this.surfaceMaterial=Dt(),this.surface=new l(t,this.surfaceMaterial),this.surface.name=`SharkPortal`,this.surface.layers.set(M.VFX),this.surface.renderOrder=6,this.surface.frustumCulled=!1,this.warpMaterial=At(),this.warp=new l(t,this.warpMaterial),this.warp.layers.set(M.DISTORTION),this.warp.frustumCulled=!1,this.wellMaterial=Nt();let r=new n(1,1,1,48,1,!0);r.translate(0,-.5,0);let i=new ee(1,48);i.rotateX(-Math.PI/2),i.translate(0,-1,0),this.well=new T,this.well.name=`SharkWell`;for(let e of[r,i]){let t=new l(e,this.wellMaterial);t.layers.set(M.VFX),t.frustumCulled=!1,this.well.add(t)}this.crownMaterial=It();let a=new n(1,1,1,72,14,!0);a.translate(0,.5,0),this.crown=new l(a,this.crownMaterial),this.crown.layers.set(M.VFX),this.crown.renderOrder=9,this.crown.frustumCulled=!1,e.add(this.surface,this.warp,this.well,this.crown),this.hide()}hide(){this.surface.visible=!1,this.warp.visible=!1,this.well.visible=!1,this.crown.visible=!1}reset(){this.seed=Math.random()*10,this.radius=0,this.open=0,this.spin=Math.random()*Bt,this.churn=0,this.dry=0,this.rune=0,this.splash.set(0,0,10,0),this.crownAge=-1}breach(e,t){this.churn=1,this.splash.set(e.x-this.centre.x,e.z-this.centre.z,0,1),this.crownAge=0,this.crownScale=t,this.crownSeed=Math.random()*10}update(e,t,n){let r=Math.max(.1,t.portalRadius);this.churn=Math.max(0,this.churn-this.churn*t.churnDecay*e-.05*e),this.splash.z+=e,this.crownAge>=0&&(this.crownAge+=e/Math.max(.05,t.crownTime));let i=n>.001,a=r*Math.max(t.wetReach,t.runeRadius+.2,t.crackReach)*2+Ht;this.surface.visible=i,this.surface.position.set(this.centre.x,.012,this.centre.z),this.surface.scale.set(a,1,a);let o=this._state;o.quad=a,o.radius=this.radius,o.full=r,o.open=this.open,o.spin=this.spin,o.churn=this.churn,o.dry=this.dry,o.fade=n,o.seed=this.seed,o.rune=this.rune,this.surfaceMaterial.userData.sync(o);let s=this.radius>.01;this.warp.visible=i&&s,this.warp.position.copy(this.surface.position),this.warp.scale.copy(this.surface.scale),this.warpMaterial.userData.sync(o),this.well.visible=s,this.well.position.set(this.centre.x,0,this.centre.z),this.well.scale.set(this.radius,Math.max(1,t.wellDepth),this.radius),this.wellMaterial.userData.sync({x:this.centre.x,z:this.centre.z,radius:this.radius,seed:this.seed}),zt.set(this.hole,this.centre.x,this.centre.z,s?this.radius:0);let c=this.crownAge>=0&&this.crownAge<1;this.crown.visible=c,c&&(this.crown.position.set(this.centre.x,0,this.centre.z),this.crownMaterial.userData.sync({age:this.crownAge,radius:r*t.crownRadius*Math.sqrt(this.crownScale),height:t.crownHeight*this.crownScale,seed:this.crownSeed}))}},an=class extends Ve{constructor(e){super(`shark`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.72}get impactDuration(){let e=this.plan,t=e?e.closeB+D.shark.closeTime+.15:0;return Math.max(t,D.shark.showTime*D.global.lifetime)}get fadeDuration(){return Math.max(.05,D.shark.fadeTime)}get instanceCount(){let e=0;for(let t of this._chips)t.live&&e++;return e}get scaleK(){return this.rig?D.shark.length/Math.max(.01,this.rig.length):1}createShaders(){let e=this.ctx.models?.shark??null;if(this.rig=e,this.root=new T,this.root.name=`SharkRoot`,this.frame=new T,this.frame.name=`SharkFrame`,this.root.add(this.frame),this.group.add(this.root),this.root.visible=!1,this.shark=null,this.sharkMaterials=[],e){let t=mt(e);this.shark=t;for(let e of t.meshes){let t=Lt(e.material.clone());e.material=t,e.layers.set(M.WORLD),e.castShadow=!0,e.receiveShadow=!0,this.sharkMaterials.push(t)}t.breach&&t.breach.play(),this.frame.add(t.root)}this.portals=[new rn(this.group),new rn(this.group)],this.rockMaterial=Rt(this.ctx.environment),this.rock=null,e?.rockGeometry&&(this.rock=new l(e.rockGeometry,this.rockMaterial),this.rock.name=`SharkRock`,this.rock.layers.set(M.WORLD),this.rock.castShadow=!0,this.rock.receiveShadow=!0,this.rock.frustumCulled=!1,this.rock.visible=!1,this.group.add(this.rock)),this.chipMesh=null,this._chips=[];for(let e=0;e<Vt;e++)this._chips.push({live:!1,pos:new v,vel:new v,quat:new E,axis:new v(0,1,0),spin:0,size:.1,age:0});e?.chipGeometry&&(this.chipMesh=new x(e.chipGeometry,this.rockMaterial,Vt),this.chipMesh.name=`SharkRockChips`,this.chipMesh.layers.set(M.WORLD),this.chipMesh.castShadow=!0,this.chipMesh.frustumCulled=!1,this.chipMesh.count=0,this.group.add(this.chipMesh)),this.plan=null,this._plan={T:new v,s:new v,lat:new v,A:new v,B:new v,bite:new v,V1:new v,V0:new v,P0:new v,V2:new v,V3:new v,P3:new v,g:20,te:.2,tf:1,td:.5,tb:.3,sharkStart:0,tKick:0,tBite:0,tSurface:0,tEntry:0,tEnd:0,closeA:0,closeB:0},this.target=new v,this.sweep=1,this.socketUnit=new v(0,-.05,.42),this.socket=new v,this.sharkPos=new v,this.sharkVel=new v,this.fieldAge=0,this.rockYaw=0,this.victim=null,this.held=!1,this.victimDone=!1,this.hips0=new v,this.flags={pop:!1,kick:!1,surface:!1,bite:!1,entry:!1,crumble:!1},this._targets=[],this._drips=new L(80),this._mist=new L(6),this._glints=new L(10),this._travel=new L(90),this._bodyDrips=new L(30)}createParticles(){let e=this.ctx.particles;this.spray=e.get(`sharkSpray`,{capacity:1400,shape:I.DROPLET,additive:!1,stretch:!0,softFade:.1}),this.streaks=e.get(`sharkStreak`,{capacity:600,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.mist=e.get(`sharkMist`,{capacity:260,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.dust=e.get(`sharkDust`,{capacity:200,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.grit=e.get(`sharkGrit`,{capacity:400,shape:I.CHIP,additive:!1,lit:!0,softFade:.05}),this.glints=e.get(`sharkGlint`,{capacity:160,shape:I.GLINT,additive:!0})}onSpawn(){this.fieldAge=0,this.plan=null,this.victim=null,this.held=!1,this.victimDone=!1;for(let e of Object.keys(this.flags))this.flags[e]=!1;this.root.visible=!1;for(let e of this.portals)e.reset(),e.hide();this.rock&&(this.rock.visible=!1);for(let e of this._chips)e.live=!1;this._syncChips(),this._drips.reset(),this._mist.reset(),this._glints.reset(),this._travel.reset(),this._bodyDrips.reset()}onDestroy(){this._letGo();for(let e of this.portals)zt.release(e.hole),e.hole=-1,this.ctx.lights.release(e.light),e.light=null,e.hide();this.root.visible=!1,this.rock&&(this.rock.visible=!1);for(let e of this._chips)e.live=!1;this._syncChips(),this.plan=null}_letGo(){let e=this.victim;e&&this.held?(e.unpin(),e.release()):e&&e.unpin(),this.held=!1,this.victim=null}onTravel(e){let t=this.config,n=this._travel.tick(e,90*D.global.particleCount);for(let e=0;e<n;e++)z.position.copy(this.position).setY(.08),z.direction.set(0,1,0),z.radius=.15,z.speed=2.2,z.speedVariance=.5,z.spread=.6,z.size=.05,z.sizeVariance=.5,z.life=.45,z.lifeVariance=.3,z.spin=0,z.tint=null,z.time=P.uTime.value,this.spray.emit(1,z);this._dress(t)}onImpact(){let e=this.config;this.fieldAge=0,this.pointAt(1,this.target),this.victim=null;let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z)),this.sweep=Math.random()<.5?1:-1,this.rockYaw=Math.random()*Bt,this._measureSocket(),this._solve(e);for(let e of this.portals)e.reset(),e.hole<0&&(e.hole=zt.acquire()),e.light||=this.ctx.lights.acquire();this.position.copy(this.target).setY(1.2)}_measureSocket(){let e=this.shark;if(!e?.breach)return;let t=e.breach;t.time=t.getClip().duration*at,e.mixer.update(0),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.frame.scale.setScalar(1),this.root.updateMatrixWorld(!0),this._socketWorld(this.socketUnit)}_socketWorld(e){let t=this.shark,n=O(D.shark.socketDepth);return t?.upperTeeth&&t.lowerTeeth&&t.head?(Wt.copy(t.upperCentre),t.upperTeeth.localToWorld(Wt),Gt.copy(t.lowerCentre),t.lowerTeeth.localToWorld(Gt),e.addVectors(Wt,Gt).multiplyScalar(.5),t.head.getWorldPosition(Kt),e.lerp(Kt,n)):e.set(0,0,.4).applyMatrix4(this.root.matrixWorld)}_solve(e){let t=this._plan,n=this.scaleK;t.T.copy(this.target),t.s.copy(this.side).multiplyScalar(this.sweep).setY(0).normalize(),t.lat.crossVectors(Ut,t.s).normalize();let r=Math.max(e.portalRadius+.5,e.portalSpan);t.A.copy(t.T).addScaledVector(t.s,-r),t.B.copy(t.T).addScaledVector(t.s,r),t.bite.copy(t.T).setY(e.biteHeight);let i=Math.max(.2,e.flightTime),a=2*r/i,o=this.socketUnit.z*n,s=this.socketUnit.y*n,c=0,l=i*.25,u=20;for(let t=0;t<4;t++){let t=Math.cos(c),n=Math.sin(c),d=o*t-s*n,f=o*n+s*t;l=Math.min(i*.48,Math.max(i*.05,(r-d)/a)),u=2*Math.max(.3,e.biteHeight-f)/(l*(i-l)),c=Math.atan2(u*(i*.5-l),a)}return t.g=u,t.tf=i,t.tb=l,t.te=Math.max(.05,e.emergeTime),t.td=Math.max(.05,e.diveTime),t.V1.copy(t.s).multiplyScalar(a).addScaledVector(Ut,.5*u*i),t.P0.copy(t.A).addScaledVector(Ut,-Math.max(.5,e.emergeDepth)),t.V0.copy(t.s).multiplyScalar(a*.15).addScaledVector(Ut,Math.max(.5,e.emergeDepth)/t.te),t.V2.copy(t.s).multiplyScalar(a).addScaledVector(Ut,-.5*u*i),t.P3.copy(t.B).addScaledVector(t.s,e.diveDrift).addScaledVector(Ut,-Math.max(.5,e.diveDepth)),t.V3.copy(Ut).multiplyScalar(-Math.max(.5,e.diveDepth)/t.td*.8),t.tKick=e.rockDelay+e.rockRise*.7,t.tBite=t.tKick+Math.max(.1,e.hangTime),t.sharkStart=t.tBite-t.te-l,t.tSurface=t.sharkStart+t.te,t.tEntry=t.tSurface+i,t.tEnd=t.tEntry+t.td,t.closeA=Math.max(t.tSurface+e.closeDelay,e.openTime),t.closeB=t.tEnd+e.closeDelay*.5,this.plan=t,t}_path(e,t,n){let r=this._plan;if(e<0){t.copy(r.P0).addScaledVector(r.V0,e),n.copy(r.V0);return}if(e<r.te){nn(r.P0,r.V0,r.A,r.V1,r.te,Math.max(0,e)/r.te,t,n);return}let i=e-r.te;if(i<r.tf){t.copy(r.A).addScaledVector(r.V1,i).addScaledVector(Ut,-.5*r.g*i*i),n.copy(r.V1).addScaledVector(Ut,-r.g*i);return}let a=e-r.te-r.tf;if(a<r.td){nn(r.B,r.V2,r.P3,r.V3,r.td,a/r.td,t,n);return}t.copy(r.P3).addScaledVector(r.V3,a-r.td),n.copy(r.V3)}_clipAt(e,t,n){let r=Math.max(.001,t),i=Math.max(.001,n-t),a=at/r,o=(1-at)/i,s=2*a*o/(a+o),c=Math.min(3*a,Math.max(0,2*a-s)),l=Math.min(3*o,Math.max(0,2*o-s)),u=(e,t,n,r,i,a)=>{let o=e*e,s=o*e;return(2*s-3*o+1)*n+(s-2*o+e)*t*i+(-2*s+3*o)*r+(s-o)*t*a};return e<=0?0:e>=n?1:e<t?u(e/r,r,0,at,c,s):u((e-t)/i,i,at,1,s,l)}onFade(e,t){let n=this.config;this.fieldAge+=e;let r=this._solve(n),i=this.fieldAge,a=t>1?O(t-1):0;this._portalFrame(e,n,i,a),this._rockFrame(e,n,i),this._sharkFrame(e,n,i),this._victimFrame(e,n,i),this._flyChips(e),this._ambient(e,n,i),this._dress(n),this._portalLights(e,n);let o=k(r.tBite,r.tEntry,i);this.position.copy(r.T).lerp(r.B,o).setY(1.2-o*.4)}_portalFrame(e,t,n,r){let i=this._plan,a=Math.max(.1,t.portalRadius),o=Math.max(.02,t.openTime),s=Math.max(.05,t.closeTime),c=[i.A,i.B],l=[i.closeA,i.closeB];for(let i=0;i<2;i++){let u=this.portals[i];u.centre.copy(c[i]);let d=A.outBack(O((n-i*.06)/o)),f=O((n-l[i])/s),p=A.inCubic(f);u.open=Math.max(0,d)*(1-p),u.radius=a*u.open,u.spin+=e*t.swirl*(1+t.closeSwirl*f*(1-f)*4),u.rune=O(n/o)*(1-k(.2,1,f)*.6)*(1-r),u.dry=Math.max(r,f>=1?.15:0),f>0&&f<.05&&u.splash.z>.5&&u.splash.set(0,0,0,.5),u.update(e,t,1-r*r)}}_portalLights(e,t){let n=D.global;for(let r of this.portals){if(!r.light)continue;qt.copy(r.centre).setY(.35);let i=1+r.churn*3;this.ctx.lights.set(r.light,qt,j(t.colorGlow),t.portalLight*r.open*i*n.lightIntensity,t.portalLightRadius*n.lightRadius,e)}}_rockFrame(e,t,n){let r=this._plan,i=this.rock,a=n-t.rockDelay;a>=0&&!this.flags.pop&&(this.flags.pop=!0,this._pop(t));let o=Math.max(.05,t.rockRise)+t.rockHold;if(a>=o&&!this.flags.crumble&&(this.flags.crumble=!0,this._crumble(t)),!i)return;if(a<0||a>o+t.rockSink){i.visible=!1;return}i.visible=!0;let s=this.rig?t.rockHeight/this.rig.rockHeight:1,c=A.outBack(O(a/Math.max(.02,t.rockRise))),l=A.inCubic(O((a-o)/Math.max(.05,t.rockSink))),u=Math.sin(a*70)*.012*(1-O(a*2));i.position.set(r.T.x+u,-t.rockHeight*(1-c)-t.rockHeight*1.05*l,r.T.z),i.rotation.set(l*.25,this.rockYaw,l*.18),i.scale.set(s*t.rockWidth*(.7+.3*c),s,s*t.rockWidth*(.7+.3*c)),this.rockMaterial.userData.sync({dust:O(a/1.2)})}_pop(e){let t=D.global,n=this._plan,r=P.uTime.value;this.ctx.decals.spawn(R.CRACK,n.T,{radius:2.2,life:3.5,intensity:.45,colorA:j(e.colorShallow),colorB:j(`#070809`)}),this.ctx.decals.spawn(R.DUSTRING,n.T,{radius:2.6,life:1.6,intensity:.4,growth:.6,colorA:j(e.colorDust),colorB:j(`#2a2622`)}),this.ctx.decals.spawn(R.SHOCKWAVE,n.T,{radius:3.2,life:.5,intensity:.6,width:.05,colorA:j(e.colorDustCoat),colorB:j(e.colorDust)});let i=Math.round(e.rockChips*Math.min(1.5,t.particleCount));for(let e=0;e<i;e++){let e=Math.random()*Bt,t=.2+Math.random()*.5;qt.set(n.T.x+Math.cos(e)*t,.1+Math.random()*.6,n.T.z+Math.sin(e)*t),Jt.set(Math.cos(e)*(2.5+Math.random()*4.5),4+Math.random()*7,Math.sin(e)*(2.5+Math.random()*4.5)),this._throwChip(qt,Jt,.08+Math.random()**2*.2)}z.position.copy(n.T).setY(.15),z.direction.set(0,1,0),z.radius=.5,z.speed=7,z.speedVariance=.6,z.spread=.75,z.size=.07,z.sizeVariance=.6,z.life=1.1,z.lifeVariance=.4,z.spin=9,z.tint=null,z.time=r,this.grit.emit(Math.round(e.rockGrit*t.particleCount),z);for(let r=0;r<Math.round(e.rockDust*t.particleCount);r++){let e=Math.random()*Bt;z.position.set(n.T.x+Math.cos(e)*.5,.25,n.T.z+Math.sin(e)*.5),z.direction.set(Math.cos(e),.35,Math.sin(e)),z.radius=.2,z.speed=3.2,z.speedVariance=.5,z.spread=.35,z.size=.9,z.sizeVariance=.4,z.life=1.7,z.lifeVariance=.35,z.spin=1.2,this.dust.emit(1,z)}this.lightBoost=Math.max(this.lightBoost,12*t.explosionIntensity),this.ctx.shake.add(e.rockShake*t.explosionIntensity*t.cameraShake,2.6,24)}_crumble(e){let t=D.global,n=this._plan;for(let r=0;r<Math.round(e.rockDust*.6*t.particleCount);r++){let e=Math.random()*Bt;z.position.set(n.T.x+Math.cos(e)*.4,.3+Math.random()*.8,n.T.z+Math.sin(e)*.4),z.direction.set(Math.cos(e),.15,Math.sin(e)),z.radius=.2,z.speed=1.2,z.speedVariance=.5,z.spread=.5,z.size=.7,z.sizeVariance=.4,z.life=1.6,z.lifeVariance=.3,z.spin=1,z.tint=null,z.time=P.uTime.value,this.dust.emit(1,z)}for(let e=0;e<8;e++){let e=Math.random()*Bt;qt.set(n.T.x+Math.cos(e)*.3,.4+Math.random()*.9,n.T.z+Math.sin(e)*.3),Jt.set(Math.cos(e)*1.5,1+Math.random()*2,Math.sin(e)*1.5),this._throwChip(qt,Jt,.06+Math.random()*.1)}}_throwChip(e,t,n){let r=this._chips.find(e=>!e.live);r&&(r.live=!0,r.pos.copy(e),r.vel.copy(t),r.quat.setFromAxisAngle(Wt.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*Bt),r.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),r.spin=6+Math.random()*12,r.size=n,r.age=0)}_flyChips(e){let t=D.dummies.ragdoll.gravity;for(let n of this._chips){if(!n.live)continue;n.age+=e,n.vel.y+=t*e,n.pos.addScaledVector(n.vel,e),n.quat.multiply($t.setFromAxisAngle(n.axis,n.spin*e));let r=!1;for(let e of this.portals){let t=n.pos.x-e.centre.x,i=n.pos.z-e.centre.z;t*t+i*i<e.radius*e.radius&&(r=!0)}let i=n.size*.35;!r&&n.pos.y<i&&n.age<2.4&&(n.pos.y=i,n.vel.y<0&&(n.vel.y*=-.28),n.vel.x*=.62,n.vel.z*=.62,n.spin*=.6),n.age>2.4&&(n.pos.y-=e*.25),(n.pos.y<-2.5||n.age>4)&&(n.live=!1)}this._syncChips()}_syncChips(){let e=this.chipMesh;if(!e)return;let t=0;for(let n of this._chips)n.live&&(tn.setScalar(n.size),Qt.compose(n.pos,n.quat,tn),e.setMatrixAt(t++,Qt));e.count=t,e.visible=t>0,e.instanceMatrix.needsUpdate=!0}_sharkFrame(e,t,n){let r=this._plan,i=n-r.sharkStart,a=r.te+r.tf+r.td,o=Math.max(.3,r.closeB+Math.max(.05,t.closeTime)-r.sharkStart-a);if(i<-.35||i>a+o){this.root.visible=!1;return}this.root.visible=!!this.shark,this._path(i,this.sharkPos,this.sharkVel),this.root.position.copy(this.sharkPos),Zt.copy(this.sharkVel),Zt.lengthSq()<1e-6&&Zt.copy(r.s),Zt.normalize(),Yt.copy(r.lat),Xt.crossVectors(Zt,Yt).normalize(),Yt.crossVectors(Xt,Zt).normalize(),Qt.makeBasis(Yt,Xt,Zt),$t.setFromRotationMatrix(Qt);let s=r.te+r.tb,c=i-s-.03,l=t.deathRoll*Bt*A.inOutCubic(O(c/Math.max(.05,t.rollTime))),u=Math.max(.1,t.thrashTime),d=c>0?k(0,.12,c)*(1-k(0,u,c)):0,f=l+t.thrashRoll*Math.PI/180*d*Math.sin(c*Bt*t.thrashRate);en.setFromAxisAngle(Wt.set(0,0,1),f*this.sweep),this.root.quaternion.copy($t).multiply(en),this.frame.scale.setScalar(this.scaleK);let p=this.shark;if(p?.breach){let e=p.breach,t=e.getClip().duration,n=this._clipAt(i,s,a);e.enabled=!0,e.paused=!1,e.time=Math.min(t-1e-4,Math.max(0,n*t)),p.mixer.update(0)}this.root.updateMatrixWorld(!0),this._socketWorld(this.socket);for(let e of this.sharkMaterials)e.userData.sync({wet:1});if(i>=r.te&&!this.flags.surface&&(this.flags.surface=!0,this._splash(this.portals[0],1,t)),i>=r.te+r.tf&&!this.flags.entry&&(this.flags.entry=!0,this._splash(this.portals[1],t.entryScale,t)),this.sharkPos.y>-.5&&i<r.te+r.tf+.2&&p){let n=D.global,r=this._drips.tick(e,t.dripRate*n.particleCount),i=P.uTime.value;for(let e=0;e<r;e++){let e=(Math.random()-.5)*t.length*.85;z.position.copy(this.sharkPos).addScaledVector(Zt,e).addScaledVector(Xt,(Math.random()-.3)*.35),!(z.position.y<.05)&&(z.direction.copy(this.sharkVel).multiplyScalar(.35).addScaledVector(Ut,-1).normalize(),z.radius=.25,z.speed=this.sharkVel.length()*.35,z.speedVariance=.5,z.spread=.3,z.size=.026,z.sizeVariance=.6,z.life=.7,z.lifeVariance=.4,z.spin=0,z.tint=null,z.time=i,this.spray.emit(1,z))}}}_splash(e,t,n){let r=D.global,i=P.uTime.value,a=e.centre;e.breach(this.sharkPos,t);let o=Math.max(.2,e.radius||n.portalRadius),s=Math.round(n.sprayCount*t*r.particleCount);for(let e=0;e<s;e++){let e=Math.random()*Bt,r=Math.sqrt(Math.random())*o*.75;z.position.set(a.x+Math.cos(e)*r,.05,a.z+Math.sin(e)*r),z.direction.set(Math.cos(e)*.55,1.6,Math.sin(e)*.55).addScaledVector(this._plan.s,.35).normalize(),z.radius=.1,z.speed=n.spraySpeed*(.45+Math.random()*.75)*Math.sqrt(t),z.speedVariance=.3,z.spread=.3,z.size=.025+Math.random()*.04,z.sizeVariance=.4,z.life=1.1,z.lifeVariance=.4,z.spin=0,z.tint=null,z.time=i,this.spray.emit(1,z)}z.position.copy(a).setY(.1),z.direction.set(0,1,0),z.radius=o*.5,z.speed=n.spraySpeed*1.3*Math.sqrt(t),z.speedVariance=.4,z.spread=.45,z.size=.035,z.sizeVariance=.4,z.life=.55,z.lifeVariance=.4,this.streaks.emit(Math.round(s*.4),z);for(let e=0;e<Math.round(n.mistCount*t*r.particleCount);e++){let e=Math.random()*Bt;z.position.set(a.x+Math.cos(e)*o*.6,.3+Math.random()*1.2*t,a.z+Math.sin(e)*o*.6),z.direction.set(Math.cos(e)*.6,1,Math.sin(e)*.6).normalize(),z.radius=.3,z.speed=1.6,z.speedVariance=.5,z.spread=.4,z.size=.6*t,z.sizeVariance=.4,z.life=1,z.lifeVariance=.35,z.spin=1.2,this.mist.emit(1,z)}z.position.copy(a).setY(.6),z.radius=o*.6,z.speed=.5,z.size=.35,z.life=.35,z.spin=4,this.glints.emit(Math.round(14*t),z),qt.copy(a).setY(.15),this.ctx.bursts.spawn($e.WATER,qt,{radius:o*.4,endRadius:o*1.5*t,life:.55,intensity:.7*r.explosionIntensity,opacity:.35,squash:.45,colorA:j(n.colorFoam),colorB:j(n.colorShallow),colorC:j(n.colorDeep)}),this.ctx.decals.spawn(R.FOAM,a,{radius:o*1.45*t,life:2.2,intensity:.3,growth:.4,colorA:j(n.colorFoam),colorB:j(n.colorShallow)}),this.ctx.decals.spawn(R.RIPPLE,a,{radius:o*2.4*t,life:1.2,intensity:.3,colorA:j(n.colorFoam),colorB:j(n.colorShallow)}),this.lightBoost=Math.max(this.lightBoost,n.splashLight*t*r.explosionIntensity),this.ctx.shake.add(n.splashShake*t*r.explosionIntensity*r.cameraShake,2.2,18),n.splashFlash>0&&this.ctx.flash.trigger(j(n.colorFoam),n.splashFlash*t*r.explosionIntensity)}_victimFrame(e,t,n){let r=this._plan,i=this.victim;if(!i||this.victimDone)return;if(n>=r.tKick&&!this.flags.kick){if(this.flags.kick=!0,!i.alive){this.victim=null;return}i.kill(this.direction.x,this.direction.z,t.kick),i.bodyPoint(this.hips0)||this.hips0.copy(i.position).setY(1)}if(!this.flags.kick)return;if(!this.held&&n<r.tBite){let e=Math.max(.05,r.tBite-r.tKick),a=n-r.tKick,o=-D.dummies.ragdoll.gravity,s=this.hips0.y,c=(r.bite.y-s+.5*o*e*e)/e,l=k(0,1,a/e);qt.set(this.hips0.x+(r.bite.x-this.hips0.x)*l,s+c*a-.5*o*a*a,this.hips0.z+(r.bite.z-this.hips0.z)*l),i.pin(`Hips`,qt,t.hangGrip);return}if(!this.flags.bite){if(this.flags.bite=!0,i.state===`gone`||i.state===`frozen`){this.victim=null;return}i.unpin(`Hips`),this.held=!0,i.sink(t.diveDepth+t.wellDepth),this._biteFx(t)}let a=O((n-r.tBite)/Math.max(.01,t.biteSnap)),o=t.grabJoint||`Spine`;if(i.pin(o,this.socket,.2+.8*a)||i.pin(`Hips`,this.socket,.2+.8*a),i.bodyPoint(qt)){let n=-qt.y;if(n>0&&i.consume(O(n/Math.max(.1,t.dissolveDepth))),qt.y>.2){let n=this._bodyDrips.tick(e,t.dripRate*.5*D.global.particleCount);z.position.copy(qt),z.direction.set(0,-1,0),z.radius=.35,z.speed=1,z.speedVariance=.5,z.spread=.4,z.size=.024,z.sizeVariance=.5,z.life=.6,z.lifeVariance=.4,z.spin=0,z.tint=null,z.time=P.uTime.value,this.spray.emit(n,z)}}n>r.tEnd+.25&&(i.consume(1),i.unpin(),this.victimDone=!0,this.held=!1,this.victim=null)}_biteFx(e){let t=D.global,n=P.uTime.value;z.position.copy(this.socket),z.direction.copy(this.sharkVel).normalize(),z.radius=.3,z.speed=6,z.speedVariance=.5,z.spread=.9,z.size=.03,z.sizeVariance=.5,z.life=.8,z.lifeVariance=.4,z.spin=0,z.tint=null,z.time=n,this.spray.emit(Math.round(e.biteSpray*t.particleCount),z),z.speed=9,z.size=.03,z.life=.4,this.streaks.emit(Math.round(e.biteSpray*.4*t.particleCount),z),z.radius=0,z.speed=0,z.spread=0,z.size=1.8,z.sizeVariance=.2,z.life=.12,z.spin=3,this.glints.emit(1,z),z.radius=.3,z.direction.set(0,1,0),z.speed=.8,z.spread=.8,z.size=.8,z.life=1.1,z.spin=1,this.mist.emit(Math.round(6*t.particleCount),z),this.lightBoost=Math.max(this.lightBoost,e.biteLight*t.explosionIntensity),this.ctx.shake.add(e.biteShake*t.explosionIntensity*t.cameraShake,3.2,26),e.biteFlash>0&&this.ctx.flash.trigger(j(e.colorFoam),e.biteFlash*t.explosionIntensity)}_ambient(e,t,n){let r=D.global,i=P.uTime.value;for(let t of this.portals){if(t.radius<.2)continue;let n=this._mist.tick(e,3*r.particleCount);for(let e=0;e<n;e++){let e=Math.random()*Bt,n=Math.sqrt(Math.random())*t.radius;z.position.set(t.centre.x+Math.cos(e)*n,.1,t.centre.z+Math.sin(e)*n),z.direction.set(0,1,0),z.radius=.1,z.speed=.35,z.speedVariance=.5,z.spread=.3,z.size=.45,z.sizeVariance=.4,z.life=1.6,z.lifeVariance=.3,z.spin=.6,z.tint=null,z.time=i,this.mist.emit(1,z)}let a=this._glints.tick(e,6*t.open*r.particleCount);for(let e=0;e<a;e++){let e=Math.random()*Bt,n=Math.sqrt(Math.random())*t.radius*.9;z.position.set(t.centre.x+Math.cos(e)*n,.04,t.centre.z+Math.sin(e)*n),z.direction.set(0,1,0),z.radius=0,z.speed=.05,z.spread=0,z.size=.18,z.sizeVariance=.5,z.life=.35,z.lifeVariance=.5,z.spin=2,z.time=i,this.glints.emit(1,z)}}}_dress(e){let t=D.global;{let t=this.spray.uniforms;this.spray.setGradient(j(e.colorMist),j(e.colorMist),j(e.colorShallow),j(e.colorShallow)),t.uGravity.value.set(0,-16,0),t.uDrag.value=.5,t.uTurbulence.value=.1,t.uStretch.value=.05,t.uEndSize.value=.6,t.uSizeIn.value=.02,t.uFadeIn.value=.02,t.uFadeOut.value=.6,t.uGlow.value=.9,t.uOpacity.value=.6}{let n=this.streaks.uniforms;this.streaks.setGradient(j(`#ffffff`),j(e.colorFoam),j(e.colorGlow),j(e.colorShallow)),n.uGravity.value.set(0,-14,0),n.uDrag.value=.9,n.uTurbulence.value=.1,n.uStretch.value=.07,n.uEndSize.value=.4,n.uFadeOut.value=.5,n.uGlow.value=1.4*t.glow,n.uOpacity.value=.8}{let n=this.mist.uniforms;this.mist.setGradient(j(e.colorFoam),j(e.colorMist),j(e.colorMist),j(e.colorShallow)),n.uGravity.value.set(0,.5,0),n.uDrag.value=1.6,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.8,n.uEndSize.value=1.9,n.uFadeIn.value=.06,n.uFadeOut.value=.35,n.uGlow.value=.75,n.uOpacity.value=.2}{let n=this.dust.uniforms;this.dust.setGradient(j(e.colorDustCoat),j(e.colorDust),j(e.colorDust),j(`#2a2622`)),n.uGravity.value.set(0,.25,0),n.uDrag.value=2.2,n.uTurbulence.value=.45*t.turbulence,n.uTurbFrequency.value=.9,n.uEndSize.value=3,n.uFadeIn.value=.08,n.uFadeOut.value=.4,n.uGlow.value=.35,n.uOpacity.value=.55}{let t=this.grit.uniforms;this.grit.setGradient(j(e.colorStone),j(e.colorStone),j(e.colorStoneDeep),j(e.colorStoneDeep)),t.uGravity.value.set(0,-17,0),t.uDrag.value=.4,t.uTurbulence.value=0,t.uEndSize.value=.9,t.uFadeOut.value=.8,t.uGlow.value=.55,t.uOpacity.value=1}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorFoam),j(e.colorGlow),j(e.colorGlow)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=.6,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.4,n.uGlow.value=2.4*t.glow,n.uOpacity.value=1}}},on=new v,sn=new v,cn=new v,ln=new v(0,0,1);function un({width:e=.62,wire:t=.13,tubular:n=36,radial:r=8}={}){let i=Math.max(.02,e*.5-t),a=Math.max(0,.5-t-i),o=2*a,s=Math.PI*i,c=2*o+2*s,l=[],u=[],d=[],f=[],p=[],m=e=>{if(e=(e%c+c)%c,e<o){on.set(i,-a+e,0),cn.set(1,0,0);return}if(e-=o,e<s){let t=e/i;on.set(i*Math.cos(t),a+i*Math.sin(t),0),cn.set(Math.cos(t),Math.sin(t),0);return}if(e-=s,e<o){on.set(-i,a-e,0),cn.set(-1,0,0);return}e-=o;let t=Math.PI+e/i;on.set(i*Math.cos(t),-a+i*Math.sin(t),0),cn.set(Math.cos(t),Math.sin(t),0)};for(let e=0;e<=n;e++){m(e/n*c);for(let i=0;i<=r;i++){let a=i/r*Math.PI*2,o=Math.cos(a),s=Math.sin(a);sn.copy(cn).multiplyScalar(o).addScaledVector(ln,s),l.push(on.x+sn.x*t,on.y+sn.y*t,on.z+sn.z*t),u.push(sn.x,sn.y,sn.z),d.push(e/n,i/r),f.push(o)}}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=(e+1)*(r+1)+t;p.push(n,i,n+1,i,i+1,n+1)}let h=new fe;return h.setAttribute(`position`,new le(l,3)),h.setAttribute(`normal`,new le(u,3)),h.setAttribute(`uv`,new le(d,2)),h.setAttribute(`aSide`,new le(f,1)),h.setIndex(p),h.computeBoundingSphere(),h}function dn(){let e=[],t=[],n=(n,r,i,a=1)=>{e.push(...n,...r,...i),t.push(a,a,a)},r=[0,1,0],i=[0,0,0],a=.32,o=.17,s=.07,c=[[o,a,0],[0,a,s],[-.17,a,0],[0,a,-.07]];for(let e=0;e<4;e++){let t=c[e],a=c[(e+1)%4];n(t,a,r,1),n(a,t,i,-1)}for(let e of[1,-1]){let t=[e*o*.9,.34,0],r=[e*o*.35,.54,0],i=[e*.33,a-.2,0],c=[e*o*.6,.4,s*.8],l=[e*o*.6,.4,-.07*.8],u=(t,r,i)=>e>0?n(t,r,i,.5):n(t,i,r,.5);u(t,i,c),u(r,c,i),u(i,t,l),u(i,l,r),u(c,r,t),u(l,t,r)}let l=.06,u=-.06,d=[[l,u,0],[0,u,l],[-.06,u,0],[0,u,-.06]];for(let e=0;e<4;e++){let t=d[e],r=d[(e+1)%4];n(r,t,[0,.04,0],-1),n(t,r,[0,u-.06,0],-1)}let f=new fe;return f.setAttribute(`position`,new le(e,3)),f.setAttribute(`aSide`,new le(t,1)),f.computeVertexNormals(),f.computeBoundingSphere(),f}var fn={blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205};function pn({hook:e=!1}={}){let t=new de({name:e?`ChainHook`:`ChainLink`,color:2761760,metalness:.85,roughness:.4,side:e?2:0}),n={uGlobalGlow:P.uGlobalGlow,uColorRune:{value:new _},uColorHeat:{value:new _},uColorCore:{value:new _},uColorDeep:{value:new _},uRuneGlow:{value:1},uHeatGlow:{value:1},uRuneScale:{value:3.5},uCrackScale:{value:9},uHook:{value:+!!e}};return ht(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute float aGlow;
           attribute float aSeed;
           attribute float aSide;
           varying float vGlow;
           varying float vSeed;
           varying float vSide;
           varying vec3 vLinkPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vGlow = aGlow;
           vSeed = aSeed;
           vSide = aSide;
           vLinkPos = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           uniform float uGlobalGlow;
           uniform vec3 uColorRune;
           uniform vec3 uColorHeat;
           uniform vec3 uColorCore;
           uniform vec3 uColorDeep;
           uniform float uRuneGlow;
           uniform float uHeatGlow;
           uniform float uRuneScale;
           uniform float uCrackScale;
           uniform float uHook;
           varying float vGlow;
           varying float vSeed;
           varying float vSide;
           varying vec3 vLinkPos;
           ${N}

           // Black body, roughly: dull red, the heat colour, white.
           vec3 heatRamp(float h) {
             vec3 c = mix(uColorDeep, uColorHeat, smoothstep(0.0, 1.0, h));
             return mix(c, uColorCore, smoothstep(1.3, 2.8, h));
           }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             float heat = max(vGlow, 0.0);

             // Runes: short strokes down the outside of the link, a few to a
             // link, rolled per link so no two read the same. On the hook,
             // the fuller down the blade.
             float outer = smoothstep(0.25, 0.9, vSide);
             float along = vLinkPos.y * uRuneScale + vSeed * 17.0;
             float cell = floor(along);
             float f = fract(along);
             float h = fract(sin(cell * 78.233 + vSeed * 311.7) * 43758.5453);
             float stroke = step(0.38, h) * (1.0 - smoothstep(0.16 + 0.12 * h, 0.22 + 0.12 * h, abs(f - 0.5)));
             float rune = mix(outer * stroke, step(0.9, vSide) * step(0.36, vLinkPos.y) * step(vLinkPos.y, 0.9), uHook);

             // The crust breaking open as the iron heats.
             float cracks = pow(max(0.0, 1.0 - abs(snoise(vLinkPos * uCrackScale + vSeed * 7.0))), 9.0);
             float hot = smoothstep(0.5, 2.2, heat);
             float bearing = smoothstep(0.1, -0.9, vSide) * smoothstep(0.25, 1.4, heat);

             vec3 runeCol = mix(uColorRune, heatRamp(heat), smoothstep(0.6, 1.6, heat));
             totalEmissiveRadiance += (
               runeCol * rune * uRuneGlow * (0.4 + heat) +
               heatRamp(heat) * (hot * (0.15 + 1.4 * cracks) + bearing * 0.7) * uHeatGlow
             ) * uGlobalGlow;

             // Glowing metal stops reflecting like cold metal.
             diffuseColor.rgb *= 1.0 - 0.55 * hot;
           }`)},e?`chain-hook`:`chain-link`),t.userData.sync=()=>{let e=D.chains;t.color.copy(j(e.colorIron)),t.metalness=e.metalness,t.roughness=e.roughness,t.envMapIntensity=e.ironEnv,n.uColorRune.value.copy(j(e.colorGold)),n.uColorHeat.value.copy(j(e.colorHeat)),n.uColorCore.value.copy(j(e.colorCore)),n.uColorDeep.value.copy(j(e.colorDeep)),n.uRuneGlow.value=e.chainRuneGlow*D.global.glow,n.uHeatGlow.value=e.heatGlow*D.global.glow,n.uRuneScale.value=e.runeScale,n.uCrackScale.value=e.crackScale},t}var mn=`
  uniform vec3 uCentre;
  uniform vec3 uAxisX;
  uniform vec3 uAxisY;
  uniform vec3 uNormal;
  uniform float uQuad;
  varying vec2 vP;
  varying vec3 vView;
  varying float vViewZ;

  void main() {
    vec3 world = uCentre + (uAxisX * position.x + uAxisY * position.y) * uQuad;
    vP = position.xy * uQuad;
    vec3 ray = world - cameraPosition;
    vView = vec3(dot(ray, uAxisX), dot(ray, uAxisY), dot(ray, uNormal));
    vec4 view = viewMatrix * vec4(world, 1.0);
    vViewZ = view.z;
    gl_Position = projectionMatrix * view;
  }
`,hn=`
  uniform float uTime;
  uniform float uRadius;
  uniform float uOpen;
  uniform float uDraw;
  uniform float uIgnite;
  uniform float uFlare;
  uniform float uSpin;
  uniform float uSeed;
  uniform float uFade;
  uniform float uCollapse;
  uniform float uBlades;
  uniform float uDepth;
  uniform float uTunnelSpeed;
  uniform float uRuneGlow;
  uniform float uLineGlow;
  uniform float uHalo;
  uniform float uVoid;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;
  uniform vec3 uColorGold;
  uniform vec3 uColorCore;
  uniform vec3 uColorDeep;
  uniform vec3 uColorVoid;
  uniform vec3 uColorLacquer;
  varying vec2 vP;
  varying vec3 vView;
  varying float vViewZ;

  ${N}

  #define TAU 6.28318530718
  // pow() of a negative base is NaN on D3D; one NaN texel is a black frame once bloom has it.
  float sq(float x) { return x * x; }

  /** Signed distance to a regular n-gon of inradius r, turned by rot. < 0 inside. */
  float irisDist(vec2 p, float r, float n, float rot) {
    float seg = TAU / n;
    float a = atan(p.y, p.x) - rot;
    float k = mod(a + seg * 0.5, seg) - seg * 0.5;
    return length(p) * cos(k) - r;
  }

  /** The seams between the blades: each edge of the opening carried on past its corner. */
  float irisSeams(vec2 p, float r, float n, float rot, float w) {
    float seg = TAU / n;
    float corner = r * tan(seg * 0.5);
    float s = 0.0;
    for (int i = 0; i < 12; i++) {
      if (float(i) >= n) break;
      float a = rot + float(i) * seg;
      vec2 nrm = vec2(cos(a), sin(a));
      vec2 tng = vec2(-nrm.y, nrm.x);
      float off = abs(dot(p, nrm) - r);
      float past = dot(p, tng) - corner;
      s = max(s, (1.0 - smoothstep(w * 0.5, w, off)) * step(0.0, past));
    }
    return s;
  }

  /** One glyph, uv across the cell and up the band, both 0..1. */
  float glyph(float id, vec2 uv) {
    float h = hash11(id * 7.31 + uSeed * 13.0);
    float h2 = hash11(id * 3.17 + 5.0 + uSeed);
    float w = 0.1;
    float s = 0.0;
    s = max(s, (1.0 - smoothstep(w, w + 0.06, abs(uv.x - 0.5))) * step(0.3, h) * step(0.12, uv.y) * step(uv.y, 0.88));
    float bar = mix(0.3, 0.7, step(0.5, fract(h2 * 3.1)));
    s = max(s, (1.0 - smoothstep(w, w + 0.06, abs(uv.y - bar))) * step(0.18, uv.x) * step(uv.x, 0.82) * step(0.45, h2));
    float slant = h > 0.6 ? 1.0 : -1.0;
    float dd = abs((uv.x - 0.5) - (uv.y - 0.5) * slant * 0.6);
    s = max(s, (1.0 - smoothstep(w * 0.8, w * 0.8 + 0.06, dd)) * step(0.55, fract(h * 7.0)) * step(0.15, uv.y) * step(uv.y, 0.85));
    s = max(s, (1.0 - smoothstep(0.07, 0.12, length(uv - vec2(0.5, 0.86)))) * step(0.7, h2));
    return s;
  }

  vec2 rot2(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  void main() {
    float R = max(uRadius, 1e-3);
    // Collapsing: the whole figure is drawn in toward its centre.
    float scale = max(1.0 - uCollapse * 0.92, 0.04);
    vec2 p = vP / R / scale;
    float r = length(p);
    float a = atan(p.y, p.x);
    float aa = fwidth(r) * 1.25 + 1e-3;

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    /* ---- the iris and what is through it ---- */
    float open = clamp(uOpen, 0.0, 1.25);
    float rot = uSpin * 0.35 + (1.0 - min(open, 1.0)) * 1.5 + uSeed;
    float ap = open * 0.84;
    float d = irisDist(p, ap, uBlades, rot);
    float inside = (1.0 - smoothstep(-aa, aa, d)) * step(0.004, ap);
    float written = smoothstep(0.0, 0.01, uDraw);
    float disc = (1.0 - smoothstep(1.0 - aa, 1.0 + aa, r)) * smoothstep(0.25, 0.75, uDraw);

    if (inside > 0.0) {
      vec3 v = vView;
      float facing = max(abs(v.z), 0.08 * length(v.xy) + 1e-3);
      vec2 slope = v.xy / facing / R;
      vec3 tunnel = vec3(0.0);
      for (int k = 0; k < 6; k++) {
        float fk = float(k);
        float ph = fract(fk / 6.0 - uTime * uTunnelSpeed);
        float depth = ph * uDepth;
        vec2 q = p + slope * depth * R;
        float taper = 1.0 / (1.0 + depth * 0.8);
        float rr = length(q) / max(ap * taper, 1e-3);
        float ring = exp(-sq((rr - 0.93) * 18.0));
        float ang = atan(q.y, q.x);
        float g = step(0.42, hash11(floor((ang / TAU + uSeed + fk * 0.137) * 30.0) + fk * 17.0));
        float life = smoothstep(0.0, 0.18, ph) * (1.0 - smoothstep(0.72, 1.0, ph));
        // Dimmer and redder the deeper it is: the light is coming from the far end.
        vec3 tint = mix(uColorGold, uColorDeep, smoothstep(0.0, 0.45, ph));
        tunnel += tint * ring * (0.15 + 0.85 * g) * life * mix(1.0, 0.35, ph);
      }
      vec2 far = p + slope * uDepth * 1.15 * R;
      float core = exp(-dot(far, far) * 30.0 / max(ap * ap, 1e-3));
      float smoke = snoise(vec3(r * 2.4 - uTime * 1.3, a * 1.6, uSeed * 3.0)) * 0.5 + 0.5;
      vec3 voidCol = uColorVoid
        + tunnel * uRuneGlow
        + uColorDeep * (core * (2.2 + 4.0 * uFlare) + smoke * smoke * 0.18)
        + uColorCore * core * core * (1.2 + 3.0 * uFlare);
      col += voidCol * inside;
      alpha = max(alpha, inside * uVoid);
    }

    /* ---- the blades ---- */
    float blades = disc * (1.0 - inside);
    if (blades > 0.0) {
      float seg = TAU / uBlades;
      float idx = floor(mod(a - rot, TAU) / seg);
      float sheen = 0.5 + 0.5 * sin(idx * 2.3 + uSeed * 5.0);
      vec3 lacquer = uColorLacquer * (0.55 + 0.9 * sheen * (1.0 - r * 0.6));
      float seams = irisSeams(p, ap, uBlades, rot, 0.03 + aa);
      // A sheen along each blade's leading edge, catching the gold.
      float edgeLit = exp(-max(d, 0.0) * 9.0) * 0.6;
      col += (lacquer + uColorGold * (seams * 0.9 + edgeLit * 0.25) * uLineGlow * 0.5) * blades;
      alpha = max(alpha, blades * 0.97);
    }

    // The lip of the opening, lit, brighter as something comes through.
    float lip = exp(-sq(d / 0.025)) * disc * step(0.004, ap);
    col += uColorGold * lip * uLineGlow * (0.7 + 2.5 * uFlare);

    /* ---- the filigree ---- */
    float start = fract(uSeed * 0.37);
    float sweep = fract(a / TAU + 0.5 - start);
    float inscribed = 1.0 - smoothstep(uDraw - 0.004, uDraw, sweep);
    float stylus = exp(-sq((sweep - uDraw) * 45.0)) * step(0.002, uDraw) * step(uDraw, 0.995);

    float line1 = 1.0 - smoothstep(0.0, 0.016 + aa, abs(r - 1.04));
    float line2 = 1.0 - smoothstep(0.0, 0.012 + aa, abs(r - 1.33));
    float band = step(1.1, r) * step(r, 1.27);
    float ga = a / TAU + uSpin * 0.05;
    float cells = 26.0;
    float cid = floor(ga * cells);
    vec2 cuv = vec2(fract(ga * cells), (r - 1.1) / 0.17);
    float glyphs = glyph(cid, cuv) * band * step(0.1, cuv.x) * step(cuv.x, 0.9);

    vec2 s1 = rot2(p, uSpin * 0.21);
    vec2 s2 = rot2(p, -uSpin * 0.21 + 0.7854);
    float side = 1.36 * 0.7071;
    float sq1 = abs(max(abs(s1.x), abs(s1.y)) - side);
    float sq2 = abs(max(abs(s2.x), abs(s2.y)) - side);
    float star = ((1.0 - smoothstep(0.0, 0.011 + aa, sq1)) + (1.0 - smoothstep(0.0, 0.011 + aa, sq2))) * step(1.04, r);

    float filigree = (line1 + line2 * 0.8 + glyphs + star * 0.85) * inscribed;
    col += uColorGold * filigree * uLineGlow * (1.0 + uFlare);
    col += uColorCore * stylus * 4.0 * smoothstep(0.9, 1.04, r) * (1.0 - smoothstep(1.33, 1.42, r));

    // Gone before the edge of the quad, or the quad's corners show.
    float halo = exp(-sq((r - 1.18) * 2.6)) * uHalo * (0.35 + 1.5 * uFlare) * written
      * (1.0 - smoothstep(1.3, 1.58, r));
    col += uColorGold * halo * 0.3;
    // The scorched backing behind the filigree, so the gold reads against sky.
    alpha = max(alpha, smoothstep(1.4, 1.3, r) * step(1.0, r) * 0.35 * inscribed);

    /* ---- the spark that lights it, and the snap that puts it out ---- */
    float flare = exp(-r * r * 10.0) * 2.5
      + (exp(-abs(p.y) * 28.0 - abs(p.x) * 1.6)
      + exp(-abs(p.x) * 28.0 - abs(p.y) * 1.6)) * (1.0 - smoothstep(1.1, 1.55, max(abs(p.x), abs(p.y))));
    col += uColorCore * flare * uIgnite * 2.0;

    float fade = uFade * uShaderIntensity;
    col *= fade * uGlobalGlow;
    alpha *= uFade;
    if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function gn(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!0,side:2,toneMapped:!1,...fn,uniforms:F({uCentre:{value:new v},uAxisX:{value:new v(1,0,0)},uAxisY:{value:new v(0,1,0)},uNormal:{value:new v(0,0,1)},uQuad:{value:1},uRadius:{value:.4},uOpen:{value:0},uDraw:{value:0},uIgnite:{value:0},uFlare:{value:0},uSpin:{value:0},uSeed:{value:0},uFade:{value:1},uCollapse:{value:0},uBlades:{value:7},uDepth:{value:2},uTunnelSpeed:{value:.5},uRuneGlow:{value:1},uLineGlow:{value:2},uHalo:{value:.5},uVoid:{value:.97},uColorGold:{value:new _},uColorCore:{value:new _},uColorDeep:{value:new _},uColorVoid:{value:new _},uColorLacquer:{value:new _}}),vertexShader:mn,fragmentShader:hn});return e.userData.sync=t=>{let n=D.chains,r=e.uniforms;r.uCentre.value.copy(t.centre),r.uAxisX.value.copy(t.axisX),r.uAxisY.value.copy(t.axisY),r.uNormal.value.copy(t.normal),r.uRadius.value=t.radius,r.uQuad.value=t.radius*3.2,r.uOpen.value=t.open*n.irisOpen,r.uDraw.value=t.draw,r.uIgnite.value=t.ignite*n.igniteFlash,r.uFlare.value=t.flare,r.uSpin.value=t.spin,r.uSeed.value=t.seed,r.uFade.value=t.fade,r.uCollapse.value=t.collapse,r.uBlades.value=Math.max(3,Math.round(n.blades)),r.uDepth.value=n.tunnelDepth,r.uTunnelSpeed.value=n.tunnelSpeed*D.global.noiseSpeed,r.uRuneGlow.value=n.runeGlow,r.uLineGlow.value=n.lineGlow,r.uHalo.value=n.halo,r.uVoid.value=n.voidOpacity*D.global.opacity,r.uColorGold.value.copy(j(n.colorGold)),r.uColorCore.value.copy(j(n.colorCore)),r.uColorDeep.value.copy(j(n.colorDeep)),r.uColorVoid.value.copy(j(n.colorVoid)),r.uColorLacquer.value.copy(j(n.colorLacquer))},e}var _n=`
  uniform float uRadius;
  uniform float uStrength;
  uniform float uSwirl;
  uniform float uPulse;
  uniform float uShaderIntensity;
  uniform sampler2D uSceneDepth;
  uniform vec2 uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  varying vec2 vP;
  varying vec3 vView;
  varying float vViewZ;

  ${He}

  float sq(float x) { return x * x; }

  void main() {
    vec2 p = vP / max(uRadius, 1e-3);
    float r = length(p);
    float mask = (1.0 - smoothstep(1.2, 1.6, r)) * uStrength;
    float ringR = 0.9 + uPulse * 0.9;
    float ring = exp(-sq((r - ringR) * 5.0)) * (1.0 - uPulse) * step(0.001, uPulse);
    mask = max(mask, ring * uStrength * 1.5);
    if (mask < 0.004) discard;

    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, gl_FragCoord.xy / uResolution));
    float sceneZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    mask *= 1.0 - smoothstep(0.05, 0.2, sceneZ - vViewZ);
    if (mask < 0.004) discard;

    vec2 dir = r > 1e-4 ? p / r : vec2(0.0);
    vec2 tng = vec2(-dir.y, dir.x);
    float pull = -sin(clamp(r / 1.5, 0.0, 1.0) * 3.14159) * 0.7;
    vec2 offset = dir * (pull + ring * 1.2) + tng * uSwirl * exp(-r * 1.4);
    offset = clamp(offset, vec2(-1.0), vec2(1.0));
    gl_FragColor = vec4(offset * 0.5 + 0.5, mask * uShaderIntensity, mask);
  }
`;function vn(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:F({uCentre:{value:new v},uAxisX:{value:new v(1,0,0)},uAxisY:{value:new v(0,1,0)},uNormal:{value:new v(0,0,1)},uQuad:{value:1},uRadius:{value:.4},uStrength:{value:0},uSwirl:{value:.4},uPulse:{value:0}}),vertexShader:mn,fragmentShader:_n});return e.userData.sync=t=>{let n=D.chains,r=e.uniforms;r.uCentre.value.copy(t.centre),r.uAxisX.value.copy(t.axisX),r.uAxisY.value.copy(t.axisY),r.uNormal.value.copy(t.normal),r.uRadius.value=t.radius,r.uQuad.value=t.radius*4,r.uStrength.value=n.warpStrength*D.global.distortion*t.strength,r.uSwirl.value=n.warpSwirl,r.uPulse.value=t.pulse},e}var yn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bn=`
  uniform float uTime;
  uniform float uQuad;
  uniform float uRadius;
  uniform float uDraw;
  uniform float uGlow;
  uniform float uFlare;
  uniform float uSeed;
  uniform float uFade;
  uniform float uBlood;
  uniform float uBloodAmount;
  uniform vec2 uBloodCentre;
  uniform vec4 uSpokes[8];
  uniform vec3 uColorGold;
  uniform vec3 uColorCore;
  uniform vec3 uColorBlood;
  uniform vec3 uColorBloodDark;
  uniform vec3 uLightDir;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;
  varying vec2 vUv;

  ${N}

  #define TAU 6.28318530718
  float sq(float x) { return x * x; }

  void main() {
    vec2 m = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuad;
    vec2 p = m / max(uRadius, 1e-3);
    float r = length(p);
    float a = atan(p.y, p.x);
    float aa = fwidth(r) * 1.25 + 1e-3;

    /* ---- the seal ---- */
    float sweep = fract(a / TAU + 0.25 - uSeed);
    float inscribed = 1.0 - smoothstep(uDraw - 0.004, uDraw, sweep);
    float rings = (1.0 - smoothstep(0.0, 0.012 + aa, abs(r - 1.0)))
      + (1.0 - smoothstep(0.0, 0.008 + aa, abs(r - 0.9)))
      + 0.7 * (1.0 - smoothstep(0.0, 0.008 + aa, abs(r - 0.42)));
    float cells = 40.0;
    float ga = a / TAU + uTime * 0.01;
    float cid = floor(ga * cells);
    float cu = fract(ga * cells);
    float cv = (r - 0.915) / 0.07;
    float h = hash11(cid * 3.71 + uSeed * 9.0);
    float tick = step(0.0, cv) * step(cv, 1.0) * step(0.15, cu) * step(cu, 0.85)
      * max(step(0.4, h) * (1.0 - smoothstep(0.08, 0.14, abs(cu - 0.5))),
            step(0.75, h) * (1.0 - smoothstep(0.1, 0.18, abs(cv - 0.5))));
    float seal = (rings + tick) * inscribed;

    // A spoke to every portal: from the inner ring, out past the rim, fading.
    float spokes = 0.0;
    for (int i = 0; i < 8; i++) {
      vec4 s = uSpokes[i];
      if (s.z <= 0.0) continue;
      float along = dot(p, s.xy);
      float across = abs(p.x * s.y - p.y * s.x);
      float reach = 0.42 + uDraw * 1.3;
      float lit = (1.0 - smoothstep(0.006, 0.006 + aa, across)) * step(0.42, along) * (1.0 - smoothstep(reach - 0.1, reach, along));
      lit *= 1.0 - smoothstep(1.0, 1.75, along);
      spokes = max(spokes, lit * s.z);
    }

    float lines = seal + spokes;
    float pulse = uGlow * (0.7 + uFlare * 2.0);
    vec3 col = uColorGold * lines * pulse;
    float alpha = clamp(lines, 0.0, 1.0) * 0.55;
    // Scorched under the gold, a little beyond it.
    float burn = (1.0 - smoothstep(0.85, 1.12, r)) * 0.18 * smoothstep(0.0, 0.3, uDraw);
    alpha = max(alpha, burn);

    /* ---- the blood ---- */
    if (uBloodAmount > 0.001 && uBlood > 0.001) {
      vec2 b = (m - uBloodCentre) / uBlood;
      float n = fbm3(vec3(m * 1.8, uSeed * 4.0));
      float br = length(b) + n * 0.35;
      float pool = 1.0 - smoothstep(0.82, 0.98, br);
      // Spatter: a few drops thrown clear, thinning out fast past the rim.
      float spatter = step(0.74, snoise(vec3(m * 7.5, uSeed * 2.0 + 3.0)))
        * (1.0 - smoothstep(0.95, 1.45, br)) * step(0.9, br);
      float blood = max(pool, spatter) * uBloodAmount;
      // A wet surface: dark in the body, a lighter meniscus, a glint off the sun.
      vec3 bc = mix(uColorBloodDark, uColorBlood, smoothstep(1.0, 0.5, br) * 0.6 + n * 0.3);
      float meniscus = exp(-sq((br - 0.86) * 14.0)) * pool;
      vec3 nrm = normalize(vec3(dFdx(n) * 40.0, 1.0, dFdy(n) * 40.0));
      float glint = pow(max(dot(reflect(-uLightDir, nrm), vec3(0.0, 1.0, 0.0)), 0.0), 40.0) * pool;
      bc += uColorBlood * meniscus * 0.6 + vec3(glint * 0.35);
      col = mix(col, bc, blood);
      alpha = max(alpha, blood * 0.94);
    }

    col *= uFade * uShaderIntensity;
    col *= mix(1.0, uGlobalGlow, step(0.001, lines));
    alpha *= uFade;
    if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col * 1.0, alpha);
  }
`;function xn(){let e=new h({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,...fn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:F({uQuad:{value:6},uRadius:{value:2},uDraw:{value:0},uGlow:{value:1},uFlare:{value:0},uSeed:{value:0},uFade:{value:1},uBlood:{value:0},uBloodAmount:{value:0},uBloodCentre:{value:new ne},uSpokes:{value:Array.from({length:8},()=>new se)},uColorGold:{value:new _},uColorCore:{value:new _},uColorBlood:{value:new _},uColorBloodDark:{value:new _}}),vertexShader:yn,fragmentShader:bn});return e.userData.sync=t=>{let n=D.chains,r=e.uniforms;r.uQuad.value=t.quad,r.uRadius.value=t.radius,r.uDraw.value=t.draw,r.uGlow.value=t.glow*n.sealGlow,r.uFlare.value=t.flare,r.uSeed.value=t.seed,r.uFade.value=t.fade,r.uBlood.value=t.blood,r.uBloodAmount.value=t.bloodAmount,r.uBloodCentre.value.set(t.bloodX,t.bloodZ);for(let e=0;e<8;e++){let n=t.spokes[e];n?r.uSpokes.value[e].set(n.x,n.z,n.w,0):r.uSpokes.value[e].set(0,0,0,0)}r.uColorGold.value.copy(j(n.colorGold)),r.uColorCore.value.copy(j(n.colorCore)),r.uColorBlood.value.copy(j(n.colorBlood)),r.uColorBloodDark.value.copy(j(n.colorBloodDark))},e}var Sn=Math.PI*2,Cn=1800,wn=200,Tn=[{id:`waist`,region:null,from:`Hips`,to:`Spine1`,wrap:[.2,.95],pin:`Spine`,dir:[0,-1,0],reach:0,girth:.16,floor:!0,order:0},{id:`head`,region:`head`,from:`Head`,to:`HeadTop_End`,wrap:[.12,.55],pin:`HeadTop_End`,dir:[.12,1,-.3],reach:.78,girth:.105,order:1,tear:4,give:.6},{id:`armL`,region:`armL`,from:`LeftForeArm`,to:`LeftHand`,wrap:[.2,.92],pin:`LeftHand`,dir:[1,.55,.18],reach:.82,girth:.05,order:2,tear:0},{id:`armR`,region:`armR`,from:`RightForeArm`,to:`RightHand`,wrap:[.2,.92],pin:`RightHand`,dir:[-1,.55,.18],reach:.82,girth:.05,order:3,tear:1},{id:`legL`,region:`legL`,from:`LeftLeg`,to:`LeftFoot`,wrap:[.3,.88],pin:`LeftFoot`,ground:[1,.25],reach:.98,girth:.062,order:4,tear:2,give:.55},{id:`legR`,region:`legR`,from:`RightLeg`,to:`RightFoot`,wrap:[.3,.88],pin:`RightFoot`,ground:[-1,.25],reach:.98,girth:.062,order:5,tear:3,give:.55},{id:`chest`,region:null,from:`Spine1`,to:`Neck`,wrap:[.15,.8],pin:`Spine2`,dir:[.15,.5,-1],reach:.28,girth:.17,order:6,release:!0}],En=new v(0,1,0),Dn=new v,On=new v,kn=new v,B=new v,An=new v,V=new v,jn=new v,Mn=new v,Nn=new v,Pn=new v,Fn=new v,In=new v,Ln=new v,Rn=new v,zn=new E,Bn=new i,H={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function Vn(e,t){return t.crossVectors(e,Math.abs(e.y)<.9?En:Nn.set(1,0,0)),t.normalize()}function Hn(e,t,n,r,i,a){let o=1-r;return i.set(0,0,0).addScaledVector(e,o*o).addScaledVector(t,2*o*r).addScaledVector(n,r*r),a&&a.set(0,0,0).addScaledVector(e,-2*o).addScaledVector(t,2*(o-r)).addScaledVector(n,2*r),i}var Un=class{constructor(){this.points=Array.from({length:wn},()=>new v),this.dist=new Float32Array(wn),this.count=0,this._cursor=0}reset(){this.count=0,this._cursor=0}push(e){if(this.count>=wn)return;let t=this.count++;this.points[t].copy(e),this.dist[t]=t?this.dist[t-1]+e.distanceTo(this.points[t-1]):0}get length(){return this.count>1?this.dist[this.count-1]:0}sample(e,t,n){let r=this.count,i=this._cursor;for(;i<r-2&&this.dist[i+1]<e;)i++;this._cursor=i;let a=this.points[i],o=this.points[Math.min(r-1,i+1)],s=this.dist[Math.min(r-1,i+1)]-this.dist[i],c=s>1e-6?O((e-this.dist[i])/s):0;return t.lerpVectors(a,o,c),n.subVectors(o,a),n.lengthSq()<1e-12&&n.set(0,1,0),n.normalize()}},Wn=class{constructor(e){this.centre=new v,this.normal=new v(0,0,1),this.axisX=new v(1,0,0),this.axisY=new v(0,1,0),this.radius=.4,this.seed=0,this.flare=0,this.pulse=0,this.open=0,this.live=!1,this._state={centre:this.centre,axisX:this.axisX,axisY:this.axisY,normal:this.normal,radius:.4,open:0,draw:0,ignite:0,flare:0,spin:0,seed:0,fade:1,collapse:0,strength:0,pulse:0};let t=new w(1,1);this.material=gn(),this.mesh=new l(t,this.material),this.mesh.name=`ChainPortal`,this.mesh.layers.set(M.VFX),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.warpMaterial=vn(),this.warp=new l(t,this.warpMaterial),this.warp.layers.set(M.DISTORTION),this.warp.frustumCulled=!1,e.add(this.mesh,this.warp),this.hide()}hide(){this.mesh.visible=!1,this.warp.visible=!1,this.live=!1,this.open=0}place(e,t){this.centre.copy(e),this.normal.copy(t).normalize(),Vn(this.normal,this.axisX),this.axisY.crossVectors(this.normal,this.axisX).normalize()}},Gn=class extends Ve{constructor(e){super(`chains`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.7}get impactDuration(){return Math.max(this.endAt+.05,D.chains.showTime*D.global.lifetime)}get fadeDuration(){return Math.max(.05,D.chains.fadeTime)}get instanceCount(){return this.linkMesh.count}createShaders(){let e=un();this.glow=new C(new Float32Array(Cn),1).setUsage(me),this.seed=new C(new Float32Array(Cn),1).setUsage(me),e.setAttribute(`aGlow`,this.glow),e.setAttribute(`aSeed`,this.seed),this.linkMaterial=pn(),this.linkMesh=new x(e,this.linkMaterial,Cn),this.linkMesh.instanceMatrix.setUsage(me),this.linkMesh.name=`ChainLinks`,this.linkMesh.layers.set(M.WORLD),this.linkMesh.castShadow=!0,this.linkMesh.receiveShadow=!0,this.linkMesh.frustumCulled=!1,this.linkMesh.count=0,this.group.add(this.linkMesh);let t=dn();this.hookGlow=new C(new Float32Array(Tn.length),1).setUsage(me),this.hookSeed=new C(new Float32Array(Tn.length),1).setUsage(me),t.setAttribute(`aGlow`,this.hookGlow),t.setAttribute(`aSeed`,this.hookSeed),this.hookMaterial=pn({hook:!0}),this.hookMesh=new x(t,this.hookMaterial,Tn.length),this.hookMesh.instanceMatrix.setUsage(me),this.hookMesh.name=`ChainHooks`,this.hookMesh.layers.set(M.WORLD),this.hookMesh.castShadow=!0,this.hookMesh.frustumCulled=!1,this.hookMesh.count=0,this.group.add(this.hookMesh),this.portals=Tn.map(()=>new Wn(this.group));let n=new w(1,1);n.rotateX(-Math.PI/2),this.sealMaterial=xn(),this.seal=new l(n,this.sealMaterial),this.seal.name=`ChainSeal`,this.seal.layers.set(M.VFX),this.seal.renderOrder=5,this.seal.frustumCulled=!1,this.seal.visible=!1,this.group.add(this.seal),this._sealState={quad:6,radius:2,draw:0,glow:1,flare:0,seed:0,fade:1,blood:0,bloodAmount:0,bloodX:0,bloodZ:0,spokes:Tn.map(()=>({x:0,z:0,w:0}))},this.chains=Tn.map((e,t)=>({spec:e,portal:this.portals[t],path:new Un,jitter:new v,curl:new v,spread:0,seed:0,phase:0,openAt:0,fireAt:0,hitAt:0,tearAt:1/0,releaseAt:1/0,homeAt:1/0,closeAt:1/0,hit:!1,caught:!1,torn:!1,released:!1,home:!1,coilFlip:!1,coilTheta:0,tearFrom:new v,releaseFrom:new v,tip:new v,tipDir:new v(0,1,0),coilStart:new v,hold:new v,length:0,lastLength:0,coilLength:0,tension:0,heat:0,flash:0,wrap:0,visible:!1})),this.target=new v,this.hang=new v,this.hangFrom=new v,this.hangNow=new v,this.left=new v(1,0,0),this.fwd=new v(0,0,1),this.victim=null,this.taken=!1,this.victimDone=!1,this.fieldAge=0,this.firstHit=1/0,this.tearStart=1/0,this.lastTear=1/0,this.dragAt=1/0,this.endAt=0,this.haul=0,this.jerk=0,this.jerkAt=-1,this.firstBlood=1/0,this.portalLight=null,this._targets=[],this._joint=new v,this._jointB=new v,this._jointQ=new E,this._sealSeed=0,this._embers=new L(20),this._smoke=new L(6),this._sparks=new L(30),this._travel=new L(60),this._drips=new L(40)}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`chainSpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.embers=e.get(`chainEmber`,{capacity:600,shape:I.SOFT,additive:!0,curl:!0,softFade:.2}),this.blood=e.get(`chainBlood`,{capacity:1200,shape:I.DROPLET,additive:!1,stretch:!0,softFade:.1}),this.gore=e.get(`chainGore`,{capacity:160,shape:I.CHIP,additive:!1,lit:!0,softFade:.05}),this.smoke=e.get(`chainSmoke`,{capacity:320,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.glints=e.get(`chainGlint`,{capacity:120,shape:I.GLINT,additive:!0})}onSpawn(){this.fieldAge=0,this.victim=null,this.taken=!1,this.victimDone=!1,this.firstHit=1/0,this.endAt=0,this.haul=0,this.jerk=0,this.jerkAt=-1,this.firstBlood=1/0;for(let e of this.chains)this._resetChain(e);for(let e of this.portals)e.hide();this.linkMesh.count=0,this.hookMesh.count=0,this.seal.visible=!1;for(let e of[this._embers,this._smoke,this._sparks,this._travel,this._drips])e.reset()}_resetChain(e){e.hit=!1,e.caught=!1,e.torn=!1,e.released=!1,e.home=!1,e.visible=!1,e.length=0,e.lastLength=0,e.flash=0,e.wrap=0,e.tension=0,e.heat=0}onDestroy(){this._letGo(),this.ctx.lights.release(this.portalLight),this.portalLight=null;for(let e of this.portals)e.hide();this.linkMesh.count=0,this.hookMesh.count=0,this.seal.visible=!1}_letGo(){let e=this.victim;if(e&&this.taken&&!this.victimDone){e.unpin();for(let t of this.chains)t.spec.region&&e.clip(t.spec.region,null);e.clip(null,null),e.release()}this.victim=null,this.taken=!1}onTravel(e){let t=this._travel.tick(e,60*D.global.particleCount);for(let e=0;e<t;e++)H.position.copy(this.position).setY(.06),H.direction.copy(this.direction).negate().setY(.6).normalize(),H.radius=.12,H.speed=3,H.speedVariance=.5,H.spread=.5,H.size=.035,H.sizeVariance=.5,H.life=.35,H.lifeVariance=.4,H.spin=0,H.tint=null,H.time=P.uTime.value,this.sparks.emit(1,H);this._dress(this.config)}onImpact(){let e=this.config;this.fieldAge=0,this.pointAt(1,this.target),this.victim=null;let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z));let n=this.victim?this.victim.facing:Math.atan2(-this.direction.x,-this.direction.z);this.fwd.set(Math.sin(n),0,Math.cos(n)),this.left.set(Math.cos(n),0,-Math.sin(n));for(let e of this.chains)this._resetChain(e),e.jitter.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2),e.curl.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),e.spread=Math.random(),e.seed=Math.random()*10,e.phase=Math.random()*Sn,e.portal.seed=Math.random()*10,e.portal.flare=0,e.portal.pulse=0,e.portal.live=!0;this._sealSeed=Math.random(),this.seal.visible=!0,this.hangFrom.copy(this.target).setY(1),this.hangNow.copy(this.hangFrom),this.portalLight||=this.ctx.lights.acquire(),this._plan(e),this.position.copy(this.hang)}_plan(e){this.hang.set(this.target.x,e.hangHeight,this.target.z);for(let t of this.chains){let n=t.spec,r=t.portal;if(n.floor)V.set(this.target.x,.03,this.target.z),r.place(V,En),r.radius=e.floorPortalRadius;else if(n.ground){let i=e.groundSpan*(1+t.spread*.25);V.copy(this.target).addScaledVector(this.left,n.ground[0]*i+t.jitter.x*e.portalJitter).addScaledVector(this.fwd,n.ground[1]*i+t.jitter.z*e.portalJitter),V.y=.03,r.place(V,En),r.radius=e.portalRadius*1.1}else{B.set(0,0,0).addScaledVector(this.left,n.dir[0]).addScaledVector(En,n.dir[1]).addScaledVector(this.fwd,n.dir[2]).normalize().addScaledVector(t.jitter,e.portalJitter).normalize();let i=e.portalDistance+t.spread*e.portalSpread;V.copy(this.hang).addScaledVector(B,i),V.y=Math.max(V.y,e.portalMinHeight+e.portalRadius),Mn.copy(this.hang).addScaledVector(B,n.reach*e.reach).sub(V).normalize(),r.place(V,Mn),r.radius=e.portalRadius}t.openAt=n.order*e.portalStagger,t.fireAt=e.fireDelay+n.order*e.fireStagger,t.hitAt=t.fireAt+Math.max(.03,e.flightTime)}let t=Math.max(1,Math.round(e.ratchets));this.tearStart=e.strainStart+t*e.ratchetPeriod;let n=this.tearStart;for(let t of this.chains){let r=t.spec;t.tearAt=1/0,t.released||(t.releaseAt=1/0),r.tear!==void 0&&!(t.released&&!t.torn)&&(t.tearAt=this.tearStart+r.tear*e.tearStagger,n=Math.max(n,t.tearAt)),r.release&&!t.released&&(t.releaseAt=this.tearStart+2.5*e.tearStagger)}if(this.lastTear=n,this.dragAt=n+e.dragDelay,!this.taken&&this.firstHit<1/0){for(let t of this.chains)t.torn||(t.tearAt=1/0,t.released||(t.releaseAt=Math.min(t.releaseAt,e.strainStart)));this.dragAt=1/0}let r=.3,i=0;for(let t of this.chains){let n=t.spec,a;a=n.floor?this.dragAt<1/0?this.dragAt+e.dragTime:t.releaseAt+r:t.tearAt<1/0&&!t.released?t.tearAt+e.recoilTime:t.releaseAt+r,Number.isFinite(a)||(a=this.tearStart+r),t.homeAt=a,t.closeAt=a+e.closeDelay,i=Math.max(i,t.closeAt+e.closeTime)}this.endAt=i}_hangPoint(e,t,n){if(this.firstHit===1/0)return n.copy(this.hangFrom);let r=A.inOutCubic(O((t-this.firstHit)/Math.max(.05,e.liftTime)));return n.lerpVectors(this.hangFrom,this.hang,r)}_haulLevel(e,t){let n=Math.max(1,Math.round(e.ratchets)),r=0,i=0;for(let a=0;a<n;a++){let o=(t-(e.strainStart+a*e.ratchetPeriod))/Math.max(.01,e.ratchetSnap);o<=0||(r+=A.outBack(Math.min(1,o)),o<6&&(i=Math.max(i,Math.exp(-o*.9)*(.6+.4*(a+1)/n))))}let a=O((t-e.strainStart)/Math.max(.05,n*e.ratchetPeriod))*.12;return this.jerk=i,O(r/n*.9+a)}onFade(e,t){let n=this.config;this.fieldAge+=e;let r=this.fieldAge,i=t>1?O(t-1):0;this._plan(n),this.haul=this._haulLevel(n,r),this._hangPoint(n,r,this.hangNow),this._throw(n,r),this._hold(e,n,r),this._portalFrame(e,n,r),this._ambient(e,n,r),this._sealFrame(e,n,r,i),this._lights(e,n),this._dress(n),this.position.copy(this.hangNow),this.dragAt<1/0&&r>this.dragAt&&(this.position.y=Math.max(.6,this.hangNow.y-(r-this.dragAt)*2))}_updateLight(e,t){let n=this.position,r=Dn.copy(n);this.phase!==`travel`&&n.set(this.target.x,.45,this.target.z),super._updateLight(e,t),n.copy(r)}_throw(e,t){for(let n of this.chains){if(n.hit||t<n.hitAt)continue;n.hit=!0;let r=this.victim;r&&!this.taken&&this.firstHit===1/0&&(r.alive?(r.kill(this.direction.x,this.direction.z,e.kick),this.taken=!0):r.state===`dead`&&!r.sliced?this.taken=!0:this.victim=null),this.firstHit===1/0&&(this.firstHit=t,(!this.taken||!this.victim.bodyPoint(this.hangFrom))&&this.hangFrom.copy(this.target).setY(1)),this.taken&&this._measureCoil(n),this._hitFx(n,e)}}_measureCoil(e){let t=this.victim,n=e.spec;if(!t?.joint(n.from,Dn)||!t.joint(n.to,On)||!t.jointQuaternion(n.from,this._jointQ))return;let r=e.portal.centre;An.subVectors(On,Dn);let i=kn.copy(Dn).addScaledVector(An,n.wrap[0]).distanceToSquared(r);e.coilFlip=kn.copy(Dn).addScaledVector(An,n.wrap[1]).distanceToSquared(r)<i,this._coilAxes(An,this._jointQ,In,Ln),B.subVectors(r,Dn),e.coilTheta=Math.atan2(B.dot(Ln),B.dot(In))}_coilAxes(e,t,n,r){Mn.copy(e).normalize(),n.set(1,0,0).applyQuaternion(t),n.addScaledVector(Mn,-n.dot(Mn)),n.lengthSq()<1e-6&&(n.set(0,0,1).applyQuaternion(t),n.addScaledVector(Mn,-n.dot(Mn))),n.normalize(),r.crossVectors(Mn,n).normalize()}_coilPoint(e,t,n,r){let i=this.victim,a=e.spec;if(!i||!i.joint(a.from,this._joint)||!i.joint(a.to,this._jointB)||!i.jointQuaternion(a.from,this._jointQ))return!1;An.subVectors(this._jointB,this._joint),this._coilAxes(An,this._jointQ,In,Ln);let o=(a.wrap[0]+a.wrap[1])*.5,s=(a.wrap[1]-a.wrap[0])*.5*n.wrapReach,c=e.coilFlip?o+s:o-s,l=c+((e.coilFlip?o-s:o+s)-c)*t,u=e.coilTheta+t*n.wrapTurns*Sn,d=a.girth*n.wrapRadius+n.linkLength*.16*n.linkThickness;return r.copy(this._joint).addScaledVector(An,l),r.addScaledVector(In,Math.cos(u)*d).addScaledVector(Ln,Math.sin(u)*d),!0}_hitFx(e,t){let n=D.global,r=P.uTime.value;this.taken?this._coilPoint(e,0,t,V):V.copy(this.hang).addScaledVector(B.subVectors(e.portal.centre,this.hang).normalize(),.35),e.flash=1,e.portal.flare=Math.max(e.portal.flare,.8),H.position.copy(V),H.direction.subVectors(V,e.portal.centre).normalize(),H.radius=.05,H.speed=5,H.speedVariance=.6,H.spread=.9,H.size=.03,H.sizeVariance=.5,H.life=.4,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=r,this.sparks.emit(Math.round(26*n.particleCount),H),H.speed=0,H.spread=0,H.size=.55,H.life=.14,H.spin=3,this.glints.emit(1,H),this.lightBoost=Math.max(this.lightBoost,6*n.explosionIntensity),this.ctx.shake.add(.05*n.explosionIntensity*n.cameraShake,3,26)}_hold(e,t,n){let r=this.victim;if(!r||!this.taken||this.victimDone)return;if(r.alive||r.state===`gone`||r.state===`frozen`){this.victim=null,this.taken=!1;for(let e of this.chains)!e.released&&!e.torn&&(e.released=!0,e.releaseAt=n,e.releaseFrom.copy(e.tip));return}r.hold();let i=this.haul,a=this.hangNow;for(let e of this.chains){let o=e.spec;if(!e.hit)continue;let s=e.portal.centre,c=k(0,1,(n-e.hitAt-t.wrapTime*.5)/Math.max(.01,t.catchTime));if(o.region&&!e.torn&&n>=e.tearAt&&(r.joint(o.pin,e.tearFrom),r.tear(o.region,t.tear)?(e.torn=!0,r.clip(o.region,e.portal.normal,s),o.ground&&r.sink(t.recoilDepth+2),this._tearFx(e,t)):(e.released=!0,e.releaseAt=n,e.releaseFrom.copy(e.tip))),o.release&&!e.released&&n>=e.releaseAt&&(e.released=!0,e.releaseFrom.copy(e.tip),r.unpin(o.pin),e.portal.flare=Math.max(e.portal.flare,.6)),e.released)continue;if(e.torn){let i=O((n-e.tearAt)/Math.max(.05,t.recoilTime));V.lerpVectors(e.tearFrom,s,A.inCubic(Math.min(1,i*1.25))),i>.8&&V.addScaledVector(e.portal.normal,-t.recoilDepth*(i-.8)/.2),r.pin(o.pin,V,.5);continue}if(o.floor){if(this.dragAt<1/0&&n>=this.dragAt){let e=A.inCubic(O((n-this.dragAt)/Math.max(.05,t.dragTime)));V.copy(a).lerp(s,Math.min(1,e*1.15)),V.y-=Math.max(0,e*1.15-1)*2+e*1.2,r.pin(o.pin,V,.4),r.sink(4),r.clip(null,En,s)}else r.pin(o.pin,a,t.waistGrip*c);continue}B.subVectors(s,a).normalize();let l=o.reach*t.reach*(1+t.reachGain*i);e.hold.copy(a).addScaledVector(B,l),r.pin(o.pin,e.hold,t.grip*c),o.region&&(r.strain(o.region,i*t.seamStrain,t.tear),r.loosen(o.region,i*t.stretch*(o.give??1)))}this.dragAt<1/0&&n>this.dragAt+t.dragTime+.1&&(r.consume(1),r.unpin(),this.victimDone=!0),i>0&&n<this.tearStart&&this.ctx.shake.rumble?.(t.strainRumble*i*D.global.cameraShake,e),this.jerk>.55&&n-this.jerkAt>t.ratchetPeriod*.6&&n<this.tearStart&&(this.jerkAt=n,this._ratchetFx(t))}_ratchetFx(e){let t=D.global,n=P.uTime.value;for(let e of this.chains)!e.hit||e.released||e.torn||(e.portal.flare=Math.max(e.portal.flare,1),e.portal.pulse=.001,e.flash=Math.max(e.flash,.7),H.position.copy(e.coilStart),H.direction.subVectors(e.portal.centre,e.coilStart).normalize().negate(),H.radius=.06,H.speed=3.5,H.speedVariance=.6,H.spread=1,H.size=.025,H.sizeVariance=.5,H.life=.35,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=n,this.sparks.emit(Math.round(10*t.particleCount),H));this._sealState.flare=1,this.lightBoost=Math.max(this.lightBoost,e.ratchetLight*t.explosionIntensity),this.ctx.shake.add(e.jerkShake*t.explosionIntensity*t.cameraShake,4,30)}_tearFx(e,t){let n=D.global,r=P.uTime.value,i=this.victim?.joint(Kn[e.spec.region],V)??e.tearFrom;B.subVectors(e.tearFrom,i).normalize(),this.firstBlood===1/0&&(this.firstBlood=this.fieldAge,this._sealState.bloodX=0,this._sealState.bloodZ=0);for(let e of[1,-.6])H.position.copy(i),H.direction.copy(B).multiplyScalar(e).addScaledVector(En,.35).normalize(),H.radius=.06,H.speed=t.bloodSpeed*Math.abs(e),H.speedVariance=.6,H.spread=.55,H.size=.03,H.sizeVariance=.7,H.life=1.1,H.lifeVariance=.4,H.spin=0,H.tint=null,H.time=r,this.blood.emit(Math.round(t.bloodCount*.5*n.particleCount),H);H.position.copy(i),H.direction.copy(B),H.speed=t.bloodSpeed*.7,H.spread=.9,H.size=.045,H.sizeVariance=.6,H.life=1.4,H.spin=9,this.gore.emit(Math.round(t.goreCount*n.particleCount),H),H.speed=4,H.spread=1,H.size=.05,H.life=.9,H.spin=0,this.embers.emit(Math.round(t.emberCount*n.particleCount),H),H.speed=7,H.size=.03,H.life=.45,this.sparks.emit(Math.round(t.emberCount*.6*n.particleCount),H),H.speed=.8,H.spread=.8,H.size=.45,H.sizeVariance=.4,H.life=1.3,H.spin=1.2,this.smoke.emit(Math.round(t.mistCount*n.particleCount),H),H.speed=0,H.spread=0,H.size=1.2,H.life=.12,H.spin=3,this.glints.emit(1,H);let a=e.spec;(a.tear===0||a.tear===4)&&(V.set(this.hang.x,0,this.hang.z),this.ctx.decals.spawn(R.SHOCKWAVE,V,{radius:a.tear===4?4:3,life:.5,intensity:.45,width:.035,colorA:j(t.colorGold),colorB:j(t.colorDeep)})),e.flash=1.6,e.portal.flare=1.4,e.portal.pulse=.001,this._sealState.flare=1.2,this.lightBoost=Math.max(this.lightBoost,t.tearLight*n.explosionIntensity),this.ctx.shake.add(t.tearShake*n.explosionIntensity*n.cameraShake,3,24),t.tearFlash>0&&this.ctx.flash.trigger(j(t.colorDeep),t.tearFlash*n.explosionIntensity)}_portalFrame(e,t,n){for(let r of this.chains){let i=r.portal,a=i._state,o=n-r.openAt;if(o<0||!i.live){i.mesh.visible=!1,i.warp.visible=!1,i.open=0;continue}let s=Math.max(.05,t.portalOpen),c=Math.max(.05,t.closeTime),l=O(o/(s*.6)),u=A.outBack(O((o-s*.35)/(s*.65))),d=n-r.closeAt,f=O(d/(c*.45)),p=A.inCubic(O((d-c*.3)/(c*.7)));u*=1-A.inQuad(f);let m=Math.exp(-o*16)+(d>0?Math.exp(-Math.max(0,d-c*.8)*18)*k(c*.5,c*.85,d):0);if(d>c){i.live&&this._closeFx(i,t),i.hide();continue}i.open=u,i.flare=Math.max(0,i.flare-e*4.5),i.pulse>0&&(i.pulse=i.pulse>=1?0:Math.min(1,i.pulse+e/.45)),a.radius=i.radius,a.open=u,a.draw=l,a.ignite=m,a.flare=i.flare,a.spin=n*t.portalSpin+i.seed,a.seed=i.seed,a.fade=1-p*p,a.collapse=p,a.strength=Math.max(u,i.flare*.5),a.pulse=i.pulse,i.material.userData.sync(a),i.mesh.visible=!0,i.warp.visible=t.warpStrength>0&&a.strength>.01,i.warp.visible&&i.warpMaterial.userData.sync(a),o<e*1.5&&o>=0&&this._igniteFx(i)}}_igniteFx(e){H.position.copy(e.centre),H.direction.copy(e.normal),H.radius=0,H.speed=0,H.spread=0,H.size=.9,H.sizeVariance=.2,H.life=.16,H.lifeVariance=.2,H.spin=4,H.tint=null,H.time=P.uTime.value,this.glints.emit(1,H)}_closeFx(e,t){let n=D.global;H.position.copy(e.centre),H.direction.copy(e.normal),H.radius=e.radius*.6,H.speed=2.2,H.speedVariance=.6,H.spread=1,H.size=.035,H.sizeVariance=.5,H.life=.6,H.lifeVariance=.4,H.spin=0,H.tint=null,H.time=P.uTime.value,this.embers.emit(Math.round(18*n.particleCount),H),H.radius=0,H.speed=0,H.spread=0,H.size=.7,H.life=.12,H.spin=3,this.glints.emit(1,H),this.lightBoost=Math.max(this.lightBoost,4*n.explosionIntensity)}_ambient(e,t,n){let r=D.global,i=P.uTime.value,a=0;for(let e of this.portals)e.open>.2&&a++;if(!a)return;let o=this._embers.tick(e,t.emberRate*a*r.particleCount),s=this._smoke.tick(e,t.smokeRate*a*r.particleCount),c=0;for(let e of this.portals){if(e.open<=.2)continue;let t=e=>Math.floor(e/a)+ +(c<e%a),n=t(o);for(let t=0;t<n;t++){let t=Math.random()*Sn,n=e.radius*(.9+Math.random()*.4);H.position.copy(e.centre).addScaledVector(e.axisX,Math.cos(t)*n).addScaledVector(e.axisY,Math.sin(t)*n),H.direction.copy(e.normal).addScaledVector(En,.6).normalize(),H.radius=.02,H.speed=.5,H.speedVariance=.6,H.spread=.6,H.size=.022,H.sizeVariance=.5,H.life=1.1,H.lifeVariance=.4,H.spin=0,H.tint=null,H.time=i,this.embers.emit(1,H)}let r=t(s);for(let t=0;t<r;t++)H.position.copy(e.centre).addScaledVector(e.normal,.05),H.direction.copy(e.normal).addScaledVector(En,.3).normalize(),H.radius=e.radius*.5,H.speed=.35,H.speedVariance=.5,H.spread=.4,H.size=e.radius*.9,H.sizeVariance=.4,H.life=1.4,H.lifeVariance=.3,H.spin=.8,this.smoke.emit(1,H);c++}let l=this._drips.tick(e,40*r.particleCount);if(l&&this.victim)for(let e of this.chains)!e.torn||n>e.tearAt+t.recoilTime||this.victim.joint(Kn[e.spec.region],V)&&(H.position.copy(V),H.direction.set(0,-1,0),H.radius=.05,H.speed=.8,H.speedVariance=.5,H.spread=.5,H.size=.025,H.sizeVariance=.5,H.life=.8,H.lifeVariance=.3,H.spin=0,H.tint=null,H.time=i,this.blood.emit(Math.max(1,Math.round(l/3)),H))}_sealFrame(e,t,n,r){let i=this._sealState,a=Math.max(.3,t.sealRadius);i.radius=a,i.quad=a*2*1.9,i.draw=O(n/Math.max(.05,t.sealDraw)),i.flare=Math.max(0,i.flare-e*3),i.glow=(1-k(this.endAt-.6,this.endAt,n))*(.6+.4*this.haul),i.seed=this._sealSeed,i.fade=1-r;let o=this.firstBlood<1/0?O((n-this.firstBlood)/Math.max(.05,t.bloodGrow)):0;i.blood=t.bloodPool*Math.sqrt(o),i.bloodAmount=+(o>0);for(let e=0;e<this.chains.length;e++){let t=this.chains[e],r=i.spokes[e];if(t.spec.floor){r.w=0;continue}B.subVectors(t.portal.centre,this.hang).setY(0);let a=B.length();if(a<.001){r.w=0;continue}r.x=B.x/a,r.z=B.z/a,r.w=k(t.openAt,t.openAt+.2,n)*(t.home?.4:1)}this.seal.position.set(this.target.x,.012,this.target.z),this.seal.scale.set(i.quad,1,i.quad),this.sealMaterial.userData.sync(i),this.seal.visible=i.fade>.001}_lights(e,t){let n=D.global;if(!this.portalLight)return;let r=null,i=0;for(let e of this.portals){if(!e.mesh.visible)continue;let t=e.open*.4+e.flare;t>i&&(i=t,r=e)}if(!r){this.ctx.lights.set(this.portalLight,this.hang,j(t.colorGold),0,t.portalLightRadius,e);return}V.copy(r.centre).addScaledVector(r.normal,.3),this.ctx.lights.set(this.portalLight,V,j(t.colorGold),t.portalLight*i*n.lightIntensity,t.portalLightRadius*n.lightRadius,e)}lightShimmer(){return .85+.15*Math.sin(this.age*23)*Math.sin(this.age*7.1)}lateUpdate(e){if(this.phase===`idle`||this.phase===`done`)return;let t=this.config,n=this.fieldAge;this.linkMaterial.userData.sync(),this.hookMaterial.userData.sync();let r=0,i=0;if(this.phase===`impact`)for(let a of this.chains){if(!this._buildPath(a,t,n)){a.visible=!1;continue}a.visible=!0;let o=e>0?(a.length-a.lastLength)/e:0;a.lastLength=a.length,r=this._layLinks(a,t,n,r),i=this._layHook(a,t,i),this._grind(a,t,e,o),a.flash=Math.max(0,a.flash-e*2.5)}this.linkMesh.count=r,this.linkMesh.visible=r>0,this.linkMesh.instanceMatrix.needsUpdate=!0,this.glow.needsUpdate=!0,this.seed.needsUpdate=!0,this.hookMesh.count=i,this.hookMesh.visible=i>0,this.hookMesh.instanceMatrix.needsUpdate=!0,this.hookGlow.needsUpdate=!0,this.hookSeed.needsUpdate=!0}_buildPath(e,t,n){let r=e.path;if(r.reset(),n<e.fireAt||n>e.homeAt+.05)return!1;let i=e.portal.centre,a=this.taken&&this.victim;if(n<e.hitAt){let a=O((n-e.fireAt)/Math.max(.03,e.hitAt-e.fireAt)),o=1-(1-a)**1.6;this._attachPoint(e,t,kn)||kn.copy(this.hang).addScaledVector(B.subVectors(i,this.hang).normalize(),.35),On.lerpVectors(i,kn,.5).addScaledVector(e.curl,t.curl*(1-a*.6)),B.subVectors(kn,i).normalize(),Vn(B,Nn),Pn.crossVectors(B,Nn).normalize();for(let s=0;s<=28;s++){let c=o*(1-s/28);Hn(i,On,kn,c,V,null);let l=c/Math.max(o,.001),u=t.whip*(1-a)*Math.sin(Math.PI*l)*Math.sin(Sn*(t.whipWaves*l-n*7)+e.phase);V.addScaledVector(Nn,u).addScaledVector(Pn,u*.5*Math.cos(e.phase)),s===0&&(e.tip.copy(V),Hn(i,On,kn,c,jn,e.tipDir),e.tipDir.normalize()),r.push(V)}return e.wrap=0,e.coilLength=0,e.coilStart.copy(kn),e.tension=0,e.length=r.length,r.count>1}if(!a&&!e.released&&n<e.releaseAt){kn.copy(this.hang).addScaledVector(B.subVectors(i,this.hang).normalize(),.3),B.subVectors(i,kn);let a=B.length();B.normalize(),Vn(B,Nn);let o=t.vibration;for(let i=0;i<=20;i++){let s=i/20;V.copy(kn).addScaledVector(B,a*s),V.addScaledVector(Nn,o*Math.sin(Math.PI*s)*Math.sin(n*t.vibrationFreq*Sn+e.phase)),i===0&&e.tip.copy(V),r.push(V)}return e.tipDir.copy(B).negate(),e.wrap=0,e.coilLength=0,e.tension=.4,e.length=r.length,r.count>1}if(e.released||!a){e.released||(e.released=!0,e.releaseAt=n,e.releaseFrom.copy(e.tip));let a=O((n-e.releaseAt)/Math.max(.05,e.homeAt-e.releaseAt));kn.lerpVectors(e.releaseFrom,i,A.inQuad(a)),B.subVectors(kn,i);let o=B.length();if(o<.02)return!1;B.normalize(),Vn(B,Nn);for(let s=0;s<=20;s++){let c=1-s/20;V.copy(i).addScaledVector(B,o*c);let l=t.whip*.6*Math.sin(Math.PI*c)*Math.sin(Sn*(1.5*c-n*9)+e.phase)*(1-a);V.addScaledVector(Nn,l),V.y-=t.sag*o*4*c*(1-c)*(1-a),s===0&&e.tip.copy(V),r.push(V)}return e.tipDir.copy(B),e.wrap=0,e.coilLength=0,e.tension=0,e.length=r.length,r.count>1}let o=A.outCubic(O((n-e.hitAt)/Math.max(.02,t.wrapTime)));e.wrap=o;let s=Math.max(.25,t.wrapTurns*o),c=Math.min(120,Math.ceil(s*18)+2),l=!0;for(let n=0;n<=c;n++){let i=o*(1-n/c);if(!this._coilPoint(e,i,t,V)){l=!1;break}n===0&&e.tip.copy(V),n===1&&e.tipDir.subVectors(e.tip,V).normalize(),r.push(V)}if(!l)return!1;e.coilStart.copy(r.points[r.count-1]),e.coilLength=r.length;let u=e.coilStart;B.subVectors(i,u);let d=B.length();B.normalize(),Vn(B,Nn),Pn.crossVectors(B,Nn).normalize();let f=k(0,1,(n-e.hitAt)/Math.max(.02,t.wrapTime+t.catchTime)),p=e.torn?0:1-f,m=e.torn?.5:f*(.35+.65*this.haul);e.tension=m;let h=t.vibration*m,g=n*t.vibrationFreq*Sn,_=n-this.jerkAt;for(let n=1;n<=22;n++){let i=n/22;V.copy(u).addScaledVector(B,d*i);let a=Math.sin(Math.PI*i);if(V.addScaledVector(Nn,h*a*Math.sin(g+e.phase+i*3)),V.addScaledVector(Pn,h*.7*Math.sin(Sn*i)*Math.cos(g*1.31+e.phase)),this.jerkAt>=0&&_<.5&&!e.torn){let n=1-_*3.2,r=Math.exp(-(((i-n)*6)**2))*(1-_*2);V.addScaledVector(Nn,t.jerkWave*r*Math.sin(e.phase+1.7)),V.addScaledVector(Pn,t.jerkWave*r*.6)}V.y-=t.sag*d*4*i*(1-i)*p,r.push(V)}return e.length=r.length,r.count>1}_attachPoint(e,t,n){return this.victim?(e.hit||this._measureCoil(e),this._coilPoint(e,0,t,n)):!1}_layLinks(e,t,n,r){let i=e.path,a=i.length,o=Math.max(.02,t.linkLength),s=o*.74,c=t.linkThickness,l=e.portal.centre,u=e.portal.normal,d=e.coilLength,f=n<this.tearStart?this.haul:0,p=e.torn?Math.exp(-(n-e.tearAt)*3)*1.6:0,m=n-this.jerkAt;i._cursor=0;let h=!0,g=0;for(let t=s*.5;t<a&&r<Cn;t+=s,g++){if(i.sample(t,V,jn),h?(Vn(jn,Mn),h=!1):(Mn.addScaledVector(jn,-Mn.dot(jn)),Mn.lengthSq()<1e-8&&Vn(jn,Mn),Mn.normalize()),Rn.subVectors(V,l).dot(u)<-.01)continue;Fn.copy(Mn),g&1&&Fn.crossVectors(jn,Mn),Nn.crossVectors(jn,Fn).normalize(),Bn.makeBasis(Nn,jn,Fn),zn.setFromRotationMatrix(Bn),Rn.set(o*c,o,o*c),Bn.compose(V,zn,Rn),this.linkMesh.setMatrixAt(r,Bn);let s=a-t,_=f*.85*a,v=.1+e.flash*.9*Math.exp(-t*1.2);if(v+=f*1.05*(1-k(_-.5,_+.3,s)),t<d&&(v+=.2*e.wrap+f*.55),n<e.hitAt+.15&&(v+=1.6*Math.exp(-t*2.5)),this.jerkAt>=0&&m<.5&&!e.torn){let e=m*3.2*a;v+=1.4*Math.exp(-(((s-e)*2.2)**2))*(1-m*2)}v+=p,this.glow.array[r]=v,this.seed.array[r]=(g*.618+e.seed)%10,r++}return r}_layHook(e,t,n){let r=e.portal.centre;if(Rn.subVectors(e.tip,r).dot(e.portal.normal)<-.01)return n;Pn.copy(e.tipDir),Pn.lengthSq()<1e-6&&Pn.set(0,1,0),Pn.normalize(),Vn(Pn,Fn),Nn.crossVectors(Pn,Fn).normalize(),Bn.makeBasis(Nn,Pn,Fn),zn.setFromRotationMatrix(Bn);let i=t.hookSize;return Rn.set(i,i,i),V.copy(e.tip).addScaledVector(Pn,-i*.08),Bn.compose(V,zn,Rn),this.hookMesh.setMatrixAt(n,Bn),this.hookGlow.array[n]=.15+e.flash*1.2+(e.wrap>0?this.haul*.6:0),this.hookSeed.array[n]=e.seed,n+1}_grind(e,t,n,r){let i=Math.min(400,Math.abs(r)*t.sparkRate*.25+(e.tension>.6?6:0));if(i<=0)return;let a=this._sparks.tick(n,i*D.global.particleCount);if(!a)return;let o=e.portal;H.position.copy(o.centre).addScaledVector(o.normal,.04),H.direction.copy(o.normal).multiplyScalar(r>=0?1:-.4).addScaledVector(En,.3).normalize(),H.radius=.08,H.speed=3+Math.min(6,Math.abs(r)*.2),H.speedVariance=.6,H.spread=.8,H.size=.022,H.sizeVariance=.5,H.life=.35,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=P.uTime.value,this.sparks.emit(a,H)}_dress(e){let t=D.global;{let n=this.sparks.uniforms;this.sparks.setGradient(j(e.colorCore),j(e.colorGold),j(e.colorHeat),j(e.colorDeep)),n.uGravity.value.set(0,-9,0),n.uDrag.value=1.4,n.uTurbulence.value=.1,n.uStretch.value=.06,n.uEndSize.value=.3,n.uFadeOut.value=.5,n.uGlow.value=2.2*t.glow,n.uOpacity.value=1}{let n=this.embers.uniforms;this.embers.setGradient(j(e.colorCore),j(e.colorEmber),j(e.colorHeat),j(e.colorDeep)),n.uGravity.value.set(0,.6,0),n.uDrag.value=1.8,n.uTurbulence.value=.7*t.turbulence,n.uTurbFrequency.value=1.2,n.uEndSize.value=.2,n.uFadeIn.value=.05,n.uFadeOut.value=.5,n.uGlow.value=2*t.glow,n.uOpacity.value=1}{let t=this.blood.uniforms;this.blood.setGradient(j(e.colorBlood),j(e.colorBlood),j(e.colorBloodDark),j(e.colorBloodDark)),t.uGravity.value.set(0,-17,0),t.uDrag.value=.5,t.uTurbulence.value=.05,t.uStretch.value=.05,t.uEndSize.value=.7,t.uSizeIn.value=.02,t.uFadeIn.value=.01,t.uFadeOut.value=.3,t.uGlow.value=.6,t.uOpacity.value=.95}{let t=this.gore.uniforms;this.gore.setGradient(j(e.colorBlood),j(e.colorBlood),j(e.colorBloodDark),j(e.colorBloodDark)),t.uGravity.value.set(0,-18,0),t.uDrag.value=.3,t.uTurbulence.value=0,t.uEndSize.value=.9,t.uFadeOut.value=.25,t.uGlow.value=.5,t.uOpacity.value=1}{let n=this.smoke.uniforms;this.smoke.setGradient(j(e.colorDeep),j(e.colorSmoke),j(e.colorSmoke),j(e.colorVoid)),n.uGravity.value.set(0,.35,0),n.uDrag.value=2,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.9,n.uEndSize.value=2.6,n.uFadeIn.value=.1,n.uFadeOut.value=.45,n.uGlow.value=.25,n.uOpacity.value=.45}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorGold),j(e.colorGold)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=.6,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.4,n.uGlow.value=2.6*t.glow,n.uOpacity.value=1}}},Kn={head:`Head`,armL:`LeftArm`,armR:`RightArm`,legL:`LeftUpLeg`,legR:`RightUpLeg`},qn=Object.freeze({pelvis:`pelvic_2_03`,chest:`breast_018`,head:`head_022`,jaw:`Bone_024`,upperLip:`upper_lip_end_0219`,lowerLip:`lower_lip_end_0199`,shoulderL:`w_C_L.001_056`,shoulderR:`w_C_R.001_068`,neck:[`ACT_neck_4_01`,`ACT_neck_3_019`,`ACT_neck_2_020`,`ACT_neck_1_021`,`head_022`],tail:[`tail_1_04`,`tail_2_05`,`tail_3_06`,`ik_ACT_tail_5_07`],wingL:[{name:`w_C_L_057`,lag:0,gain:1},{name:`w1_L_058`,lag:.55,gain:.35},{name:`w2_L_059`,lag:1,gain:.45},{name:`w4_L_062`,lag:.9,gain:.3},{name:`w7_L_065`,lag:1.2,gain:.25}],wingR:[{name:`w_C_R_069`,lag:0,gain:1},{name:`w1_R_070`,lag:.55,gain:.35},{name:`w2_R_071`,lag:1,gain:.45},{name:`w4_R_074`,lag:.9,gain:.3},{name:`w7_R_077`,lag:1.2,gain:.25}]}),Jn=[`Plane`,`Hemi`],Yn=new ue,Xn=new ue,Zn=new v,Qn=new v,$n=new v,er=new v,tr=new E,nr=new E;function rr(e,t){return e.getObjectByName(t)??e.getObjectByName(t.replace(/[.[\]:/]/g,``))??null}function ir(e,{wingspan:t=8}={}){let n=e.scene,r=e.animations?.[0]??null;r||console.warn(`[DragonRig] the export carries no idle — the dragon will fly on its rest pose alone`);for(let e of Jn){let t=rr(n,e);t?.parent?.remove(t)}n.updateMatrixWorld(!0);let i=[];n.traverse(e=>{e.isSkinnedMesh&&i.push(e)}),i.length===0&&console.warn(`[DragonRig] no skinned mesh found`),Yn.makeEmpty();for(let e of i)e.computeBoundingBox(),Xn.copy(e.boundingBox).applyMatrix4(e.matrixWorld),Yn.union(Xn);Yn.isEmpty()&&Yn.setFromObject(n);let a=rr(n,qn.pelvis),o=rr(n,qn.head),s=new v(0,0,1);a&&o&&(s.subVectors(o.getWorldPosition(Zn),a.getWorldPosition(Qn)).setY(0),s.lengthSq()>1e-8?s.normalize():s.set(0,0,1));let c=Math.atan2(-s.x,s.z),l=Math.cos(c),u=Math.sin(c),d=1/0,f=-1/0,p=1/0,m=-1/0;for(let e=0;e<8;e++){let t=e&1?Yn.max.x:Yn.min.x,n=e&2?Yn.max.z:Yn.min.z,r=t*l+n*u,i=-t*u+n*l;d=Math.min(d,r),f=Math.max(f,r),p=Math.min(p,i),m=Math.max(m,i)}let h=t/Math.max(.001,f-d),g=rr(n,qn.shoulderL),_=rr(n,qn.shoulderR),y=new v;g&&_?y.addVectors(g.getWorldPosition(Zn),_.getWorldPosition(Qn)).multiplyScalar(.5):Yn.getCenter(y);let b=new T;b.name=`DragonPivot`,b.position.copy(y).negate(),b.add(n);let x=new T;x.name=`DragonRigSource`,x.scale.setScalar(h),x.rotation.y=c,x.add(b),x.updateMatrixWorld(!0);let ee=new v(0,.5,2),te=rr(n,qn.upperLip),ne=rr(n,qn.lowerLip);te&&ne&&(ee.addVectors(te.getWorldPosition(Zn),ne.getWorldPosition(Qn)).multiplyScalar(.5),x.worldToLocal(ee));for(let e of i)e.frustumCulled=!1;return{source:x,idle:r,bones:qn,wingspan:t,length:(m-p)*h,mouth:ee}}function ar(e){let t=ge(e.source);t.name=`DragonInstance`;let n=new te(t),r=null;e.idle&&(r=n.clipAction(e.idle),r.setLoop(he,1/0),r.play());let i=[];t.traverse(e=>{e.isSkinnedMesh&&i.push(e)});let a=[],o=e=>{let n=rr(t,e);return n&&a.push({bone:n,rest:n.quaternion.clone()}),n},s=e=>e.map(e=>({bone:o(e.name),lag:e.lag,gain:e.gain})).filter(e=>e.bone);t.updateMatrixWorld(!0);let c=e=>{let n=rr(t,e);return n?(n.getWorldPosition(Zn),t.worldToLocal(Zn),Zn.x>=0?1:-1):1};return{root:t,mixer:n,idle:r,meshes:i,touched:a,head:rr(t,e.bones.head),jaw:o(e.bones.jaw),upperLip:rr(t,e.bones.upperLip),lowerLip:rr(t,e.bones.lowerLip),neck:e.bones.neck.map(o).filter(Boolean),tail:e.bones.tail.map(o).filter(Boolean),wings:[{side:c(e.bones.wingL[0].name),links:s(e.bones.wingL)},{side:c(e.bones.wingR[0].name),links:s(e.bones.wingR)}]}}function or(e,t){return e.upperLip&&e.lowerLip?(e.upperLip.getWorldPosition(t),e.lowerLip.getWorldPosition($n),t.add($n).multiplyScalar(.5)):e.head?e.head.getWorldPosition(t):t.set(0,0,0)}function sr(e,t,n){Math.abs(n)<1e-5||(e.parent.getWorldQuaternion(nr).invert(),er.copy(t).applyQuaternion(nr).normalize(),tr.setFromAxisAngle(er,n),e.quaternion.premultiply(tr),e.updateWorldMatrix(!1,!1))}var cr=new v,lr=new v,ur=new v,dr=new v,fr=new v,pr=new v,mr=new v;function hr(e,t){for(let t of e.touched)t.bone.quaternion.copy(t.rest);e.idle&&e.idle.setEffectiveWeight(t.idleWeight),e.mixer.update(t.dt),e.root.updateMatrixWorld(!0);let n=e.root.matrixWorld.elements;ur.set(n[0],n[1],n[2]).normalize(),lr.set(n[4],n[5],n[6]).normalize(),cr.set(n[8],n[9],n[10]).normalize();for(let n of e.wings){let e=n.side;for(let r of n.links){let n=(Math.sin(t.phase-r.lag)*t.flap*r.gain+(r.lag===0?t.dihedral:0))*e;sr(r.bone,cr,n),r.lag===0&&sr(r.bone,lr,t.sweep*e)}}for(let n=0;n<e.tail.length;n++){let r=(n+1)/e.tail.length,i=Math.sin(t.time*1.3-n*.7)*t.tailSway*r,a=Math.sin(t.phase-1.6-n*.5)*t.flap*.08;sr(e.tail[n],lr,i),sr(e.tail[n],ur,a)}let r=e.neck;if(r.length){let n=t.neckPitch/r.length;for(let e of r)sr(e,ur,n);if(t.aim&&t.aimWeight>.001&&e.head){e.head.getWorldPosition(fr),or(e,dr),mr.subVectors(dr,fr).normalize(),pr.subVectors(t.aim,dr).normalize(),er.crossVectors(mr,pr);let n=er.length();if(n>1e-5){er.multiplyScalar(1/n);let e=Math.min(Math.atan2(n,mr.dot(pr)),t.aimLimit)*t.aimWeight/r.length,i=Zn.copy(er);for(let t of r)sr(t,i,e)}}}e.jaw&&e.jaw.quaternion.multiply(tr.setFromAxisAngle(Qn.set(1,0,0),t.jaw)),e.root.updateMatrixWorld(!0)}var gr=`
  uniform float uTempCore;
  uniform float uTempEdge;
  uniform float uEmissionCurve;
  uniform float uPalette;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorEdge;
  uniform vec3  uColorEmber;
`,_r=`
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
`,vr=()=>({uTempCore:{value:3600},uTempEdge:{value:1500},uEmissionCurve:{value:2.4},uPalette:{value:.3},uColorCore:{value:new _(1,.96,.82)},uColorMid:{value:new _(1,.62,.14)},uColorEdge:{value:new _(1,.22,.04)},uColorEmber:{value:new _(.25,.04,.01)}}),yr=`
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

  ${N}
  ${He}
  ${_r}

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
`;`${gr}${yr}`,`${gr}${yr}`,`${gr}${N}${He}${_r}`,`${gr}${N}${He}${_r}`,`${N}`;var br=`
  uniform float uWidth;
  uniform float uHeight;

  varying vec2 vUv;
  varying vec2 vLocal;

  void main() {
    vUv = uv;
    // Camera-facing, standing on the field's centre: the corners are laid out
    // in view space, the noise stays in the field's own frame.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vLocal = vec2((uv.x - 0.5) * uWidth, uv.y * uHeight);
    mv.xy += vLocal;
    gl_Position = projectionMatrix * mv;
  }
`,xr=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uFade;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec2 vLocal;

  ${N}

  void main() {
    // Hot air climbs: the field scrolls up and is stretched vertically so the
    // structures are columns rather than blobs.
    vec3 np = vec3(vLocal.x * uScale, vLocal.y * uScale * 0.45 - uTime * uSpeed, uSeed);
    float nx = snoise(np);
    float ny = snoise(np + vec3(19.3, 7.7, 31.1));

    vec2 c = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    // Strongest low over the pyre, thinning with height, feathered at the
    // sides so the warp never shows a border.
    float mask = (1.0 - smoothstep(0.35, 1.0, abs(c.x)))
               * (1.0 - smoothstep(0.25, 1.0, c.y))
               * smoothstep(0.0, 0.08, c.y);
    float strength = uStrength * uShaderIntensity * mask * uFade;
    if (strength < 0.002) discard;

    gl_FragColor = vec4(vec2(nx, ny) * 0.5 + 0.5, strength, mask * uFade);
  }
`;function Sr(){return new h({uniforms:F({uWidth:{value:10},uHeight:{value:5},uStrength:{value:.8},uScale:{value:.7},uSpeed:{value:1.2},uSeed:{value:Math.random()*10},uFade:{value:1}}),vertexShader:br,fragmentShader:xr,side:2,transparent:!0,depthWrite:!1,depthTest:!1,blending:1,toneMapped:!1})}var Cr=1.55,wr=`
  uniform float uWakeWidth;
  uniform float uWakeSpread;
  float cometProfile(float a) {
    return mix(1.0, uWakeWidth, smoothstep(0.0, 0.35, a)) * (1.0 + uWakeSpread * pow(a, 1.6));
  }
`;`${wr}`,`${gr}${N}${He}${_r}${wr}${Cr.toFixed(2)}`;var Tr=`
  float frontWobble(float th, float seed) {
    vec2 c = vec2(cos(th), sin(th));
    return snoise(vec3(c * 1.4, seed)) * 0.6 + snoise(vec3(c * 3.7, seed + 3.1)) * 0.4;
  }
`;function Er(e,{membrane:t=!1}={}){`transmission`in e&&(e.transmission=0),t&&(`clearcoat`in e&&(e.clearcoat=.15),e.roughness=Math.max(e.roughness,.75),e.transparent=!1,e.opacity=1,e.depthWrite=!0);let n={uTime:P.uTime,uRevealOn:{value:0},uRevealPoint:{value:new v},uRevealNormal:{value:new v(0,-1,0)},uRevealWidth:{value:.3},uRevealGlow:{value:6},uRevealColor:{value:new _(1,.6,.2)},uMouth:{value:new v},uThroat:{value:0},uThroatRadius:{value:.6},uThroatColor:{value:new _(1,.5,.1)},uUnder:{value:0},uUnderColor:{value:new _(1,.4,.08)},uFloorY:{value:0},uMembrane:{value:+!!t},uRim:{value:.4},uRimPower:{value:3},uRimColor:{value:new _(1,.45,.15)},uDissolve:{value:0}};return ht(e,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDragonWorld;
varying vec3 vDragonNormal;`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
           vDragonWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`).replace(`#include <defaultnormal_vertex>`,`#include <defaultnormal_vertex>
           vDragonNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3 vDragonWorld;
           varying vec3 vDragonNormal;
           uniform float uTime;
           uniform float uRevealOn;
           uniform vec3  uRevealPoint;
           uniform vec3  uRevealNormal;
           uniform float uRevealWidth;
           uniform float uRevealGlow;
           uniform vec3  uRevealColor;
           uniform vec3  uMouth;
           uniform float uThroat;
           uniform float uThroatRadius;
           uniform vec3  uThroatColor;
           uniform float uUnder;
           uniform vec3  uUnderColor;
           uniform float uFloorY;
           uniform float uMembrane;
           uniform float uRim;
           uniform float uRimPower;
           uniform vec3  uRimColor;
           uniform float uDissolve;
           ${N}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
           // Past the portal: not here yet, or already gone. The cut is
           // roughened so the molten band reads as a tear and not a plane.
           float dragonGrain = snoise(vDragonWorld * 2.3 + uTime * 0.4) * 0.5 + 0.5;
           float dragonCut = uRevealOn > 0.5
             ? dot(vDragonWorld - uRevealPoint, uRevealNormal) + (dragonGrain - 0.5) * uRevealWidth
             : 1e3;
           if (dragonCut < 0.0) discard;
           float dragonBurn = snoise(vDragonWorld * 1.7) * 0.5 + 0.5;
           if (dragonBurn < uDissolve) discard;`).replace(`#include <opaque_fragment>`,`{
             vec3 dN = normalize(vDragonNormal);
             // The floor's fire, from below. Strongest on what faces it and
             // on what is close to it.
             float height = max(vDragonWorld.y - uFloorY, 0.0);
             float reach = 1.0 / (1.0 + height * height * 0.04);
             float facing = clamp(-dN.y * 0.75 + 0.25, 0.0, 1.0);
             float flicker = 0.85 + 0.15 * snoise(vec3(vDragonWorld.xz * 0.4, uTime * 3.0));
             vec3 under = uUnderColor * uUnder * reach * flicker;
             outgoingLight += diffuseColor.rgb * under * facing * 2.4 + under * facing * 0.06;
             // The membranes are thin: the fire behind them comes through.
             outgoingLight += under * uMembrane * (0.35 + 0.65 * abs(dN.y)) * 0.2 * vec3(1.0, 0.5, 0.3);

             // The throat, lit from inside.
             float throat = exp(-dot(vDragonWorld - uMouth, vDragonWorld - uMouth) / max(uThroatRadius * uThroatRadius, 1e-4));
             outgoingLight += uThroatColor * throat * uThroat * (0.8 + 0.2 * sin(uTime * 23.0));

             // An ember rim, so the black hide keeps its silhouette over fire.
             float rimK = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), uRimPower);
             outgoingLight += uRimColor * rimK * uRim;

             // The molten band where it is coming through the portal.
             float band = 1.0 - smoothstep(0.0, uRevealWidth, dragonCut);
             outgoingLight += uRevealColor * band * band * uRevealGlow;
             float edge = 1.0 - smoothstep(0.0, 0.08, dragonBurn - uDissolve);
             outgoingLight += uRevealColor * edge * step(1e-4, uDissolve) * uRevealGlow;
           }
           #include <opaque_fragment>`)},t?`dragon-membrane`:`dragon-hide`),e.userData.dragon=n,e}var Dr=`
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Or=`
  #define TAU 6.283185307179586
  ${gr}
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpen;
  uniform float uSpin;
  uniform float uIntensity;
  uniform float uVoid;
  uniform float uFade;
  uniform float uGlobalGlow;
  varying vec2 vP;

  ${N}
  ${He}
  ${_r}

  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    vec2 c = vec2(cos(a), sin(a));

    // A ragged tear, not a circle: the rim is pushed about by the same noise
    // it is burning with.
    float tear = snoise(vec3(c * 2.2, uSeed + uTime * 0.3)) * 0.07 + snoise(vec3(c * 6.0, uSeed + 4.0)) * 0.03;
    float rim = max(uOpen * (0.6 + tear), 1e-3);
    float rr = r / rim;

    // Spiral: the inside turns faster than the rim, so it reads as a vortex.
    float twist = a + uTime * uSpin + (1.0 - clamp(rr, 0.0, 1.0)) * 2.4;
    vec2 s = vec2(cos(twist), sin(twist)) * rr;
    float ridge;
    float n = flameFbm(vec3(s * 2.2, rr * 3.0 - uTime * 1.3 + uSeed), uTime * 0.25, 0.5, ridge);

    // The ring of fire round the tear, and its tongues licking outward.
    float rd = (rr - 0.94) / 0.11;
    float ring = exp(-rd * rd);
    float lick = smoothstep(0.0, 0.4, n - (rr - 1.0) * 2.2 - 0.25) * step(0.94, rr) * (1.0 - smoothstep(1.0, 1.45, rr));
    float fire = clamp(ring * (0.55 + n) + lick * 0.9, 0.0, 1.5);

    // The void inside: black, with embers streaming down the spiral into it.
    float inside = 1.0 - smoothstep(0.82, 0.98, rr);
    // Spiral arms winding down into the dark, embers streaming along them.
    float arms = 0.5 + 0.5 * sin(twist * 3.0 + log(max(rr, 0.02)) * 6.0 - uTime * 2.0);
    arms = smoothstep(0.55, 1.0, arms);
    float streak = (pow(clamp(ridge, 0.0, 1.0), 6.0) * 0.5 + arms * (0.35 + 0.65 * n)) * inside * smoothstep(0.1, 0.85, rr);
    float heat = clamp(fire * 0.75 + streak * 0.4, 0.0, 1.0);
    vec3 col = fireColor(heat) * (fire + streak * 0.35) * uIntensity;
    // A low ember glow deep in it, so it is a hole into fire and not into space.
    col += uColorEmber * inside * (0.25 + 0.5 * n) * smoothstep(0.2, 0.85, rr) * uIntensity;

    float alpha = clamp(inside * uVoid + fire * 0.3, 0.0, 1.0) * uFade;
    col *= uFade * uGlobalGlow;
    if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function kr(){return new h({uniforms:F({...vr(),uSeed:{value:Math.random()*10},uOpen:{value:0},uSpin:{value:1.2},uIntensity:{value:2},uVoid:{value:.9},uFade:{value:1}}),vertexShader:Dr,fragmentShader:Or,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1})}function Ar(e=48,t=20){let n=new fe,r=e+1,i=t+1,a=r*i*2,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a*3),u=[],d=0;for(let n=0;n<2;n++){let a=d;for(let a=0;a<r;a++)for(let r=0;r<i;r++)o[d]=a/e,s[d]=r/t*Math.PI*2,c[d]=n,d++;for(let n=0;n<e;n++)for(let e=0;e<t;e++){let t=a+n*i+e,r=t+i;u.push(t,r,t+1,r,r+1,t+1)}}return n.setAttribute(`position`,new S(l,3)),n.setAttribute(`aT`,new S(o,1)),n.setAttribute(`aPhi`,new S(s,1)),n.setAttribute(`aLayer`,new S(c,1)),n.setIndex(u),n.boundingSphere=new f(new v,1e4),n}var jr=`
  uniform vec3  uFrom;
  uniform vec3  uBend;
  uniform vec3  uTo;
  uniform float uWidthMouth;
  uniform float uWidthEnd;
  uniform float uCore;
  uniform float uTime;

  attribute float aT;
  attribute float aPhi;
  attribute float aLayer;

  varying float vT;
  varying float vPhi;
  varying float vLayer;
  varying float vRadius;
  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vViewZ;

  void main() {
    float t = aT;
    float s = 1.0 - t;
    // A quadratic bezier: out of the mouth along the head, bent down onto
    // the floor by the gas' own momentum.
    vec3 p = s * s * uFrom + 2.0 * s * t * uBend + t * t * uTo;
    vec3 T = normalize(2.0 * s * (uBend - uFrom) + 2.0 * t * (uTo - uBend) + vec3(1e-5));
    vec3 ref = abs(T.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 N = normalize(cross(T, ref));
    vec3 B = cross(T, N);

    // Pinched at the lips, blooming as it travels, and pulsing as the gas
    // is pushed out in gouts.
    float r = mix(uWidthMouth, uWidthEnd, pow(t, 0.75));
    r *= 1.0 + 0.16 * sin(t * 18.0 - uTime * 26.0 + aPhi * 2.0) * t;
    r *= aLayer > 0.5 ? uCore : 1.0;

    vec3 dir = N * cos(aPhi) + B * sin(aPhi);
    vec3 world = p + dir * r;
    vT = t;
    vPhi = aPhi;
    vLayer = aLayer;
    vRadius = r;
    vWorld = world;
    vNormal = dir;
    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Mr=`
  ${gr}
  uniform float uTime;
  uniform float uSeed;
  uniform float uLength;
  uniform float uFlow;
  uniform float uNoiseScale;
  uniform float uShred;
  uniform float uExtend;
  uniform float uCut;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vPhi;
  varying float vLayer;
  varying float vRadius;
  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vViewZ;

  ${N}
  ${He}
  ${_r}

  void main() {
    // Only the stretch of tube the gas has reached, and nothing the mouth
    // has already stopped feeding.
    float live = smoothstep(uCut, uCut + 0.08, vT) * (1.0 - smoothstep(uExtend - 0.1, uExtend, vT));
    if (live < 0.002) discard;

    // The gas streams down the tube: the noise is laid out in metres along
    // it and round it, and scrolled at the breath's speed.
    float along = vT * uLength - uTime * uFlow;
    vec3 np = vec3(cos(vPhi) * vRadius * 1.6, sin(vPhi) * vRadius * 1.6, along) * uNoiseScale + uSeed + vLayer * 7.0;
    float ridge;
    float n = flameFbm(np, uTime * 0.6, 0.6, ridge);

    // A tube standing in for a volume: dense where it is seen face-on,
    // feathered where it turns edge-on, torn by the noise from there in.
    vec3 V = normalize(cameraPosition - vWorld);
    float facing = abs(dot(normalize(vNormal), V));
    float body = smoothstep(0.05, 0.75, facing);
    float tear = (n - 0.5) * uShred * (0.8 + vT) + (ridge - 0.5) * 0.5 * vT;
    float d = clamp(body * 1.1 + tear - vT * 0.35, 0.0, 1.0) * live;
    d *= d;
    d *= vLayer > 0.5 ? (1.0 - smoothstep(0.55, 0.95, vT)) : 1.0;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    d *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 0.5);
    if (d < 0.003) discard;

    float heat = (1.0 - vT) * 0.4 + (n - 0.5) * 0.8 + 0.08 + vLayer * 0.4 + body * 0.1;
    vec3 col = fireColor(heat) * d * uIntensity * (vLayer > 0.5 ? 1.4 : 1.0);
    gl_FragColor = vec4(col * uGlobalGlow * uOpacity, d * uOpacity);
  }
`;function Nr(){return new h({uniforms:F({...vr(),uSeed:{value:Math.random()*10},uFrom:{value:new v},uBend:{value:new v},uTo:{value:new v},uWidthMouth:{value:.12},uWidthEnd:{value:1.1},uCore:{value:.42},uLength:{value:6},uFlow:{value:16},uNoiseScale:{value:1.1},uShred:{value:1.3},uExtend:{value:0},uCut:{value:0},uIntensity:{value:2.2},uOpacity:{value:1}}),vertexShader:jr,fragmentShader:Mr,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}function Pr(e=256,t=12){let n=new fe,r=e+1,i=t+1,a=r*i*2,o=new Float32Array(a*3),s=new Float32Array(a),c=[],l=0;for(let n=0;n<2;n++){let a=l;for(let a=0;a<i;a++)for(let i=0;i<r;i++){let r=i/e*Math.PI*2;o[l*3]=Math.cos(r),o[l*3+1]=a/t,o[l*3+2]=Math.sin(r),s[l]=n,l++}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=a+n*r+t,i=e+r;c.push(e,e+1,i,i,e+1,i+1)}}return n.setAttribute(`position`,new S(o,3)),n.setAttribute(`aShell`,new S(s,1)),n.setIndex(c),n.boundingSphere=new f(new v,1e4),n}var Fr=`
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uThick;
  uniform float uWobble;
  uniform float uSeed;

  attribute float aShell;

  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vY;
  varying float vTheta;
  varying float vShell;

  ${N}
  ${Tr}

  void main() {
    float th = atan(position.z, position.x);
    // Wobble only for the front, which stands on the floor's ragged edge.
    float r = uRadius + frontWobble(th, uSeed) * uWobble + (aShell - 0.5) * uThick;
    r = max(r, 0.02);
    vec3 p = uCentre + vec3(position.x * r, position.y * uHeight, position.z * r);
    vWorld = p;
    vNormal = vec3(position.x, 0.0, position.z);
    vY = position.y;
    vTheta = th;
    vShell = aShell;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,Ir=`
  #define TAU 6.283185307179586
  ${gr}
  uniform float uTime;
  uniform float uSeed;
  uniform float uHeight;
  uniform float uStart;
  uniform float uDir;
  uniform float uTraced;
  uniform float uGrow;
  uniform float uFlare;
  uniform float uNoiseScale;
  uniform float uRise;
  uniform float uShred;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uLife;
  uniform float uGlobalGlow;

  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vY;
  varying float vTheta;
  varying float vShell;

  ${N}
  ${He}
  ${_r}

  void main() {
    // How far round from where the breath started, in the way it went, and
    // so how long this stretch of ring has been alight.
    float arc = mod((vTheta - uStart) * uDir + TAU * 4.0, TAU);
    float behind = uTraced - arc;
    if (behind <= 0.0) discard;
    // Tapered at both ends: where it is catching, and where it started —
    // until the lap comes round and the seam catches too.
    float lit = smoothstep(0.0, uGrow, behind) * smoothstep(0.0, uGrow * 0.6, arc + max(uTraced - TAU, 0.0));
    // Fire that has just caught leaps, then settles into the wall.
    float fresh = exp(-behind / max(uGrow * 0.8, 1e-3));

    // The local flame height, in the wall's own 0..1.
    float y = vY * uHeight;
    vec3 np = vWorld * uNoiseScale + vec3(uSeed + vShell * 13.0, 0.0, uSeed);
    np.y -= uTime * uRise * uNoiseScale;
    float ridge;
    float n = flameFbm(np, uTime * 0.35, 0.45, ridge);
    float tall = (0.45 + 0.55 * snoise01(vec3(vWorld.xz * 0.6, uSeed + uTime * 0.2)))
               * lit * (1.0 + fresh * uFlare) * uLife;
    float h = max(tall, 1e-3);
    float yy = vY / h;

    float field = (1.0 - yy) * 0.95 - 0.38
                + (n - 0.5) * uShred * (0.7 + yy)
                + (ridge - 0.5) * 0.6 * (0.3 + yy);
    float d = smoothstep(0.0, 0.2, field) * smoothstep(0.0, 0.05, vY) * step(yy, 1.4);

    vec3 V = normalize(cameraPosition - vWorld);
    float facing = abs(dot(normalize(vNormal), V));
    // Feathered hard where the wall turns edge-on, or its silhouette draws as a seam.
    d *= smoothstep(0.03, 0.45, facing) * (vShell > 0.5 ? 0.75 : 1.0);
    if (d < 0.003) discard;

    float heat = (1.0 - yy) * 0.55 + (n - 0.5) * 0.6 + 0.2 + fresh * 0.4;
    vec3 col = fireColor(heat) * uIntensity * d;
    gl_FragColor = vec4(col * uGlobalGlow * uOpacity, d * uOpacity);
  }
`;function Lr(){return new h({uniforms:F({...vr(),uSeed:{value:Math.random()*10},uCentre:{value:new v},uRadius:{value:5},uHeight:{value:2.4},uThick:{value:.25},uWobble:{value:0},uStart:{value:0},uDir:{value:1},uTraced:{value:0},uGrow:{value:.5},uFlare:{value:.8},uNoiseScale:{value:1.3},uRise:{value:1.6},uShred:{value:1.3},uIntensity:{value:1.6},uOpacity:{value:1},uLife:{value:1}}),vertexShader:Fr,fragmentShader:Ir,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}var Rr=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,zr=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uSeed;
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uStart;
  uniform float uDir;
  uniform float uTraced;
  uniform float uBand;
  uniform float uFront;
  uniform float uWobble;
  uniform float uFrontWidth;
  uniform float uFrontGlow;
  uniform float uHeatReach;
  uniform float uHeat;
  uniform float uChar;
  uniform float uCharFade;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCrackGlow;
  uniform float uEmberGlow;
  uniform float uAsh;
  uniform float uFlash;
  uniform float uGlobalGlow;
  uniform vec3  uColorChar;
  uniform vec3  uColorAsh;
  uniform vec3  uColorHot;
  uniform vec3  uColorCrack;
  uniform vec3  uColorEmber;

  varying vec3 vWorld;

  ${N}
  ${Tr}

  /* Voronoi with the second-nearest cell kept: plates, and the cracks between. */
  vec2 plates(vec2 p) {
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
    return vec2(sqrt(f2) - sqrt(f1), id);
  }

  void main() {
    vec2 p = vWorld.xz - uCentre.xz;
    float r = length(p);
    float th = atan(p.y, p.x);
    float R = uRadius;
    if (r > R * 1.35) discard;

    float grain = snoise01(vec3(p * 2.7, uSeed));
    float mottle = snoise01(vec3(p * 0.55, uSeed + 5.0));

    /* ---- the ring the breath drew ---- */
    float arc = mod((th - uStart) * uDir + TAU * 4.0, TAU);
    float behind = uTraced - arc;
    float traced = smoothstep(0.0, 0.25, behind);
    float ringD = (r - R) / max(uBand, 1e-3);
    float ring = exp(-ringD * ringD) * traced;
    // Hottest where it has just caught; once the lap has closed it settles
    // to one heat all round, or the seam where it started would show.
    float ringHot = ring * mix(exp(-max(behind, 0.0) * 0.35), 0.22, smoothstep(TAU, TAU + 1.2, uTraced));

    /* ---- the front, and what is behind it ---- */
    float edgeR = uFront + frontWobble(th, uSeed) * uWobble + (grain - 0.5) * uWobble * 0.35;
    float d = r - edgeR;                       // > 0: already burnt
    float burnt = smoothstep(-0.05, 0.25, d) * step(r, R + uBand * 0.6);
    float fd = d / max(uFrontWidth, 1e-3);
    float front = exp(-fd * fd) * step(-uWobble * 1.5, uFront) * step(r, R);
    float preheat = exp(min(d, 0.0) / 0.7) * (1.0 - burnt) * step(r, R) * step(-uWobble, uFront) * step(uFront, R);
    // Hottest just behind the front, cooling back toward the ring.
    float hot = burnt * (0.3 + 0.7 * exp(-max(d, 0.0) / max(uHeatReach, 1e-3))) * uHeat;

    /* ---- char: the burnt disc and the ring's band ---- */
    float soot = smoothstep(R * 1.25, R * 0.98, r) * traced * 0.35 * mottle;
    float charA = max(max(burnt, ring * 0.9), soot) * uChar * (0.72 + 0.28 * grain);
    // It goes the way it came: patchily, from the outside in.
    float keep = smoothstep(0.0, 0.25, uCharFade * 1.3 - mottle * 0.6 - (r / R) * 0.4);
    charA *= keep;

    /* ---- the crust: plates split by the heat, glowing at the seams ---- */
    vec2 cp = p * uCrackScale + vec2(uSeed * 10.0, uSeed * 7.0);
    cp += (snoise01(vec3(p * 1.3, uSeed + 9.0)) - 0.5) * 0.8;
    vec2 vor = plates(cp);
    float crack = (1.0 - smoothstep(0.0, uCrackWidth, vor.x)) * burnt;
    float pulse = 0.75 + 0.25 * sin(uTime * 2.3 + vor.y * 9.0 - r * 1.3);
    crack *= (0.25 + hot) * pulse;

    /* ---- embers in the crust, ash once it has cooled ---- */
    float specks = snoise01(vec3(p * 9.0, uSeed + uTime * 0.2));
    float ember = smoothstep(0.82, 0.95, specks) * burnt * (0.2 + hot) * uEmberGlow
                * (0.6 + 0.4 * sin(uTime * 7.0 + specks * 50.0));
    float ash = smoothstep(0.62, 0.9, snoise01(vec3(p * 5.5, uSeed + 2.0))) * burnt * (1.0 - clamp(hot * 1.5, 0.0, 1.0)) * uAsh;

    vec3 col = uColorChar * charA
             + uColorAsh * ash * charA
             + uColorCrack * crack * uCrackGlow
             + uColorEmber * ember
             + uColorHot * (front * uFrontGlow + preheat * 0.35 * uFrontGlow + ringHot * 1.6 + ring * 0.35 * uHeat)
             + uColorHot * hot * 0.08 * (0.4 + 0.6 * mottle)
             + uColorHot * uFlash * (burnt + ring);
    col *= uGlobalGlow;

    float alpha = clamp(charA, 0.0, 1.0);
    if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function Br(){return new h({uniforms:F({uSeed:{value:Math.random()*10},uCentre:{value:new v},uRadius:{value:5},uStart:{value:0},uDir:{value:1},uTraced:{value:0},uBand:{value:.5},uFront:{value:10},uWobble:{value:.5},uFrontWidth:{value:.35},uFrontGlow:{value:2},uHeatReach:{value:1.5},uHeat:{value:1},uChar:{value:.9},uCharFade:{value:1},uCrackScale:{value:1.2},uCrackWidth:{value:.06},uCrackGlow:{value:2},uEmberGlow:{value:1.5},uAsh:{value:.5},uFlash:{value:0},uColorChar:{value:new _(.02,.012,.008)},uColorAsh:{value:new _(.3,.28,.26)},uColorHot:{value:new _(1,.4,.08)},uColorCrack:{value:new _(1,.5,.12)},uColorEmber:{value:new _(1,.6,.2)}}),vertexShader:Rr,fragmentShader:zr,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1})}function Vr(e=320){let t=new pe;t.setAttribute(`position`,new S(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),t.setAttribute(`uv`,new S(new Float32Array([0,0,1,0,1,1,0,1]),2)),t.setIndex(new S(new Uint16Array([0,1,2,0,2,3]),1));let n=new Float32Array(e*4);for(let t=0;t<e;t++){let r=(t+Math.random())/e;n[t*4]=Math.sqrt(r)*.97,n[t*4+1]=Math.random()*Math.PI*2,n[t*4+2]=Math.random(),n[t*4+3]=.55+Math.random()*.75}return t.setAttribute(`aSpot`,new C(n,4)),t.instanceCount=e,t.boundingSphere=new f(new v,1e4),t}var Hr=`
  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uClock;
  uniform float uSpreadTime;
  uniform float uHeight;
  uniform float uWidth;
  uniform float uBurnTime;
  uniform float uSustain;
  uniform float uLeap;
  uniform float uLife;
  uniform float uSeed;
  uniform float uWobble;

  attribute vec4 aSpot;

  varying vec2  vUv;
  varying vec2  vSize;
  varying float vSeed;
  varying float vFresh;
  varying float vViewZ;

  ${N}
  ${Tr}

  void main() {
    vUv = uv;
    vSeed = aSpot.z;
    float r = aSpot.x * uRadius;
    float th = aSpot.y;
    vec3 base = uCentre + vec3(cos(th) * r, 0.0, sin(th) * r);

    // Lit when the front gets to it: the same ragged edge the floor burns along.
    float reach = aSpot.x + frontWobble(th, uSeed) * uWobble / max(uRadius, 0.1);
    float ignite = (1.0 - clamp(reach, 0.0, 1.0)) * uSpreadTime;
    float age = uClock - ignite;
    float grow = smoothstep(0.0, 0.3, age);
    // Once the front has gone by, the field settles: most of its tongues go
    // out and a share of them (uSustain) burn on, lower. A field of tongues
    // that all shrank in step would read as a field of little cones.
    float settle = smoothstep(0.25, max(uBurnTime, 0.3), age);
    float burn = mix(1.0, step(aSpot.z, uSustain) * 0.7, settle);
    float fresh = exp(-max(age, 0.0) * 3.0) * step(0.0, age);
    // Each tongue gutters on its own clock, and goes out on its own: as the
    // field dies the tongues drop out one by one rather than all shrinking.
    float gutter = 0.72 + 0.28 * sin(uTime * (2.3 + aSpot.z * 3.1) + aSpot.z * 40.0);
    float alive = smoothstep(0.0, 0.35, uLife - aSpot.z * 0.6);
    float h = uHeight * aSpot.w * grow * burn * (1.0 + fresh * uLeap) * gutter * alive;
    vFresh = fresh;

    if (h < 0.02) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    // Turned to the camera about its own upright, so a tongue never shows
    // its edge and never leans.
    vec3 toCam = cameraPosition - base;
    vec3 side = normalize(vec3(toCam.z, 0.0, -toCam.x) + vec3(1e-5, 0.0, 0.0));
    // A tongue keeps its proportions as it settles: a short one is a narrow one.
    float w = uWidth * aSpot.w * (0.3 + 0.7 * clamp(h / max(uHeight * aSpot.w, 1e-3), 0.0, 1.0));
    vSize = vec2(w, h);
    // Pushed a little toward the camera, so it does not cut into the floor.
    vec3 p = base + side * position.x * w + vec3(0.0, position.y * h, 0.0) + normalize(vec3(toCam.x, 0.0, toCam.z)) * 0.05;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ur=`
  ${gr}
  uniform float uTime;
  uniform float uNoiseScale;
  uniform float uRise;
  uniform float uShred;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying vec2  vSize;
  varying float vSeed;
  varying float vFresh;
  varying float vViewZ;

  ${N}
  ${He}
  ${_r}

  void main() {
    float x = vUv.x - 0.5;
    float y = vUv.y;
    // In the tongue's own proportions rather than in metres, so a low flame
    // is torn as finely as a tall one and never settles into a clean cone.
    vec3 np = vec3(x * 1.4, y * 1.8, vSeed * 17.0) * uNoiseScale;
    np.y -= uTime * uRise * 0.9;
    float ridge;
    float n = flameFbm(np, uTime * 0.4, 0.5, ridge);

    // A teardrop, but never a clean one: the flame field pushes the tongue's
    // own coordinate sideways more the higher it climbs, so its sides wander
    // and lick, its top is torn ragged, and holes open through it. A profile
    // cut straight would read, at any size, as a cone.
    float lean = sin(uTime * 1.7 + vSeed * 30.0 + y * 2.0) * 0.06 * y;
    float xx = x - lean + (n - 0.5) * 0.7 * uShred * (0.15 + y);
    float halfWidth = 0.4 * pow(max(1.0 - y, 0.0), 0.55) * (0.7 + 0.6 * n);
    float body = 1.0 - smoothstep(halfWidth * 0.45, halfWidth, abs(xx));
    float top = 1.0 - smoothstep(0.35 + 0.4 * n, 0.95, y);
    float holes = smoothstep(0.18, 0.42, n + (1.0 - y) * 0.45 + (ridge - 0.5) * 0.2);
    // Windowed to the quad, or a lick that reaches its side is cut off straight.
    float d = body * top * holes * smoothstep(0.0, 0.07, y) * smoothstep(0.5, 0.34, abs(x));
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    d *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 0.25);
    if (d < 0.003) discard;

    // Fresh fire at the front runs white; the field behind it settles to orange.
    float heat = (1.0 - y) * 0.5 + (n - 0.5) * 0.6 + 0.02 + vFresh * 0.5;
    vec3 col = fireColor(heat) * uIntensity * d;
    gl_FragColor = vec4(col * uGlobalGlow * uOpacity, d * uOpacity);
  }
`;function Wr(){return new h({uniforms:F({...vr(),uSeed:{value:Math.random()*10},uCentre:{value:new v},uRadius:{value:5},uClock:{value:-10},uSpreadTime:{value:3},uHeight:{value:1.4},uWidth:{value:.9},uBurnTime:{value:2.4},uSustain:{value:.45},uLeap:{value:.7},uLife:{value:1},uWobble:{value:.5},uNoiseScale:{value:1.6},uRise:{value:1.8},uShred:{value:1.3},uIntensity:{value:1.6},uOpacity:{value:1}}),vertexShader:Hr,fragmentShader:Ur,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}var Gr=Object.freeze({PORTAL:`portal`,ARRIVE:`arrive`,TRACE:`trace`,DEPART:`depart`,GONE:`gone`}),Kr=Math.PI*2,qr=new v(0,1,0),Jr=12,Yr=1/.6,Xr=new v,Zr=new v,Qr=new v,$r=new v,ei=new v,ti=new v,ni=new g(0,0,0,`YXZ`),U={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},ri=new v,ii=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function ai(e,t,n,r,i,a,o,s){let c=a*a,l=c*a;o.set(0,0,0).addScaledVector(e,2*l-3*c+1).addScaledVector(t,(l-2*c+a)*i).addScaledVector(n,-2*l+3*c).addScaledVector(r,(l-c)*i),s.set(0,0,0).addScaledVector(e,(6*c-6*a)/i).addScaledVector(t,3*c-4*a+1).addScaledVector(n,(-6*c+6*a)/i).addScaledVector(r,3*c-2*a)}var oi=class extends Ve{constructor(e){super(`dragon`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.8}get impactDuration(){return this._plan(this.config).end}get fadeDuration(){return Math.max(.1,this.config.fadeTime)}get instanceCount(){return this.blaze.visible?320:0}createShaders(){let e=this.ctx.models?.dragon??null;if(this.rig=e,this.root=new T,this.root.name=`DragonRoot`,this.frame=new T,this.frame.name=`DragonFrame`,this.root.add(this.frame),this.group.add(this.root),this.root.visible=!1,this.dragon=null,this.hideMaterials=[],e){let t=ar(e);this.dragon=t;for(let e of t.meshes){let t=e.material?.name===`Game_dragon`,n=Er(e.material.clone(),{membrane:t});e.material=n,e.layers.set(M.WORLD),e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,this.hideMaterials.push(n)}this.frame.add(t.root)}this.portalMaterial=kr(),this.portal=new l(new w(1,1),this.portalMaterial),this.portal.layers.set(M.VFX),this.portal.renderOrder=8,this.portal.frustumCulled=!1,this.group.add(this.portal);let t=new w(1,1);t.rotateX(-Math.PI/2),this.groundMaterial=Br(),this.ground=new l(t,this.groundMaterial),this.ground.layers.set(M.VFX),this.ground.renderOrder=5,this.ground.frustumCulled=!1,this.group.add(this.ground);let n=Pr();this.ringMaterial=Lr(),this.ring=new l(n,this.ringMaterial),this.ring.layers.set(M.VFX),this.ring.renderOrder=9,this.ring.frustumCulled=!1,this.group.add(this.ring),this.frontMaterial=Lr(),this.frontWall=new l(n,this.frontMaterial),this.frontWall.layers.set(M.VFX),this.frontWall.renderOrder=9,this.frontWall.frustumCulled=!1,this.group.add(this.frontWall),this.blazeMaterial=Wr(),this.blaze=new l(Vr(),this.blazeMaterial),this.blaze.layers.set(M.VFX),this.blaze.renderOrder=9.5,this.blaze.frustumCulled=!1,this.group.add(this.blaze),this.breathMaterial=Nr(),this.breath=new l(Ar(),this.breathMaterial),this.breath.layers.set(M.VFX),this.breath.renderOrder=10,this.breath.frustumCulled=!1,this.group.add(this.breath),this.hazeMaterial=Sr(),this.haze=new l(new w(1,1),this.hazeMaterial),this.haze.layers.set(M.DISTORTION),this.haze.frustumCulled=!1,this.group.add(this.haze),this.act=Gr.PORTAL,this.show=0,this.burnout=0,this.centre=new v,this.turn=1,this.startAngle=0,this.portalAt=new v,this.portalNormal=new v(0,-1,0),this.pos=new v,this.vel=new v,this.accel=new v,this.yaw=0,this.pitch=0,this.roll=0,this.beat=0,this.jaw=0,this.aimWeight=0,this.aim=new v,this.mouth=new v,this.breathAt=new v,this.breathHeat=0,this.frontRadius=1e3,this.throat=0,this.portalOpenNow=0,this.closed=!1,this.turnedIn=!1,this.erupted=!1,this.cameThrough=!1,this.plan={arrive0:0,arrive1:0,trace1:0,spread0:0,spread1:0,depart0:0,depart1:0,end:0},this.fieldLight=null,this.hotLight=null,this.hotAt=new v,this._burning=[];for(let e=0;e<Jr;e++)this._burning.push({dummy:null,time:0,eaten:0});this._bodies=[],this._fuse=new L(200),this._breathPuffs=new L(100),this._splash=new L(60),this._sparks=new L(50),this._ringEmbers=new L(60),this._fieldPuffs=new L(60),this._fieldEmbers=new L(120),this._smoke=new L(16),this._bodyFlames=new L(30)}createParticles(){let e=this.ctx.particles;this.flames=e.get(`dragonFlame`,{capacity:2400,shape:I.SMOKE,additive:!0,curl:!0,softFade:.4}),this.embers=e.get(`dragonEmber`,{capacity:1800,shape:I.SOFT,additive:!0,curl:!0,softFade:.2}),this.sparks=e.get(`dragonSpark`,{capacity:700,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.smoke=e.get(`dragonSmoke`,{capacity:500,shape:I.SMOKE,additive:!1,curl:!0,softFade:.8}),this.flashes=e.get(`dragonFlash`,{capacity:48,shape:I.GLINT,additive:!0})}_plan(e){let t=this.plan;return t.arrive0=Math.max(.05,e.portalOpen)*.7,t.arrive1=t.arrive0+Math.max(.3,e.arriveTime),t.trace1=t.arrive1+Math.max(.6,e.traceTime),t.spread0=t.trace1+Math.max(0,e.spreadDelay),t.spread1=t.spread0+Math.max(.3,e.spreadTime),t.depart0=t.trace1,t.depart1=t.depart0+Math.max(.4,e.departTime),t.end=Math.max(t.depart1,t.spread1)+.55,t}_actAt(e,t){return e<t.arrive0?Gr.PORTAL:e<t.arrive1?Gr.ARRIVE:e<t.trace1?Gr.TRACE:e<t.depart1?Gr.DEPART:Gr.GONE}onSpawn(){let e=this.config;this.pointAt(1,this.centre),this.act=Gr.PORTAL,this.show=0,this.burnout=0,this.turn=Math.random()<.5?1:-1,this.startAngle=Math.atan2(this.direction.z,this.direction.x),this.closed=!1,this.turnedIn=!1,this.erupted=!1,this.cameThrough=!1,this.frontRadius=1e3,this.breathHeat=0,this.jaw=0,this.aimWeight=0,this.beat=Math.random()*Kr,this.vel.set(0,0,0),this.accel.set(0,0,0);for(let e of this._burning)e.dummy=null;this._fuse.reset(),this._breathPuffs.reset(),this._splash.reset(),this._sparks.reset(),this._ringEmbers.reset(),this._fieldPuffs.reset(),this._fieldEmbers.reset(),this._smoke.reset(),this._bodyFlames.reset(),this.fieldLight=this.ctx.lights.acquire(),this.hotLight=this.ctx.lights.acquire(),this._placePortal(e),this.position.copy(this.origin),this.root.visible=!1,this.portal.visible=!1,this.ground.visible=!1,this.ring.visible=!1,this.frontWall.visible=!1,this.blaze.visible=!1,this.breath.visible=!1,this.haze.visible=!1,this.dragon?.idle&&(this.dragon.idle.reset().play(),this.dragon.mixer.setTime(Math.random()*10))}onDestroy(){this.ctx.lights.release(this.fieldLight),this.ctx.lights.release(this.hotLight),this.fieldLight=null,this.hotLight=null;for(let e of this._burning)e.dummy=null;this.root.visible=!1,this.portal.visible=!1,this.breath.visible=!1}_placePortal(e){this.portalAt.copy(this.centre).addScaledVector(this.direction,e.portalBack).addScaledVector(qr,e.portalHeight);let t=e.portalTilt;this.portalNormal.copy(this.direction).multiplyScalar(-Math.sin(t)).addScaledVector(qr,-Math.cos(t)).normalize()}onTravel(e){let t=this.config,n=D.global,r=P.uTime.value;this.position.y=.08;let i=this._fuse.tick(e,t.fuseEmbers*n.particleCount);for(let a=0;a<i;a++){let i=Math.random()*t.speed*n.speed*e;U.position.copy(this.position).addScaledVector(this.direction,-i),U.direction.set(0,1,0),U.radius=.06,U.speed=.8,U.speedVariance=.6,U.spread=.6,U.size=.09,U.sizeVariance=.5,U.life=.9,U.lifeVariance=.5,U.spin=0,U.tint=null,U.inherit=null,U.time=r,this.embers.emit(1,U),Math.random()<.3&&(U.direction.copy(this.direction).setY(1.2).normalize(),U.speed=3,U.size=.04,U.life=.35,this.sparks.emit(1,U))}this._dress(t)}onImpact(){let e=this.config,t=D.global,n=e.zoneRadius;this.pointAt(1,this.centre),this._placePortal(e),this.show=0,this.act=Gr.PORTAL,this.portal.visible=!0,this.ground.visible=!0,this.ring.visible=!0,this.blaze.visible=!0,this.haze.visible=!0,this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:n*1.05,life:.8,intensity:.8,width:.04,colorA:j(e.colorMid),colorB:j(e.colorEdge)}),U.position.copy(this.centre).setY(.3),U.direction.set(0,1,0),U.radius=0,U.speed=0,U.speedVariance=0,U.spread=0,U.size=2.2,U.sizeVariance=.1,U.life=.18,U.lifeVariance=.1,U.spin=2,U.tint=null,U.inherit=null,U.time=P.uTime.value,this.flashes.emit(1,U),this.lightBoost=30*t.explosionIntensity,this._fly(0,e)}onFade(e,t){let n=this.config,r=this._plan(n);t<=1&&(this.show+=e),this.burnout=t>1?O(t-1):0,this.act=this._actAt(this.show,r),this._events(n,r),this._fly(e,n),this._breathe(e,n,r),this._burnBodies(e,n,r),this._dress(n),this._emitters(e,n,r),this._fieldLights(e,n,r)}_events(e,t){let n=D.global,r=this.show;!this.cameThrough&&r>=t.arrive0+Math.max(.3,e.arriveTime)*.3&&(this.cameThrough=!0,this.ctx.shake.add(e.portalShake*n.cameraShake,1.8,14),this.lightBoost=Math.max(this.lightBoost,25*n.explosionIntensity)),!this.closed&&r>=t.trace1&&(this.closed=!0,this._close(e)),!this.turnedIn&&r>=t.spread0&&(this.turnedIn=!0,this._turnInward(e)),!this.erupted&&r>=t.spread1&&(this.erupted=!0,this._erupt(e))}_close(e){let t=D.global,n=P.uTime.value,r=e.zoneRadius;this.ctx.shake.add(e.closeShake*t.explosionIntensity*t.cameraShake,2.4,18),e.closeFlash>0&&this.ctx.flash.trigger(j(e.colorMid),e.closeFlash*t.explosionIntensity),this.lightBoost=Math.max(this.lightBoost,e.closeLight*t.explosionIntensity),this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:r*1.5,life:.9,intensity:.9,width:.07,colorA:j(e.colorCore),colorB:j(e.colorEdge)});for(let e=0;e<48;e++){let i=e/48*Kr+Math.random()*.1;U.position.set(this.centre.x+Math.cos(i)*r,.4,this.centre.z+Math.sin(i)*r),U.direction.set(Math.cos(i)*.3,1,Math.sin(i)*.3).normalize(),U.radius=.2,U.speed=7,U.speedVariance=.5,U.spread=.4,U.size=.05,U.sizeVariance=.5,U.life=.8,U.lifeVariance=.4,U.spin=0,U.tint=null,U.inherit=null,U.time=n,this.sparks.emit(Math.max(1,Math.round(2*t.particleCount)),U)}}_turnInward(e){let t=D.global,n=e.zoneRadius;this.ctx.shake.add(e.inwardShake*t.cameraShake,1.6,9),e.inwardFlash>0&&this.ctx.flash.trigger(j(e.colorEdge),e.inwardFlash),this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:n*1.1,life:.7,intensity:.6,width:.05,colorA:j(e.colorMid),colorB:j(e.colorEdge)}),this.ctx.decals.spawn(R.DUSTRING,this.centre,{radius:n*.9,life:1.6,intensity:.5,growth:.6,colorA:j(`#5a4034`),colorB:j(`#2a1d16`)})}_erupt(e){let t=D.global,n=P.uTime.value,r=e.zoneRadius;Qr.copy(this.centre).setY(.4),this.ctx.bursts.spawn($e.FIRE,Qr,{radius:.4,endRadius:r*.4,life:.55,intensity:1.6*t.explosionIntensity,opacity:.6,displace:.6,squash:.8,colorA:j(e.colorCore),colorB:j(e.colorMid),colorC:j(e.colorEdge)}),this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:r*1.6,life:.8,intensity:.8,width:.08,colorA:j(e.colorCore),colorB:j(e.colorEdge)});let i=Math.round(e.eruptionEmbers*t.particleCount);for(let e=0;e<i;e++){let e=Math.random()*Kr,t=Math.sqrt(Math.random())*r*.5;U.position.set(this.centre.x+Math.cos(e)*t,.2,this.centre.z+Math.sin(e)*t),U.direction.set(Math.cos(e)*.35,1.4,Math.sin(e)*.35).normalize(),U.radius=.1,U.speed=7,U.speedVariance=.6,U.spread=.45,U.size=.1,U.sizeVariance=.6,U.life=2.2,U.lifeVariance=.5,U.spin=0,U.tint=null,U.inherit=null,U.time=n,this.embers.emit(1,U)}U.position.copy(this.centre).setY(.3),U.direction.set(0,1,0),U.radius=.6,U.speed=14,U.speedVariance=.6,U.spread=.12,U.size=1.1,U.sizeVariance=.4,U.life=1,U.lifeVariance=.3,U.spin=1.5,this.flames.emit(Math.round(110*t.particleCount),U),U.radius=.4,U.speed=14,U.spread=.6,U.size=.06,U.life=1,this.sparks.emit(Math.round(90*t.particleCount),U),U.speed=0,U.radius=0,U.size=5,U.life=.2,U.spin=2,this.flashes.emit(1,U),this.lightBoost=Math.max(this.lightBoost,e.eruptionLight*t.explosionIntensity),this.ctx.shake.add(e.eruptionShake*t.explosionIntensity*t.cameraShake,2,16),e.eruptionFlash>0&&this.ctx.flash.trigger(j(e.colorCore),e.eruptionFlash*t.explosionIntensity)}_lapAngle(e,t){return this.startAngle+this.turn*(Kr*e-t.lag)}_fireAngle(e){return this.startAngle+this.turn*Kr*e}_lap(e,t,n,r){let i=t.zoneRadius*t.orbitRadius,a=this._lapAngle(e,t);n.set(this.centre.x+Math.cos(a)*i,t.altitude,this.centre.z+Math.sin(a)*i);let o=this.turn*Kr/Math.max(.6,t.traceTime);r.set(-Math.sin(a)*i*o,0,Math.cos(a)*i*o)}_behindPortal(e,t){let n=this.rig?this.rig.length*(t.wingspan/Math.max(.01,this.rig.wingspan)):6;return e.copy(this.portalAt).addScaledVector(this.portalNormal,-n*.85)}_fly(e,t){let n=this.plan,r=this.show,i=D.global,a=this.act,o=this.vel.x,s=this.vel.y,c=this.vel.z;if(a===Gr.PORTAL||a===Gr.ARRIVE){this._behindPortal(Xr,t);let e=Math.max(.3,t.arriveTime),i=this.portalNormal;this._lap(0,t,Zr,$r);let a=Xr.distanceTo(Zr)/e;ei.copy(i).multiplyScalar(a*1.2),ai(Xr,ei,Zr,$r,e,O((r-n.arrive0)/e),this.pos,this.vel)}else if(a===Gr.TRACE){let e=O((r-n.arrive1)/Math.max(.6,t.traceTime));this._lap(e,t,this.pos,this.vel)}else{this._lap(1,t,Xr,$r),this._behindPortal(Zr,t);let e=Math.max(.4,t.departTime),i=O((r-n.depart0)/e);ei.copy(this.portalNormal).multiplyScalar(-Xr.distanceTo(Zr)/e*1.3),ai(Xr,$r,Zr,ei,e,i,this.pos,this.vel)}e>1e-4&&(Xr.set((this.vel.x-o)/e,(this.vel.y-s)/e,(this.vel.z-c)/e),this.accel.x=Le(this.accel.x,Xr.x,.02,e),this.accel.y=Le(this.accel.y,Xr.y,.02,e),this.accel.z=Le(this.accel.z,Xr.z,.02,e));let l=Math.hypot(this.vel.x,this.vel.z),u=l>1.5?Math.atan2(this.vel.x,this.vel.z):Math.atan2(-this.direction.x,-this.direction.z),d=Math.max(-.7,Math.min(.9,Math.atan2(-this.vel.y,Math.max(l,2.5))));e>0?this.yaw+=ii(this.yaw,u)*(1-.002**e):this.yaw=u;let f=Zr.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),p=this.accel.dot(f),m=-Math.atan2(p,9.8)*t.bank;this.pitch=e>0?Le(this.pitch,d,.05,e):d,this.roll=e>0?Le(this.roll,Math.max(-.7,Math.min(.7,m)),.05,e):m;let h=t.flapRate,g=t.flapAmplitude,_=0,v=t.dihedral,y=t.neckCurl,b=0;if(a===Gr.PORTAL||a===Gr.ARRIVE){let e=O((r-n.arrive0)/Math.max(.3,t.arriveTime)),i=k(.35,.85,e);_=t.diveSweep*(1-i),g=t.flapAmplitude*(.25+.95*i),h=t.flapRate*(.7+.5*i),v=t.dihedral+.25*(1-i),b=t.snarlJaw*Math.sin(Math.PI*k(.05,.5,e))}else if(a===Gr.DEPART){let e=O((r-n.depart0)/Math.max(.4,t.departTime)),i=k(0,.35,e);h=t.flapRate+(t.climbRate-t.flapRate)*i,g=t.flapAmplitude+(t.climbAmplitude-t.flapAmplitude)*i,_=t.diveSweep*.4*k(.5,1,e)}this.breathHeat>.01&&(b=Math.max(b,t.breathJaw*this.breathHeat)),this.beat+=e*Kr*h*i.animationSpeed,this.jaw=e>0?Le(this.jaw,b,.002,e):b;let x=-Math.cos(this.beat)*t.bob*(g/Math.max(.05,t.flapAmplitude))*.6;this.root.position.set(this.pos.x,this.pos.y+x,this.pos.z),ni.set(this.pitch,this.yaw,this.roll,`YXZ`),this.root.quaternion.setFromEuler(ni);let ee=this.rig?t.wingspan/Math.max(.01,this.rig.wingspan):1;this.frame.scale.setScalar(ee),this.root.updateMatrixWorld(!0),this.dragon?(hr(this.dragon,{dt:e*i.animationSpeed,idleWeight:t.idleWeight,phase:this.beat,flap:g,dihedral:v,sweep:_,jaw:this.jaw,neckPitch:y,aim:this.aimWeight>.001?this.aim:null,aimWeight:this.aimWeight,aimLimit:t.aimLimit,tailSway:t.tailSway,time:r}),or(this.dragon,this.mouth)):this.mouth.copy(this.root.position).addScaledVector(qr,-.2),this.position.lerpVectors(this.centre,this.root.position,.3),this.position.y=Math.min(this.position.y,2.5),this.root.visible=!!this.dragon&&a!==Gr.GONE&&this.burnout<=0}_breathe(e,t,n){let r=this.show,i=n.arrive1,a=n.trace1,o=O((r-n.arrive1)/Math.max(.6,t.traceTime)),s=this._fireAngle(o);this.breathAt.set(this.centre.x+Math.cos(s)*t.zoneRadius,0,this.centre.z+Math.sin(s)*t.zoneRadius);let c=+(r>i-.35&&r<a+.2);this.aimWeight=e>0?Le(this.aimWeight,c,.004,e):c,this.aim.copy(this.breathAt);let l=Math.max(.5,this.mouth.distanceTo(this.breathAt)),u=Math.max(2,t.breathSpeed),d=r>=i?O((r-i)*u/l):0,f=r>=a?O((r-a)*u/l):0,p=d>0&&f<1;this.breath.visible=p&&this.root.visible,this.breathHeat=p?O(d*4)*(1-f):0,p&&e>0&&this.ctx.shake.rumble(t.breathShake*this.breathHeat,e),this.throat=r>i-.4&&r<a?k(i-.4,i,r):this.breathHeat;let m=this.breathMaterial.uniforms;m.uExtend.value=d,m.uCut.value=f,m.uLength.value=l,m.uFrom.value.copy(this.mouth),m.uTo.value.copy(this.breathAt),this.dragon?.head?this.dragon.head.getWorldPosition(ti):ti.copy(this.root.position),ei.subVectors(this.mouth,ti).normalize(),m.uBend.value.lerpVectors(this.mouth,this.breathAt,.45).addScaledVector(ei,l*.18).addScaledVector(this.vel,-(l/u)*t.breathBend)}_burnBodies(e,t,n){let r=this.ctx.dummies,i=this.show,a=t.zoneRadius,o=D.dummies.bodyRadius;if(r?.findBodies&&i>n.arrive1&&this.burnout<=0){let e=this._traced(t,n),s=r.findBodies(this.centre.x,this.centre.z,a+t.ringThick+.4,this._bodies);for(let r of s){if(this._isBurning(r))continue;let s=r.alive?r.position:r.bodyPoint(Qr)??r.position,c=s.x-this.centre.x,l=s.z-this.centre.z,u=Math.hypot(c,l),d=((Math.atan2(l,c)-this.startAngle)*this.turn%Kr+Kr)%Kr,f=Math.abs(u-a)<t.ringThick+o+.15&&e-d>.08,p=i>n.spread0&&u>this.frontRadius-o;(f||p)&&this._ignite(r,c,l,u,t)}}let s=t.burn,c=P.uTime.value,l=D.global,u=0;for(let t of this._burning){let n=t.dummy;if(n){if(n.state===`gone`||n.alive){t.dummy=null;continue}u++,t.time+=e,n.corrode(O(t.time*Math.max(0,s.stain)),s.look),t.time>=s.onset&&(t.eaten=Math.min(1,t.eaten+Math.max(0,s.rate)*e),n.consume(t.eaten)),t.eaten>=1&&(t.dummy=null)}}if(u>0){let t=this._bodyFlames.tick(e,s.flames*u*l.particleCount);for(let e=0;e<t;e++){let e=Math.floor(Math.random()*u),t=null,n=1;for(let r of this._burning)if(r.dummy&&e--===0){t=r.dummy,n=1-r.eaten;break}t&&(t.bodyPoint(Qr)||Qr.copy(t.position).setY(.6),U.position.copy(Qr),U.direction.set(0,1,0),U.radius=.45,U.speed=1.6,U.speedVariance=.5,U.spread=.35,U.size=.55*(.4+.6*n),U.sizeVariance=.4,U.life=.75,U.lifeVariance=.4,U.spin=1.2,U.tint=null,U.inherit=null,U.time=c,this.flames.emit(1,U),Math.random()<.6&&(U.size=.07,U.speed=1.4,U.life=1.6,U.spread=.7,this.embers.emit(1,U)),Math.random()<.18&&(U.size=.6,U.speed=.9,U.life=2.2,U.radius=.3,U.spin=.6,this.smoke.emit(1,U)))}}}_isBurning(e){for(let t of this._burning)if(t.dummy===e)return!0;return!1}_ignite(e,t,n,r,i){let a=this._burning.find(e=>!e.dummy);if(!a)return;let o=D.global,s=r>.001?-t/r:this.direction.x,c=r>.001?-n/r:this.direction.z;e.alive&&e.kill(s,c,i.burnHit),a.dummy=e,a.time=0,a.eaten=0,Qr.copy(e.position).setY(D.dummies.height*.55),this.ctx.bursts.spawn($e.FIRE,Qr,{radius:.1,endRadius:.75,life:.3,intensity:1.2*o.explosionIntensity,opacity:.5,displace:.5,colorA:j(i.colorCore),colorB:j(i.colorMid),colorC:j(i.colorEdge)}),Qr.setY(0),this.ctx.decals.spawn(R.SCORCH,Qr,{radius:1.2,life:6,intensity:.7,colorA:j(i.colorMid)}),this.lightBoost=Math.max(this.lightBoost,8*o.explosionIntensity)}_traced(e,t){let n=this.show;if(n<t.arrive1)return 0;let r=Kr/Math.max(.6,e.traceTime);return Math.min(Kr+e.ringGrow*4,Math.max(0,(n-t.arrive1-.12)*r))}_fireLife(e){return(1-.3*k(e.spread1,e.end,this.show))*(1-k(0,.5,this.burnout))}_dress(e){let t=D.global,n=this.plan,r=this.show,i=e.zoneRadius,a=t.opacity,o=this.u>=1,s=this._fireLife(n),c=o?this._traced(e,n):0,l=(r-n.spread0)/Math.max(.3,e.spreadTime);this.frontRadius=o&&r>=n.spread0?i*(1-l):i+e.frontWobble*3+1;let u=t=>{t.uTempCore.value=e.tempCore,t.uTempEdge.value=e.tempEdge,t.uEmissionCurve.value=e.emissionCurve,t.uPalette.value=e.palette,t.uColorCore.value.copy(j(e.colorCore)),t.uColorMid.value.copy(j(e.colorMid)),t.uColorEdge.value.copy(j(e.colorEdge)),t.uColorEmber.value.copy(j(e.colorEmber))};{let i=A.outBack(O(r/Math.max(.05,e.portalOpen))),s=1-A.inQuad(O((r-n.arrive1-.25)/.6)),c=A.outBack(O((r-(n.depart0-e.portalOpen*.8))/Math.max(.05,e.portalOpen))),l=1-A.inQuad(O((r-n.depart1-.05)/.45)),d=o?Math.max(i*s,c*l)*(1-this.burnout):0;this.portalOpenNow=d;let f=this.portalMaterial.uniforms;u(f),f.uOpen.value=Math.max(0,d),f.uSpin.value=e.portalSpin*this.turn,f.uIntensity.value=e.portalIntensity*t.glow*t.shaderIntensity,f.uVoid.value=e.portalVoid,f.uFade.value=a,this.portal.visible=o&&d>.002,this.portal.position.copy(this.portalAt),Xr.copy(this.portalAt).add(this.portalNormal),this.portal.lookAt(Xr),this.portal.scale.setScalar(e.portalRadius*2*Yr)}{let a=this.act===Gr.PORTAL||this.act===Gr.ARRIVE||this.act===Gr.DEPART||this.act===Gr.GONE,o=O(c/Kr*.7+(r>=n.spread0?.3+.7*O(1-this.frontRadius/i):0));for(let n of this.hideMaterials){let r=n.userData.dragon;r.uRevealOn.value=+!!a,r.uRevealPoint.value.copy(this.portalAt),r.uRevealNormal.value.copy(this.portalNormal),r.uRevealWidth.value=e.revealWidth,r.uRevealGlow.value=e.revealGlow*t.glow,r.uRevealColor.value.copy(j(e.colorMid)),r.uMouth.value.copy(this.mouth),r.uThroat.value=(this.throat??0)*e.throatGlow*t.glow+this.jaw*.6,r.uThroatRadius.value=.55*(e.wingspan/8.5),r.uThroatColor.value.copy(j(e.colorMid)),r.uUnder.value=e.underGlow*(.15+o*s)*t.glow,r.uUnderColor.value.copy(j(e.colorHot)),r.uRim.value=e.dragonRim*t.fresnel,r.uRimPower.value=e.dragonRimPower,r.uRimColor.value.copy(j(e.colorRim)),r.uDissolve.value=0}if(this.dragon)for(let e of this.dragon.meshes)e.castShadow=!a}{let n=this.groundMaterial.uniforms;n.uCentre.value.copy(this.centre),n.uRadius.value=i,n.uStart.value=this.startAngle,n.uDir.value=this.turn,n.uTraced.value=c,n.uBand.value=e.ringBand,n.uFront.value=this.frontRadius,n.uWobble.value=e.frontWobble,n.uFrontWidth.value=e.frontWidth,n.uFrontGlow.value=e.frontGlow*t.glow*O(this.frontRadius+.6),n.uHeatReach.value=e.heatReach,n.uHeat.value=(.25+.75*s)*(1-k(.1,.8,this.burnout)),n.uChar.value=e.charDark,n.uCharFade.value=1-k(.35,1,this.burnout),n.uCrackScale.value=e.crackScale,n.uCrackWidth.value=e.crackWidth,n.uCrackGlow.value=e.crackGlow*t.glow,n.uEmberGlow.value=e.groundEmbers*t.glow,n.uAsh.value=e.ash,n.uFlash.value=this.lightBoost*.004,n.uColorChar.value.copy(j(e.colorChar)),n.uColorAsh.value.copy(j(e.colorAsh)),n.uColorHot.value.copy(j(e.colorHot)),n.uColorCrack.value.copy(j(e.colorCrack)),n.uColorEmber.value.copy(j(e.colorMid)),this.ground.position.set(this.centre.x,.025,this.centre.z),this.ground.scale.setScalar(i*2.8)}{let n=this.ringMaterial.uniforms;u(n),n.uCentre.value.copy(this.centre),n.uRadius.value=i,n.uHeight.value=e.ringHeight*1.6,n.uThick.value=e.ringThick,n.uWobble.value=0,n.uStart.value=this.startAngle,n.uDir.value=this.turn,n.uTraced.value=c,n.uGrow.value=e.ringGrow,n.uFlare.value=e.ringFlare,n.uNoiseScale.value=e.ringNoiseScale*t.noiseFrequency,n.uRise.value=e.ringRise*t.noiseSpeed,n.uShred.value=e.ringShred*t.noiseStrength,n.uIntensity.value=e.ringIntensity*t.glow*t.shaderIntensity,n.uOpacity.value=a,n.uLife.value=s/1.6,this.ring.visible=o&&c>.001&&s>.002}{let s=this.frontMaterial.uniforms;u(s);let c=this.frontRadius,l=k(0,.35,r-n.spread0),d=O(c/1.2);s.uCentre.value.copy(this.centre),s.uRadius.value=Math.max(.05,c),s.uHeight.value=e.frontHeight*1.6,s.uThick.value=e.ringThick*.8,s.uWobble.value=e.frontWobble*.2,s.uSeed.value=this.groundMaterial.uniforms.uSeed.value,s.uStart.value=0,s.uDir.value=1,s.uTraced.value=100,s.uGrow.value=.01,s.uFlare.value=.4,s.uNoiseScale.value=e.ringNoiseScale*t.noiseFrequency,s.uRise.value=e.ringRise*t.noiseSpeed,s.uShred.value=e.ringShred*1.4*t.noiseStrength,s.uIntensity.value=e.ringIntensity*.8*t.glow*t.shaderIntensity,s.uOpacity.value=a,s.uLife.value=l*d/1.6,this.frontWall.visible=o&&r>=n.spread0&&c>.05&&c<i}{let c=this.blazeMaterial.uniforms;u(c),c.uCentre.value.copy(this.centre),c.uRadius.value=i,c.uSeed.value=this.groundMaterial.uniforms.uSeed.value,c.uWobble.value=e.frontWobble,c.uClock.value=o?r-n.spread0:-100,c.uSpreadTime.value=Math.max(.3,e.spreadTime),c.uHeight.value=e.blazeHeight,c.uWidth.value=e.blazeWidth,c.uBurnTime.value=e.blazeBurn,c.uSustain.value=e.blazeSustain,c.uLeap.value=e.blazeLeap,c.uLife.value=s,c.uNoiseScale.value=e.blazeNoiseScale*t.noiseFrequency,c.uRise.value=e.ringRise*t.noiseSpeed,c.uShred.value=e.ringShred*t.noiseStrength,c.uIntensity.value=e.blazeIntensity*t.glow*t.shaderIntensity,c.uOpacity.value=a,this.blaze.visible=o&&r>=n.spread0&&s>.002}{let n=this.breathMaterial.uniforms;u(n),n.uWidthMouth.value=e.breathWidth*(e.wingspan/8.5),n.uWidthEnd.value=e.breathSpread,n.uCore.value=e.breathCore,n.uFlow.value=e.breathSpeed*t.particleSpeed,n.uNoiseScale.value=e.breathNoiseScale*t.noiseFrequency,n.uShred.value=e.breathShred*t.noiseStrength,n.uIntensity.value=e.breathIntensity*t.glow*t.shaderIntensity,n.uOpacity.value=a}{let a=this.hazeMaterial.uniforms,l=O(c/Kr*.5+(r>=n.spread0?.5:0))*s;a.uWidth.value=i*2.4,a.uHeight.value=e.hazeHeight,a.uStrength.value=e.heatHaze*t.distortion,a.uFade.value=l*(1-k(.2,.9,this.burnout)),this.haze.position.set(this.centre.x,0,this.centre.z),this.haze.visible=o&&a.uFade.value>.01}{let n=this.flames.uniforms;this.flames.setGradient(j(e.colorMid),j(e.colorMid),j(e.colorMid),j(e.colorEdge)),n.uGravity.value.set(0,3,0),n.uDrag.value=2.4,n.uTurbulence.value=.9*t.turbulence,n.uTurbFrequency.value=.8,n.uTurbSpeed.value=.6,n.uEndSize.value=1.4,n.uSizeIn.value=.08,n.uFadeIn.value=.06,n.uFadeOut.value=.8,n.uGlow.value=1.5*t.glow,n.uOpacity.value=.75*a}{let n=this.embers.uniforms;this.embers.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorEdge)),n.uGravity.value.set(0,1.5,0),n.uDrag.value=1.1,n.uTurbulence.value=1*t.turbulence,n.uTurbFrequency.value=.7,n.uTurbSpeed.value=.5,n.uEndSize.value=.3,n.uSizeIn.value=.05,n.uFadeIn.value=.05,n.uFadeOut.value=.5,n.uGlow.value=2.6*t.glow,n.uOpacity.value=a}{let n=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorEdge)),n.uGravity.value.set(0,-9,0),n.uDrag.value=1.4,n.uTurbulence.value=.2,n.uStretch.value=.08,n.uEndSize.value=.3,n.uFadeOut.value=.5,n.uGlow.value=2.4*t.glow,n.uOpacity.value=a}{let n=this.smoke.uniforms;this.smoke.setGradient(j(`#4a3a30`),j(`#2a221e`),j(`#18130f`),j(`#0e0b09`)),n.uGravity.value.set(0,1,0),n.uDrag.value=1.6,n.uTurbulence.value=.6*t.turbulence,n.uTurbFrequency.value=.6,n.uEndSize.value=3.2,n.uFadeIn.value=.15,n.uFadeOut.value=.45,n.uGlow.value=.3,n.uOpacity.value=e.smokeOpacity*a}{let n=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorMid)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=1.6,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.3,n.uGlow.value=2.4*t.glow,n.uOpacity.value=a}}_emitters(e,t,n){let r=D.global,i=P.uTime.value,a=t.zoneRadius,o=this.show,s=this._fireLife(n);if(U.tint=null,U.inherit=null,U.time=i,this.breath.visible){let n=this.breathMaterial.uniforms,i=n.uFrom.value,a=n.uBend.value,o=n.uTo.value,s=n.uCut.value,c=n.uExtend.value,l=this._breathPuffs.tick(e,t.breathPuffs*r.particleCount);ri.copy(this.vel).multiplyScalar(.35);for(let e=0;e<l;e++){let e=s+(c-s)*Math.random()**.8,n=1-e;U.position.set(0,0,0).addScaledVector(i,n*n).addScaledVector(a,2*n*e).addScaledVector(o,e*e),U.direction.set(0,0,0).addScaledVector(a,2*n).addScaledVector(i,-2*n).addScaledVector(o,2*e).addScaledVector(a,-2*e).normalize(),U.radius=t.breathSpread*.3*e+.05,U.speed=t.breathSpeed*.35,U.speedVariance=.4,U.spread=.25,U.size=(t.breathWidth+t.breathSpread*e)*1.1,U.sizeVariance=.4,U.life=.32,U.lifeVariance=.4,U.spin=2,U.inherit=ri,this.flames.emit(1,U)}if(U.inherit=null,c>=.98){let n=this._splash.tick(e,t.splashRate*r.particleCount*this.breathHeat);for(let e=0;e<n;e++){let e=Math.random()*Kr;U.position.copy(o).setY(.25),U.direction.set(Math.cos(e),.55,Math.sin(e)).normalize(),U.radius=.3,U.speed=4.5,U.speedVariance=.5,U.spread=.3,U.size=.7,U.sizeVariance=.4,U.life=.55,U.lifeVariance=.4,U.spin=1.5,this.flames.emit(1,U)}let i=this._sparks.tick(e,t.breathSparks*r.particleCount*this.breathHeat);for(let e=0;e<i;e++)U.position.copy(o).setY(.2),U.direction.set(Math.random()-.5,1.2,Math.random()-.5).normalize(),U.radius=.4,U.speed=6.5,U.speedVariance=.5,U.spread=.6,U.size=.05,U.sizeVariance=.5,U.life=.7,U.lifeVariance=.4,U.spin=0,this.sparks.emit(1,U)}}let c=this._traced(t,n);if(c>.01){let n=this._ringEmbers.tick(e,t.ringEmbers*r.particleCount*s*(1-this.burnout)),i=Math.min(c,Kr);for(let e=0;e<n;e++){let e=this.startAngle+this.turn*Math.random()*i,n=a+(Math.random()-.5)*t.ringThick*2;U.position.set(this.centre.x+Math.cos(e)*n,.3+Math.random()*t.ringHeight*.6,this.centre.z+Math.sin(e)*n),U.direction.set(0,1,0),U.radius=.1,U.speed=1.6,U.speedVariance=.6,U.spread=.6,U.size=.07,U.sizeVariance=.6,U.life=1.8,U.lifeVariance=.5,U.spin=0,this.embers.emit(1,U),Math.random()<.35&&(U.position.y=.2,U.radius=.25,U.speed=1.2,U.size=.75,U.life=.6,U.spin=1.4,this.flames.emit(1,U))}}let l=Math.min(a,a-this.frontRadius);if(o>=n.spread0&&l>.05){let n=Math.max(0,this.frontRadius),i=1-n*n/(a*a),o=e=>{let t=Math.random()*Kr,r=Math.sqrt(n*n+Math.random()*(a*a-n*n));return e.set(this.centre.x+Math.cos(t)*r,0,this.centre.z+Math.sin(t)*r)},c=this._fieldPuffs.tick(e,t.fieldPuffs*i*r.particleCount*s*(1-this.burnout)**3);for(let e=0;e<c;e++)o(U.position).setY(.25),U.direction.set(0,1,0),U.radius=.3,U.speed=2.4,U.speedVariance=.5,U.spread=.2,U.size=.45,U.sizeVariance=.4,U.life=.5,U.lifeVariance=.4,U.spin=1.2,this.flames.emit(1,U);let l=this.burnout>0?t.lingerEmbers*(1-this.burnout):0,u=this._fieldEmbers.tick(e,(t.fieldEmbers*i*s+l)*r.particleCount);for(let e=0;e<u;e++)o(U.position).setY(.1+Math.random()*.4),U.direction.set(0,1,0),U.radius=.1,U.speed=1.3,U.speedVariance=.6,U.spread=.6,U.size=.07,U.sizeVariance=.6,U.life=2.2,U.lifeVariance=.5,U.spin=0,this.embers.emit(1,U);let d=t.smokeRate*i*(.5+.5*s)*(1-k(.4,1,this.burnout)),f=this._smoke.tick(e,d*r.particleCount);for(let e=0;e<f;e++)o(U.position).setY(t.blazeHeight*.8),U.direction.set(0,1,0),U.radius=.6,U.speed=1.2,U.speedVariance=.5,U.spread=.3,U.size=1.3,U.sizeVariance=.4,U.life=3.2,U.lifeVariance=.3,U.spin=.5,this.smoke.emit(1,U)}}_fieldLights(e,t,n){let r=D.global,i=this._fireLife(n),a=t.zoneRadius,o=this.show;if(this.fieldLight){let r=O(this._traced(t,n)/Kr),s=o>=n.spread0?O(1-Math.max(0,this.frontRadius)/a):0,c=.85+.15*Math.sin(o*9.1)*Math.sin(o*3.3+1.1);Qr.set(this.centre.x,1.4,this.centre.z),this.lightColor.copy(j(t.colorHot)),this.ctx.lights.set(this.fieldLight,Qr,this.lightColor,t.fieldLight*(r*.45+s*.75)*i*c,t.fieldLightRadius,e)}if(this.hotLight){let n=0;this.breath.visible?(this.hotAt.copy(this.breathAt).lerp(this.mouth,.35).setY(Math.max(.8,this.hotAt.y)),n=t.breathLight*this.breathHeat):this.portalOpenNow>.01&&(this.hotAt.copy(this.portalAt).addScaledVector(this.portalNormal,1.5),n=t.portalLight*this.portalOpenNow),this.lightColor.copy(j(t.colorMid)),this.ctx.lights.set(this.hotLight,this.hotAt,this.lightColor,n*r.explosionIntensity,t.portalLightRadius,e)}}_updateLight(e,t){if(!this.light)return;let n=this.config,r=this.u>=1&&this.root.visible?this.root.position:this.position;this.lightColor.copy(j(n.lightColor)),this.ctx.lights.set(this.light,r,this.lightColor,n.lightIntensity*t*this.lightShimmer()+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}lightShimmer(){let e=this.config,t=this.age,n=Math.sin(t*e.lightGutterSpeed)*Math.sin(t*e.lightGutterSpeed*.37+1.3),r=this.u<1?.5:+!!this.root.visible;return(1-e.lightGutter*.5+e.lightGutter*.5*n)*r}dispose(){super.dispose();for(let e of this.hideMaterials)e.dispose();this.portalMaterial.dispose(),this.groundMaterial.dispose(),this.ringMaterial.dispose(),this.frontMaterial.dispose(),this.blazeMaterial.dispose(),this.breathMaterial.dispose(),this.hazeMaterial.dispose(),this.portal.geometry.dispose(),this.ground.geometry.dispose(),this.ring.geometry.dispose(),this.blaze.geometry.dispose(),this.breath.geometry.dispose(),this.haze.geometry.dispose()}},si=33,ci=9,li=4,ui=69,di=new v,fi=new v,pi=new v,mi=new v,hi=new v,gi=new v,_i=new v;function vi(e,t){return t.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),t.addScaledVector(e,-t.dot(e)),t.lengthSq()<1e-8&&t.set(e.y,-e.x,0),t.normalize()}function yi(e,t,n,r,i,a,o,s){let c=t+n-1;e[t].copy(r),e[c].copy(i),gi.subVectors(i,r);let l=gi.length();gi.multiplyScalar(1/Math.max(1e-6,l));let u=l*a;for(let r=n-1;r>1;r>>=1){let i=r>>1;for(let a=i;a<n-1;a+=r){let n=e[t+a];n.addVectors(e[t+a-i],e[t+a+i]).multiplyScalar(.5),vi(gi,_i),n.addScaledVector(_i,(Math.random()-.5)*2*u)}u*=.55}if(o!==0)for(let r=1;r<n-1;r++){let i=r/(n-1);e[t+r].addScaledVector(s,Math.sin(i*Math.PI)*o*l)}}var bi=class{constructor(e){this.material=e,this.points=[];for(let e=0;e<ui;e++)this.points.push(new v);this.strips=[];for(let e=0;e<5;e++)this.strips.push({start:0,count:0,width:1,bright:1});this.stripCount=0;let t=ui*2;this.position=new S(new Float32Array(t*3),3),this.uv=new S(new Float32Array(t*2),2),this.bright=new S(new Float32Array(t),1);let n=[],r=(e,t)=>{for(let r=e;r<e+t-1;r++){let e=r*2;n.push(e,e+1,e+2,e+1,e+3,e+2)}};r(0,si);for(let e=0;e<li;e++)r(si+e*ci,ci);this.geometry=new fe,this.geometry.setAttribute(`position`,this.position),this.geometry.setAttribute(`aUv`,this.uv),this.geometry.setAttribute(`aBright`,this.bright),this.geometry.setIndex(n),this.mesh=new l(this.geometry,e),this.mesh.layers.set(M.VFX),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15,this.mesh.visible=!1,this.mesh.matrixAutoUpdate=!1,this.from=new v,this.to=new v,this.bow=new v(0,1,0),this.alive=!1,this.age=0,this.opts={width:.1,jag:.2,arch:0,forks:3,life:.4,leader:.05,restrikes:3,restrikeRate:22,intensity:3},this._nextRestrike=0,this._restrikesLeft=0,this._flash=1}fire(e,t,n,r=null){this.from.copy(e),this.to.copy(t),Object.assign(this.opts,n),r?this.bow.copy(r):this.bow.set(0,1,0),this.alive=!0,this.age=0,this._restrikesLeft=Math.max(0,Math.round(this.opts.restrikes)),this._nextRestrike=this.opts.leader+1/Math.max(1,this.opts.restrikeRate),this._flash=1,this._solve(),this.mesh.visible=!0}kill(){this.alive=!1,this.mesh.visible=!1}_solve(){let e=this.opts,t=this.points;yi(t,0,si,this.from,this.to,e.jag,e.arch,this.bow);let n=this.strips[0];n.start=0,n.count=si,n.width=1,n.bright=1,this.stripCount=1;let r=this.from.distanceTo(this.to),i=Math.min(li,Math.max(0,Math.round(e.forks)));for(let n=0;n<i;n++){let i=5+Math.floor(Math.random()*(si-12));di.copy(t[i]),pi.subVectors(t[i+1],t[i-1]).normalize(),vi(pi,_i),mi.copy(pi).addScaledVector(_i,.6+Math.random()*.7).normalize();let a=r*(.12+Math.random()*.22)*(1-i/si*.5);fi.copy(di).addScaledVector(mi,a);let o=si+n*ci;yi(t,o,ci,di,fi,e.jag*1.3,0,this.bow);let s=this.strips[this.stripCount++];s.start=o,s.count=ci,s.width=.45+Math.random()*.2,s.bright=.4+Math.random()*.25,s.along=i/(si-1)}n.along=0}update(e,t){if(!this.alive)return;this.age+=e;let n=this.opts;this._restrikesLeft>0&&this.age>=this._nextRestrike&&(this._restrikesLeft--,this._nextRestrike+=1/Math.max(1,n.restrikeRate),this._solve(),this._flash=.65+Math.random()*.7),this._flash+=(1-this._flash)*Math.min(1,e*20);let r=Math.max(n.leader+.02,n.life);if(this.age>=r){this.kill();return}let i=Math.min(1,this.age/Math.max(.001,n.leader)),a=Math.max(0,(this.age-n.life*.35)/(n.life*.65)),o=(1-a*a)*this._flash,s=this.material.uniforms;s.uHead.value=i,s.uFade.value=o,s.uIntensity.value=n.intensity,this._build(t,n.width)}_build(e,t){let n=this.position.array,r=this.uv.array,i=this.bright.array,a=this.points,o=0;for(let s=0;s<this.stripCount;s++){let c=this.strips[s],l=c.count;for(let u=0;u<l;u++){let d=a[c.start+u],f=a[c.start+Math.max(0,u-1)],p=a[c.start+Math.min(l-1,u+1)];pi.subVectors(p,f),mi.subVectors(e,d),hi.crossVectors(pi,mi);let m=hi.length();m>1e-8?hi.multiplyScalar(1/m):hi.set(1,0,0);let h=u/(l-1),g=s===0?1-.35*h:1-h*.9,_=t*c.width*g,v=s===0?h:c.along+h*.15;for(let e=-1;e<=1;e+=2)n[o*3+0]=d.x+hi.x*_*e,n[o*3+1]=d.y+hi.y*_*e,n[o*3+2]=d.z+hi.z*_*e,r[o*2+0]=v,r[o*2+1]=e,i[o]=c.bright,o++}}this.position.needsUpdate=!0,this.uv.needsUpdate=!0,this.bright.needsUpdate=!0;let s=this.stripCount-1;this.geometry.setDrawRange(0,(si-1+s*(ci-1))*6)}dispose(){this.geometry.dispose(),this.material.dispose()}},xi=Object.freeze({outer:`ring.outer_2`,middle:`ring.middle_1`,inner:`ring.inner_0`,rune:`rune_3`}),Si=Object.freeze({spin:`gyro_spin`}),Ci=new ue,wi=new ue,Ti=new v;function Ei(e,{height:t=2.2}={}){let n=e.scene,r=new Map((e.animations??[]).map(e=>[e.name,e])).get(Si.spin)??e.animations?.[0]??null;r||console.warn(`[GyroscopeRig] the export carries no spin clip — the rings will hold still`);let i=new te(n);r&&i.clipAction(r).play(),i.update(0),n.updateMatrixWorld(!0);let a=[];n.traverse(e=>{e.isMesh&&a.push(e)}),Ci.makeEmpty();for(let e of a)e.geometry.computeBoundingBox(),wi.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),Ci.union(wi);Ci.isEmpty()&&Ci.setFromObject(n);let o=n.getObjectByName(xi.rune);o?o.getWorldPosition(Ti):Ci.getCenter(Ti);let s=Math.max(.001,Ci.max.y-Ci.min.y),c=t/s,l=new T;l.name=`GyroPivot`,l.position.copy(Ti).negate(),l.add(n);let u=new T;u.name=`Gyroscope`,u.scale.setScalar(c),u.add(l),u.updateMatrixWorld(!0),i.stopAllAction(),i.uncacheRoot(n);for(let e of a)e.frustumCulled=!1;let d=Math.max(Math.abs(Ci.max.x-Ti.x),Math.abs(Ci.min.x-Ti.x)),f=Math.max(Math.abs(Ci.max.z-Ti.z),Math.abs(Ci.min.z-Ti.z)),p=Math.max(d,f,s*.4)*c,m=0;for(let e=0;e<8;e++){let t=(e&1?Ci.max.x:Ci.min.x)-Ti.x,n=(e&2?Ci.max.y:Ci.min.y)-Ti.y,r=(e&4?Ci.max.z:Ci.min.z)-Ti.z;m=Math.max(m,Math.hypot(t,n,r))}return{source:u,spin:r,bones:xi,height:t,radius:p,extent:m*c,below:(Ti.y-Ci.min.y)*c}}function Di(e){let t=ge(e.source);t.name=`Gyroscope`;let n=new te(t),r=null;e.spin&&(r=n.clipAction(e.spin),r.setLoop(he,1/0));let i=[];return t.traverse(e=>{e.isMesh&&i.push(e)}),{root:t,mixer:n,spin:r,meshes:i,rings:[e.bones.outer,e.bones.middle,e.bones.inner].map(e=>t.getObjectByName(e)).filter(Boolean),rune:t.getObjectByName(e.bones.rune)}}var Oi={transparent:!0,depthWrite:!1,blending:2,toneMapped:!1},ki=`
  attribute vec2 aUv;
  attribute float aBright;
  varying vec2 vUv;
  varying float vBright;
  void main() {
    vUv = aUv;
    vBright = aBright;
    // The ribbon is already billboarded on the CPU, in world space.
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }
`,Ai=`
  uniform float uIntensity;
  uniform float uFade;
  uniform float uHead;
  uniform float uCoreWidth;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorCore;
  uniform vec3 uColorBolt;
  uniform vec3 uColorGlow;
  varying vec2 vUv;
  varying float vBright;

  void main() {
    // The leader: nothing past the head, and the head itself burns hottest.
    float ahead = vUv.x - uHead;
    if (ahead > 0.0) discard;
    float tip = exp(ahead * 40.0) * step(uHead, 0.999);

    float d = abs(vUv.y);
    float spine = 1.0 - smoothstep(0.0, uCoreWidth, d);
    float sheath = exp(-d * d * 9.0);
    float halo = exp(-d * 3.2) * 0.35;

    vec3 col = uColorGlow * (halo + sheath * 0.6)
             + uColorBolt * sheath * 0.9
             + uColorCore * spine * 2.2;
    col *= vBright * (1.0 + tip * 2.5);
    float a = uIntensity * uFade * uOpacity * uGlobalGlow;
    gl_FragColor = vec4(col * a, 1.0);
  }
`;function ji(){return new h({uniforms:F({uIntensity:{value:3},uFade:{value:1},uHead:{value:1},uCoreWidth:{value:.18},uOpacity:{value:1},uColorCore:{value:new _(`#ffffff`)},uColorBolt:{value:new _(`#d9c4ff`)},uColorGlow:{value:new _(`#7a3cff`)}}),vertexShader:ki,fragmentShader:Ai,side:2,...Oi})}var Mi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ni=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uIntensity;
  uniform float uCharge;
  uniform float uRays;
  uniform float uFlicker;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorCore;
  uniform vec3 uColorGlow;
  uniform vec3 uColorArc;
  varying vec2 vUv;
  ${N}

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float t = uTime;

    // An arc lamp gutters: fast, ragged, never quite out.
    float flick = 1.0 - uFlicker * (0.5 + 0.5 * snoise(vec3(t * 17.0, uSeed, 0.0)));

    float core = exp(-r * r * mix(90.0, 30.0, uCharge));
    float halo = exp(-r * mix(9.0, 4.2, uCharge)) * 0.55;

    // Rays: turning, uneven, each one breathing on its own.
    float n = max(1.0, uRays);
    float ray = 0.0;
    for (int k = 0; k < 2; k++) {
      float fk = float(k);
      float ang = a * n + t * (fk == 0.0 ? 0.7 : -1.1) + fk * 1.7;
      float len = 0.55 + 0.45 * snoise(vec3(floor((a / TAU + 0.5) * n + fk * 0.5), t * 2.0, fk + uSeed));
      ray += pow(abs(cos(ang * 0.5)), 60.0) * exp(-r / max(0.05, len * 0.55));
    }
    // And the four-point glint across it, the shape of a star on a lens.
    float cross = (exp(-abs(p.y) * 60.0) + exp(-abs(p.x) * 60.0)) * exp(-r * 3.0) * 0.6;

    // Electric skin on the halo — cells of brighter blue that crawl.
    float skin = smoothstep(0.55, 1.0, snoise(vec3(p * 6.0, t * 3.0))) * exp(-r * 5.0) * uCharge;

    vec3 col = uColorCore * core * 3.0
             + uColorGlow * halo
             + mix(uColorGlow, uColorCore, 0.5) * ray * uCharge * 1.4
             + uColorCore * cross * uCharge
             + uColorArc * skin * 1.5;
    float edge = 1.0 - smoothstep(0.8, 1.0, r);
    float k = uIntensity * flick * uOpacity * uGlobalGlow * edge;
    gl_FragColor = vec4(col * k, 1.0);
  }
`;function Pi(){return new h({uniforms:F({uIntensity:{value:1},uCharge:{value:0},uRays:{value:6},uFlicker:{value:.3},uSeed:{value:Math.random()*10},uOpacity:{value:1},uColorCore:{value:new _(`#ffffff`)},uColorGlow:{value:new _(`#8a4dff`)},uColorArc:{value:new _(`#5fd8ff`)}}),vertexShader:Mi,fragmentShader:Ni,depthTest:!1,...Oi})}var Fi=`
  uniform float uQuadSize;
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * uQuadSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ii=`
  #define TAU 6.283185307179586
  #define PI 3.141592653589793
  uniform float uTime;
  uniform float uRadius;
  uniform float uReveal;
  uniform float uCharge;
  uniform float uPulse;
  uniform float uSpin;
  uniform float uFill;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorArc;
  varying vec2 vP;

  float band(float d, float w) { return 1.0 - smoothstep(w, w + 0.035, abs(d)); }
  float h11(float x) { return fract(sin(x * 127.1) * 43758.5453); }

  vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

  // Distance to the outline of an equilateral triangle of circumradius R.
  float tri(vec2 p, float R) {
    float inr = R * 0.5;
    float d = -1e3;
    for (int k = 0; k < 3; k++) {
      float ang = PI * 0.5 + float(k) * TAU / 3.0;
      d = max(d, dot(p, vec2(cos(ang), sin(ang))) - inr);
    }
    return d;
  }

  void main() {
    float R = max(0.2, uRadius);
    float r = length(vP);
    if (r > R + 1.0) discard;
    float a = atan(vP.y, vP.x);
    float a01 = a / TAU + 0.5;
    float t = uTime;

    // It draws itself on: a sweep round from the cast's own side, with a hot
    // tip where the line is being written.
    float sweep = uReveal * 1.08;
    float drawn = 1.0 - smoothstep(sweep - 0.04, sweep, a01);
    float writing = exp(-abs(a01 - sweep) * 60.0) * step(uReveal, 0.999);

    /* the outer bands */
    float outer = band(r - R, 0.03) + band(r - (R - 0.34), 0.018) * 0.8;
    // Runes between them: dashes of uneven length, turning.
    float aRune = a01 + t * uSpin * 0.05;
    float cell = floor(aRune * 64.0);
    float within = fract(aRune * 64.0);
    float runeBand = step(R - 0.29, r) * step(r, R - 0.05);
    float runeH = mix(0.3, 1.0, h11(cell));
    float rune = runeBand * step(0.18, within) * step(within, 0.82)
               * step(abs(r - (R - 0.17)), 0.12 * runeH) * step(0.25, h11(cell + 7.0));

    /* the inner ring and its notches, turning the other way */
    float Ri = R * 0.58;
    float aIn = a + t * uSpin * -0.35;
    float inner = band(r - Ri, 0.022);
    float notch = band(r - (Ri - 0.18), 0.012) * step(0.6, fract(aIn / TAU * 12.0));

    /* the hexagram, slowly turning */
    vec2 q = rot(vP, t * uSpin * 0.2);
    float hex = band(tri(q, Ri), 0.02) + band(tri(-q, Ri), 0.02);
    hex *= step(r, Ri + 0.05);

    /* the heart: a small double ring under the core */
    float heart = band(r - R * 0.14, 0.02) + band(r - R * 0.09, 0.012);

    /* spokes, carrying charge inward on every strike and on the charge */
    float spokes = 12.0;
    float sa = abs(fract(a01 * spokes + 0.5) - 0.5) / spokes * TAU * r;
    float spoke = (1.0 - smoothstep(0.0, 0.03, sa)) * step(Ri, r) * step(r, R - 0.34);
    float runIn = fract(r / R * 1.5 + t * (0.6 + 2.0 * uCharge));
    float carry = spoke * (0.25 + smoothstep(0.75, 1.0, runIn) * (0.5 + uCharge));

    /* a faint wash crowded toward the rim, so the middle stays readable */
    float inside = 1.0 - smoothstep(R - 0.05, R, r);
    float fill = uFill * pow(clamp(r / R, 0.0, 1.0), 4.0) * inside;

    /* the strike pulse: a ring running out from the heart */
    float pulseR = (1.0 - uPulse) * R;
    float pulse = exp(-abs(r - pulseR) * 6.0) * uPulse * inside;

    float lines = (outer + rune * 0.75 + inner + notch + hex * 0.85 + heart) * drawn;
    float glow = 0.75 + 0.6 * uCharge + uPulse * 1.2;

    vec3 col = uColorA * lines * glow
             + uColorB * (rune * 0.5 + heart * 0.6) * drawn * (0.4 + uCharge)
             + uColorArc * (carry * drawn + pulse * 1.4)
             + uColorA * fill * (0.6 + uCharge)
             + uColorB * writing * 3.0 * step(abs(r - R), 0.4);
    float k = uIntensity * uOpacity * uGlobalGlow;
    gl_FragColor = vec4(col * k, 1.0);
  }
`;function Li(){return new h({uniforms:F({uQuadSize:{value:14},uRadius:{value:6},uReveal:{value:0},uCharge:{value:0},uPulse:{value:0},uSpin:{value:.3},uFill:{value:.15},uIntensity:{value:1},uOpacity:{value:1},uColorA:{value:new _(`#9b6bff`)},uColorB:{value:new _(`#ffcf7a`)},uColorArc:{value:new _(`#5fd8ff`)}}),vertexShader:Fi,fragmentShader:Ii,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...Oi})}var Ri=`
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,zi=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorCore;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  ${N}

  void main() {
    float t = uTime;
    // Streaks pouring down it, the way light falls down a shaft of dust.
    float s = snoise(vec3(vUv.x * 18.0, vUv.y * 2.0 + t * 3.5, 0.0)) * 0.5 + 0.5;
    float streak = pow(s, 3.0);
    // A shell: bright where it is seen edge on, clear across the middle.
    float facing = abs(dot(normalize(vNormalV), normalize(vViewV)));
    float shell = pow(1.0 - facing, 1.6) * 0.8 + 0.2;
    float ends = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
    vec3 col = mix(uColor, uColorCore, streak * 0.6) * (shell + streak * 0.8);
    float k = uIntensity * ends * uOpacity * uGlobalGlow;
    gl_FragColor = vec4(col * k, 1.0);
  }
`;function Bi(){return new h({uniforms:F({uIntensity:{value:0},uOpacity:{value:1},uColor:{value:new _(`#8a4dff`)},uColorCore:{value:new _(`#ffffff`)}}),vertexShader:Ri,fragmentShader:zi,side:2,...Oi})}function Vi(e){let t={uGyroCore:{value:new v},uRevealR:{value:1e4},uRevealWidth:{value:.2},uRevealColor:{value:new _(`#c58bff`)},uRevealGlow:{value:8},uRimColor:{value:new _(`#9a6bff`)},uRimStrength:{value:.5},uRimPower:{value:2.5},uEmissiveBoost:{value:1},uCharge:{value:0}};return e.userData.gyroUniforms=t,ht(e,e=>{Object.assign(e.uniforms,t),e.vertexShader=gt(e.vertexShader,`#include <common>`,`
          #include <common>
          varying vec3 vGyroWorld;
        `),e.vertexShader=gt(e.vertexShader,`#include <worldpos_vertex>`,`
          #include <worldpos_vertex>
          vGyroWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `),e.fragmentShader=gt(e.fragmentShader,`#include <common>`,`
          #include <common>
          uniform vec3 uGyroCore;
          uniform float uRevealR;
          uniform float uRevealWidth;
          uniform vec3 uRevealColor;
          uniform float uRevealGlow;
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          uniform float uRimPower;
          uniform float uEmissiveBoost;
          uniform float uCharge;
          varying vec3 vGyroWorld;
          float gyroHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
          float gyroNoise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(gyroHash(i), gyroHash(i + vec3(1, 0, 0)), f.x),
                  mix(gyroHash(i + vec3(0, 1, 0)), gyroHash(i + vec3(1, 1, 0)), f.x), f.y),
              mix(mix(gyroHash(i + vec3(0, 0, 1)), gyroHash(i + vec3(1, 0, 1)), f.x),
                  mix(gyroHash(i + vec3(0, 1, 1)), gyroHash(i + vec3(1, 1, 1)), f.x), f.y),
              f.z);
          }
        `),e.fragmentShader=gt(e.fragmentShader,`#include <clipping_planes_fragment>`,`
          #include <clipping_planes_fragment>
          // Torn, not round: the front is pushed about by two octaves of noise.
          vec3 gyroRel = vGyroWorld - uGyroCore;
          float gyroN = gyroNoise(vGyroWorld * 7.0) * 0.65 + gyroNoise(vGyroWorld * 19.0) * 0.35;
          float gyroBeyond = length(gyroRel) - uRevealR + (gyroN - 0.5) * uRevealWidth * 2.0;
          if (gyroBeyond > 0.0) discard;
        `),e.fragmentShader=gt(e.fragmentShader,`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          {
            totalEmissiveRadiance *= uEmissiveBoost;
            float edge = 1.0 - smoothstep(0.0, uRevealWidth, -gyroBeyond);
            float rim = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), uRimPower);
            totalEmissiveRadiance += uRevealColor * edge * uRevealGlow;
            totalEmissiveRadiance += uRimColor * rim * (uRimStrength + uCharge * 1.5);
          }
        `)},`gyroscope-body`),e}var W=Object.freeze({SUMMON:`summon`,CHARGE:`charge`,STORM:`storm`,OVERLOAD:`overload`,DEPART:`depart`,GONE:`gone`}),Hi=Math.PI*2,Ui=28,Wi=16,Gi=new v(0,1,0),Ki=new v,qi=new v,Ji=new v,Yi=new v,Xi=new v,G={position:new v,direction:new v,inherit:null,anchor:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function Zi(e){let t=Math.random()*2-1,n=Math.random()*Hi,r=Math.sqrt(1-t*t);return e.set(Math.cos(n)*r,t,Math.sin(n)*r)}var Qi=class extends Ve{constructor(e){super(`gyro`,e)}get handlesOwnHits(){return!0}get scaleK(){return this.rig?this.config.size/Math.max(.01,this.rig.height):1}get ringRadius(){return(this.rig?this.rig.radius:.9)*this.scaleK}createShaders(){let e=this.ctx.models?.gyro??null;if(this.rig=e,this.root=new T,this.root.name=`GyroRoot`,this.spinner=new T,this.body=new T,this.root.add(this.spinner),this.spinner.add(this.body),this.group.add(this.root),this.gyro=null,this.bodyMaterial=null,this.bodyMeshes=[],e){this.gyro=Di(e);for(let e of this.gyro.meshes){if(!this.bodyMaterial){let t=e.material.clone();this.bodyMaterial=Vi(t)}e.material=this.bodyMaterial,e.layers.set(M.WORLD),e.castShadow=!1,e.receiveShadow=!1,this.bodyMeshes.push(e)}this.body.add(this.gyro.root)}let t=new w(1,1);t.rotateX(-Math.PI/2),this.sigilMaterial=Li(),this.sigil=new l(t,this.sigilMaterial),this.sigil.layers.set(M.VFX),this.sigil.renderOrder=6,this.sigil.frustumCulled=!1,this.group.add(this.sigil);let r=new n(1,1,1,48,1,!0);r.translate(0,.5,0),this.columnMaterial=Bi(),this.column=new l(r,this.columnMaterial),this.column.layers.set(M.VFX),this.column.renderOrder=9,this.column.frustumCulled=!1,this.group.add(this.column),this.coreMaterial=Pi(),this.core=new l(new w(1,1),this.coreMaterial),this.core.layers.set(M.VFX),this.core.renderOrder=16,this.core.frustumCulled=!1,this.group.add(this.core),this.bolts=[];for(let e=0;e<Ui;e++){let e=new bi(ji());this.bolts.push(e),this.group.add(e.mesh)}this.centre=new v,this.corePos=new v,this.act=W.SUMMON,this.show=0,this.appear=0,this.reveal=0,this.charge=0,this.pulse=0,this.kick=0,this.spinRate=1,this.formed=!1,this.overloaded=!1,this.strikeTimer=0,this.hitLight=null,this.hitLightAt=new v,this.hitLightPower=0,this.shadowsOn=!1,this._targets=[],this._chain=[],this._pending=[];for(let e=0;e<Wi;e++)this._pending.push({live:!1,at:0,dummy:null,point:new v,dirX:0,dirZ:1,big:!1});this._motes=new L(60),this._stars=new L(60),this._crawl=new L(6),this._fuseArcs=new L(16),this._fuseSparks=new L(120)}createParticles(){let e=this.ctx.particles;this.motes=e.get(`gyroMote`,{capacity:700,shape:I.SOFT,additive:!0,swirl:!0,softFade:.1}),this.stars=e.get(`gyroStar`,{capacity:500,shape:I.GLINT,additive:!0}),this.sparks=e.get(`gyroSpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.flashes=e.get(`gyroFlash`,{capacity:128,shape:I.GLINT,additive:!0}),this.smoke=e.get(`gyroSmoke`,{capacity:240,shape:I.SMOKE,additive:!1,curl:!0,softFade:.5})}_plan(e){let t=this._planned??={};return t.summon1=Math.max(.2,e.summonTime),t.charge1=t.summon1+Math.max(.1,e.chargeTime),t.storm1=t.charge1+Math.max(.2,e.stormTime),t.overload1=t.storm1+Math.max(.2,e.overloadTime),t.depart1=t.overload1+Math.max(.2,e.departTime),t}_actAt(e,t){return e<t.summon1?W.SUMMON:e<t.charge1?W.CHARGE:e<t.storm1?W.STORM:e<t.overload1?W.OVERLOAD:e<t.depart1?W.DEPART:W.GONE}onSpawn(){this.pointAt(1,this.centre),this.act=W.SUMMON,this.show=0,this.appear=0,this.reveal=0,this.charge=0,this.pulse=0,this.kick=0,this.formed=!1,this.overloaded=!1,this.strikeTimer=0,this.hitLightPower=0,this.spinRate=this.config.spinSummon;for(let e of this._pending)e.live=!1,e.dummy=null;for(let e of this.bolts)e.kill();this._motes.reset(),this._stars.reset(),this._crawl.reset(),this._fuseArcs.reset(),this._fuseSparks.reset(),this.hitLight=this.ctx.lights.acquire(),this._castShadows(!1),this.root.visible=!1,this.sigil.visible=!1,this.column.visible=!1,this.core.visible=!1,this.gyro?.spin&&(this.gyro.spin.reset().play(),this.gyro.mixer.setTime(Math.random()*8))}onDestroy(){this.ctx.lights.release(this.hitLight),this.hitLight=null;for(let e of this.bolts)e.kill();for(let e of this._pending)e.live=!1,e.dummy=null;this.root.visible=!1,this.sigil.visible=!1,this.column.visible=!1,this.core.visible=!1,this._castShadows(!1)}_castShadows(e){if(this.shadowsOn!==e){this.shadowsOn=e;for(let t of this.bodyMeshes)t.castShadow=e}}update(e){if(!this.isActive)return;this.age+=e;let t=this.config;if(this.phase===ze.TRAVEL){let n=this.advance(e);this._fuse(e,t),this._updateLight(e,.35),n&&(this.phase=ze.IMPACT,this._arrive(t)),this._bolts(e),this._dress(t);return}let n=this._plan(t);this.show+=e;let r=this._actAt(this.show,n);if(r!==this.act&&this._enter(r,t),this.act===W.GONE){this.phase=ze.DONE;return}this._perform(e,t,n),this._animate(e,t),this.act===W.STORM&&this._storm(e,t),this._land(t),this._emitters(e,t),this._bolts(e),this._dress(t),this._updateLight(e,this.appear*(.35+.65*Math.min(1.5,this.charge))),this._hitLightFrame(e,t)}_enter(e,t){this.act=e,e===W.STORM&&(this.strikeTimer=1e3),e===W.OVERLOAD&&this._overload(t),e===W.DEPART&&(this._castShadows(!1),this.ctx.shake.add(.12*D.global.cameraShake,2.5,20))}_fuse(e,t){let n=D.global,r=P.uTime.value;this.position.y=.1;let i=this._fuseSparks.tick(e,t.fuseSparks*n.particleCount);for(let a=0;a<i;a++){let i=Math.random()*t.speed*n.speed*e;G.position.copy(this.position).addScaledVector(this.direction,-i),G.direction.set((Math.random()-.5)*.6,1,(Math.random()-.5)*.6),G.radius=.05,G.speed=2.6,G.speedVariance=.6,G.spread=.7,G.size=.035,G.sizeVariance=.5,G.life=.32,G.lifeVariance=.5,G.spin=0,G.anchor=null,G.time=r,this.sparks.emit(1,G)}let a=this._fuseArcs.tick(e,t.fuseArcs);for(let e=0;e<a;e++)Ki.copy(this.position).setY(.12),qi.copy(this.position).addScaledVector(this.direction,-(.7+Math.random()*1.4)).addScaledVector(this.side,(Math.random()-.5)*1.1).setY(.04),this._bolt(Ki,qi,{width:t.boltWidth*.45,jag:.28,arch:.1,forks:1,life:.2,leader:.02,restrikes:1,intensity:t.boltIntensity*.7});G.position.copy(this.position),G.direction.set(0,1,0),G.radius=0,G.speed=0,G.spread=0,G.size=.55,G.sizeVariance=.3,G.life=.06,G.lifeVariance=.2,G.spin=4,G.time=r,Math.random()<.5&&this.flashes.emit(1,G)}_arrive(e){let t=D.global;this.pointAt(1,this.centre),this.show=0,this.act=W.SUMMON,this.root.visible=!!this.gyro,this.sigil.visible=!0,this.column.visible=!0,this.core.visible=!0,this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:e.zoneRadius,life:.7,intensity:.8,width:.05,colorA:j(e.colorSigil),colorB:j(e.colorGlow)}),G.position.copy(this.centre).setY(.2),G.direction.set(0,1,0),G.radius=0,G.speed=0,G.spread=0,G.size=2.4,G.sizeVariance=.1,G.life=.16,G.lifeVariance=.1,G.spin=2,G.anchor=null,G.time=P.uTime.value,this.flashes.emit(1,G),this.lightBoost=20*t.explosionIntensity,this.ctx.shake.add(.15*t.cameraShake,3,22),this._perform(0,e,this._plan(e)),this._animate(0,e)}_perform(e,t,n){let r=this.show,i=D.global,a=O(r/n.summon1),o=O((r-n.overload1)/Math.max(.01,n.depart1-n.overload1)),s=A.outCubic(O((a-.22)/.78)),c=(this.rig?this.rig.extent:2)*this.scaleK+t.revealWidth*2+.1;this.act===W.DEPART?(this.appear=1-A.inQuad(o),this.reveal=c*(1-A.inCubic(o))):(this.appear=A.outQuad(O(a*1.6)),this.reveal=c*s),!this.formed&&a>=this._landAt(t)&&(this.formed=!0,this._castShadows(!0),this._formedPulse(t));let l=0;switch(this.act){case W.SUMMON:l=.15*s;break;case W.CHARGE:l=.15+.85*A.inOutQuad(O((r-n.summon1)/(n.charge1-n.summon1)));break;case W.STORM:l=1;break;case W.OVERLOAD:{let e=O((r-n.storm1)/(n.overload1-n.storm1));l=1+.8*Math.exp(-e*5);break}case W.DEPART:l=1-A.outQuad(o);break;default:break}this.charge=l;let u=t.spinRate;this.act===W.SUMMON?u=t.spinSummon+(t.spinRate-t.spinSummon)*A.outCubic(a):this.act===W.CHARGE?u=t.spinRate+(t.spinStorm-t.spinRate)*(l-.15)/.85:this.act===W.STORM?u=t.spinStorm:this.act===W.OVERLOAD?u=t.spinStorm*2:this.act===W.DEPART&&(u=t.spinStorm+(t.spinDepart-t.spinStorm)*A.inQuad(o)),this.spinRate=u+this.kick*t.strikeKick,this.pulse=Math.max(0,this.pulse-e*2.4),this.kick=Math.max(0,this.kick-e*3),this.columnIntensity=A.outQuad(O(a/.25))*(1-A.inQuad(O((a-.7)/.3)))*t.columnIntensity,this.act===W.DEPART&&(this.columnIntensity=Math.sin(o*Math.PI)*.45*t.columnIntensity),this.sigilReveal=A.inOutCubic(O(a/.55)),this.sigilFade=this.act===W.DEPART?1-A.inQuad(o):1,this.act===W.CHARGE&&this.ctx.shake.rumble(t.chargeRumble*l*i.cameraShake,e)}_landAt(e){return Math.min(1,Math.max(.3,e.landAt))}_animate(e,t){let n=this._plan(t),r=O(this.show/n.summon1),i=O((this.show-n.overload1)/Math.max(.01,n.depart1-n.overload1)),a=this.age,o=this.act===W.SUMMON?.55+.45*A.outBack(O((r-.15)/.85)):1,s=1+this.kick*.04,c=this.scaleK*o*s;this.body.scale.setScalar(c);let l=(this.rig?this.rig.below:1.2)*c,u=this._landAt(t),d=.6*u,f=O((r-d)/Math.max(.01,u-d)),p=l+t.arriveDrop*(1-A.inCubic(f));this.act===W.DEPART&&(p+=t.departRise*A.inQuad(i));let m=Math.sin(a*t.bobRate*Hi)*t.bobAmplitude*this.appear;this.root.position.set(this.centre.x,p+m,this.centre.z),this.corePos.copy(this.root.position),this.position.copy(this.corePos),this.spinner.rotation.set(Math.sin(a*.7)*t.sway,a*t.yawSpeed,Math.sin(a*.53+1.3)*t.sway),this.gyro&&this.gyro.mixer.update(e*this.spinRate*D.global.animationSpeed),this.root.updateMatrixWorld(!0)}_storm(e,t){let n=this.ctx.dummies?.findTargets?.(this.centre.x,this.centre.z,t.zoneRadius,this._targets)??this._targets;this.strikeTimer+=e;let r=Math.max(.05,t.strikeInterval);if(this.strikeTimer<r)return;let i=null;for(let e of n)if(!this._booked(e)){i=e;break}if(i){this.strikeTimer=0,this._strike(this.corePos,i,t,!0);let e=i,n=Math.max(0,Math.round(t.chainJumps));for(let r=0;r<n;r++){let n=this._nearestFree(e,t.chainRange);if(!n)break;this._aim(e,Ki),this._strike(Ki,n,t,!1,(r+1)*t.chainDelay),e=n}}else if(this.strikeTimer>=1/Math.max(.1,t.idleStrikeRate)){this.strikeTimer=0;let e=Math.random()*Hi,n=Math.sqrt(.15+Math.random()*.85)*t.zoneRadius*.9;qi.set(this.centre.x+Math.cos(e)*n,.02,this.centre.z+Math.sin(e)*n),this._groundStrike(this.corePos,qi,t,.75)}}_booked(e){for(let t of this._pending)if(t.live&&t.dummy===e)return!0;return!1}_nearestFree(e,t){let n=this.ctx.dummies?.findTargets?.(e.position.x,e.position.z,t,this._chain)??this._chain;for(let t of n)if(!(t===e||this._booked(t)))return t;return null}_aim(e,t){return t.set(e.position.x,D.dummies.height*O(this.config.aimHeight),e.position.z)}_strike(e,t,n,r,i=0){let a=this._pending.find(e=>!e.live);if(!a)return;this._aim(t,a.point),a.live=!0,a.dummy=t,a.big=r,a.at=this.age+i+n.boltLeader,a.from=a.from??new v,a.from.copy(e),a.fired=!1,a.fireAt=this.age+i,Ji.set(t.position.x-this.centre.x,0,t.position.z-this.centre.z);let o=Ji.length();a.dirX=o>.001?Ji.x/o:this.direction.x,a.dirZ=o>.001?Ji.z/o:this.direction.z,i<=0&&this._fireSlot(a,n)}_fireSlot(e,t){e.fired=!0;let n=e.big?1:.7;Yi.subVectors(e.point,e.from).setY(0).normalize().multiplyScalar(-.2).add(Gi).normalize(),this._bolt(e.from,e.point,{width:t.boltWidth*n,jag:t.boltJag,arch:t.boltArch,forks:t.boltForks,life:t.boltLife,leader:t.boltLeader,restrikes:t.boltRestrikes,intensity:t.boltIntensity*n},Yi),e.big&&(Zi(qi).multiplyScalar(this.ringRadius*.7).add(e.from),this._bolt(qi,e.point,{width:t.boltWidth*.4,jag:t.boltJag*1.4,arch:t.boltArch*1.6,forks:1,life:t.boltLife*.8,leader:t.boltLeader*1.4,restrikes:2,intensity:t.boltIntensity*.5},Yi),this.kick=1,this.pulse=1,this.lightBoost=Math.max(this.lightBoost,t.strikeLight*.5*D.global.explosionIntensity))}_land(e){let t=D.global;for(let n of this._pending){if(!n.live||(!n.fired&&this.age>=n.fireAt&&this._fireSlot(n,e),this.age<n.at))continue;n.live=!1;let r=n.dummy;n.dummy=null,this._impact(n.point,e,n.big?1:.75),!(!r||!r.alive)&&r.kill(n.dirX,n.dirZ,e.hit)&&(Ki.set(r.position.x,0,r.position.z),this.ctx.decals.spawn(R.ARC,Ki,{radius:1.6,life:2.6,intensity:1,colorA:j(e.colorBolt),colorB:j(e.colorGlow)}),this.ctx.decals.spawn(R.SCORCH,Ki,{radius:.7,life:3.2,intensity:.5,colorA:j(e.colorGlow)}),this.ctx.bursts.spawn($e.STORM,n.point,{radius:.2,endRadius:1.5,life:.4,intensity:1.4*t.explosionIntensity,opacity:.8,colorA:j(e.colorBolt),colorB:j(e.colorGlow),colorC:j(e.colorArc)}))}}_impact(e,t,n){let r=D.global,i=P.uTime.value;G.position.copy(e),G.direction.set(0,1,0),G.radius=.1,G.speed=6.5,G.speedVariance=.6,G.spread=1,G.size=.05,G.sizeVariance=.5,G.life=.45,G.lifeVariance=.5,G.spin=0,G.anchor=null,G.time=i,this.sparks.emit(Math.round(t.impactSparks*n*r.particleCount),G),G.speed=0,G.spread=0,G.radius=0,G.size=1.6*n,G.life=.12,G.spin=5,this.flashes.emit(1,G),G.radius=.4,G.speed=1.2,G.size=.4,G.life=.5,G.lifeVariance=.6,G.spin=3,this.stars.emit(Math.round(8*n*r.particleCount),G),G.radius=.2,G.speed=.6,G.spread=.9,G.size=.45,G.life=1.2,G.spin=1,this.smoke.emit(Math.round(3*n),G),this.hitLightAt.copy(e),this.hitLightPower=Math.max(this.hitLightPower,t.strikeLight*n*r.explosionIntensity),this.ctx.shake.add(t.strikeShake*n*r.explosionIntensity*r.cameraShake,4.5,28),t.strikeFlash>0&&this.ctx.flash.trigger(j(t.colorBolt),t.strikeFlash*n*r.explosionIntensity)}_groundStrike(e,t,n,r){Yi.subVectors(t,e).setY(0).normalize().multiplyScalar(-.2).add(Gi).normalize(),this._bolt(e,t,{width:n.boltWidth*r,jag:n.boltJag,arch:n.boltArch,forks:n.boltForks,life:n.boltLife,leader:n.boltLeader,restrikes:n.boltRestrikes,intensity:n.boltIntensity*r},Yi),this._impact(t,n,r*.8),this.ctx.decals.spawn(R.ARC,t,{radius:1.2*r+.4,life:2,intensity:.8,colorA:j(n.colorBolt),colorB:j(n.colorGlow)}),this.pulse=Math.max(this.pulse,.6),this.kick=Math.max(this.kick,.5)}_formedPulse(e){let t=D.global,n=P.uTime.value;this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:e.zoneRadius*.9,life:.8,intensity:1,width:.08,colorA:j(e.colorSigil),colorB:j(e.colorArc)}),this.ctx.decals.spawn(R.CRACK,this.centre,{radius:this.ringRadius*1.3,life:e.summonTime+e.chargeTime+e.stormTime+e.overloadTime+e.departTime,intensity:.7,colorA:j(e.colorSigil),colorB:j(e.colorGlow)}),this.ctx.decals.spawn(R.DUSTRING,this.centre,{radius:e.zoneRadius*.7,life:1.6,intensity:.7,growth:.7,colorA:j(`#8a8496`),colorB:j(`#45414f`)});for(let e=0;e<24;e++){let r=e/24*Hi;G.position.copy(this.corePos),G.direction.set(Math.cos(r),(Math.random()-.5)*.3,Math.sin(r)),G.radius=this.ringRadius*.5,G.speed=7,G.speedVariance=.4,G.spread=.15,G.size=.05,G.sizeVariance=.4,G.life=.5,G.lifeVariance=.4,G.spin=0,G.anchor=null,G.time=n,this.sparks.emit(Math.max(1,Math.round(2*t.particleCount)),G)}G.position.copy(this.corePos),G.radius=0,G.speed=0,G.spread=0,G.size=3.2,G.life=.2,G.spin=2,this.flashes.emit(1,G);let r=Math.round(18*t.particleCount);for(let e=0;e<r;e++){let e=Math.random()*Hi;G.position.set(this.centre.x+Math.cos(e)*.6,.1,this.centre.z+Math.sin(e)*.6),G.direction.set(Math.cos(e),.25,Math.sin(e)),G.radius=.15,G.speed=4,G.speedVariance=.5,G.spread=.25,G.size=.6,G.sizeVariance=.5,G.life=1.3,G.lifeVariance=.4,G.spin=1,this.smoke.emit(1,G)}this.pulse=1,this.lightBoost=30*t.explosionIntensity,this.ctx.shake.add(e.formShake*t.cameraShake,3,20),e.formFlash>0&&this.ctx.flash.trigger(j(e.colorSigil),e.formFlash*t.explosionIntensity)}_overload(e){if(this.overloaded)return;this.overloaded=!0;let t=D.global,n=e.zoneRadius,r=this.ctx.dummies?.findTargets?.(this.centre.x,this.centre.z,n,this._targets)??this._targets;for(let t of r)this._booked(t)||this._strike(this.corePos,t,e,!1);let i=Math.max(0,Math.round(e.novaBolts)),a=Math.random()*Hi;for(let t=0;t<i;t++){let r=a+t/i*Hi+(Math.random()-.5)*.3,o=n*(.85+Math.random()*.15);qi.set(this.centre.x+Math.cos(r)*o,.02,this.centre.z+Math.sin(r)*o),Yi.set(Math.cos(r),0,Math.sin(r)).multiplyScalar(-.2).add(Gi).normalize(),this._bolt(this.corePos,qi,{width:e.boltWidth*.8,jag:e.boltJag,arch:e.boltArch*1.4,forks:e.boltForks,life:e.boltLife*1.6,leader:e.boltLeader*1.5,restrikes:e.boltRestrikes+2,intensity:e.boltIntensity*.85},Yi),this.ctx.decals.spawn(R.ARC,qi,{radius:1.1,life:2.2,intensity:.8,colorA:j(e.colorBolt),colorB:j(e.colorGlow)})}this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:n*1.15,life:.9,intensity:1.3,width:.1,colorA:j(e.colorBolt),colorB:j(e.colorGlow)}),this.ctx.bursts.spawn($e.STORM,this.corePos,{radius:.4,endRadius:n*.4,life:.5,intensity:1.2*t.explosionIntensity,opacity:.25,colorA:j(e.colorBolt),colorB:j(e.colorGlow),colorC:j(e.colorArc)});let o=P.uTime.value;G.position.copy(this.corePos),G.direction.set(0,1,0),G.radius=this.ringRadius*.4,G.speed=9,G.speedVariance=.5,G.spread=1,G.size=.06,G.sizeVariance=.5,G.life=.8,G.lifeVariance=.4,G.spin=0,G.anchor=null,G.time=o,this.sparks.emit(Math.round(160*t.particleCount),G),G.speed=3,G.size=.35,G.life=.7,G.spin=4,this.stars.emit(Math.round(40*t.particleCount),G),G.radius=0,G.speed=0,G.spread=0,G.size=5.5,G.life=.25,this.flashes.emit(1,G),this.pulse=1,this.kick=1.5,this.lightBoost=e.novaLight*t.explosionIntensity,this.hitLightAt.copy(this.centre).setY(.6),this.hitLightPower=e.novaLight*.6*t.explosionIntensity,this.ctx.shake.add(e.novaShake*t.explosionIntensity*t.cameraShake,2.2,24),e.novaFlash>0&&this.ctx.flash.trigger(j(e.colorBolt),e.novaFlash*t.explosionIntensity)}_bolt(e,t,n,r){let i=null,a=-1;for(let e of this.bolts){if(!e.alive){i=e;break}let t=e.age/Math.max(.01,e.opts.life);t>a&&(a=t,i=e)}return i.fire(e,t,n,r),i}_bolts(e){Xi.setFromMatrixPosition(this.ctx.camera.matrixWorld);for(let t of this.bolts)t.update(e,Xi)}_emitters(e,t){let n=D.global,r=P.uTime.value,i=this._plan(t),a=O(this.show/i.summon1),o=this.ringRadius,s=0;this.act===W.SUMMON?s=t.moteRate*(1-a*.4):this.act===W.CHARGE?s=t.moteRate*.6:this.act===W.STORM&&(s=t.moteRate*.15);let c=this._motes.tick(e,s*n.particleCount);for(let e=0;e<c;e++){Zi(Ji),Ji.y*=.6;let e=o*(1.6+Math.random()*2.2);G.position.copy(this.corePos).addScaledVector(Ji,e),G.anchor=this.corePos,G.direction.set(0,1,0),G.radius=0,G.speed=0,G.speedVariance=0,G.spread=0,G.size=t.moteSize,G.sizeVariance=.5,G.life=1,G.lifeVariance=.3,G.spin=0,G.time=r,this.motes.emit(1,G)}G.anchor=null;let l=this.act===W.SUMMON?0:t.starRate*Math.min(1.5,this.charge)*this.appear,u=this._stars.tick(e,l*n.particleCount);for(let e=0;e<u;e++){Zi(Ji);let e=o*(.25+Math.random()*t.starReach);G.position.copy(this.corePos).addScaledVector(Ji,e),G.direction.copy(Ji),G.radius=0,G.speed=.35,G.speedVariance=.6,G.spread=.6,G.size=t.starSize,G.sizeVariance=.6,G.life=.55,G.lifeVariance=.5,G.spin=3,G.time=r,this.stars.emit(1,G)}let d=this.act===W.CHARGE||this.act===W.STORM||this.act===W.OVERLOAD?t.crawlRate*Math.min(1.5,this.charge):0,f=this._crawl.tick(e,d);for(let e=0;e<f;e++)Zi(Ji),qi.copy(this.corePos).addScaledVector(Ji,o*(.75+Math.random()*.35)),Yi.copy(Ji).cross(Gi).normalize(),Yi.lengthSq()<.5&&Yi.set(1,0,0),this._bolt(this.corePos,qi,{width:t.boltWidth*.32,jag:.3,arch:.18,forks:1,life:.16,leader:.025,restrikes:1,intensity:t.boltIntensity*.55},Yi);this.act===W.DEPART&&Math.random()<.8&&(Zi(Ji),G.position.copy(this.corePos).addScaledVector(Ji,this.reveal),G.direction.set(Ji.x*.3,1,Ji.z*.3),G.radius=.05,G.speed=1.6,G.speedVariance=.5,G.spread=.3,G.size=t.starSize*1.3,G.sizeVariance=.5,G.life=.9,G.lifeVariance=.3,G.spin=3,G.time=r,this.stars.emit(Math.round(3*n.particleCount),G))}_hitLightFrame(e,t){this.hitLight&&(this.lightColor.copy(j(t.colorBolt)),this.ctx.lights.set(this.hitLight,this.hitLightAt,this.lightColor,this.hitLightPower,t.strikeLightRadius,e),this.hitLightPower=Math.max(0,this.hitLightPower-this.hitLightPower*9*e-e))}lightShimmer(){let e=this.config?.lightGutter??.3;return 1-e*.5+e*.5*Math.sin(this.age*41)*Math.sin(this.age*17.3+1.1)}_dress(e){let t=D.global,n=t.opacity,r=this.ctx.camera;if(this.bodyMaterial){let n=this.bodyMaterial.userData.gyroUniforms;n.uGyroCore.value.copy(this.corePos),n.uRevealR.value=this.reveal,n.uRevealWidth.value=Math.max(.01,e.revealWidth),n.uRevealColor.value.copy(j(e.revealColor)),n.uRevealGlow.value=e.revealGlow*t.glow,n.uRimColor.value.copy(j(e.rimColor)),n.uRimStrength.value=e.rimStrength*t.fresnel,n.uRimPower.value=e.rimPower,n.uEmissiveBoost.value=1+e.gemGlow*this.charge+this.pulse*e.gemGlow,n.uCharge.value=this.pulse*.6+Math.max(0,this.charge-1)}{let r=this.sigilMaterial.uniforms,i=(e.zoneRadius+1)*2;r.uQuadSize.value=i,r.uRadius.value=e.zoneRadius,r.uReveal.value=this.sigilReveal??0,r.uCharge.value=Math.min(1.6,this.charge),r.uPulse.value=this.pulse,r.uSpin.value=e.sigilSpin*(1+this.charge),r.uFill.value=e.sigilFill,r.uIntensity.value=e.sigilIntensity*(this.sigilFade??1)*t.shaderIntensity,r.uOpacity.value=n,r.uColorA.value.copy(j(e.colorSigil)),r.uColorB.value.copy(j(e.colorSigilGold)),r.uColorArc.value.copy(j(e.colorArc)),this.sigil.position.set(this.centre.x,.035,this.centre.z),this.sigil.scale.setScalar(i)}{let r=this.columnMaterial.uniforms,i=this.columnIntensity??0;r.uIntensity.value=i*t.shaderIntensity,r.uOpacity.value=n,r.uColor.value.copy(j(e.colorGlow)),r.uColorCore.value.copy(j(e.colorBolt)),this.column.visible=this.phase!==ze.TRAVEL&&i>.002;let a=e.columnRadius;this.column.position.set(this.centre.x,0,this.centre.z),this.column.scale.set(a,e.size+e.arriveDrop+9,a)}{let i=this.coreMaterial.uniforms;i.uIntensity.value=e.coreIntensity*this.appear*t.glow,i.uCharge.value=Math.min(1,this.charge),i.uRays.value=Math.max(1,Math.round(e.coreRays)),i.uFlicker.value=e.coreFlicker,i.uOpacity.value=n,i.uColorCore.value.copy(j(e.colorCore)),i.uColorGlow.value.copy(j(e.colorGlow)),i.uColorArc.value.copy(j(e.colorArc));let a=e.coreSize*(.35+.65*this.charge)*(1+this.pulse*.5)*Math.max(.2,this.appear);this.core.position.copy(this.corePos),this.core.quaternion.copy(r.quaternion),this.core.scale.setScalar(a),this.core.visible=this.phase!==ze.TRAVEL&&this.appear>.01}for(let t of this.bolts){if(!t.alive)continue;let r=t.material.uniforms;r.uCoreWidth.value=e.boltCore,r.uOpacity.value=n,r.uColorCore.value.copy(j(e.colorCore)),r.uColorBolt.value.copy(j(e.colorBolt)),r.uColorGlow.value.copy(j(e.colorGlow))}{let r=this.motes.uniforms;this.motes.setGradient(j(e.colorArc),j(e.colorBolt),j(e.colorGlow),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=.05,r.uSwirl.value=e.moteSwirl,r.uSwirlExpand.value=-.97,r.uEndSize.value=.35,r.uSizeIn.value=.15,r.uFadeIn.value=.2,r.uFadeOut.value=.2,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.stars.uniforms;this.stars.setGradient(j(`#ffffff`),j(e.colorStar),j(e.colorArc),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=2,r.uTurbulence.value=.2,r.uEndSize.value=.2,r.uSizeIn.value=.1,r.uFadeIn.value=.05,r.uFadeOut.value=.5,r.uGlow.value=2.6*t.glow,r.uOpacity.value=n}{let r=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorBolt),j(e.colorArc),j(e.colorGlow)),r.uGravity.value.set(0,-11,0),r.uDrag.value=1.6,r.uTurbulence.value=.1,r.uStretch.value=.08,r.uEndSize.value=.3,r.uSizeIn.value=.01,r.uFadeIn.value=0,r.uFadeOut.value=.5,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorBolt),j(e.colorGlow),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=1.5,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.35,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}{let e=this.smoke.uniforms;this.smoke.setGradient(j(`#6d6680`),j(`#4c4759`),j(`#34303d`),j(`#221f28`)),e.uGravity.value.set(0,.7,0),e.uDrag.value=2,e.uTurbulence.value=.4,e.uTurbFrequency.value=1.2,e.uEndSize.value=2.6,e.uFadeIn.value=.1,e.uFadeOut.value=.4,e.uGlow.value=.3,e.uOpacity.value=.3*n}}dispose(){super.dispose(),this.bodyMaterial?.dispose(),this.sigilMaterial.dispose(),this.columnMaterial.dispose(),this.coreMaterial.dispose();for(let e of this.bolts)e.dispose()}},$i=new v;function ea(e){let t=[];e?.scene?.traverse(e=>{if(!e.isMesh||!e.name.startsWith(`Amethyst`))return;e.updateWorldMatrix(!0,!1);let n=e.geometry.clone();n.applyMatrix4(e.matrixWorld),t.push({name:e.name,geometry:ta(n),radius:0})}),t.sort((e,t)=>e.name.localeCompare(t.name)),t.length||(console.warn(`[AmethystRig] no crystals in the export — using a stand-in`),t.push({name:`fallback`,geometry:ta(na()),radius:0}));for(let e of t){let t=e.geometry.attributes.position,n=0;for(let e=0;e<t.count;e++)n=Math.max(n,Math.hypot(t.getX(e),t.getZ(e)));e.radius=n}return{variants:t}}function ta(e){e.computeBoundingBox();let t=e.boundingBox,n=Math.max(.001,t.max.y-t.min.y);t.getCenter($i),e.translate(-$i.x,-$i.y,-$i.z),e.scale(1/n,1/n,1/n);let r=e.getAttribute(`color`),i=e.attributes.position.count,a=new Float32Array(i*3);if(r){for(let e=0;e<i;e++)a[e*3]=r.getX(e),a[e*3+1]=r.getY(e),a[e*3+2]=r.getZ(e);e.deleteAttribute(`color`)}else{let t=e.attributes.position;for(let e=0;e<i;e++)a[e*3]=.5,a[e*3+1]=Math.floor(e/3)*.618%1,a[e*3+2]=t.getY(e)+.5}return e.setAttribute(`aCrystal`,new S(a,3)),e.attributes.normal||e.computeVertexNormals(),e.computeBoundingSphere(),e}function na(){let e=new y(.5,0).toNonIndexed();e.scale(.55,1.4,.5);let t=new fe;return t.setAttribute(`position`,e.attributes.position),t.computeVertexNormals(),t}var ra={transparent:!0,depthWrite:!1,blending:2,toneMapped:!1};function ia({shard:e=!1}={}){let t=new de({name:e?`AmethystShard`:`Amethyst`,color:16777215,metalness:0,roughness:.2,flatShading:!1}),n={uGlobalGlow:P.uGlobalGlow,uTime:P.uTime,uColorDeep:{value:new _},uColorMid:{value:new _},uColorPale:{value:new _},uColorGlow:{value:new _},uColorVein:{value:new _},uCloud:{value:1},uVeins:{value:1},uInner:{value:.3},uRim:{value:.5},uCharge:{value:0},uFlash:{value:0},uSeed:{value:0}};return t.userData.uniforms=n,ht(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute vec3 aCrystal;
           varying vec3 vCrystal;
           varying vec3 vStone;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vCrystal = aCrystal;
           vStone = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           uniform float uGlobalGlow;
           uniform float uTime;
           uniform vec3 uColorDeep;
           uniform vec3 uColorMid;
           uniform vec3 uColorPale;
           uniform vec3 uColorGlow;
           uniform vec3 uColorVein;
           uniform float uCloud;
           uniform float uVeins;
           uniform float uInner;
           uniform float uRim;
           uniform float uCharge;
           uniform float uFlash;
           uniform float uSeed;
           varying vec3 vCrystal;
           varying vec3 vStone;
           ${N}`).replace(`#include <color_fragment>`,`#include <color_fragment>
           // The stone: violet at the foot, clouding to lilac toward the point,
           // every facet a shade off its neighbour.
           float cloud = clamp(vCrystal.x * uCloud, 0.0, 1.0);
           float facet = vCrystal.y;
           float height = vCrystal.z;
           vec3 sP = vStone * 3.0 + uSeed * 13.7;
           float mottle = snoise(sP * 1.7) * 0.5 + 0.5;
           // Dark inclusions, blotched through it at a finer grain.
           float blotch = smoothstep(0.15, 0.65, snoise(sP * 2.4 + 4.0) * 0.5 + 0.5 - cloud * 0.35);
           vec3 stone = mix(uColorDeep, uColorMid, smoothstep(0.1, 0.7, cloud * 0.6 + height * 0.5));
           stone = mix(stone, uColorDeep * 0.6, blotch * 0.7);
           stone = mix(stone, uColorPale, smoothstep(0.62, 0.95, cloud * 0.55 + mottle * 0.45 + height * 0.12) * 0.85);
           stone *= 0.62 + 0.6 * facet;
           diffuseColor.rgb = stone;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           // Polished facets, frosted where it clouds.
           roughnessFactor = mix(0.08, 0.42, smoothstep(0.3, 0.9, cloud * 0.7 + mottle * 0.3));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             vec3 V = normalize(vViewPosition);
             float facing = abs(dot(normal, V));
             // Light held inside: strongest looking straight into a facet,
             // which is where a real point shows you its depth.
             float inner = pow(facing, 2.0) * (0.25 + 0.75 * mottle * mottle);
             // Fracture planes inside the stone, bright white seams.
             // Few of them, and only where the stone is milky.
             float vein = pow(max(0.0, 1.0 - abs(snoise(sP * 0.55 + vec3(0.0, uSeed, 0.0)))), 28.0);
             vein *= smoothstep(0.35, 0.8, cloud * 0.6 + mottle * 0.5);
             float rim = pow(1.0 - facing, 3.0);
             // As it charges the light comes up through it from the foot.
             float rise = smoothstep(0.0, 1.0, uCharge * 1.4 - (1.0 - height) * 0.4);
             float pulse = 0.85 + 0.15 * sin(uTime * 9.0 + uSeed * 6.0 + height * 5.0);
             float clear = 1.0 - blotch * 0.6;
             vec3 glow = uColorGlow * (inner * clear * (uInner + uCharge * 0.9 * rise) + rim * uRim * (0.35 + 0.6 * uCharge)) * pulse
                       + uColorVein * vein * uVeins * (0.15 + uCharge * 0.7)
                       + vec3(1.0) * uFlash * (0.6 + rim);
             totalEmissiveRadiance += glow * uGlobalGlow;
             // A lit stone stops looking like a dull one.
             diffuseColor.rgb *= 1.0 - 0.2 * clamp(uCharge, 0.0, 1.0);
           }`)},e?`amethyst-shard`:`amethyst`),t.userData.sync=()=>{let e=D.amethyst;n.uColorDeep.value.copy(j(e.colorDeep)),n.uColorMid.value.copy(j(e.colorStone)),n.uColorPale.value.copy(j(e.colorPale)),n.uColorGlow.value.copy(j(e.colorGlow)),n.uColorVein.value.copy(j(e.colorVein)),n.uCloud.value=e.stoneCloud,n.uVeins.value=e.stoneVeins,n.uInner.value=e.stoneInner,n.uRim.value=e.stoneRim,t.envMapIntensity=e.stoneEnv},t}var aa=`
  uniform float uQuadSize;
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * uQuadSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,oa=`
  #define TAU 6.283185307179586
  #define PI 3.141592653589793
  #define MAX_SOCKETS 8
  uniform float uTime;
  uniform float uRadius;
  uniform float uSocketR;
  uniform float uCount;
  uniform float uYaw;
  uniform float uDraw;
  uniform float uSpin;
  uniform float uConverge;
  uniform float uLock;
  uniform float uPulse;
  uniform float uFlare;
  uniform float uFade;
  uniform float uIntensity;
  uniform float uGlobalGlow;
  uniform vec4 uSockets[MAX_SOCKETS]; // x open, y flare, z spent, w unused
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vP;

  float band(float d, float w) { return 1.0 - smoothstep(w, w + 0.03, abs(d)); }
  float h11(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  vec2 socketAt(float i) {
    float a = uYaw + i / uCount * TAU;
    return vec2(cos(a), sin(a)) * uRadius;
  }

  void main() {
    float R = max(0.3, uRadius);
    float r = length(vP);
    if (r > R + uSocketR * 1.6 + 0.3) discard;
    float a = atan(vP.y, vP.x);
    float a01 = fract((a - uYaw) / TAU);
    float t = uTime;

    // It writes itself round from the first socket.
    float drawn = 1.0 - smoothstep(uDraw * 1.05 - 0.03, uDraw * 1.05, a01);
    float writing = exp(-abs(a01 - uDraw * 1.05) * 50.0) * step(uDraw, 0.999);
    float grow = smoothstep(0.0, 0.35, uDraw);

    /* ---- the outer bands, and the runes between them ---- */
    float outer = band(r - R, 0.022) + band(r - (R - 0.36), 0.014) * 0.8 + band(r - (R + 0.12), 0.008) * 0.5;
    float aRune = a01 + t * uSpin * 0.04;
    float cell = floor(aRune * 72.0);
    float within = fract(aRune * 72.0);
    float runeH = mix(0.35, 1.0, h11(cell));
    float rune = step(R - 0.3, r) * step(r, R - 0.06)
               * step(0.2, within) * step(within, 0.8)
               * step(abs(r - (R - 0.18)), 0.1 * runeH) * step(0.3, h11(cell + 3.0));

    /* ---- the star strung between the sockets, and the polygon round them ---- */
    float star = 1e3;
    float ring = 1e3;
    float spokeD = 1e3;
    float chevron = 0.0;
    float sockets = 0.0;
    float socketFill = 0.0;
    float socketWrite = 0.0;
    vec2 dirIn = vec2(0.0);
    for (int k = 0; k < MAX_SOCKETS; k++) {
      float fk = float(k);
      if (fk >= uCount) break;
      vec2 s0 = socketAt(fk);
      vec2 s1 = socketAt(mod(fk + 1.0, uCount));
      vec2 s2 = socketAt(mod(fk + 2.0, uCount));
      ring = min(ring, segment(vP, s0, s1));
      star = min(star, segment(vP, s0, s2));

      // The spoke from the socket to the body, and the chevrons that run
      // down it when the stone is about to come.
      float sd = segment(vP, s0 * (1.0 - (uSocketR + 0.1) / R), vec2(0.0));
      spokeD = min(spokeD, sd);
      vec2 dir = normalize(-s0);
      float along = dot(vP - s0, dir);
      float across = dot(vP - s0, vec2(-dir.y, dir.x));
      float sAlong = along / R;
      if (sAlong > 0.12 && sAlong < 0.82) {
        float ph = fract(along * 1.6 - t * (1.2 + 3.5 * uConverge));
        // A V pointing inward.
        float v = abs(ph - 0.5 - abs(across) * 1.3);
        float chev = (1.0 - smoothstep(0.04, 0.09, v)) * step(abs(across), 0.32);
        chevron += chev * uConverge * (1.0 - uSockets[k].z) * smoothstep(0.12, 0.25, sAlong) * (1.0 - smoothstep(0.65, 0.82, sAlong));
      }

      /* the socket itself */
      vec4 S = uSockets[k];
      vec2 q = vP - s0;
      float rq = length(q);
      float aq = atan(q.y, q.x);
      float sr = uSocketR * (0.6 + 0.4 * smoothstep(0.0, 0.6, S.x));
      float open = S.x;
      float wq = smoothstep(open * 1.1 - 0.05, open * 1.1, fract(aq / TAU + 0.25 + fk * 0.13));
      float sRing = band(rq - sr, 0.02) * (1.0 - wq);
      float sInner = band(rq - sr * 0.72, 0.012) * open;
      float sTicks = band(rq - sr * 0.86, 0.035) * step(0.55, fract((aq + t * uSpin * (mod(fk, 2.0) * 2.0 - 1.0)) / TAU * 16.0)) * open;
      float sOuter = band(rq - sr * 1.25, 0.008) * open * 0.6;
      // A hex inside, turning against its neighbours.
      vec2 hq = rot(q, t * uSpin * 0.7 * (mod(fk, 2.0) * 2.0 - 1.0));
      float hex = 0.0;
      for (int e = 0; e < 6; e++) {
        float ang = float(e) * TAU / 6.0;
        hex = max(hex, dot(hq, vec2(cos(ang), sin(ang))));
      }
      float sHex = band(hex - sr * 0.5, 0.01) * open;
      float lit = 1.0 + S.y * 2.5;
      sockets += (sRing + sInner + sTicks + sOuter + sHex * 0.8) * lit * (1.0 - S.z * 0.7);
      // The well of light the stone comes up through.
      socketFill += exp(-rq * rq / (sr * sr) * 2.5) * (open * 0.35 + S.y * 1.2) * (1.0 - S.z);
      socketWrite += exp(-abs(rq - sr) * 25.0) * exp(-abs(fract(aq / TAU + 0.25 + fk * 0.13) - open * 1.1) * 40.0) * step(open, 0.999) * step(0.001, open);
    }

    float inside = 1.0 - smoothstep(R - 0.05, R, r);
    float starL = band(star, 0.012) * inside;
    float ringL = band(ring, 0.01) * 0.7;
    float spoke = band(spokeD, 0.006) * step(0.45, r) * 0.6;

    /* ---- the lock: a reticle round the body ---- */
    float Rl = 0.75 + 0.15 * (1.0 - uLock);
    float aL = a + t * uSpin * 1.6;
    float lockRing = band(r - Rl, 0.015) * step(0.35, fract(aL / TAU * 4.0));
    float lockTicks = band(r - Rl * 1.28, 0.05) * step(0.85, fract(aL / TAU * 24.0));
    float lockIn = band(r - Rl * 0.55, 0.01);
    float lockL = (lockRing + lockTicks * 0.8 + lockIn * 0.7) * uLock;

    /* ---- the wash, and the pulse of the blow ---- */
    float fill = pow(clamp(r / R, 0.0, 1.0), 5.0) * inside * 0.18;
    float pulseR = uPulse * (R + 0.5);
    float pulse = exp(-abs(r - pulseR) * 5.0) * (1.0 - uPulse) * step(0.001, uPulse);

    float lines = (outer + rune * 0.7 + starL + ringL + spoke) * drawn * grow;
    float glow = 0.8 + uFlare * 1.6 + uConverge * 0.6;
    vec3 col = uColorA * lines * glow
             + uColorB * (rune * 0.4 * drawn + sockets * 0.9 + lockL)
             + uColorC * (chevron * 1.6 + socketFill + pulse * 1.8 + writing * 2.5 * step(abs(r - R), 0.3) + socketWrite * 2.0)
             + uColorA * fill * drawn * (0.6 + uFlare);
    float k = uIntensity * uFade * uGlobalGlow;
    gl_FragColor = vec4(col * k, 1.0);
  }
`;function sa(){let e=new h({uniforms:F({uQuadSize:{value:10},uRadius:{value:3},uSocketR:{value:.6},uCount:{value:6},uYaw:{value:0},uDraw:{value:0},uSpin:{value:.4},uConverge:{value:0},uLock:{value:0},uPulse:{value:0},uFlare:{value:0},uFade:{value:1},uIntensity:{value:1},uSockets:{value:Array.from({length:8},()=>new se)},uColorA:{value:new _},uColorB:{value:new _},uColorC:{value:new _}}),vertexShader:aa,fragmentShader:oa,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...ra});return e.userData.sync=t=>{let n=D.amethyst,r=e.uniforms;r.uQuadSize.value=t.quad,r.uRadius.value=t.radius,r.uSocketR.value=t.socketRadius,r.uCount.value=t.count,r.uYaw.value=t.yaw,r.uDraw.value=t.draw,r.uSpin.value=n.circleSpin,r.uConverge.value=t.converge,r.uLock.value=t.lock,r.uPulse.value=t.pulse,r.uFlare.value=t.flare,r.uFade.value=t.fade,r.uIntensity.value=n.circleIntensity;for(let e=0;e<8;e++){let n=t.sockets[e];r.uSockets.value[e].set(n?.open??0,n?.flare??0,n?.spent??0,0)}r.uColorA.value.copy(j(n.colorCircle)),r.uColorB.value.copy(j(n.colorSocket)),r.uColorC.value.copy(j(n.colorCharge))},e}var ca=Math.PI*2,la=220,ua=new v(0,1,0),da=new v,fa=new v,pa=new v,ma=new v,ha=new E,ga=new E,_a=new E,va=new v,ya=new i,K={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},ba=class{constructor(e,t){this.material=ia(),this.mesh=new l(t,this.material),this.mesh.name=`AmethystStone`,this.mesh.layers.set(M.WORLD),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.variant=0,this.seed=0,this.size=1,this.hover=2,this.spin=0,this.order=0,this.openAt=0,this.riseAt=0,this.launchAt=0,this.risen=!1,this.launched=!1,this.hit=!1,this.launchedAt=0,this.socket=new v,this.position=new v,this.quaternion=new E,this.from=new v,this.dir=new v(0,1,0),this.flare=0,this.spent=0,this.open=0,this.charge=0,this.flash=0}reset(){this.risen=!1,this.launched=!1,this.hit=!1,this.flare=0,this.spent=0,this.open=0,this.charge=0,this.flash=0,this.mesh.visible=!1}},xa=class extends Ve{constructor(e){super(`amethyst`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.65}get impactDuration(){return Math.max(.1,this.endAt)}get fadeDuration(){let e=D.amethyst;return Math.max(.05,e.fadeTime,e.shardLife*1.3-e.afterTime+.1)}get instanceCount(){return this.shardMesh.count}createShaders(){let e=this.ctx.models?.amethyst??ea(null);this.variants=e.variants,this.stones=Array.from({length:8},()=>new ba(this.group,this.variants[0].geometry));let t=(this.variants[1]??this.variants[0]).geometry;this.shardMaterial=ia({shard:!0}),this.shardMesh=new x(t,this.shardMaterial,la),this.shardMesh.instanceMatrix.setUsage(me),this.shardMesh.name=`AmethystShards`,this.shardMesh.layers.set(M.WORLD),this.shardMesh.castShadow=!0,this.shardMesh.receiveShadow=!0,this.shardMesh.frustumCulled=!1,this.shardMesh.count=0,this.group.add(this.shardMesh),this.shards=Array.from({length:la},()=>({position:new v,velocity:new v,quaternion:new E,axis:new v(1,0,0),spin:0,size:.2,age:0,life:1,resting:!1})),this.shardCount=0,this.shardNext=0;let n=new w(1,1);n.rotateX(-Math.PI/2),this.circleMaterial=sa(),this.circle=new l(n,this.circleMaterial),this.circle.name=`AmethystCircle`,this.circle.layers.set(M.VFX),this.circle.renderOrder=5,this.circle.frustumCulled=!1,this.circle.visible=!1,this.group.add(this.circle),this._circleState={quad:10,radius:3,socketRadius:.5,count:6,yaw:0,draw:0,converge:0,lock:0,pulse:0,flare:0,fade:1,sockets:this.stones},this.target=new v,this.aim=new v,this.victim=null,this.taken=!1,this.fieldAge=0,this.yaw=0,this.count=6,this.aimAt=0,this.launchStart=0,this.finaleAt=1/0,this.endAt=0,this.finaled=!1,this._targets=[],this._travel=new L(60),this._motes=new L(40),this._charge=new L(40),this._lock=new L(18)}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`amethystSpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.chips=e.get(`amethystChip`,{capacity:900,shape:I.CHIP,additive:!1,lit:!0,softFade:.05}),this.motes=e.get(`amethystMote`,{capacity:700,shape:I.SOFT,additive:!0,curl:!0,softFade:.2}),this.dust=e.get(`amethystDust`,{capacity:260,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.glints=e.get(`amethystGlint`,{capacity:120,shape:I.GLINT,additive:!0})}onSpawn(){this.fieldAge=0,this.victim=null,this.taken=!1,this.finaled=!1,this.finaleAt=1/0,this.endAt=0;for(let e of this.stones)e.reset();this._clearShards(),this.circle.visible=!1;for(let e of[this._travel,this._motes,this._charge,this._lock])e.reset()}onDestroy(){this.victim=null,this.taken=!1;for(let e of this.stones)e.reset();this._clearShards(),this.circle.visible=!1}_clearShards(){this.shardCount=0,this.shardNext=0;for(let e of this.shards)e.life=0;this.shardMesh.count=0}onTravel(e){let t=this._travel.tick(e,60*D.global.particleCount);for(let e=0;e<t;e++)K.position.copy(this.position).setY(.06),K.direction.copy(this.direction).negate().setY(.7).normalize(),K.radius=.12,K.speed=2.6,K.speedVariance=.5,K.spread=.6,K.size=.035,K.sizeVariance=.5,K.life=.4,K.lifeVariance=.4,K.spin=0,K.tint=null,K.time=P.uTime.value,this.sparks.emit(1,K);this._dress(this.config)}onImpact(){let e=this.config;this.fieldAge=0,this.pointAt(1,this.target),this.victim=null;let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z)),this.yaw=Math.atan2(-this.direction.z,this.direction.x)+Math.PI+(Math.random()-.5)*.4;let n=this.stones.map((e,t)=>t);for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}this.stones.forEach((t,r)=>{t.reset(),t.variant=Math.floor(Math.random()*this.variants.length),t.mesh.geometry=this.variants[t.variant].geometry,t.seed=Math.random()*10,t.size=1+(Math.random()*2-1)*e.stoneSizeVariance,t.hover=Math.random()*2-1,t.spin=Math.random()*ca,t.order=n[r],t.material.userData.uniforms.uSeed.value=t.seed}),this.circle.visible=!0,this._plan(e),this.position.set(this.target.x,1.5,this.target.z)}_plan(e){let t=Fe(Math.round(e.stones),3,8);this.count=t;let n=e.zoneRadius;for(let r=0;r<8;r++){let i=this.stones[r],a=this.yaw+r/t*ca;i.socket.set(this.target.x+Math.cos(a)*n,0,this.target.z-Math.sin(a)*n),i.openAt=e.drawTime*.4+r*e.socketStagger,i.riseAt=e.drawTime+r*e.riseStagger}let r=e.drawTime+(t-1)*e.riseStagger+e.riseTime;this.aimAt=r+e.hoverTime,this.launchStart=this.aimAt+e.aimTime;let i=0,a=0;for(let n=0;n<8;n++)for(let r=0;r<t;r++){let t=this.stones[r];if(t.order!==n)continue;t.launched||(t.launchAt=this.launchStart+i*e.launchStagger),i++;let o=t.launched?t.launchedAt+e.flightTime:t.launchAt+e.flightTime;a=Math.max(a,o)}this.finaled||(this.finaleAt=a+e.finaleDelay),this.endAt=this.finaleAt+e.afterTime}_aimPoint(e,t){let n=this.victim;if(n){if(this.taken&&n.bodyPoint(t))return t.y=Math.max(.35,t.y),t;if(n.alive)return t.set(n.position.x,e.aimHeight,n.position.z)}return t.set(this.target.x,e.aimHeight*.6,this.target.z)}onFade(e,t){let n=this.config;this.fieldAge+=e;let r=this.fieldAge,i=t>1?O(t-1):0,a=this.victim;a&&(a.state===`gone`||a.state===`frozen`||this.taken&&a.alive)&&(this.victim=null,this.taken=!1),this.victim&&this.taken&&r<this.endAt&&this.victim.hold(),this._plan(n),this._aimPoint(n,this.aim);for(let t=0;t<this.count;t++)this._stoneFrame(this.stones[t],e,n,r);for(let e=this.count;e<8;e++)this.stones[e].mesh.visible=!1;!this.finaled&&r>=this.finaleAt&&this._finale(n),this._shardFrame(e),this._ambient(e,n,r),this._circleFrame(e,n,r,i),this._dress(n),this.position.set(this.target.x,1.5,this.target.z)}_stoneFrame(e,t,n,r){let i=e.mesh;if(e.flare=Math.max(0,e.flare-t*3),e.flash=Math.max(0,e.flash-t*5),e.open=A.outCubic(O((r-e.openAt)/Math.max(.02,n.socketOpen))),e.spent=e.hit?Math.min(1,e.spent+t*2):0,e.hit||r<e.riseAt){i.visible=!1;return}e.risen||(e.risen=!0,this._riseFx(e,n));let a=n.stoneSize*e.size,o=n.hoverHeight+e.hover*n.hoverVariance,s=e.spin+r*n.hoverSpin*(e.order&1?-1:1),c=O((r-e.riseAt)/Math.max(.05,n.riseTime)),l=A.outBack(c),u=n.riseOvershoot*Math.sin(Math.PI*O(c*1.2))*(1-c),d=n.hoverBob*Math.sin(r*2.1+e.seed*3)*c;ma.copy(e.socket),ma.y=-a*.6+(o+a*.6)*l+u+d,_a.setFromAxisAngle(ua,s+(1-c)*2.5);let f=A.inOutCubic(O((r-this.aimAt)/Math.max(.05,n.aimTime)));if(pa.subVectors(this.aim,ma).normalize(),f>0){if(ga.setFromUnitVectors(ua,pa).multiply(_a),e.quaternion.copy(_a).slerp(ga,f),ma.addScaledVector(pa,-n.windup*f),f>=1){let e=n.tremble;ma.x+=(Math.random()-.5)*e*2,ma.y+=(Math.random()-.5)*e*2,ma.z+=(Math.random()-.5)*e*2}}else e.quaternion.copy(_a);let p=O((r-e.riseAt-n.riseTime)/Math.max(.05,n.hoverTime+n.aimTime));if(e.charge=n.chargeGlow*(.15*c+.85*k(0,1,p)),!e.launched&&r>=e.launchAt&&(e.launched=!0,e.launchedAt=r,e.from.copy(ma),e.flash=1,this._launchFx(e,n)),e.launched){let a=O((r-e.launchedAt)/Math.max(.03,n.flightTime)),o=a*a*(1.6-.6*a);if(da.subVectors(this.aim,e.from).normalize(),fa.copy(this.aim).addScaledVector(da,-n.stopShort),ma.lerpVectors(e.from,fa,o),e.dir.copy(da),_a.setFromAxisAngle(ua,s+(r-e.launchedAt)*n.flightSpin),ga.setFromUnitVectors(ua,da),e.quaternion.copy(ga).multiply(_a),e.charge=n.chargeGlow*1.2,this._trail(e,t,ma),a>=1){e.position.copy(ma),this._smash(e,n),i.visible=!1;return}}e.position.copy(ma),i.position.copy(ma),i.quaternion.copy(e.quaternion),i.scale.setScalar(a),i.updateMatrix(),i.visible=!0;let m=e.material.userData.uniforms;e.material.userData.sync(),m.uCharge.value=e.charge,m.uFlash.value=e.flash}_riseFx(e,t){let n=D.global,r=P.uTime.value;e.flare=1,this.ctx.decals.spawn(R.CRACK,e.socket,{radius:t.socketRadius*1.6,life:2.6+t.afterTime,intensity:.7,colorA:j(t.colorGlow),colorB:j(t.colorDeep)}),this.ctx.decals.spawn(R.DUSTRING,e.socket,{radius:t.socketRadius*2.4,life:.9,intensity:.6,colorA:j(t.colorDust),colorB:j(t.colorDeep)}),K.position.copy(e.socket).setY(.05),K.direction.copy(ua),K.radius=t.socketRadius*.6,K.speed=4.5,K.speedVariance=.5,K.spread=.55,K.size=.05,K.sizeVariance=.6,K.life=1,K.lifeVariance=.4,K.spin=8,K.tint=null,K.time=r,this.chips.emit(Math.round(14*n.particleCount),K),K.speed=1,K.spread=.9,K.size=.45,K.life=1.1,K.spin=1,this.dust.emit(Math.round(4*n.particleCount),K),K.speed=5,K.size=.03,K.life=.45,K.spin=0,this.sparks.emit(Math.round(14*n.particleCount),K),this.lightBoost=Math.max(this.lightBoost,4*n.explosionIntensity),this.ctx.shake.add(.05*n.explosionIntensity*n.cameraShake,4,26)}_launchFx(e,t){let n=D.global;e.flare=1,this._circleState.flare=Math.max(this._circleState.flare,.4),K.position.copy(e.from),K.direction.copy(e.from).sub(this.aim).normalize(),K.radius=.1,K.speed=0,K.spread=0,K.size=.9*t.stoneSize,K.sizeVariance=.2,K.life=.14,K.lifeVariance=.2,K.spin=3,K.tint=null,K.time=P.uTime.value,this.glints.emit(1,K),this.ctx.shake.add(.03*n.explosionIntensity*n.cameraShake,5,30)}_trail(e,t,n){let r=this._charge.tick(t,140*D.global.particleCount);for(let t=0;t<r;t++)K.position.copy(n),K.direction.copy(e.dir).negate(),K.radius=.15,K.speed=2,K.speedVariance=.6,K.spread=.4,K.size=.05,K.sizeVariance=.5,K.life=.35,K.lifeVariance=.4,K.spin=0,K.tint=null,K.time=P.uTime.value,t&1?this.motes.emit(1,K):this.sparks.emit(1,K)}_smash(e,t){let n=D.global,r=P.uTime.value;e.hit=!0;let i=e.position,a=e.dir,o=this.victim;o&&(this.taken?o.shove?.(a.x*t.shove,t.shoveLift,a.z*t.shove):o.alive?(pa.copy(a).setY(0),pa.lengthSq()<1e-6&&pa.set(1,0,0),pa.normalize(),o.kill(pa.x,pa.z,t.hit),this.taken=!0):o.state===`dead`?this.taken=!0:this.victim=null),pa.copy(a).negate(),this._spawnShards(i,pa,Math.round(t.shards),t.shardSpeed,.9,t.shardSize*e.size,t),K.position.copy(i),K.direction.copy(a).negate().addScaledVector(ua,.4).normalize(),K.radius=.12,K.speed=6,K.speedVariance=.6,K.spread=1,K.size=.05,K.sizeVariance=.6,K.life=1.2,K.lifeVariance=.4,K.spin=10,K.tint=null,K.time=r,this.chips.emit(Math.round(t.chipCount*n.particleCount),K),K.speed=9,K.size=.035,K.life=.45,K.spin=0,this.sparks.emit(Math.round(t.sparkCount*n.particleCount),K),K.speed=1.4,K.spread=.9,K.size=.55,K.sizeVariance=.4,K.life=1.3,K.spin=1.2,this.dust.emit(Math.round(t.dustCount*n.particleCount),K),K.speed=0,K.spread=0,K.size=1.4,K.life=.13,K.spin=3,this.glints.emit(1,K),this._circleState.flare=Math.max(this._circleState.flare,1),this.lightBoost=Math.max(this.lightBoost,t.impactLight*n.explosionIntensity),this.ctx.shake.add(t.impactShake*n.explosionIntensity*n.cameraShake,3,24)}_finale(e){let t=D.global,n=P.uTime.value;this.finaled=!0,this.finaleAt=this.fieldAge,this.victim&&this.taken&&this.victim.shove?.(0,e.finaleLift,0);let r=this.aim;this._spawnShards(r,ua,Math.round(e.finaleShards),e.shardSpeed*1.2,1.6,e.shardSize*.8,e),K.position.copy(r),K.direction.copy(ua),K.radius=.3,K.speed=8,K.speedVariance=.6,K.spread=1,K.size=.05,K.sizeVariance=.6,K.life=1.4,K.lifeVariance=.4,K.spin=10,K.tint=null,K.time=n,this.chips.emit(Math.round(e.chipCount*1.5*t.particleCount),K),K.speed=12,K.size=.04,K.life=.6,K.spin=0,this.sparks.emit(Math.round(e.sparkCount*2*t.particleCount),K),K.speed=2.2,K.size=.8,K.life=1.6,K.spin=1.2,this.dust.emit(Math.round(e.dustCount*2*t.particleCount),K),K.speed=0,K.spread=0,K.size=3.2,K.life=.18,K.spin=2,this.glints.emit(1,K),ma.set(this.target.x,0,this.target.z),this.ctx.decals.spawn(R.SHOCKWAVE,ma,{radius:e.zoneRadius+1.2,life:.6,intensity:.7,width:.05,colorA:j(e.colorCharge),colorB:j(e.colorDeep)}),this.ctx.decals.spawn(R.CRACK,ma,{radius:2.2,life:e.afterTime+e.fadeTime+1.5,intensity:.9,colorA:j(e.colorGlow),colorB:j(e.colorDeep)}),this._circleState.flare=1.6,this.lightBoost=Math.max(this.lightBoost,e.finaleLight*t.explosionIntensity),this.ctx.shake.add(e.finaleShake*t.explosionIntensity*t.cameraShake,2.5,20),e.finaleFlash>0&&this.ctx.flash.trigger(j(e.colorGlow),e.finaleFlash*t.explosionIntensity)}_spawnShards(e,t,n,r,i,a,o){for(let s=0;s<n;s++){let n=this.shards[this.shardNext];this.shardNext=(this.shardNext+1)%la,this.shardCount=Math.min(la,this.shardCount+1),da.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),n.position.copy(e).addScaledVector(da,.15),n.velocity.copy(t).addScaledVector(da,i).normalize().multiplyScalar(r*(.4+Math.random()*.8)),n.velocity.y+=1.5+Math.random()*2,n.quaternion.setFromAxisAngle(da,Math.random()*ca),n.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),n.spin=6+Math.random()*14,n.size=a*(.35+Math.random()*.9),n.age=0,n.life=o.shardLife*(.7+Math.random()*.6),n.resting=!1}}_shardFrame(e){let t=0;for(let n=0;n<la;n++){let r=this.shards[n];if(r.age>=r.life||(r.age+=e,r.age>=r.life))continue;let i=r.size*.3;r.resting||(r.velocity.y-=16*e,r.velocity.multiplyScalar(1-.4*e),r.position.addScaledVector(r.velocity,e),r.position.y<i&&(r.position.y=i,Math.abs(r.velocity.y)<1.2?r.resting=!0:(r.velocity.y=-r.velocity.y*.32,r.velocity.x*=.55,r.velocity.z*=.55,r.spin*=.5)),ha.setFromAxisAngle(r.axis,r.spin*e),r.quaternion.premultiply(ha));let a=O((r.life-r.age)/.6);ma.copy(r.position),r.resting&&(ma.y-=(1-a)*r.size*.6),va.setScalar(r.size*(.4+.6*a)*Math.min(1,r.age*20)),ya.compose(ma,r.quaternion,va),this.shardMesh.setMatrixAt(t++,ya)}if(this.shardMesh.count=t,this.shardMesh.visible=t>0,this.shardMesh.instanceMatrix.needsUpdate=!0,t){this.shardMaterial.userData.sync();let e=this.shardMaterial.userData.uniforms;e.uCharge.value=.35,e.uFlash.value=0}}_ambient(e,t,n){let r=D.global,i=P.uTime.value,a=this._motes.tick(e,22*this.count*r.particleCount);for(let e=0;e<a;e++){let n=this.stones[e%this.count];if(n.open<.3||n.launched)continue;let r=Math.random()*ca,a=t.socketRadius*(.5+Math.random()*.6);K.position.copy(n.socket).set(n.socket.x+Math.cos(r)*a,.05,n.socket.z+Math.sin(r)*a),K.direction.copy(ua),K.radius=.02,K.speed=1.2+(n.risen?1.2:0),K.speedVariance=.5,K.spread=.25,K.size=.035,K.sizeVariance=.5,K.life=1,K.lifeVariance=.4,K.spin=0,K.tint=null,K.time=i,this.motes.emit(1,K)}if(!this.taken&&n>.2&&n<this.launchStart){let t=this._lock.tick(e,18*r.particleCount);for(let e=0;e<t;e++){let e=Math.random()*ca;K.position.set(this.target.x+Math.cos(e)*.7,.05,this.target.z+Math.sin(e)*.7),K.direction.copy(ua),K.radius=.05,K.speed=1.6,K.speedVariance=.4,K.spread=.1,K.size=.03,K.sizeVariance=.4,K.life=.9,K.lifeVariance=.3,K.spin=0,K.tint=null,K.time=i,this.sparks.emit(1,K)}}}_circleFrame(e,t,n,r){let i=this._circleState,a=Math.max(.5,t.zoneRadius);i.radius=a,i.socketRadius=t.socketRadius,i.quad=(a+t.socketRadius*1.6+.4)*2,i.count=this.count,i.yaw=this.yaw,i.draw=A.outCubic(O(n/Math.max(.05,t.drawTime))),i.flare=Math.max(0,i.flare-e*2.5);let o=0;for(let e=0;e<this.count;e++)this.stones[e].hit||o++;i.converge=k(this.aimAt,this.launchStart,n)*+(o>0),i.lock=k(0,.4,n)*(1-k(this.finaleAt,this.finaleAt+.35,n)),i.pulse=this.finaled?O((n-this.finaleAt)/.7):0,i.pulse>=1&&(i.pulse=0),i.fade=(this.finaled?1-.55*k(this.finaleAt,this.endAt,n):1)*(1-r),this.circle.position.set(this.target.x,.014,this.target.z),this.circle.scale.set(i.quad,1,i.quad),this.circleMaterial.userData.sync(i),this.circle.visible=i.fade>.001}lightShimmer(){return .85+.15*Math.sin(this.age*17)*Math.sin(this.age*5.3)}_dress(e){let t=D.global;{let n=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorSpark),j(e.colorGlow),j(e.colorDeep)),n.uGravity.value.set(0,-7,0),n.uDrag.value=1.5,n.uTurbulence.value=.15,n.uStretch.value=.06,n.uEndSize.value=.3,n.uFadeOut.value=.5,n.uGlow.value=2.2*t.glow,n.uOpacity.value=1}{let t=this.chips.uniforms;this.chips.setGradient(j(e.colorPale),j(e.colorStone),j(e.colorStone),j(e.colorDeep)),t.uGravity.value.set(0,-16,0),t.uDrag.value=.4,t.uTurbulence.value=0,t.uEndSize.value=.8,t.uFadeOut.value=.25,t.uGlow.value=.9,t.uOpacity.value=1}{let n=this.motes.uniforms;this.motes.setGradient(j(`#ffffff`),j(e.colorSocket),j(e.colorGlow),j(e.colorDeep)),n.uGravity.value.set(0,.5,0),n.uDrag.value=1.6,n.uTurbulence.value=.6*t.turbulence,n.uTurbFrequency.value=1.2,n.uEndSize.value=.2,n.uFadeIn.value=.1,n.uFadeOut.value=.5,n.uGlow.value=2*t.glow,n.uOpacity.value=1}{let n=this.dust.uniforms;this.dust.setGradient(j(e.colorDust),j(e.colorDust),j(e.colorDeep),j(e.colorDeep)),n.uGravity.value.set(0,.3,0),n.uDrag.value=2.2,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.9,n.uEndSize.value=2.4,n.uFadeIn.value=.08,n.uFadeOut.value=.5,n.uGlow.value=.3,n.uOpacity.value=.5}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorSocket),j(e.colorGlow),j(e.colorGlow)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=.6,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.4,n.uGlow.value=2.6*t.glow,n.uOpacity.value=1}}},Sa={transparent:!0,depthWrite:!1,blending:2,toneMapped:!1},Ca=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wa=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uIntensity;
  uniform float uRings;
  uniform float uRingAmt;
  uniform float uFlare;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorCore;
  uniform vec3 uColorGlow;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float t = uTime;

    float core = exp(-r * r * 60.0);
    float body = exp(-r * r * 14.0) * 0.8;
    float halo = exp(-r * 4.5) * 0.45;

    // Rings round it: thin, each turning its own way, each broken into arcs.
    float rings = 0.0;
    for (int k = 0; k < 4; k++) {
      float fk = float(k);
      if (fk >= uRings) break;
      float R = 0.34 + fk * 0.16;
      float line = exp(-pow((r - R) / 0.012, 2.0));
      float dir = mod(fk, 2.0) * 2.0 - 1.0;
      float arcs = smoothstep(0.15, 0.4, sin(a * (2.0 + fk) + t * dir * (0.8 + fk * 0.4) + uSeed + fk));
      rings += line * mix(0.35, 1.0, arcs);
    }

    // A four-point glint across it, the shape of a star seen through a lens.
    float flare = (exp(-abs(p.y) * 70.0) + exp(-abs(p.x) * 70.0)) * exp(-r * 3.5) * uFlare;

    vec3 col = uColorCore * (core * 3.0 + flare)
             + mix(uColorGlow, uColorCore, 0.45) * body
             + uColorGlow * halo
             + mix(uColorGlow, uColorCore, 0.6) * rings * uRingAmt * 1.4;
    float edge = 1.0 - smoothstep(0.85, 1.0, r);
    gl_FragColor = vec4(col * uIntensity * uOpacity * uGlobalGlow * edge, 1.0);
  }
`;function Ta(){return new h({uniforms:F({uIntensity:{value:1},uRings:{value:0},uRingAmt:{value:0},uFlare:{value:.5},uSeed:{value:Math.random()*10},uOpacity:{value:1},uColorCore:{value:new _(`#ffffff`)},uColorGlow:{value:new _(`#2f8bff`)}}),vertexShader:Ca,fragmentShader:wa,...Sa})}var Ea=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWidth;
  uniform float uReveal;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorLine;
  uniform vec3 uColorSpark;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv * 2.0 - 1.0) * 1.15;
    float r = length(p);
    float a01 = atan(p.y, p.x) / TAU + 0.5;

    // Drawn round from where it starts, with a hot tip where it is being drawn.
    float u = fract(a01 + uSeed);
    float drawn = 1.0 - smoothstep(uReveal - 0.02, uReveal, u);
    float tip = exp(-abs(u - uReveal) * 80.0) * step(uReveal, 0.999);

    float d = abs(r - 1.0);
    float line = exp(-pow(d / uWidth, 2.0));
    float glow = exp(-d / (uWidth * 6.0)) * 0.25;

    // Fine ticks, and bright pulses running round it.
    float ticks = 0.75 + 0.25 * step(0.5, fract(u * 90.0));
    float run = fract(u * 3.0 - uTime * uSpeed);
    float pulse = pow(run, 18.0) * 2.5;

    vec3 col = uColorLine * (line * ticks + glow) * drawn
             + uColorSpark * (line * pulse * drawn + tip * line * 3.0);
    gl_FragColor = vec4(col * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function Da(){return new h({uniforms:F({uIntensity:{value:1},uWidth:{value:.01},uReveal:{value:1},uSpeed:{value:.3},uSeed:{value:Math.random()},uOpacity:{value:1},uColorLine:{value:new _(`#59b8ff`)},uColorSpark:{value:new _(`#e6f6ff`)}}),vertexShader:Ca,fragmentShader:Ea,side:2,...Sa})}var Oa=`
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,ka=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uRise;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorCore;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  ${N}

  void main() {
    float t = uTime;
    float y = vUv.y;
    if (y > uRise) discard;

    // Rays fanning up out of the dial, each flickering on its own.
    float ray = snoise(vec3(vUv.x * 46.0, t * 1.3, 0.0)) * 0.5 + 0.5;
    ray = pow(ray, 4.0) * 1.6 + 0.15;
    // Scanlines climbing it, so it reads as projected rather than poured.
    float scan = 0.75 + 0.25 * sin((y - t * 0.45) * 70.0);

    float facing = abs(dot(normalize(vNormalV), normalize(vViewV)));
    float shell = pow(1.0 - facing, 1.4) * 0.7 + 0.3;
    float fade = pow(1.0 - y, 1.6) * smoothstep(0.0, 0.04, y);
    float front = exp(-(uRise - y) * 30.0) * step(uRise, 0.999);

    vec3 col = mix(uColor, uColorCore, ray * 0.4 + front) * (ray * scan * shell + front * 2.0);
    gl_FragColor = vec4(col * fade * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function Aa(){return new h({uniforms:F({uIntensity:{value:0},uRise:{value:1},uOpacity:{value:1},uColor:{value:new _(`#2a7bff`)},uColorCore:{value:new _(`#e8f7ff`)}}),vertexShader:Oa,fragmentShader:ka,side:2,...Sa})}var ja=`
  uniform float uQuadSize;
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * uQuadSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ma=`
  #define TAU 6.283185307179586
  #define PI 3.141592653589793
  uniform float uTime;
  uniform float uRadius;
  uniform float uReveal;
  uniform float uCharge;
  uniform float uPulse;
  uniform float uSpin;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vP;

  float band(float d, float w) { return 1.0 - smoothstep(w, w + 0.03, abs(d)); }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

  // Distance to the outline of a square of half-size h.
  float square(vec2 p, float h) { vec2 d = abs(p) - h; return max(d.x, d.y); }

  void main() {
    float R = max(0.5, uRadius);
    float r = length(vP);
    if (r > R + 0.8) discard;
    float a = atan(vP.y, vP.x);
    float a01 = a / TAU + 0.5;
    float t = uTime;

    float sweep = uReveal * 1.06;
    float drawn = 1.0 - smoothstep(sweep - 0.03, sweep, a01);
    float writing = exp(-abs(a01 - sweep) * 70.0) * step(uReveal, 0.999);

    /* the zodiac band: two rings, twelve houses, a mark in every house */
    float Rb = R - 0.42;
    float rings = band(r - R, 0.025) + band(r - Rb, 0.018) + band(r - (R + 0.12), 0.008) * 0.6;
    float az = a01 + t * uSpin * 0.03;
    float house = floor(az * 12.0);
    float within = fract(az * 12.0);
    float divide = step(0.985, abs(within - 0.5) * 2.0) * step(Rb, r) * step(r, R);
    // A small sign in each: a circle of a size, and a stroke off it.
    vec2 cellC = vec2(cos((house + 0.5) / 12.0 * TAU - t * uSpin * 0.03 * TAU - PI),
                      sin((house + 0.5) / 12.0 * TAU - t * uSpin * 0.03 * TAU - PI)) * (R - 0.21);
    vec2 q = vP - cellC;
    float hs = h21(vec2(house, 3.1));
    float mark = band(length(q) - mix(0.06, 0.11, hs), 0.012);
    vec2 qd = rot(q, hs * TAU);
    mark += band(qd.y, 0.01) * step(abs(qd.x), 0.15) * step(0.4, h21(vec2(house, 7.7)));
    mark *= step(Rb, r) * step(r, R);

    /* the star chart inside it: points of light on a jittered grid */
    vec2 g = vP * 2.2;
    vec2 cell = floor(g);
    vec2 jitter = vec2(h21(cell), h21(cell + 11.0)) - 0.5;
    float star = exp(-length(fract(g) - 0.5 - jitter * 0.6) * 26.0) * step(0.55, h21(cell + 4.0));
    star *= step(r, Rb - 0.1) * (0.6 + 0.4 * sin(t * 3.0 + h21(cell) * 30.0));

    /* an octagram turning in the middle, and a ring round it */
    float Ri = R * 0.42;
    vec2 o = rot(vP, t * uSpin * 0.25);
    float oct = band(square(o, Ri * 0.7), 0.014) + band(square(rot(o, PI * 0.25), Ri * 0.7), 0.014);
    oct *= step(r, Ri + 0.05);
    float inner = band(r - Ri, 0.016) + band(r - Ri * 0.35, 0.012);

    /* charge running out from the middle to the rim on every throw */
    float pulseR = mix(R, R * 0.1, uPulse);
    float inside = 1.0 - smoothstep(R - 0.04, R, r);
    float pulse = exp(-abs(r - pulseR) * 5.0) * uPulse * inside;
    float wash = pow(clamp(r / R, 0.0, 1.0), 5.0) * inside * 0.18;

    float lines = (rings + divide * 0.7 + mark * 0.85 + oct * 0.8 + inner) * drawn;
    float glow = 0.7 + 0.6 * uCharge;
    vec3 col = uColorA * (lines * glow + wash * (0.5 + uCharge))
             + uColorB * (star * drawn * (0.5 + uCharge) + mark * drawn * 0.4 * uCharge + pulse * 1.3)
             + uColorB * writing * 3.0 * step(abs(r - R), 0.5);
    gl_FragColor = vec4(col * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function Na(){return new h({uniforms:F({uQuadSize:{value:14},uRadius:{value:6},uReveal:{value:0},uCharge:{value:0},uPulse:{value:0},uSpin:{value:.3},uIntensity:{value:1},uOpacity:{value:1},uColorA:{value:new _(`#3d8bff`)},uColorB:{value:new _(`#d8f1ff`)}}),vertexShader:ja,fragmentShader:Ma,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...Sa})}function Pa(){return{uMaterialise:{value:1},uEdgeWidth:{value:.08},uEdgeColor:{value:new _(`#5fb4ff`)},uEdgeGlow:{value:6},uEmissiveBoost:{value:1},uRimColor:{value:new _(`#3d8bff`)},uRimStrength:{value:.2}}}function Fa(e,t){return ht(e,e=>{Object.assign(e.uniforms,t),e.vertexShader=gt(e.vertexShader,`#include <common>`,`
          #include <common>
          varying vec3 vTomeLocal;
        `),e.vertexShader=gt(e.vertexShader,`#include <begin_vertex>`,`
          #include <begin_vertex>
          vTomeLocal = transformed;
        `),e.fragmentShader=gt(e.fragmentShader,`#include <common>`,`
          #include <common>
          uniform float uMaterialise;
          uniform float uEdgeWidth;
          uniform vec3 uEdgeColor;
          uniform float uEdgeGlow;
          uniform float uEmissiveBoost;
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          varying vec3 vTomeLocal;
          float tomeHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
          float tomeNoise(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(tomeHash(i), tomeHash(i + vec3(1, 0, 0)), f.x),
                  mix(tomeHash(i + vec3(0, 1, 0)), tomeHash(i + vec3(1, 1, 0)), f.x), f.y),
              mix(mix(tomeHash(i + vec3(0, 0, 1)), tomeHash(i + vec3(1, 0, 1)), f.x),
                  mix(tomeHash(i + vec3(0, 1, 1)), tomeHash(i + vec3(1, 1, 1)), f.x), f.y),
              f.z);
          }
        `),e.fragmentShader=gt(e.fragmentShader,`#include <clipping_planes_fragment>`,`
          #include <clipping_planes_fragment>
          // Noise in the book's own metre, leaning the front so it sweeps up
          // from the foot rather than appearing in confetti.
          float tomeN = tomeNoise(vTomeLocal * 9.0) * 0.6 + tomeNoise(vTomeLocal * 23.0) * 0.4;
          tomeN = mix(tomeN, clamp(vTomeLocal.y * 1.4 + 0.5, 0.0, 1.0), 0.3);
          float tomeLeft = uMaterialise * (1.0 + uEdgeWidth * 2.0) - uEdgeWidth - tomeN;
          if (tomeLeft < 0.0) discard;
        `),e.fragmentShader=gt(e.fragmentShader,`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          {
            totalEmissiveRadiance *= uEmissiveBoost;
            float edge = 1.0 - smoothstep(0.0, uEdgeWidth, tomeLeft);
            float rim = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
            totalEmissiveRadiance += uEdgeColor * edge * uEdgeGlow;
            totalEmissiveRadiance += uRimColor * rim * uRimStrength;
          }
        `)},`tome-body`),e}var q=Object.freeze({CONJURE:`conjure`,FLIGHT:`flight`,GROW:`grow`,OPEN:`open`,JUDGE:`judge`,CLOSE:`close`,GONE:`gone`}),Ia=Math.PI*2,La=6,Ra=16,za=Ra,Ba=[1.2,.38,.85,.55,1.02,.22],Va=[1,.78,.6,.46,.88,.68],Ha=[.55,.8,1.1,1.45,.65,.95],Ua=new v(0,1,0),Wa=new v,Ga=new v,Ka=new v,qa=new v,Ja=new E,J={position:new v,direction:new v,inherit:null,anchor:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function Ya(e){let t=Math.random()*2-1,n=Math.random()*Ia,r=Math.sqrt(1-t*t);return e.set(Math.cos(n)*r,t,Math.sin(n)*r)}function Xa(e,t,n,r,i){let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z)}var Za=class extends Ve{constructor(e){super(`tome`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return .65}createShaders(){let e=this.ctx.models?.tome??null;if(this.rig=e,this.book=new T,this.book.name=`Tome`,this.book.rotation.order=`YXZ`,this.group.add(this.book),this.bodyUniforms=Pa(),this.bodyMeshes=[],this.bodyMaterials=[],e)for(let t of e.source.children){let e=Fa(t.material.clone(),this.bodyUniforms),n=new l(t.geometry,e);n.name=t.name,n.layers.set(M.WORLD),n.castShadow=!1,n.receiveShadow=!1,this.book.add(n),this.bodyMeshes.push(n),this.bodyMaterials.push(e)}let t=new w(1,1);t.rotateX(-Math.PI/2),this.sigilMaterial=Na(),this.sigil=new l(t,this.sigilMaterial),this.sigil.layers.set(M.VFX),this.sigil.renderOrder=6,this.sigil.frustumCulled=!1,this.group.add(this.sigil);let r=new n(1,.08,1,64,1,!0);r.translate(0,.5,0),this.fanMaterial=Aa(),this.fan=new l(r,this.fanMaterial),this.fan.layers.set(M.VFX),this.fan.renderOrder=9,this.fan.frustumCulled=!1,this.group.add(this.fan);let i=new w(1,1),a=new w(2.3,2.3);a.rotateX(-Math.PI/2);let o=e=>{let t=new l(i,Ta());return t.layers.set(M.VFX),t.renderOrder=e,t.frustumCulled=!1,this.group.add(t),t};this.core=o(17),this.planets=[];for(let e=0;e<La;e++)this.planets.push({mesh:o(16),angle:0,charge:1,position:new v});this.orbits=[];for(let e=0;e<8;e++){let e=new l(a,Da());e.layers.set(M.VFX),e.renderOrder=12,e.frustumCulled=!1,this.group.add(e),this.orbits.push({mesh:e,tilt:new E,reveal:0})}this.comets=[];for(let e=0;e<Ra;e++)this.comets.push({live:!1,mesh:o(18),from:new v,to:new v,bow:new v,at:new v,length:1,age:0,flight:.4,dummy:null,dirX:0,dirZ:1,big:!1});this.beams=[];for(let e=0;e<za;e++){let e=new bi(ji());this.beams.push(e),this.group.add(e.mesh)}this.centre=new v,this.conjureAt=new v,this.hoverAt=new v,this.flyControl=new v,this.bookPos=new v,this.dialTop=new v,this.corePos=new v,this.act=q.CONJURE,this.show=0,this.flightTime=1,this.yaw=0,this.bookScale=1,this.materialise=0,this.holo=0,this.lift=0,this.fanRise=0,this.coreAppear=0,this.charge=0,this.pulse=0,this.sigilReveal=0,this.sigilFade=1,this.lightScale=0,this.strikeTimer=0,this.nextPlanet=0,this.finaleDone=!1,this.hitLight=null,this.hitLightAt=new v,this.hitLightPower=0,this.shadowsOn=!1,this._targets=[],this._motes=new L(60),this._trail=new L(60),this._stars=new L(60),this._rise=new L(60),this._shed=new L(60)}createParticles(){let e=this.ctx.particles;this.motes=e.get(`tomeMote`,{capacity:900,shape:I.SOFT,additive:!0,swirl:!0,softFade:.1}),this.stars=e.get(`tomeStar`,{capacity:700,shape:I.GLINT,additive:!0}),this.sparks=e.get(`tomeSpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.flashes=e.get(`tomeFlash`,{capacity:128,shape:I.GLINT,additive:!0}),this.trail=e.get(`tomeTrail`,{capacity:1400,shape:I.SOFT,additive:!0,softFade:.1})}_plan(e){let t=this._planned??={};return t.conjure1=Math.max(.2,e.conjureTime),t.flight1=t.conjure1+this.flightTime,t.grow1=t.flight1+Math.max(.1,e.growTime),t.open1=t.grow1+Math.max(.1,e.openTime),t.judge1=t.open1+Math.max(.2,e.judgeTime),t.close1=t.judge1+Math.max(.2,e.closeTime),t}_actAt(e,t){return e<t.conjure1?q.CONJURE:e<t.flight1?q.FLIGHT:e<t.grow1?q.GROW:e<t.open1?q.OPEN:e<t.judge1?q.JUDGE:e<t.close1||this._cometsLive()?q.CLOSE:q.GONE}onSpawn(){let e=this.config;this.phase=ze.IMPACT,this.u=1,this.pointAt(1,this.centre),this.conjureAt.copy(this.origin).addScaledVector(this.direction,e.conjureReach).addScaledVector(this.side,e.conjureSide).setY(e.conjureHeight),this.hoverAt.copy(this.centre).setY(e.hoverHeight),this.flyControl.addVectors(this.conjureAt,this.hoverAt).multiplyScalar(.5),this.flyControl.y=Math.max(this.conjureAt.y,this.hoverAt.y)+e.flyArc;let t=this.conjureAt.distanceTo(this.hoverAt);this.flightTime=Math.min(e.flyMax,Math.max(e.flyMin,t/Math.max(.5,e.flySpeed))),this.act=q.CONJURE,this.show=0,this.yaw=Math.atan2(this.direction.x,this.direction.z),this.bookPos.copy(this.conjureAt),this.position.copy(this.conjureAt),this.bookScale=e.conjureSize,this.materialise=0,this.holo=0,this.lift=0,this.fanRise=0,this.coreAppear=0,this.charge=0,this.pulse=0,this.sigilReveal=0,this.sigilFade=1,this.lightScale=0,this.strikeTimer=0,this.nextPlanet=0,this.finaleDone=!1,this.hitLightPower=0;for(let e=0;e<La;e++){let t=Ba[e]+(Math.random()-.5)*.3,n=Math.random()*Ia;this.orbits[e].tilt.setFromAxisAngle(Ka.set(Math.cos(n),0,Math.sin(n)),t),this.orbits[e].reveal=0,this.planets[e].angle=Math.random()*Ia,this.planets[e].charge=1}for(let e of this.comets)e.live=!1,e.dummy=null;for(let e of this.beams)e.kill();this._motes.reset(),this._trail.reset(),this._stars.reset(),this._rise.reset(),this._shed.reset(),this.hitLight=this.ctx.lights.acquire(),this._castShadows(!1),this._hideAll(),this.book.visible=!!this.rig,J.position.copy(this.conjureAt),J.direction.set(0,1,0),J.radius=0,J.speed=0,J.spread=0,J.size=1.4,J.sizeVariance=.1,J.life=.25,J.lifeVariance=.1,J.spin=2,J.anchor=null,J.time=P.uTime.value,this.flashes.emit(1,J)}onDestroy(){this.ctx.lights.release(this.hitLight),this.hitLight=null;for(let e of this.beams)e.kill();for(let e of this.comets)e.live=!1,e.dummy=null;this._hideAll(),this._castShadows(!1)}_hideAll(){this.book.visible=!1,this.sigil.visible=!1,this.fan.visible=!1,this.core.visible=!1;for(let e of this.planets)e.mesh.visible=!1;for(let e of this.orbits)e.mesh.visible=!1;for(let e of this.comets)e.mesh.visible=!1}_castShadows(e){if(this.shadowsOn!==e){this.shadowsOn=e;for(let t of this.bodyMeshes)t.castShadow=e}}_cometsLive(){for(let e of this.comets)if(e.live)return!0;return!1}update(e){if(!this.isActive)return;this.age+=e;let t=this.config,n=this._plan(t);this.show+=e;let r=this._actAt(this.show,n);if(r!==this.act&&this._enter(r,t),this.act===q.GONE){this.phase=ze.DONE;return}this._perform(e,t,n),this.act===q.JUDGE&&this._judge(e,t),this._comets(e,t),this._emitters(e,t,n),this._beams(e),this._dress(t),this._updateLight(e,this.lightScale),this._hitLightFrame(e,t)}_enter(e,t){let n=D.global;switch(this.act=e,e){case q.FLIGHT:this.ctx.shake.add(.04*n.cameraShake,3,18);break;case q.GROW:this.sigil.visible=!0,this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:t.zoneRadius,life:.8,intensity:.8,width:.05,colorA:j(t.colorSigil),colorB:j(t.colorSpark)});break;case q.OPEN:this._opened(t);break;case q.JUDGE:this.strikeTimer=1e3;break;case q.CLOSE:this._finale(t);break;default:break}}_perform(e,t,n){let r=this.show,i=D.global,a=Math.sin(this.age*t.bobRate*Ia)*t.hoverBob,o=0,s=Math.sin(this.age*1.7)*.04,c=t.yawSpeed;switch(this.act){case q.CONJURE:{let e=O(r/n.conjure1);this.bookPos.copy(this.conjureAt).y+=a,this.bookScale=t.conjureSize*(.55+.45*A.outBack(e)),this.materialise=A.outCubic(O(e/.85)),this.charge=.3*this.materialise,c=.9;break}case q.FLIGHT:{let e=O((r-n.conjure1)/this.flightTime),i=A.inOutCubic(e);Xa(this.conjureAt,this.flyControl,this.hoverAt,i,this.bookPos),this.bookPos.y+=a,this.bookScale=t.conjureSize,this.materialise=1,c=t.yawSpeed+t.flySpin*Ia*Math.PI*.5*Math.sin(Math.PI*e)/this.flightTime,o=Math.sin(Math.PI*i)*t.flyTilt,s+=Math.sin(Ia*i)*.18,this.charge=.3;break}case q.GROW:{let e=O((r-n.flight1)/(n.grow1-n.flight1));this.bookPos.copy(this.hoverAt).y+=a,this.bookScale=t.conjureSize+(t.size-t.conjureSize)*A.outBack(e),this.materialise=1,this.charge=.3+.7*A.inOutQuad(e),this.sigilReveal=A.inOutCubic(e),c=t.yawSpeed+1.4*(1-e);break}case q.OPEN:{let e=O((r-n.grow1)/(n.open1-n.grow1));this.bookPos.copy(this.hoverAt).y+=a,this.bookScale=t.size,this.charge=1+.5*Math.sin(Math.PI*e),this.sigilReveal=1,this.fanRise=A.outQuad(O(e/.45)),this.lift=A.outCubic(O(e/.6)),this.coreAppear=A.outBack(O((e-.15)/.45)),this.holo=A.outCubic(O((e-.25)/.6));for(let t=0;t<this.orbits.length;t++)this.orbits[t].reveal=A.inOutQuad(O((e-.3-t*.05)/.45));break}case q.JUDGE:this.bookPos.copy(this.hoverAt).y+=a,this.bookScale=t.size,this.charge=1,this.fanRise=1,this.lift=1,this.coreAppear=1,this.holo=1;for(let e of this.orbits)e.reveal=1;break;case q.CLOSE:{let e=O((r-n.judge1)/(n.close1-n.judge1)),i=A.inCubic(O((e-.2)/.45));this.holo=1-i,this.lift=1-i,this.coreAppear=1-i,this.fanRise=1-A.inQuad(O((e-.35)/.35)),this.charge=1-A.outQuad(O((e-.4)/.4));let o=O((e-.55)/.45);this.materialise=1-A.inQuad(o),this.bookPos.copy(this.hoverAt).y+=a+.5*A.inQuad(o),this.bookScale=t.size*(1-.2*o),this.sigilFade=1-A.inQuad(O((e-.5)/.5)),c=t.yawSpeed+3*o;break}default:break}this.pulse=Math.max(0,this.pulse-e*2.2),this.yaw+=c*e,this.book.position.copy(this.bookPos),this.book.rotation.set(o,this.yaw,s),this.book.scale.setScalar(this.bookScale),this.book.updateMatrixWorld(!0);let l=this.rig?this.rig.dialY:.2;this.dialTop.set(0,l,0).applyMatrix4(this.book.matrixWorld),this.corePos.copy(this.dialTop),this.corePos.y+=t.holoHeight*this.lift;let u=t.holoRadius*this.holo;for(let n=0;n<La;n++){let r=this.planets[n];r.angle+=e*t.orbitSpeed*Ha[n],r.charge=Math.min(1,r.charge+e/Math.max(.05,t.planetRegrow)),Wa.set(Math.cos(r.angle),0,Math.sin(r.angle)).multiplyScalar(u*Va[n]),r.position.copy(Wa.applyQuaternion(this.orbits[n].tilt)).add(this.corePos)}Ja.setFromAxisAngle(Ka.set(1,0,0),this.age*1.3),this.orbits[La].tilt.setFromAxisAngle(Ka.set(0,0,1),this.age*.7).multiply(Ja),Ja.setFromAxisAngle(Ka.set(0,0,1),this.age*-1.1),this.orbits[7].tilt.setFromAxisAngle(Ka.set(1,0,0),.9+this.age*.5).multiply(Ja),this._castShadows(this.materialise>.98);let d=O(this.coreAppear);this.position.lerpVectors(this.bookPos,this.corePos,d),this.lightScale=(.25+.3*this.materialise*this.charge)*(1-d)+(.4+.6*Math.min(1.5,this.charge))*d,this.act===q.OPEN&&this.ctx.shake.rumble(.03*this.fanRise*i.cameraShake,e)}_opened(e){let t=D.global;J.position.copy(this.dialTop),J.direction.set(0,1,0),J.radius=0,J.speed=0,J.spread=0,J.size=3,J.sizeVariance=.1,J.life=.25,J.lifeVariance=.1,J.spin=2,J.anchor=null,J.time=P.uTime.value,this.flashes.emit(1,J),this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:e.zoneRadius*.9,life:.9,intensity:1,width:.07,colorA:j(e.colorSigil),colorB:j(e.colorSpark)}),this.pulse=1,this.lightBoost=25*t.explosionIntensity,this.ctx.shake.add(.18*t.cameraShake,3,20),e.openFlash>0&&this.ctx.flash.trigger(j(e.colorGlow),e.openFlash*t.explosionIntensity)}_judge(e,t){let n=this.ctx.dummies?.findTargets?.(this.centre.x,this.centre.z,t.zoneRadius,this._targets)??this._targets;if(this.strikeTimer+=e,this.strikeTimer<Math.max(.05,t.strikeInterval))return;let r=null;for(let e of n)if(e.alive&&!this._booked(e)){r=e;break}if(r)this.strikeTimer=0,this._launch(this._source(Ga),r,null,t,!1);else if(this.strikeTimer>=1/Math.max(.1,t.idleStrikeRate)){this.strikeTimer=0;let e=Math.random()*Ia,n=Math.sqrt(.15+Math.random()*.85)*t.zoneRadius*.85;Wa.set(this.centre.x+Math.cos(e)*n,.05,this.centre.z+Math.sin(e)*n),this._launch(this._source(Ga),null,Wa,t,!1)}}_source(e){let t=this._planetCount();for(let n=0;n<t;n++){let r=(this.nextPlanet+n)%t,i=this.planets[r];if(i.charge>=.95)return this.nextPlanet=(r+1)%t,i.charge=0,e.copy(i.position)}return e.copy(this.corePos)}_planetCount(){return Math.min(La,Math.max(0,Math.round(this.config.planets)))}_booked(e){for(let t of this.comets)if(t.live&&t.dummy===e)return!0;return!1}_aim(e,t){return t.set(e.position.x,D.dummies.height*O(this.config.aimHeight),e.position.z)}_launch(e,t,n,r,i){let a=this.comets.find(e=>!e.live);if(!a)return;a.live=!0,a.big=i,a.dummy=t,a.age=0,a.from.copy(e),t?this._aim(t,a.to):a.to.copy(n),a.length=Math.max(.1,a.from.distanceTo(a.to)),a.flight=Math.max(.05,r.cometFlight)*(.75+.35*Math.min(1,a.length/8)),a.at.copy(a.from),Ka.subVectors(a.to,a.from).normalize(),a.bow.copy(Ua).addScaledVector(Ka,-Ka.y),a.bow.lengthSq()<1e-4&&a.bow.set(1,0,0),a.bow.normalize(),Wa.set(a.to.x-this.centre.x,0,a.to.z-this.centre.z);let o=Wa.length();a.dirX=o>.001?Wa.x/o:this.direction.x,a.dirZ=o>.001?Wa.z/o:this.direction.z;let s=i?1.3:1;this._beam(a.from,a.to,{width:r.beamWidth*s,jag:.008,arch:r.cometArc,forks:0,life:a.flight*2.4+.15,leader:a.flight,restrikes:0,intensity:r.beamIntensity*s},a.bow),J.position.copy(a.from),J.direction.set(0,1,0),J.radius=0,J.speed=0,J.spread=0,J.size=r.planetSize*2.2,J.sizeVariance=.1,J.life=.18,J.lifeVariance=.1,J.spin=3,J.anchor=null,J.time=P.uTime.value,this.flashes.emit(1,J),this.pulse=Math.max(this.pulse,.5)}_comets(e,t){let n=D.global,r=P.uTime.value;for(let i of this.comets){if(!i.live)continue;Ga.copy(i.at),i.age+=e;let a=O(i.age/i.flight);i.at.lerpVectors(i.from,i.to,a).addScaledVector(i.bow,Math.sin(a*Math.PI)*t.cometArc*i.length);let o=Math.max(1,Math.round(t.trailDensity*i.length*(e/i.flight)*n.particleCount));for(let e=0;e<o;e++)J.position.lerpVectors(Ga,i.at,(e+Math.random())/o),J.direction.set(0,1,0),J.radius=.04,J.speed=.25,J.speedVariance=.5,J.spread=1,J.size=t.cometSize*.45,J.sizeVariance=.4,J.life=.4,J.lifeVariance=.4,J.spin=0,J.anchor=null,J.time=r,this.trail.emit(1,J);if(a<1)continue;i.live=!1,i.mesh.visible=!1;let s=i.dummy;i.dummy=null,this._impact(i.to,t,s?i.big?1.3:1:.6),!(!s||!s.alive)&&s.kill(i.dirX,i.dirZ,t.hit)&&(Wa.set(s.position.x,0,s.position.z),this.ctx.decals.spawn(R.SCORCH,Wa,{radius:.8,life:3,intensity:.5,colorA:j(t.colorGlow)}),this.ctx.bursts.spawn($e.STORM,i.to,{radius:.2,endRadius:1.4,life:.4,intensity:1.3*n.explosionIntensity,opacity:.7,colorA:j(t.colorSpark),colorB:j(t.colorGlow),colorC:j(t.colorLine)}))}}_impact(e,t,n){let r=D.global,i=P.uTime.value;J.position.copy(e),J.direction.set(0,1,0),J.radius=.1,J.speed=6,J.speedVariance=.6,J.spread=1,J.size=.05,J.sizeVariance=.5,J.life=.5,J.lifeVariance=.5,J.spin=0,J.anchor=null,J.time=i,this.sparks.emit(Math.round(t.impactSparks*n*r.particleCount),J),J.speed=0,J.spread=0,J.radius=0,J.size=1.8*n,J.life=.16,J.spin=4,this.flashes.emit(1,J),J.radius=.4,J.speed=1.4,J.spread=1,J.size=t.starSize*2,J.life=.7,J.lifeVariance=.5,J.spin=3,this.stars.emit(Math.round(10*n*r.particleCount),J),Wa.set(e.x,0,e.z),this.ctx.decals.spawn(R.SHOCKWAVE,Wa,{radius:1.3*n,life:.5,intensity:.9,width:.06,colorA:j(t.colorLine),colorB:j(t.colorSpark)}),this.hitLightAt.copy(e),this.hitLightPower=Math.max(this.hitLightPower,t.strikeLight*n*r.explosionIntensity),this.ctx.shake.add(t.strikeShake*n*r.explosionIntensity*r.cameraShake,4.5,26),t.strikeFlash>0&&this.ctx.flash.trigger(j(t.colorGlow),t.strikeFlash*n*r.explosionIntensity)}_finale(e){if(this.finaleDone)return;this.finaleDone=!0;let t=D.global,n=this.ctx.dummies?.findTargets?.(this.centre.x,this.centre.z,e.zoneRadius,this._targets)??this._targets;for(let t of n)t.alive&&!this._booked(t)&&this._launch(this.corePos,t,null,e,!0);this.ctx.decals.spawn(R.SHOCKWAVE,this.centre,{radius:e.zoneRadius*1.1,life:.9,intensity:1.2,width:.09,colorA:j(e.colorSigil),colorB:j(e.colorSpark)});let r=P.uTime.value;J.position.copy(this.corePos),J.direction.set(0,1,0),J.radius=.3,J.speed=7,J.speedVariance=.5,J.spread=1,J.size=.05,J.sizeVariance=.5,J.life=.8,J.lifeVariance=.4,J.spin=0,J.anchor=null,J.time=r,this.sparks.emit(Math.round(120*t.particleCount),J),J.speed=0,J.spread=0,J.radius=0,J.size=5,J.life=.25,J.spin=3,this.flashes.emit(1,J),this.pulse=1,this.lightBoost=e.finaleLight*t.explosionIntensity,this.ctx.shake.add(e.finaleShake*t.explosionIntensity*t.cameraShake,2.4,22),e.finaleFlash>0&&this.ctx.flash.trigger(j(e.colorGlow),e.finaleFlash*t.explosionIntensity)}_beam(e,t,n,r){let i=null,a=-1;for(let e of this.beams){if(!e.alive){i=e;break}let t=e.age/Math.max(.01,e.opts.life);t>a&&(a=t,i=e)}i.fire(e,t,n,r)}_beams(e){qa.setFromMatrixPosition(this.ctx.camera.matrixWorld);for(let t of this.beams)t.update(e,qa)}_emitters(e,t,n){let r=D.global,i=P.uTime.value,a=this.act===q.CONJURE?t.conjureMotes:this.act===q.GROW?t.conjureMotes*.5:0,o=this._motes.tick(e,a*r.particleCount);for(let e=0;e<o;e++){Ya(Ka);let e=this.bookScale*(1.2+Math.random()*1.6);J.position.copy(this.bookPos).addScaledVector(Ka,e),J.anchor=this.bookPos,J.direction.set(0,1,0),J.radius=0,J.speed=0,J.speedVariance=0,J.spread=0,J.size=t.moteSize,J.sizeVariance=.5,J.life=.7,J.lifeVariance=.3,J.spin=0,J.time=i,this.motes.emit(1,J)}J.anchor=null;let s=this.act===q.FLIGHT?t.flyTrail:0,c=this._trail.tick(e,s*r.particleCount);for(let e=0;e<c;e++)Ya(Ka),J.position.copy(this.bookPos).addScaledVector(Ka,this.bookScale*.4*Math.random()),J.direction.copy(Ka),J.radius=0,J.speed=.3,J.speedVariance=.5,J.spread=1,J.size=e%3==0?t.starSize*1.6:t.moteSize*1.3,J.sizeVariance=.5,J.life=.6,J.lifeVariance=.4,J.spin=2,J.time=i,e%3==0?this.stars.emit(1,J):this.trail.emit(1,J);let l=t.starRate*this.holo*(this.act===q.CLOSE?.3:1),u=this._stars.tick(e,l*r.particleCount);for(let e=0;e<u;e++){Ya(Ka),Ka.y*=.75;let e=t.holoRadius*(.25+Math.random()*t.starReach);J.position.copy(this.corePos).addScaledVector(Ka,e),J.direction.copy(Ka),J.radius=0,J.speed=.08,J.speedVariance=.6,J.spread=1,J.size=t.starSize,J.sizeVariance=.6,J.life=1.4,J.lifeVariance=.5,J.spin=2,J.time=i,this.stars.emit(1,J)}let d=t.fanMotes*this.fanRise*(this.act===q.CLOSE?.3:1),f=this._rise.tick(e,d*r.particleCount);for(let e=0;e<f;e++){let e=Math.random()*Ia,n=Math.random()*.15*this.bookScale;J.position.set(this.dialTop.x+Math.cos(e)*n,this.dialTop.y+.02,this.dialTop.z+Math.sin(e)*n);let r=t.fanRadius/Math.max(.3,t.holoHeight);J.direction.set(Math.cos(e)*r*Math.random(),1,Math.sin(e)*r*Math.random()).normalize(),J.radius=0,J.speed=t.holoHeight*1.1,J.speedVariance=.4,J.spread=.05,J.size=t.moteSize*.8,J.sizeVariance=.5,J.life=.9,J.lifeVariance=.3,J.spin=0,J.time=i,this.trail.emit(1,J)}if(this.act===q.CLOSE&&this.materialise<.999&&this.materialise>.001){let n=this._shed.tick(e,160*r.particleCount);for(let e=0;e<n;e++)Ka.set((Math.random()-.5)*1,(Math.random()-.5)*.35,(Math.random()-.5)*.75),J.position.copy(this.bookPos).addScaledVector(Ka,this.bookScale),J.direction.set(Ka.x*.3,1,Ka.z*.3),J.radius=.02,J.speed=1.4,J.speedVariance=.5,J.spread=.3,J.size=t.starSize*1.3,J.sizeVariance=.5,J.life=.9,J.lifeVariance=.3,J.spin=3,J.time=i,this.stars.emit(1,J)}}_hitLightFrame(e,t){this.hitLight&&(this.lightColor.copy(j(t.colorGlow)),this.ctx.lights.set(this.hitLight,this.hitLightAt,this.lightColor,this.hitLightPower,t.strikeLightRadius,e),this.hitLightPower=Math.max(0,this.hitLightPower-this.hitLightPower*8*e-e))}lightShimmer(){return .88+.12*Math.sin(this.age*5.3)*Math.sin(this.age*2.1+.7)}_dress(e){let t=D.global,n=t.opacity,r=this.ctx.camera,i=this.phase!==ze.DONE;{let n=this.bodyUniforms;n.uMaterialise.value=this.materialise,n.uEdgeWidth.value=Math.max(.01,e.edgeWidth),n.uEdgeColor.value.copy(j(e.colorEdge)),n.uEdgeGlow.value=e.edgeGlow*t.glow,n.uEmissiveBoost.value=.6+e.glyphGlow*this.charge+this.pulse*e.glyphGlow*.5,n.uRimColor.value.copy(j(e.colorGlow)),n.uRimStrength.value=e.rimStrength*t.fresnel*(.4+.6*this.charge),this.book.visible=i&&!!this.rig&&this.materialise>.001}{let r=this.sigilMaterial.uniforms,a=(e.zoneRadius+1)*2;r.uQuadSize.value=a,r.uRadius.value=e.zoneRadius,r.uReveal.value=this.sigilReveal,r.uCharge.value=Math.min(1.5,this.charge*this.holo),r.uPulse.value=this.pulse,r.uSpin.value=e.sigilSpin,r.uIntensity.value=e.sigilIntensity*this.sigilFade*t.shaderIntensity,r.uOpacity.value=n,r.uColorA.value.copy(j(e.colorSigil)),r.uColorB.value.copy(j(e.colorSpark)),this.sigil.position.set(this.centre.x,.035,this.centre.z),this.sigil.scale.setScalar(a),this.sigil.visible=i&&this.sigilReveal>.001&&this.sigilFade>.001}{let r=this.fanMaterial.uniforms;r.uIntensity.value=e.fanIntensity*Math.min(1,this.fanRise*1.5)*t.shaderIntensity,r.uRise.value=Math.max(.001,this.fanRise),r.uOpacity.value=n,r.uColor.value.copy(j(e.colorGlow)),r.uColorCore.value.copy(j(e.colorSpark));let a=Math.max(.05,this.corePos.y-this.dialTop.y),o=e.fanRadius*Math.max(.05,this.holo);this.fan.position.copy(this.dialTop),this.fan.scale.set(o,a,o),this.fan.visible=i&&this.fanRise>.002}{let a=this.core.material.uniforms;a.uIntensity.value=e.coreIntensity*t.glow*(1+this.pulse*.5),a.uRings.value=3,a.uRingAmt.value=this.holo,a.uFlare.value=.8,a.uOpacity.value=n,a.uColorCore.value.copy(j(e.colorCore)),a.uColorGlow.value.copy(j(e.colorGlow));let o=e.coreSize*Math.max(0,this.coreAppear)*(1+this.pulse*.25);this.core.position.copy(this.corePos),this.core.quaternion.copy(r.quaternion),this.core.scale.setScalar(Math.max(.001,o)),this.core.visible=i&&this.coreAppear>.01}let a=this._planetCount();for(let r=0;r<this.orbits.length;r++){let o=this.orbits[r],s=r>=La,c=s||r<a,l=s?e.coreSize*(r===La?.42:.55)*this.coreAppear:e.holoRadius*Va[r]*this.holo,u=o.mesh.material.uniforms;u.uIntensity.value=e.orbitIntensity*(s?1.2:1)*t.shaderIntensity,u.uWidth.value=Math.max(.002,e.orbitWidth/Math.max(.05,l)),u.uReveal.value=o.reveal,u.uSpeed.value=s?.9:.25+.06*r,u.uOpacity.value=n,u.uColorLine.value.copy(j(e.colorLine)),u.uColorSpark.value.copy(j(e.colorSpark)),o.mesh.position.copy(this.corePos),o.mesh.quaternion.copy(o.tilt),o.mesh.scale.setScalar(Math.max(.001,l)),o.mesh.visible=i&&c&&l>.01&&o.reveal>.001}for(let o=0;o<La;o++){let s=this.planets[o],c=o<a,l=O(this.orbits[o].reveal*1.4-.4)*this.holo,u=A.outBack(O(s.charge)),d=e.planetSize*l*u*(.85+.15*Math.sin(this.age*3+o)),f=s.mesh.material.uniforms;f.uIntensity.value=e.planetIntensity*t.glow,f.uRings.value=1,f.uRingAmt.value=1,f.uFlare.value=.4,f.uOpacity.value=n,f.uColorCore.value.copy(j(e.colorCore)),f.uColorGlow.value.copy(j(e.colorGlow)),s.mesh.position.copy(s.position),s.mesh.quaternion.copy(r.quaternion),s.mesh.scale.setScalar(Math.max(.001,d)),s.mesh.visible=i&&c&&d>.01}for(let a of this.comets){if(!a.live){a.mesh.visible=!1;continue}let o=a.mesh.material.uniforms;o.uIntensity.value=e.cometIntensity*t.glow,o.uRings.value=0,o.uRingAmt.value=0,o.uFlare.value=1.2,o.uOpacity.value=n,o.uColorCore.value.copy(j(e.colorCore)),o.uColorGlow.value.copy(j(e.colorGlow)),a.mesh.position.copy(a.at),a.mesh.quaternion.copy(r.quaternion),a.mesh.scale.setScalar(e.cometSize*(a.big?1.3:1)),a.mesh.visible=i}for(let t of this.beams){if(!t.alive)continue;let r=t.material.uniforms;r.uCoreWidth.value=.22,r.uOpacity.value=n,r.uColorCore.value.copy(j(e.colorCore)),r.uColorBolt.value.copy(j(e.colorLine)),r.uColorGlow.value.copy(j(e.colorGlow))}{let r=this.motes.uniforms;this.motes.setGradient(j(e.colorSpark),j(e.colorLine),j(e.colorGlow),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=.05,r.uSwirl.value=e.moteSwirl,r.uSwirlExpand.value=-.97,r.uEndSize.value=.3,r.uSizeIn.value=.15,r.uFadeIn.value=.2,r.uFadeOut.value=.2,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.stars.uniforms;this.stars.setGradient(j(`#ffffff`),j(e.colorStar),j(e.colorLine),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1.5,r.uTurbulence.value=.1,r.uEndSize.value=.3,r.uSizeIn.value=.2,r.uFadeIn.value=.25,r.uFadeOut.value=.45,r.uGlow.value=2.6*t.glow,r.uOpacity.value=n}{let r=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorSpark),j(e.colorLine),j(e.colorGlow)),r.uGravity.value.set(0,-9,0),r.uDrag.value=1.6,r.uTurbulence.value=.1,r.uStretch.value=.08,r.uEndSize.value=.3,r.uSizeIn.value=.01,r.uFadeIn.value=0,r.uFadeOut.value=.5,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorSpark),j(e.colorGlow),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=1.5,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.35,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}{let r=this.trail.uniforms;this.trail.setGradient(j(e.colorSpark),j(e.colorLine),j(e.colorGlow),j(e.colorDeep)),r.uGravity.value.set(0,0,0),r.uDrag.value=2,r.uTurbulence.value=.15,r.uEndSize.value=.2,r.uSizeIn.value=.05,r.uFadeIn.value=.05,r.uFadeOut.value=.6,r.uGlow.value=2*t.glow,r.uOpacity.value=n}}dispose(){super.dispose();for(let e of this.bodyMaterials)e.dispose();this.sigilMaterial.dispose(),this.fanMaterial.dispose(),this.core.material.dispose();for(let e of this.planets)e.mesh.material.dispose();for(let e of this.orbits)e.mesh.material.dispose();for(let e of this.comets)e.mesh.material.dispose();for(let e of this.beams)e.dispose()}},Qa=new v;function $a(e){let t=[],n=[];return e?.scene?.traverse(e=>{if(!e.isMesh)return;e.updateWorldMatrix(!0,!1);let r=e.geometry.clone();r.applyMatrix4(e.matrixWorld),e.name.startsWith(`Reliquary_Slab`)?t.push({name:e.name,geometry:eo(r),arc:no(r)}):e.name.startsWith(`Reliquary_Cube`)&&n.push({name:e.name,geometry:to(eo(r))})}),t.sort((e,t)=>e.name.localeCompare(t.name)),n.sort((e,t)=>e.name.localeCompare(t.name)),(!t.length||!n.length)&&(console.warn(`[ReliquaryRig] stones missing from the export — using stand-ins`),t.length||t.push({name:`fallback`,geometry:ro(),arc:.9}),n.length||n.push({name:`fallback`,geometry:eo(new b(1,1,1).toNonIndexed())})),{slabs:t,cubes:n}}function eo(e){let t=e.getAttribute(`color`),n=e.attributes.position.count,r=new Float32Array(n*3);if(t){for(let e=0;e<n;e++)r[e*3]=t.getX(e),r[e*3+1]=t.getY(e),r[e*3+2]=t.getZ(e);e.deleteAttribute(`color`)}else for(let e=0;e<n;e++)r[e*3]=1;return e.setAttribute(`aStone`,new S(r,3)),e.attributes.normal||e.computeVertexNormals(),e.computeBoundingSphere(),e}function to(e){return e.computeBoundingBox(),e.boundingBox.getCenter(Qa),e.translate(-Qa.x,-Qa.y,-Qa.z),e.computeBoundingSphere(),e}function no(e){let t=e.attributes.position,n=1/0,r=-1/0;for(let e=0;e<t.count;e++){let i=Math.atan2(t.getX(e),t.getY(e));i<n&&(n=i),i>r&&(r=i)}return Math.max(.1,r-n)}function ro(){let e=.9,t=[],n=(e,t,n)=>[Math.sin(e)*t,Math.cos(e)*t,n];for(let r=0;r<16;r++){let i=-.9/2+e*r/16,a=-.9/2+e*(r+1)/16,o=(e,n,r,i)=>t.push(...e,...n,...r,...e,...r,...i);o(n(i,.74,.1),n(a,.74,.1),n(a,1,.1),n(i,1,.1)),o(n(i,1,-.1),n(a,1,-.1),n(a,.74,-.1),n(i,.74,-.1)),o(n(i,1,.1),n(a,1,.1),n(a,1,-.1),n(i,1,-.1)),o(n(i,.74,-.1),n(a,.74,-.1),n(a,.74,.1),n(i,.74,.1))}let r=new fe;return r.setAttribute(`position`,new S(new Float32Array(t),3)),r.computeVertexNormals(),eo(r)}var io=48,ao=256,oo=new f(new v,1e4),so=class{constructor(){this.data=new Float32Array(1536*2*4),this.texture=new ie(this.data,64,48,t,s),this.texture.minFilter=re,this.texture.magFilter=re,this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0,this.state=Array.from({length:24},()=>new se),this.look=Array.from({length:24},()=>new se),this._ctrl=new Float32Array(io*3),this._count=0,this._dense=new Float32Array(257*3),this._cum=new Float32Array(257),this._pos=new Float32Array(192)}begin(){this._count=0}point(e,t,n){if(this._count>=io)return;let r=this._count*3;this._ctrl[r]=e,this._ctrl[r+1]=t,this._ctrl[r+2]=n,this._count++}add(e){this.point(e.x,e.y,e.z)}commit(e,t,n,r,i,a,o,s,c){let l=this._count,u=this.state[e];if(l<2)return u.w=0,0;let d=this._ctrl,f=this._dense,p=this._cum,m=l-1;for(let e=0;e<=ao;e++){let t=e/ao*m,n=Math.min(m-1,Math.floor(t)),r=t-n,i=Math.max(0,n-1)*3,a=n*3,o=(n+1)*3,s=Math.min(l-1,n+2)*3,c=r*r,u=c*r;for(let t=0;t<3;t++){let n=d[i+t],l=d[a+t],p=d[o+t],m=d[s+t];f[e*3+t]=.5*(2*l+(-n+p)*r+(2*n-5*l+4*p-m)*c+(-n+3*l-3*p+m)*u)}if(e===0)p[0]=0;else{let t=f[e*3]-f[e*3-3],n=f[e*3+1]-f[e*3-2],r=f[e*3+2]-f[e*3-1];p[e]=p[e-1]+Math.sqrt(t*t+n*n+r*r)}}let h=Math.max(1e-4,p[ao]),g=this._pos,_=0;for(let e=0;e<64;e++){let t=e/63*h;for(;_<ao-1&&p[_+1]<t;)_++;let n=Math.max(1e-6,p[_+1]-p[_]),r=Math.min(1,Math.max(0,(t-p[_])/n));for(let t=0;t<3;t++)g[e*3+t]=f[_*3+t]+(f[_*3+3+t]-f[_*3+t])*r}let v=this.data,y=e*2*64*4,b=y+256,x=o,ee=s,te=c;for(let e=0;e<64;e++){let o=Math.max(0,e-1)*3,s=Math.min(63,e+1)*3,c=g[s]-g[o],l=g[s+1]-g[o+1],u=g[s+2]-g[o+2],d=Math.hypot(c,l,u)||1;c/=d,l/=d,u/=d;let f=x*c+ee*l+te*u;x-=c*f,ee-=l*f,te-=u*f;let p=Math.hypot(x,ee,te);p<1e-4&&(x=-u,ee=0,te=c,p=Math.hypot(x,ee,te),p<1e-4&&(x=1,ee=0,te=0,p=1)),x/=p,ee/=p,te/=p;let m=e/63,_=m*h,ne=t+(n-t)*m**.7;ne*=1+r*Math.exp(-_*2.2),ne*=1+i*(.6*Math.sin(_*2.3+a)+.4*Math.sin(_*5.7+a*2.1));let re=y+e*4;v[re]=g[e*3],v[re+1]=g[e*3+1],v[re+2]=g[e*3+2],v[re+3]=Math.max(.002,ne);let ie=b+e*4;v[ie]=x,v[ie+1]=ee,v[ie+2]=te,v[ie+3]=0}return u.w=h,this.texture.needsUpdate=!0,h}sample(e,t,n){let r=Math.min(1,Math.max(0,t))*63,i=Math.floor(r),a=Math.min(63,i+1),o=r-i,s=e*2*64*4,c=s+i*4,l=s+a*4,u=this.data;return n.set(u[c]+(u[l]-u[c])*o,u[c+1]+(u[l+1]-u[c+1])*o,u[c+2]+(u[l+2]-u[c+2])*o)}radius(e,t){let n=Math.round(Math.min(1,Math.max(0,t))*63);return this.data[e*2*64*4+n*4+3]}hide(e){this.state[e].set(0,0,0,0)}};function co(e,t,n=0,r=1){let i=new Float32Array(e*t*3),a=0;for(let o=0;o<e;o++)for(let s=0;s<t;s++)i[a++]=o/(e-1),i[a++]=n+(r-n)*s/(t-1),i[a++]=0;let o=new Uint16Array((e-1)*(t-1)*6),s=0;for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let r=n*t+e,i=r+1,a=r+t,c=a+1;o[s++]=r,o[s++]=a,o[s++]=i,o[s++]=i,o[s++]=a,o[s++]=c}return{positions:i,indices:o}}function lo(e,t=112,n=16){let{positions:r,indices:i}=co(t,n),a=new pe;a.setAttribute(`position`,new S(r,3)),a.setIndex(new S(i,1));let o=new Float32Array(e.length*4),s=new Float32Array(e.length*4);return e.forEach((e,t)=>{o.set([e.curve,e.phase,e.radius,e.offset],t*4),s.set([e.twist,e.seed,e.kind,0],t*4)}),a.setAttribute(`aStrand`,new C(o,4)),a.setAttribute(`aStrand2`,new C(s,4)),a.instanceCount=e.length,a.boundingSphere=oo,a}function uo(e){let{positions:t,indices:n}=co(7,3,-1,1),r=new pe;r.setAttribute(`position`,new S(t,3)),r.setIndex(new S(n,1));let i=new Float32Array(e.length*4),a=new Float32Array(e.length*4);return e.forEach((e,t)=>{i.set([e.curve,e.u,e.angle,e.size],t*4),a.set([e.tilt,e.droop,e.seed,e.hue],t*4)}),r.setAttribute(`aLeaf`,new C(i,4)),r.setAttribute(`aLeaf2`,new C(a,4)),r.instanceCount=e.length,r.boundingSphere=oo,r}var fo={transparent:!0,depthWrite:!1,blending:2,toneMapped:!1},po=`
  #define ROOT_SAMPLES 64
  #define MAX_CURVES 24
  #define RTAU 6.283185307179586
  uniform sampler2D uCurves;
  uniform vec4 uCurveState[MAX_CURVES];
  uniform vec4 uCurveLook[MAX_CURVES];
  uniform float uTime;
  uniform float uTaper;
  uniform float uLeafSize;

  vec4 curveTex(int row, float s) {
    float x = clamp(s, 0.0, 1.0) * float(ROOT_SAMPLES - 1);
    int i0 = int(floor(x));
    int i1 = min(i0 + 1, ROOT_SAMPLES - 1);
    return mix(texelFetch(uCurves, ivec2(i0, row), 0), texelFetch(uCurves, ivec2(i1, row), 0), x - float(i0));
  }

  /** Centre + radius, and a frame (T, N, B), at s along curve ci. */
  void curveFrame(int ci, float s, out vec4 c, out vec3 T, out vec3 N, out vec3 B) {
    c = curveTex(ci * 2, s);
    float ds = 1.0 / float(ROOT_SAMPLES - 1);
    T = curveTex(ci * 2, min(1.0, s + ds)).xyz - curveTex(ci * 2, max(0.0, s - ds)).xyz;
    T = dot(T, T) > 1e-10 ? normalize(T) : vec3(0.0, 1.0, 0.0);
    N = curveTex(ci * 2 + 1, s).xyz;
    N = N - T * dot(N, T);
    N = dot(N, N) > 1e-8 ? normalize(N) : vec3(1.0, 0.0, 0.0);
    B = normalize(cross(N, T));
  }
`,mo=`
  ${po}
  attribute vec4 aStrand;   // curve, phase, radius share, offset share
  attribute vec4 aStrand2;  // handedness of the twist (× the curve's turns/m), seed, kind, -
  varying vec4 vRoot;       // metres along, angle round, metres short of the tip, kind
  varying vec4 vRoot2;      // seed, growing, wither, sap glow
  varying float vRootUp;    // how much the surface faces the sky

  void rootPlace(out vec3 P, out vec3 Nrm) {
    int ci = int(aStrand.x + 0.5);
    vec4 st = uCurveState[ci];
    float L = max(st.w, 1e-3);
    float g = st.x;
    float u = position.x;
    float s = min(u, g);
    vec4 c; vec3 T; vec3 N; vec3 B;
    curveFrame(ci, s, c, T, N, B);
    float along = s * L;

    // The last stretch tapers to a point: at the tip while it grows, at the
    // end of the curve once it has.
    float taper = sqrt(clamp((g - u) * L / max(0.05, uTaper), 0.0, 1.0));

    // A strand winds round the centreline; at the tip the strands close up.
    float phi = RTAU * (aStrand.y + along * aStrand2.x * uCurveLook[ci].x);
    vec3 centre = c.xyz + (N * cos(phi) + B * sin(phi)) * c.w * aStrand.w * mix(0.2, 1.0, taper);

    float ang = position.y * RTAU;
    vec3 n = N * cos(ang) + B * sin(ang);
    float seed = aStrand2.y;
    float lump = 1.0 + 0.14 * snoise(vec3(along * 1.6, cos(ang) * 0.8, sin(ang) * 0.8) + seed * 7.0);
    float rs = c.w * aStrand.z * taper * lump * (1.0 - 0.3 * st.y);

    P = centre + n * rs;
    Nrm = n;
    vRootUp = n.y;
    vRoot = vec4(along, ang, (g - u) * L, aStrand2.z);
    vRoot2 = vec4(seed + aStrand.y * 3.0, step(g, 0.999), st.y, st.z);
  }
`,ho=`
  ${po}
  attribute vec4 aLeaf;    // curve, u, angle round, length m
  attribute vec4 aLeaf2;   // tilt, droop, seed, hue
  varying vec4 vLeaf;      // along, across, hue, wither

  void leafPlace(out vec3 P, out vec3 Nrm) {
    int ci = int(aLeaf.x + 0.5);
    vec4 st = uCurveState[ci];
    float L = max(st.w, 1e-3);
    float u0 = aLeaf.y;
    // Out once the growth is past it, and shed as the root withers.
    float show = smoothstep(u0, u0 + 0.6 / L, st.x);
    float shed = smoothstep(aLeaf2.z * 0.55, aLeaf2.z * 0.55 + 0.2, st.y);
    show *= 1.0 - shed;

    vec4 c; vec3 T; vec3 N; vec3 B;
    curveFrame(ci, u0, c, T, N, B);
    float ang = aLeaf.z * RTAU;
    vec3 n = N * cos(ang) + B * sin(ang);
    vec3 base = c.xyz + n * c.w * 0.8;
    vec3 D = normalize(mix(T, n, 0.3 + 0.6 * aLeaf2.x));
    vec3 S = normalize(cross(n, D));

    float along = position.x;
    float across = position.y;
    float len = aLeaf.w * uLeafSize * show;
    float width = len * 0.17 * pow(sin(3.14159265 * clamp(along * 0.92 + 0.04, 0.0, 1.0)), 0.75);
    vec3 p = base + D * along * len + S * across * width;
    p += n * abs(across) * width * 0.45;                      // folded down the midrib
    p.y -= aLeaf2.y * along * along * len;                     // its own weight
    float flutter = sin(uTime * 3.1 + aLeaf2.z * 21.0 + along * 2.4) * 0.5 + sin(uTime * 7.3 + aLeaf2.z * 9.0) * 0.25;
    p += n * flutter * 0.05 * along * len;
    P = p;
    Nrm = normalize(cross(D, S) + n * 0.4);
    vLeaf = vec4(along, across, aLeaf2.w, shed + st.y * 0.6);
  }
`,go=`
  float segD(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec2 runePt(float h) { return vec2(floor(h * 3.0), floor(fract(h * 7.0) * 3.0)) - 1.0; }
  /** Distance to the strokes of rune \`id\`, p in −1..1. */
  float rune(vec2 p, float id) {
    float d = 1e3;
    if (h21(vec2(id, 3.7)) < 0.6) d = segD(p, vec2(0.0, -0.85), vec2(0.0, 0.85));
    for (int k = 0; k < 4; k++) {
      if (k > 1 && h21(vec2(id, 91.0 + float(k))) < 0.45) continue;
      vec2 a = runePt(h21(vec2(id, float(k) * 7.31)));
      vec2 b = runePt(h21(vec2(id * 1.7 + 3.1, float(k) * 3.17)));
      if (a == b) b = vec2(-a.y, a.x) + vec2(0.0, 1.0) * step(dot(a, a), 0.0);
      d = min(d, segD(p, a * 0.75, b * 0.75));
    }
    return d;
  }
`,_o=`
  vec3 bumpNormal(vec3 surfPos, vec3 surfNorm, float h, float scale) {
    vec3 dpx = dFdx(surfPos);
    vec3 dpy = dFdy(surfPos);
    float dhx = dFdx(h) * scale;
    float dhy = dFdy(h) * scale;
    vec3 r1 = cross(dpy, surfNorm);
    vec3 r2 = cross(surfNorm, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
    return normalize(abs(det) * surfNorm - grad);
  }
`;function vo(e){let t=new de({name:`ReliquaryBark`,color:16777215,metalness:0,roughness:.85}),n={uCurves:{value:e.texture},uCurveState:{value:e.state},uCurveLook:{value:e.look},uTime:P.uTime,uGlobalGlow:P.uGlobalGlow,uTaper:{value:.5},uBarkDark:{value:new _},uBarkLight:{value:new _},uMoss:{value:new _},uLichen:{value:new _},uVine:{value:new _},uVein:{value:new _},uTip:{value:new _},uDry:{value:new _},uMossAmount:{value:.5},uLichenAmount:{value:.5},uBump:{value:1},uVeinGlow:{value:1},uSapSpeed:{value:1},uTipGlow:{value:4},uRim:{value:.4}};t.userData.uniforms=n,ht(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${mo}`).replace(`#include <beginnormal_vertex>`,`vec3 rootP; vec3 objectNormal; rootPlace(rootP, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = rootP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           uniform float uGlobalGlow;
           uniform float uTime;
           uniform vec3 uBarkDark, uBarkLight, uMoss, uLichen, uVine, uVein, uTip, uDry;
           uniform float uMossAmount, uLichenAmount, uBump, uVeinGlow, uSapSpeed, uTipGlow, uRim;
           varying vec4 vRoot;
           varying vec4 vRoot2;
           varying float vRootUp;
           ${N}
           ${_o}
           float barkH;
           float barkCrev;
           float barkMoss;
           float barkLichen;`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             float along = vRoot.x;
             vec2 ca = vec2(cos(vRoot.y), sin(vRoot.y));
             float seed = vRoot2.x;
             float vine = step(0.5, vRoot.w);
             // Plates: noise stretched along the length, so the bark runs in
             // broad plates up the root, split by one family of long fissures
             // where it crosses zero. A finer octave only roughens them.
             float f1 = snoise(vec3(along * 0.75, ca * 1.7) + seed);
             float f2 = snoise(vec3(along * 2.6, ca * 4.2) + seed * 1.7);
             float f3 = snoise(vec3(along * 7.0, ca * 9.0) + seed * 2.3);
             float plate = abs(f1 + f2 * 0.14);
             barkCrev = 1.0 - smoothstep(0.015, 0.075, plate);
             barkH = smoothstep(0.0, 0.3, plate) * (0.85 + 0.15 * f2) + f3 * 0.04;
             barkH = mix(barkH, f2 * 0.2 + 0.5, vine * 0.7);

             float grain = f2 * 0.5 + 0.5;
             float tone = snoise(vec3(along * 0.25, ca * 0.6) + seed * 3.0) * 0.5 + 0.5;
             vec3 bark = mix(uBarkDark, uBarkLight, smoothstep(0.1, 0.9, tone * 0.55 + grain * 0.3 + barkH * 0.25));
             bark *= 1.0 - barkCrev * 0.7;

             // Moss where it faces the sky, lichen in teal blooms.
             float m = snoise(vec3(along * 0.55, ca * 0.9) + seed * 4.0) * 0.5 + 0.5;
             barkMoss = smoothstep(0.55, 0.85, m + vRootUp * 0.25) * uMossAmount;
             float l = snoise(vec3(along * 0.8, ca * 1.4) + seed * 9.0 + 20.0) * 0.5 + 0.5;
             barkLichen = smoothstep(0.58, 0.82, l) * uLichenAmount;
             bark = mix(bark, uMoss * (0.7 + 0.5 * grain), barkMoss);
             bark = mix(bark, uLichen * (0.75 + 0.4 * grain), barkLichen * (1.0 - barkMoss * 0.5));
             bark = mix(bark, uVine * (0.75 + 0.5 * grain), vine);
             // Dry and grey as it withers.
             bark = mix(bark, uDry * (0.6 + 0.6 * grain), vRoot2.z * 0.85);
             diffuseColor.rgb = bark;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = mix(0.95, 0.75, barkLichen * 0.6 + barkMoss * 0.2);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = bumpNormal(-vViewPosition, normal, barkH, 0.05 * uBump);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             float along = vRoot.x;
             float alive = 1.0 - vRoot2.z;
             // Sap: pulses of light climbing from the floor, in the crevices.
             float ph = fract(along * 0.32 - uTime * 0.55 * uSapSpeed + vRoot2.x * 0.37);
             float pulse = exp(-pow((ph - 0.5) * 7.0, 2.0));
             float sap = vRoot2.w;
             float vein = barkCrev * (0.12 + sap * (0.35 + 1.6 * pulse)) * uVeinGlow;
             // The tip, white hot while it is still pushing out of the floor.
             float tip = exp(-max(0.0, vRoot.z) * 5.0) * vRoot2.y * step(-0.01, vRoot.z);
             vec3 V = normalize(vViewPosition);
             float rim = pow(1.0 - abs(dot(normal, V)), 3.0) * uRim * (0.3 + sap);
             vec3 glow = uVein * (vein + rim + barkLichen * 0.06) + uTip * tip * uTipGlow;
             totalEmissiveRadiance += glow * alive * uGlobalGlow;
           }`)},`reliquary-bark`);let i=new c({depthPacking:r});return ht(i,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${mo}`).replace(`#include <begin_vertex>`,`vec3 rootP; vec3 rootN; rootPlace(rootP, rootN); vec3 transformed = rootP;`)},`reliquary-bark-depth`),t.userData.depth=i,t.userData.sync=()=>{let e=D.reliquary;n.uBarkDark.value.copy(j(e.colorBarkDark)),n.uBarkLight.value.copy(j(e.colorBark)),n.uMoss.value.copy(j(e.colorMoss)),n.uLichen.value.copy(j(e.colorLichen)),n.uVine.value.copy(j(e.colorVine)),n.uVein.value.copy(j(e.colorVein)),n.uTip.value.copy(j(e.colorTip)),n.uDry.value.copy(j(e.colorDry)),n.uMossAmount.value=e.moss,n.uLichenAmount.value=e.lichen,n.uBump.value=e.barkBump,n.uVeinGlow.value=e.veinGlow,n.uSapSpeed.value=e.sapSpeed,n.uTipGlow.value=e.tipGlow,n.uRim.value=e.barkRim,n.uTaper.value=e.taper,t.envMapIntensity=e.barkEnv},t}function yo(e){let t=new de({name:`ReliquaryLeaf`,color:16777215,metalness:0,roughness:.55,side:2}),n={uCurves:{value:e.texture},uCurveState:{value:e.state},uCurveLook:{value:e.look},uTime:P.uTime,uGlobalGlow:P.uGlobalGlow,uLightDir:P.uLightDir,uTaper:{value:.5},uLeafSize:{value:.4},uLeafDark:{value:new _},uLeafLight:{value:new _},uLeafEdge:{value:new _},uDry:{value:new _},uTranslucency:{value:1}};t.userData.uniforms=n,ht(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ho}`).replace(`#include <beginnormal_vertex>`,`vec3 leafP; vec3 objectNormal; leafPlace(leafP, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = leafP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           uniform float uGlobalGlow;
           uniform vec3 uLightDir;
           uniform vec3 uLeafDark, uLeafLight, uLeafEdge, uDry;
           uniform float uTranslucency;
           varying vec4 vLeaf;`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             float along = vLeaf.x;
             float across = vLeaf.y;
             float rib = 1.0 - smoothstep(0.0, 0.12, abs(across));
             float side = 1.0 - smoothstep(0.0, 0.1, abs(fract(along * 7.0 - abs(across) * 1.6) - 0.5) - 0.38);
             vec3 leaf = mix(uLeafDark, uLeafLight, clamp(along * 0.7 + vLeaf.z * 0.5 + abs(across) * 0.2, 0.0, 1.0));
             leaf = mix(leaf, uLeafLight * 1.3, rib * 0.5 + side * 0.12);
             leaf = mix(leaf, uDry, clamp(vLeaf.w, 0.0, 1.0));
             diffuseColor.rgb = leaf;
           }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             // Light through the blade from behind, and a cold edge at the tip.
             vec3 V = normalize(vViewPosition);
             vec3 L = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);
             float through = pow(clamp(dot(-V, L) * 0.5 + 0.5, 0.0, 1.0), 3.0);
             float back = gl_FrontFacing ? 0.4 : 1.0;
             float edge = smoothstep(0.75, 1.0, vLeaf.x) * 0.6 + smoothstep(0.6, 1.0, abs(vLeaf.y)) * 0.25;
             vec3 glow = uLeafLight * through * back * 0.35 * uTranslucency + uLeafEdge * edge * 0.35;
             totalEmissiveRadiance += glow * (1.0 - clamp(vLeaf.w, 0.0, 1.0)) * uGlobalGlow;
           }`)},`reliquary-leaf`);let i=new c({depthPacking:r,side:2});return ht(i,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ho}`).replace(`#include <begin_vertex>`,`vec3 leafP; vec3 leafN; leafPlace(leafP, leafN); vec3 transformed = leafP;`)},`reliquary-leaf-depth`),t.userData.depth=i,t.userData.sync=()=>{let e=D.reliquary;n.uLeafDark.value.copy(j(e.colorLeafDark)),n.uLeafLight.value.copy(j(e.colorLeaf)),n.uLeafEdge.value.copy(j(e.colorVein)),n.uDry.value.copy(j(e.colorDry)),n.uTranslucency.value=e.leafTranslucency,n.uLeafSize.value=e.leafSize,n.uTaper.value=e.taper},t}function bo({cube:e=!1}={}){let t=new de({name:e?`ReliquaryCube`:`ReliquarySlab`,color:16777215,metalness:0,roughness:.8}),n={uTime:P.uTime,uGlobalGlow:P.uGlobalGlow,uStoneDark:{value:new _},uStone:{value:new _},uPatina:{value:new _},uGlyph:{value:new _},uGlyphHot:{value:new _},uLattice:{value:new _},uSeed:{value:0},uArc:{value:.9},uIgnite:{value:0},uCharge:{value:0},uFlash:{value:0},uDim:{value:0},uPatinaAmount:{value:.5},uGlyphGlow:{value:1},uCarve:{value:1},uRim:{value:.4}};return t.userData.uniforms=n,ht(t,t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
           attribute vec3 aStone;
           varying vec3 vStone;
           varying vec3 vObj;
           varying vec3 vObjN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vStone = aStone;
           vObj = position;
           vObjN = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
           #define IS_CUBE ${+!!e}
           uniform float uGlobalGlow;
           uniform float uTime;
           uniform vec3 uStoneDark, uStone, uPatina, uGlyph, uGlyphHot, uLattice;
           uniform float uSeed, uArc, uIgnite, uCharge, uFlash, uDim, uPatinaAmount, uGlyphGlow, uCarve, uRim;
           varying vec3 vStone;
           varying vec3 vObj;
           varying vec3 vObjN;
           ${N}
           ${go}
           ${_o}
           float stH;
           float stGroove;
           float stGlyph;
           float stLit;
           float stPatina;`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             vec3 sp = vObj * 3.0 + uSeed * 11.3;
             float mottle = snoise(sp * 1.3) * 0.5 + 0.5;
             float fine = snoise(sp * 7.0) * 0.5 + 0.5;
             vec3 stone = mix(uStoneDark, uStone, smoothstep(0.2, 0.85, mottle * 0.7 + fine * 0.3));
             stPatina = smoothstep(0.5, 0.78, snoise(sp * 0.7 + 30.0) * 0.5 + 0.5 + fine * 0.15) * uPatinaAmount;
             stone = mix(stone, uPatina * (0.7 + 0.5 * fine), stPatina);
             float panel = smoothstep(0.5, 0.9, vStone.x);
             stH = fine * 0.25 + mottle * 0.15;
             stGroove = 0.0;
             stGlyph = 1e3;
             stLit = 0.0;

           #if IS_CUBE
             // Which face: the axis the object normal leans furthest along.
             vec3 an = abs(vObjN);
             vec2 q = an.x > an.y && an.x > an.z ? vObj.yz : (an.y > an.z ? vObj.xz : vObj.xy);
             q /= 0.37;
             float face = floor(vStone.y * 5.0 + 0.5);
             float ring = abs(length(q) - 0.82);
             stGlyph = min(rune(q * 1.45, uSeed * 7.0 + face), ring * 1.4);
             stGroove = (1.0 - smoothstep(0.05, 0.11, stGlyph)) * panel;
             stLit = 1.0;
           #else
             // Along the arc and across it, in metres.
             float arcLen = uArc * 0.87;
             vec2 q = vec2(vStone.y * arcLen, (vStone.z - 0.5) * 0.26);
             // A woven lattice: two families of diagonal bands, over and under.
             vec2 g = q / 0.085;
             float d1 = abs(fract(g.x + g.y * 1.6) - 0.5);
             float d2 = abs(fract(g.x - g.y * 1.6) - 0.5);
             float parity = mod(floor(g.x + g.y * 1.6) + floor(g.x - g.y * 1.6), 2.0);
             float b1 = smoothstep(0.30, 0.22, d1);
             float b2 = smoothstep(0.30, 0.22, d2);
             float over = parity > 0.5 ? b1 : b2;
             float under = parity > 0.5 ? b2 : b1;
             float weave = max(over, under * (1.0 - over));
             float edge = smoothstep(0.03, 0.0, abs(d1 - 0.26));
             float edge2 = smoothstep(0.03, 0.0, abs(d2 - 0.26));
             stGroove = max(1.0 - weave, max(edge, edge2) * 0.7);

             // A row of medallions down the middle, a rune in each.
             float n = max(1.0, floor(arcLen / 0.15));
             float cell = clamp(floor(vStone.y * n), 0.0, n - 1.0);
             float cu = (cell + 0.5) / n;
             vec2 c = vec2(cu * arcLen, 0.0);
             vec2 m = (q - c) / 0.05;
             float disc = length(m);
             float medallion = 1.0 - smoothstep(0.95, 1.05, disc);
             stGroove = mix(stGroove, 0.0, medallion);
             stGroove = max(stGroove, smoothstep(0.08, 0.0, abs(disc - 1.0)));
             stGlyph = mix(1e3, rune(m * 1.25, uSeed * 13.0 + cell), medallion);
             // Lit one after another, round the arc.
             stLit = smoothstep(cu - 0.02, cu + 0.04, uIgnite);
             stGroove *= panel;
           #endif
             stH -= stGroove * 0.5 * uCarve;
             stone *= 1.0 - stGroove * 0.55 * uCarve;
             float glyphLine = 1.0 - smoothstep(0.06, 0.14, stGlyph);
             stone = mix(stone, uLattice * 0.6, glyphLine * panel * 0.5);
             stone *= 1.0 - uDim * 0.5;
             diffuseColor.rgb = stone;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = mix(0.82, 0.45, stPatina * 0.6);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = bumpNormal(-vViewPosition, normal, stH, 0.02);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             float panel = smoothstep(0.5, 0.9, vStone.x);
             float glyphLine = 1.0 - smoothstep(0.05, 0.12, stGlyph);
             float glyphHalo = exp(-max(0.0, stGlyph - 0.05) * 9.0);
             float flick = 0.88 + 0.12 * sin(uTime * 13.0 + uSeed * 7.0 + vStone.y * 20.0);
             float lit = stLit * uIgnite > 0.0 ? stLit : 0.0;
             float dimGlyph = 0.25 + 0.75 * lit;
             vec3 V = normalize(vViewPosition);
             float rim = pow(1.0 - abs(dot(normal, V)), 3.0) * uRim;
             vec3 glow = mix(uGlyph, uGlyphHot, lit) * glyphLine * dimGlyph * (1.0 + uCharge * 1.5) * flick
                       + uGlyphHot * glyphHalo * lit * 0.35
                       + uLattice * stGroove * (0.04 + uCharge * 0.5 * lit)
                       + uPatina * rim * (0.4 + uCharge)
                       + vec3(1.0) * uFlash;
             totalEmissiveRadiance += glow * panel * uGlyphGlow * (1.0 - uDim) * uGlobalGlow
                                    + (uPatina * rim * 0.4 + vec3(1.0) * uFlash * 0.6) * (1.0 - panel) * (1.0 - uDim) * uGlobalGlow;
           }`)},e?`reliquary-cube`:`reliquary-slab`),t.userData.sync=()=>{let e=D.reliquary;n.uStoneDark.value.copy(j(e.colorStoneDark)),n.uStone.value.copy(j(e.colorStone)),n.uPatina.value.copy(j(e.colorPatina)),n.uGlyph.value.copy(j(e.colorGlyph)),n.uGlyphHot.value.copy(j(e.colorGlyphHot)),n.uLattice.value.copy(j(e.colorVein)),n.uPatinaAmount.value=e.patina,n.uGlyphGlow.value=e.glyphGlow,n.uCarve.value=e.carveDepth,n.uRim.value=e.stoneRim,t.envMapIntensity=e.stoneEnv},t}var xo=`
  uniform float uQuadSize;
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * uQuadSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,So=`
  #define TAU 6.283185307179586
  #define PI 3.141592653589793
  uniform float uTime;
  uniform float uGlobalGlow;
  uniform float uRadius;
  uniform float uDraw;
  uniform float uVeins;
  uniform float uSide;      // the bearing of the arch's feet, radians
  uniform float uSpan;      // how far out they stand, metres
  uniform float uIgnite;
  uniform float uPulse;
  uniform float uFlare;
  uniform float uFade;
  uniform float uSpin;
  uniform float uIntensity;
  uniform vec4 uSprouts;    // the binding tendrils' sprouts: bearings, packed as 4 angles
  uniform float uSproutR;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vP;
  ${N}
  ${go}

  float band(float d, float w) { return 1.0 - smoothstep(w, w + 0.025, abs(d)); }
  float angDiff(float a, float b) { return abs(mod(a - b + PI, TAU) - PI); }

  /** A root vein torn out along bearing \`dir\`, out to \`reach\` metres. */
  float vein(vec2 p, float dir, float reach, float seed) {
    vec2 d = vec2(cos(dir), sin(dir));
    vec2 s = vec2(-d.y, d.x);
    float along = dot(p, d);
    float across = dot(p, s);
    if (along < 0.0 || along > reach) return 0.0;
    float wob = snoise(vec3(along * 1.3, seed, 0.0)) * 0.22 + snoise(vec3(along * 4.0, seed, 3.0)) * 0.06;
    float w = mix(0.07, 0.012, along / reach);
    float main = 1.0 - smoothstep(w, w + 0.02, abs(across - wob * along * 0.5));
    // A few side roots.
    float side = 0.0;
    for (int k = 0; k < 3; k++) {
      float at = reach * (0.3 + 0.2 * float(k));
      float sg = (mod(float(k), 2.0) * 2.0 - 1.0);
      float t = along - at;
      if (t > 0.0 && t < reach * 0.35) {
        float off = sg * t * 0.6 + snoise(vec3(t * 3.0, seed + float(k), 9.0)) * 0.05;
        float ww = mix(0.03, 0.006, t / (reach * 0.35));
        side = max(side, 1.0 - smoothstep(ww, ww + 0.015, abs(across - wob * along * 0.5 - off)));
      }
    }
    return max(main, side * 0.8);
  }

  void main() {
    float R = max(0.5, uRadius);
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    float t = uTime;
    float reachMax = max(R, uSpan) + 0.6;
    if (r > reachMax + 0.3) discard;

    // It writes itself both ways round from the bearing of the arch.
    float fromFoot = angDiff(a, uSide) / PI;
    float drawn = 1.0 - smoothstep(uDraw - 0.02, uDraw, fromFoot);
    float writing = exp(-abs(fromFoot - uDraw) * 60.0) * step(uDraw, 0.999) * step(0.001, uDraw);

    /* ---- the rims ---- */
    float rims = band(r - R, 0.018) + band(r - (R - 0.07), 0.008) * 0.7
               + band(r - (R - 0.5), 0.012) + band(r - (R - 0.56), 0.006) * 0.6;

    /* ---- the braid between them: two strands, over and under ---- */
    float bw = 0.19;
    float bc = R - 0.285;
    float y = (r - bc) / bw;
    float k = 7.0 / max(bc, 0.5);
    float aa = a + t * uSpin * 0.05;
    float xs = aa * bc;
    float y1 = 0.72 * sin(xs * k);
    float y2 = -0.72 * sin(xs * k);
    float crossing = mod(floor(xs * k / PI), 2.0);
    float s1 = band((y - y1) * bw, 0.022);
    float s2 = band((y - y2) * bw, 0.022);
    float e1 = band(abs((y - y1) * bw) - 0.034, 0.004);
    float e2 = band(abs((y - y2) * bw) - 0.034, 0.004);
    float nearCross = 1.0 - smoothstep(0.08, 0.2, abs(y1 - y2) * bw);
    float top = crossing > 0.5 ? s1 + e1 : s2 + e2;
    float bottom = crossing > 0.5 ? s2 + e2 : s1 + e1;
    float braid = (top + bottom * (1.0 - nearCross)) * step(abs(r - bc), bw);

    /* ---- the ring of runes ---- */
    float rr0 = R - 0.85;
    float cells = floor(TAU * rr0 / 0.32);
    float ra = fract((a + t * uSpin * -0.03) / TAU) * cells;
    float cell = floor(ra);
    vec2 rq = vec2((fract(ra) - 0.5) * TAU * rr0 / cells, r - rr0) / 0.11;
    float runeD = rune(rq, cell + 17.0);
    float runeL = (1.0 - smoothstep(0.06, 0.14, runeD)) * step(abs(r - rr0), 0.13);
    float lit = smoothstep(cell / cells - 0.02, cell / cells + 0.03, uIgnite);
    float runeRim = band(r - (rr0 + 0.17), 0.006) + band(r - (rr0 - 0.17), 0.006);

    /* ---- a whorl of leaves round the body ---- */
    float petals = 0.0;
    for (int i = 0; i < 6; i++) {
      float pa = float(i) / 6.0 * TAU;
      vec2 pd = vec2(cos(pa + t * uSpin * 0.2), sin(pa + t * uSpin * 0.2));
      vec2 ps = vec2(-pd.y, pd.x);
      vec2 lp = vec2(dot(vP, pd), dot(vP, ps));
      // a vesica: two arcs from r 0.25 to 0.75
      float u = (lp.x - 0.25) / 0.5;
      if (u > 0.0 && u < 1.0) {
        float w = sin(u * PI) * 0.12;
        petals = max(petals, band(abs(lp.y) - w, 0.006) + band(lp.y, 0.004) * 0.6);
      }
    }
    float inner = band(r - 0.85, 0.01) + band(r - 0.22, 0.008);

    /* ---- the root veins out to the feet of the arch, and to the sprouts ---- */
    float veins = vein(vP, uSide, uSpan * uVeins, 1.3) + vein(vP, uSide + PI, uSpan * uVeins, 4.7);
    float sprouts = 0.0;
    for (int i = 0; i < 4; i++) {
      sprouts += vein(vP, uSprouts[i], uSproutR * uVeins * 1.05, 9.0 + float(i) * 2.3) * 0.6;
    }
    veins = clamp(veins + sprouts, 0.0, 1.0);
    float veinPulse = 0.6 + 0.4 * sin(r * 6.0 - t * 5.0);

    /* ---- the wash and the pulse ---- */
    float inside = 1.0 - smoothstep(R - 0.05, R, r);
    float wash = pow(clamp(r / R, 0.0, 1.0), 4.0) * inside * 0.14 + exp(-r * r * 1.4) * 0.12 * (0.5 + uIgnite);
    float pr = uPulse * (R + 1.0);
    float pulse = exp(-abs(r - pr) * 6.0) * (1.0 - uPulse) * step(0.001, uPulse);

    float grow = smoothstep(0.0, 0.3, uDraw);
    float lines = (rims + braid * 0.85 + runeRim * 0.5 + inner * 0.6) * drawn * grow;
    float glow = 0.75 + uFlare * 1.6 + uIgnite * 0.5;
    vec3 col = uColorA * lines * glow
             + uColorB * runeL * drawn * (0.25 + 1.5 * lit) * (1.0 + uFlare)
             + uColorC * (petals * grow * 0.7 + veins * veinPulse * 1.4 + wash * drawn)
             + uColorB * (pulse * 2.0 + writing * 2.5 * step(abs(r - R + 0.28), 0.4));
    gl_FragColor = vec4(col * uIntensity * uFade * uGlobalGlow, 1.0);
  }
`;function Co(){let e=new h({uniforms:F({uQuadSize:{value:10},uRadius:{value:3},uDraw:{value:0},uVeins:{value:0},uSide:{value:0},uSpan:{value:3},uIgnite:{value:0},uPulse:{value:0},uFlare:{value:0},uFade:{value:1},uSpin:{value:.4},uIntensity:{value:1},uSprouts:{value:new se},uSproutR:{value:1.2},uColorA:{value:new _},uColorB:{value:new _},uColorC:{value:new _}}),vertexShader:xo,fragmentShader:So,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...fo});return e.userData.sync=t=>{let n=D.reliquary,r=e.uniforms;r.uQuadSize.value=t.quad,r.uRadius.value=t.radius,r.uDraw.value=t.draw,r.uVeins.value=t.veins,r.uSide.value=t.side,r.uSpan.value=t.span,r.uIgnite.value=t.ignite,r.uPulse.value=t.pulse,r.uFlare.value=t.flare,r.uFade.value=t.fade,r.uSpin.value=n.sigilSpin,r.uIntensity.value=n.sigilIntensity,r.uSprouts.value.copy(t.sprouts),r.uSproutR.value=t.sproutR,r.uColorA.value.copy(j(n.colorSigil)),r.uColorB.value.copy(j(n.colorGlyphHot)),r.uColorC.value.copy(j(n.colorVein))},e}var wo=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uGlobalGlow;
  uniform float uRadius;
  uniform float uAmount;
  uniform float uFlare;
  uniform float uIntensity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vP;
  ${N}

  void main() {
    float R = max(0.2, uRadius);
    float r = length(vP) / R;
    if (r > 1.25) discard;
    float a = atan(vP.y, vP.x);
    // Shafts turning slowly about the middle, and a body of light behind it.
    float shafts = pow(snoise(vec3(cos(a) * 2.0, sin(a) * 2.0, uTime * 0.25)) * 0.5 + 0.5, 3.0);
    float shafts2 = pow(snoise(vec3(cos(a) * 5.0, sin(a) * 5.0, uTime * 0.4 + 7.0)) * 0.5 + 0.5, 4.0);
    float body = exp(-r * r * 3.2);
    float halo = exp(-pow((r - 0.86) * 7.0, 2.0)) * 0.5;
    float rays = (shafts * 0.7 + shafts2 * 0.5) * smoothstep(1.2, 0.15, r) * smoothstep(0.0, 0.25, r);
    float core = exp(-r * r * 40.0) * (0.4 + uFlare * 3.0);
    vec3 col = uColorA * (body * 0.55 + rays * 0.65 + halo) + uColorB * (core + body * uFlare * 0.6);
    gl_FragColor = vec4(col * uAmount * uIntensity * uGlobalGlow, 1.0);
  }
`;function To(){let e=new h({uniforms:F({uQuadSize:{value:4},uRadius:{value:1.6},uAmount:{value:0},uFlare:{value:0},uIntensity:{value:1},uColorA:{value:new _},uColorB:{value:new _}}),vertexShader:xo,fragmentShader:wo,side:2,...fo});return e.userData.sync=t=>{let n=D.reliquary,r=e.uniforms;r.uQuadSize.value=t.quad,r.uRadius.value=t.radius,r.uAmount.value=t.amount,r.uFlare.value=t.flare,r.uIntensity.value=n.auraIntensity,r.uColorA.value.copy(j(n.colorAura)),r.uColorB.value.copy(j(n.colorGlyphHot))},e}var Eo=Math.PI*2,Do=Math.PI/180,Oo=0,ko=2,Ao=6,jo=14,Mo=18,No=22,Po=8,Fo=4,Io=5,Lo=16,Ro=[{pin:`LeftHand`,from:`LeftForeArm`,to:`LeftHand`,arm:!0},{pin:`RightHand`,from:`RightForeArm`,to:`RightHand`,arm:!0},{pin:`LeftFoot`,from:`LeftLeg`,to:`LeftFoot`,arm:!1},{pin:`RightFoot`,from:`RightLeg`,to:`RightFoot`,arm:!1}],zo=[[-1.06,-.14],[-1,.03],[-.96,.24],[-.84,.5],[-.6,.76],[-.26,.95],[.08,1],[.38,.91],[.58,.74],[.67,.58],[.64,.47]],Y=new v(0,1,0),X=new v,Bo=new v,Vo=new v,Ho=new v,Uo=new v,Wo=new v,Go=new v,Ko=new v,qo=new v,Z=new v,Jo=new E,Yo=new E,Xo=new E,Zo=new i,Qo=new v(0,0,1),$o=new v(1,0,0),es={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function ts(e,t){return es.position.copy(e),es.direction.copy(t),es.radius=0,es.speed=1,es.speedVariance=.4,es.spread=.5,es.size=.1,es.sizeVariance=.4,es.life=1,es.lifeVariance=.3,es.spin=0,es.tint=null,es.time=P.uTime.value,es}var ns=class{constructor(e,t){this.material=bo(),this.mesh=new l(t,this.material),this.mesh.name=`ReliquarySlab`,this.mesh.layers.set(M.WORLD),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.variant=0,this.arc=.9,this.theta=0,this.seed=0,this.broke=!1,this.landed=!1,this.landedAt=0,this.flash=0,this.lit=0,this.middle=new v}reset(){this.broke=!1,this.landed=!1,this.landedAt=0,this.flash=0,this.lit=0,this.mesh.visible=!1}},rs=class{constructor(e,t){this.material=bo({cube:!0}),this.mesh=new l(t,this.material),this.mesh.name=`ReliquaryCube`,this.mesh.layers.set(M.WORLD),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.axis=new v(0,1,0),this.spin=0,this.seed=0,this.risen=!1,this.lit=!1,this.dove=!1,this.flash=0,this.from=new v,this.position=new v}reset(){this.risen=!1,this.lit=!1,this.dove=!1,this.flash=0,this.mesh.visible=!1}},is=class{constructor(e){this.spec=e,this.sprout=new v,this.from=new v,this.spread=new v,this.hold=new v,this.side=1,this.theta=0,this.lead=.65,this.caught=!1,this.active=!1}reset(){this.caught=!1,this.active=!1,this.lead=.65}},as=class extends Ve{constructor(e){super(`reliquary`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.6}get impactDuration(){return Math.max(.1,this.endAt)}get fadeDuration(){return Math.max(.1,D.reliquary.fadeTime)}get instanceCount(){return this.rootGeometry.instanceCount+this.leafGeometry.instanceCount}createShaders(){let e=this.ctx.models?.reliquary??$a(null);this.rig=e,this.bank=new so;let t=[];for(let e=0;e<2;e++)for(let n=0;n<3;n++)t.push({curve:Oo+e,phase:n/3,radius:.6,offset:.52,twist:1,seed:e*3+n,kind:0});for(let e=0;e<4;e++)t.push({curve:ko+e,phase:0,radius:1,offset:0,twist:0,seed:10+e,kind:1});for(let e=0;e<Po;e++)t.push({curve:Ao+e,phase:0,radius:.72,offset:.4,twist:1,seed:20+e,kind:0}),t.push({curve:Ao+e,phase:.5,radius:.72,offset:.4,twist:1,seed:40+e,kind:0});for(let e=0;e<Fo;e++)t.push({curve:jo+e,phase:0,radius:.7,offset:.45,twist:1,seed:60+e,kind:0}),t.push({curve:jo+e,phase:.5,radius:.7,offset:.45,twist:-1,seed:70+e,kind:0});for(let e=0;e<4;e++)t.push({curve:Mo+e,phase:0,radius:.68,offset:.48,twist:1,seed:80+e,kind:0}),t.push({curve:Mo+e,phase:.5,radius:.68,offset:.48,twist:1,seed:90+e,kind:1});t.push({curve:No,phase:0,radius:1,offset:0,twist:0,seed:99,kind:1}),this.rootGeometry=lo(t),this.barkMaterial=vo(this.bank),this.roots=new l(this.rootGeometry,this.barkMaterial),this.roots.name=`ReliquaryRoots`,this._shaped(this.roots,this.barkMaterial);let n=[],r=(e,t)=>e+Math.random()*(t-e),i=(e,t,r,i,a)=>n.push({curve:e,u:t,angle:Math.random(),size:r,tilt:i,droop:a,seed:Math.random(),hue:Math.random()});for(let e=0;e<2;e++)for(let t=0;t<30;t++)i(Oo+e,r(.07,.97),r(.55,1.1),r(.2,1),r(.2,.9));for(let e=0;e<4;e++)for(let t=0;t<8;t++)i(ko+e,r(.08,.98),r(.4,.8),r(.3,1),r(.3,1));for(let e=0;e<Po;e++)for(let t=0;t<4;t++)i(Ao+e,r(.1,.6),r(.35,.7),r(.2,.9),r(.2,.7));for(let e=0;e<Fo;e++)for(let t=0;t<4;t++)i(jo+e,r(.15,.9),r(.4,.75),r(.6,1),.05);for(let e=0;e<4;e++)for(let t=0;t<3;t++)i(Mo+e,r(.08,.42),r(.35,.6),r(.4,1),r(.2,.6));for(let e=0;e<9;e++)n.push({curve:No,u:.35+.62*e/8,angle:e*.382%1,size:.95+.35*Math.random(),tilt:.75,droop:.25,seed:Math.random()*.4,hue:.6+Math.random()*.4});this.leafGeometry=uo(n),this.leafMaterial=yo(this.bank),this.leaves=new l(this.leafGeometry,this.leafMaterial),this.leaves.name=`ReliquaryLeaves`,this._shaped(this.leaves,this.leafMaterial),this.slabs=Array.from({length:Io},()=>new ns(this.group,e.slabs[0].geometry)),this.cubes=Array.from({length:Lo},()=>new rs(this.group,e.cubes[0].geometry));let a=new w(1,1);a.rotateX(-Math.PI/2),this.sigilMaterial=Co(),this.sigil=new l(a,this.sigilMaterial),this.sigil.name=`ReliquarySigil`,this.sigil.layers.set(M.VFX),this.sigil.renderOrder=5,this.sigil.frustumCulled=!1,this.sigil.visible=!1,this.group.add(this.sigil),this._sigilState={quad:10,radius:3,draw:0,veins:0,side:0,span:3,ignite:0,pulse:0,flare:0,fade:1,sprouts:new se,sproutR:1.2},this.auraMaterial=To(),this.aura=new l(new w(1,1),this.auraMaterial),this.aura.name=`ReliquaryAura`,this.aura.layers.set(M.VFX),this.aura.renderOrder=4,this.aura.frustumCulled=!1,this.aura.visible=!1,this.group.add(this.aura),this._auraState={quad:4,radius:1.6,amount:0,flare:0},this.target=new v,this.centre=new v,this.archOrigin=new v,this.frame=new E,this.bindings=Ro.map(e=>new is(e)),this.victim=null,this.taken=!1,this.victimDone=!1,this.fieldAge=0,this.jitter=new Float32Array(64),this.curls=Array.from({length:Po},()=>({u:.5,lean:0,hand:1,length:1,seed:0})),this.grounds=Array.from({length:Fo},()=>({yaw:0,length:1,seed:0})),this.slabCount=4,this.cubeCount=13,this.erupted=!1,this.clenched=!1,this.finaled=!1,this.bindStarted=!1,this.contacted=!1,this.flare=0,this._lightK=0,this._growth=new Float32Array(24),this._targets=[],this._t={archEnd:0,contactAt:0,igniteEnd:0,finaleAt:0,clenchAt:0,dragEnd:0,witherAt:0,witherEnd:0,saplingAt:0},this.endAt=0,this._travel=new L(80),this._spores=new L(60),this._leafFall=new L(20),this._tips=new L(60),this._motes=new L(40),this._bud=new L(10)}_shaped(e,t){e.layers.set(M.SHAPED),e.castShadow=!0,e.receiveShadow=!0,e.customDepthMaterial=t.userData.depth,e.frustumCulled=!1,e.visible=!1,this.group.add(e)}createParticles(){let e=this.ctx.particles;this.spores=e.get(`reliquarySpore`,{capacity:1400,shape:I.SOFT,additive:!0,curl:!0,softFade:.25}),this.leafParticles=e.get(`reliquaryLeaf`,{capacity:700,shape:I.LEAF,additive:!1,curl:!0,lit:!0,softFade:.1}),this.dirt=e.get(`reliquaryDirt`,{capacity:300,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.chips=e.get(`reliquaryChip`,{capacity:700,shape:I.CHIP,additive:!1,lit:!0,softFade:.05}),this.glints=e.get(`reliquaryGlint`,{capacity:160,shape:I.GLINT,additive:!0}),this.sparks=e.get(`reliquarySpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1})}onSpawn(){this.fieldAge=0,this.victim=null,this.taken=!1,this.victimDone=!1,this.erupted=!1,this.clenched=!1,this.finaled=!1,this.bindStarted=!1,this.contacted=!1,this.flare=0,this._lightK=.25,this.endAt=0;for(let e of this.slabs)e.reset();for(let e of this.cubes)e.reset();for(let e of this.bindings)e.reset();for(let e=0;e<24;e++)this.bank.hide(e);this.roots.visible=!1,this.leaves.visible=!1,this.sigil.visible=!1,this.aura.visible=!1;for(let e of[this._travel,this._spores,this._leafFall,this._tips,this._motes,this._bud])e.reset()}onDestroy(){this._letGo();for(let e of this.slabs)e.reset();for(let e of this.cubes)e.reset();this.roots.visible=!1,this.leaves.visible=!1,this.sigil.visible=!1,this.aura.visible=!1}_letGo(){let e=this.victim;e&&this.taken&&!this.victimDone&&(e.unpin(),e.clip(null,null),e.release()),this.victim=null,this.taken=!1}onTravel(e){let t=D.global,n=this._travel.tick(e,90*t.particleCount);for(let e=0;e<n;e++){let t=ts(this.position,Ho.copy(this.direction).negate().setY(.6).normalize());t.position.y=.12,t.radius=.08,t.speed=1.6,t.spread=.7,t.size=.05,t.life=.7,e%3==0?this.sparks.emit(1,t):this.spores.emit(1,t)}if(Math.random()<e*22){let e=ts(this.position,Y);e.position.y=.14,e.speed=0,e.spread=0,e.size=.5,e.life=.12,e.spin=2,this.glints.emit(1,e)}this._dress(this.config)}onImpact(){let e=this.config;this.fieldAge=0,this.pointAt(1,this.target),this.victim=null;let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z));for(let e=0;e<this.jitter.length;e++)this.jitter[e]=Math.random()*2-1;this.curls.forEach((e,t)=>{e.u=.2+t%4/4*.62+Math.random()*.08,e.lean=(Math.random()*2-1)*.8,e.hand=Math.random()<.5?-1:1,e.length=.7+Math.random()*.6,e.seed=Math.random()*10}),this.grounds.forEach((e,t)=>{e.yaw=(t&1?1:-1)*(.35+Math.random()*.7),e.length=.7+Math.random()*.6,e.seed=Math.random()*10});for(let e of this.slabs){e.reset(),e.variant=Math.floor(Math.random()*this.rig.slabs.length);let t=this.rig.slabs[e.variant];e.mesh.geometry=t.geometry,e.arc=t.arc,e.seed=Math.random()*10,e.material.userData.uniforms.uSeed.value=e.seed,e.material.userData.uniforms.uArc.value=t.arc}for(let e of this.cubes)e.reset(),e.mesh.geometry=this.rig.cubes[Math.floor(Math.random()*this.rig.cubes.length)].geometry,e.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),e.spin=Math.random()*Eo,e.seed=Math.random()*10,e.material.userData.uniforms.uSeed.value=e.seed;for(let e of this.bindings)e.reset();for(let e=0;e<24;e++)this.bank.hide(e);this.bank.look.forEach(e=>e.set(0,0,0,0)),this._frame(e),this._sides(),this._plan(e),this.sigil.visible=!0,this.roots.visible=!0,this.leaves.visible=!0,this.position.copy(this.centre);let n=D.global,r=ts(this.target,Y);r.position.y=.1,r.radius=.2,r.speed=3,r.spread=.6,r.size=.05,r.life=.9,this.spores.emit(Math.round(40*n.particleCount),r),r.speed=0,r.spread=0,r.size=1.8,r.life=.2,r.spin=2,this.glints.emit(1,r),this.ctx.decals.spawn(R.SHOCKWAVE,this.target,{radius:e.zoneRadius*.8,life:.5,intensity:.5,width:.04,colorA:j(e.colorVein),colorB:j(e.colorBarkDark)}),this.lightBoost=Math.max(this.lightBoost,8*n.explosionIntensity)}_frame(e){this.archOrigin.copy(this.target).addScaledVector(this.direction,e.archBehind),this.centre.copy(this.archOrigin).addScaledVector(Y,e.haloHeight),Wo.copy(this.direction).negate(),Zo.makeBasis(this.side,Y,Wo),this.frame.setFromRotationMatrix(Zo)}_sides(){let e=this.config,t=this.victim;for(let e=0;e<2;e++){let n=this.bindings[e*2],r=this.bindings[e*2+1],i=!1;t&&t.joint(n.spec.pin,X)&&t.joint(r.spec.pin,Bo)&&(i=X.sub(Bo).dot(this.side)>0),n.side=i?1:-1,r.side=i?-1:1}for(let t of this.bindings){let n=t.spec.arm,r=e.sproutRadius;t.sprout.copy(this.target).addScaledVector(this.side,t.side*r*(n?.95:.55)).addScaledVector(this.direction,-r*(n?.55:.25)),t.sprout.y=0}}_plan(e){let t=this._t;t.archEnd=e.archAt+e.archGrow,t.contactAt=e.bindAt+e.whipTime,t.igniteEnd=e.igniteAt+e.igniteTime,this.finaled||(t.finaleAt=Math.max(t.igniteEnd+e.finaleDelay,t.contactAt+e.hoistTime*.5)),t.clenchAt=t.finaleAt+e.diveTime,t.dragEnd=t.clenchAt+e.dragTime,t.witherAt=t.dragEnd+e.witherDelay,t.witherEnd=t.witherAt+e.witherTime,t.saplingAt=t.witherAt+.25,this.endAt=Math.max(t.witherEnd,t.saplingAt+e.saplingGrow)+.3,this.slabCount=Fe(Math.round(e.slabs),2,Io),this.cubeCount=Fe(Math.round(e.cubes),0,Lo)}onFade(e,t){let n=this.config;this.fieldAge+=e;let r=this.fieldAge,i=t>1?O(t-1):0,a=this._t,o=this.victim;o&&!this.victimDone&&(o.state===`gone`||o.state===`frozen`||this.taken&&o.alive)&&(this.victim=null,this.taken=!1),this._frame(n),this._plan(n),this.flare=Math.max(0,this.flare-e*2.2),!this.erupted&&r>=n.archAt&&this._erupt(n),!this.bindStarted&&r>=n.bindAt&&this._startBinding(n),!this.contacted&&this.bindStarted&&r>=a.contactAt&&this._contact(n),!this.finaled&&r>=a.finaleAt&&(this.finaled=!0,a.finaleAt=r),!this.clenched&&r>=a.clenchAt&&this._clench(n),this._body(e,n,r),this._halo(e,n,r),this._ambient(e,n,r),this._sigilFrame(e,n,r,i),this._auraFrame(n,r,i),this._dress(n);let s=k(n.haloAt,n.haloAt+n.haloRise,r),c=k(n.igniteAt,a.igniteEnd,r),l=1-k(a.clenchAt,a.witherAt,r);this._lightK=(.3+.5*s+.9*c)*(this.clenched?l:1)+(this.clenched?.25*k(a.saplingAt,a.saplingAt+n.saplingGrow,r):0),this._lightK*=1-i,this.clenched&&r>a.dragEnd?this.position.set(this.target.x,.6,this.target.z):this.position.copy(this.centre)}lightShimmer(){return this._lightK*(.88+.12*Math.sin(this.age*11)*Math.sin(this.age*3.7))}_erupt(e){let t=D.global;this.erupted=!0;for(let n=-1;n<=1;n+=2){Z.copy(this.archOrigin).addScaledVector(this.side,n*e.archSpan),Z.y=0,this.ctx.decals.spawn(R.CRACK,Z,{radius:e.archRadius*5,life:this._t.witherEnd+e.fadeTime,intensity:.8,colorA:j(e.colorVein),colorB:j(e.colorBarkDark)}),this.ctx.decals.spawn(R.DUSTRING,Z,{radius:e.archRadius*7,life:1.1,intensity:.7,colorA:j(e.colorDirt),colorB:j(e.colorBarkDark)});let r=ts(Z,Y);r.position.y=.05,r.radius=e.archRadius*1.5,r.speed=5.5,r.spread=.6,r.size=.06,r.sizeVariance=.7,r.life=1.2,r.spin=9,this.chips.emit(Math.round(26*t.particleCount),r),r.speed=1.6,r.spread=.9,r.size=.7,r.life=1.6,r.spin=1,this.dirt.emit(Math.round(7*t.particleCount),r),r.speed=3,r.size=.05,r.life=1.1,r.spin=0,this.spores.emit(Math.round(30*t.particleCount),r)}this.lightBoost=Math.max(this.lightBoost,10*t.explosionIntensity),this.ctx.shake.add(e.eruptShake*t.explosionIntensity*t.cameraShake,3.5,24)}_startBinding(){this.bindStarted=!0;for(let e of this.bindings)e.active=!!this.victim;if(!this.victim)return;let e=D.global;for(let t of this.bindings){let n=ts(t.sprout,Y);n.position.y=.05,n.radius=.15,n.speed=3.5,n.spread=.5,n.size=.04,n.life=.8,n.spin=8,this.chips.emit(Math.round(8*e.particleCount),n),n.speed=.9,n.size=.4,n.life=1,n.spin=1,this.dirt.emit(Math.round(2*e.particleCount),n)}}_contact(e){let t=D.global;this.contacted=!0;let n=this.victim;if(n){if(n.alive)n.kill(this.direction.x,this.direction.z,e.hit),this.taken=!0;else if(n.state===`dead`)this.taken=!0;else{this.victim=null;return}for(let e of this.bindings){n.joint(e.spec.pin,e.from)||e.from.copy(this.target).setY(1),e.caught=!0;let r=ts(e.from,Y);r.radius=.1,r.speed=2.6,r.spread=1,r.size=.12,r.life=1.6,r.spin=4,this.leafParticles.emit(Math.round(6*t.particleCount),r),r.speed=4,r.size=.03,r.life=.4,r.spin=0,this.sparks.emit(Math.round(14*t.particleCount),r)}this.lightBoost=Math.max(this.lightBoost,14*t.explosionIntensity),this.ctx.shake.add(e.bindShake*t.explosionIntensity*t.cameraShake,4,26)}}_clench(e){let t=D.global;this.clenched=!0,this.flare=1.6,Z.copy(this.target),Z.y=0,this.ctx.decals.spawn(R.SHOCKWAVE,Z,{radius:e.zoneRadius+1.6,life:.7,intensity:.9,width:.06,colorA:j(e.colorGlyphHot),colorB:j(e.colorVein)}),this.ctx.decals.spawn(R.CRACK,Z,{radius:1.5,life:this._t.witherEnd-this._t.clenchAt+e.fadeTime+1,intensity:.45,colorA:j(e.colorVein),colorB:j(e.colorBarkDark)}),this.ctx.decals.spawn(R.DUSTRING,Z,{radius:3.4,life:1.4,intensity:.8,colorA:j(e.colorDirt),colorB:j(e.colorBarkDark)});let n=ts(this._bodyPoint(Vo),Y);n.radius=.4,n.speed=5,n.speedVariance=.6,n.spread=1,n.size=.13,n.sizeVariance=.5,n.life=2.6,n.spin=5,this.leafParticles.emit(Math.round(e.finaleLeaves*t.particleCount),n),n.speed=4,n.size=.06,n.life=1.8,n.spin=0,this.spores.emit(Math.round(e.finaleSpores*t.particleCount),n),n.speed=10,n.size=.04,n.life=.6,this.sparks.emit(Math.round(60*t.particleCount),n),n.speed=0,n.spread=0,n.size=4,n.life=.22,n.spin=2,this.glints.emit(1,n);let r=ts(Z,Y);r.position.y=.05,r.radius=.7,r.speed=2.4,r.spread=1,r.size=.9,r.life=1.8,r.spin=1,this.dirt.emit(Math.round(e.finaleDirt*t.particleCount),r),r.speed=7,r.spread=.6,r.size=.07,r.life=1.3,r.spin=10,this.chips.emit(Math.round(50*t.particleCount),r),this.lightBoost=Math.max(this.lightBoost,e.finaleLight*t.explosionIntensity),this.ctx.shake.add(e.finaleShake*t.explosionIntensity*t.cameraShake,2.5,20),e.finaleFlash>0&&this.ctx.flash.trigger(j(e.colorVein),e.finaleFlash*t.explosionIntensity)}_bodyPoint(e){let t=this.victim;return t&&this.taken&&t.bodyPoint(e)?e:t&&t.alive?e.set(t.position.x,1,t.position.z):e.copy(this.centre)}_body(e,t,n){let r=this.victim;if(!r||!this.taken||this.victimDone)return;let i=this._t;r.hold();let a=A.inOutCubic(O((n-i.contactAt)/Math.max(.05,t.hoistTime))),o=this.clenched?A.inCubic(O((n-i.clenchAt)/Math.max(.05,t.dragTime))):0,s=Math.sin(n*2.2)*.04;for(let e of this.bindings){let n=e.spec.arm;e.spread.copy(this.target).addScaledVector(this.side,e.side*(n?t.spreadArms:t.spreadLegs)).addScaledVector(Y,t.haloHeight+(n?t.armsUp:-t.legsDown)+s),e.hold.lerpVectors(e.from,e.spread,a),o>0&&(Z.copy(this.target).addScaledVector(Y,-t.dragDepth),e.hold.lerp(Z,o)),r.pin(e.spec.pin,e.hold,o>0?.55:.25+.75*a)}let c=O((n-i.contactAt)/Math.max(.1,i.clenchAt-i.contactAt));r.corrode(c*t.overgrow,t.look),o>0&&(Z.copy(this.target),Z.y=0,r.sink(t.dragDepth+2),r.clip(null,Y,Z)),this.clenched&&n>i.dragEnd+.1&&(r.consume(1),r.unpin(),this.victimDone=!0)}_halo(e,t,n){let r=D.global,i=this._t,a=t.haloRadius,o=O((n-t.igniteAt)/Math.max(.05,t.igniteTime)),s=t.haloSpan*Do,c=this.slabCount,l=Math.sin(n*.6)*t.haloSway,u=k(i.witherAt-.3,i.witherEnd,n);for(let d=0;d<Io;d++){let f=this.slabs[d];if(d>=c){f.mesh.visible=!1;continue}f.theta=-s/2+s*(d+.5)/c+l,f.flash=Math.max(0,f.flash-e*3);let p=O((n-t.haloAt-d*t.haloStagger)/Math.max(.05,t.haloRise));if(p<=0){f.mesh.visible=!1;continue}let m=A.outBack(p),h=t.haloHeight+a+.4;if(Z.copy(this.centre).addScaledVector(Y,-h*(1-m)),Yo.setFromAxisAngle(Qo,-(f.theta+(1-m)*.5*(d&1?1:-1))),Jo.copy(this.frame).multiply(Yo),this.clenched){let e=n-(i.clenchAt+.05+d*t.slabDropStagger);if(e>0){let n=f.landed?.5*9.8*f.landedAt**2:.5*9.8*e*e;Z.y-=n,Xo.setFromAxisAngle($o,Math.min(e,f.landed?f.landedAt:e)*1.4*(d&1?1:-1)),Jo.multiply(Xo),f.landed&&(Z.y-=(e-f.landedAt)*t.sinkSpeed*a)}}if(f.mesh.position.copy(Z),f.mesh.quaternion.copy(Jo),f.mesh.scale.set(a,a,a*t.slabThickness),f.mesh.updateMatrix(),f.mesh.updateMatrixWorld(),f.middle.set(0,.87,0).applyMatrix4(f.mesh.matrixWorld),!f.broke&&f.middle.y>-.1&&(f.broke=!0,this._breakFloor(f.middle,.8,t)),this.clenched&&!f.landed&&f.middle.y<.18*a){let e=n-(i.clenchAt+.05+d*t.slabDropStagger);e>0&&(f.landed=!0,f.landedAt=e,this._breakFloor(f.middle,1.3,t),this.ctx.shake.add(.06*r.explosionIntensity*r.cameraShake,4,28))}let g=f.landed&&n-(i.clenchAt+.05+d*t.slabDropStagger)-f.landedAt>2.5;f.mesh.visible=!g;let _=f.theta-f.arc/2+s/2,v=(o*s-_)/f.arc,y=Math.max(1,Math.floor(f.arc*.87/.15)),b=Fe(Math.floor(v*y+.3),0,y);if(b>f.lit&&o<1.01){for(let e=f.lit;e<b;e++)this._glyphFx(f,e,y,a);f.lit=b,f.flash=Math.max(f.flash,.25)}let x=f.material.userData.uniforms;f.material.userData.sync(),x.uIgnite.value=v,x.uCharge.value=o*(this.clenched?1-u:1)+this.flare*.4,x.uFlash.value=f.flash*.6+(this.clenched?this.flare*.15:0),x.uDim.value=u}let d=this.cubeCount,f=t.cubeSpan*Do,p=1-t.converge*A.inOutCubic(o);for(let r=0;r<Lo;r++){let a=this.cubes[r];if(r>=d||a.dove){a.mesh.visible=!1;continue}a.flash=Math.max(0,a.flash-e*4);let s=d>1?r/(d-1):.5,c=-f/2+f*s-l*1.6,u=O((n-t.haloAt-.15-r*t.cubeStagger)/Math.max(.05,t.haloRise*.8));if(u<=0){a.mesh.visible=!1;continue}let m=t.cubeRadius*p;X.set(Math.sin(c)*m,Math.cos(c)*m+Math.sin(n*1.7+a.seed)*.04,0).applyQuaternion(this.frame),X.add(this.centre),Bo.set(X.x,-.4,X.z);let h=A.outCubic(u);if(Z.lerpVectors(Bo,X,h),!a.risen&&Z.y>-.05&&(a.risen=!0,this._breakFloor(Z,.35,t)),o>=s*.98+.01&&o>0&&!a.lit){a.lit=!0,a.flash=1;let e=ts(Z,Y);e.speed=0,e.spread=0,e.size=.7,e.life=.16,e.spin=3,this.glints.emit(1,e)}if(this.finaled){let e=(n-i.finaleAt-r*(t.diveTime*.6)/Math.max(1,d))/Math.max(.05,t.diveTime*.4);if(e>0){this._bodyPoint(Vo);let n=A.inCubic(O(e));if((!a.from.lengthSq()||e<.05)&&a.from.copy(Z),Z.lerpVectors(a.from,Vo,n),e>=1){a.dove=!0,this._diveFx(Vo,t),a.mesh.visible=!1;continue}}else a.from.set(0,0,0)}else a.from.set(0,0,0);a.position.copy(Z),a.mesh.position.copy(Z),Jo.setFromAxisAngle(a.axis,a.spin+n*t.cubeTumble*(1+o*2.5)),a.mesh.quaternion.copy(this.frame).multiply(Jo),a.mesh.scale.setScalar(t.cubeSize*(1+a.flash*.25)),a.mesh.visible=!0;let g=a.material.userData.uniforms;a.material.userData.sync(),g.uIgnite.value=+!!a.lit,g.uCharge.value=a.lit?o:0,g.uFlash.value=a.flash*.7,g.uDim.value=0}}_breakFloor(e,t,n){let r=D.global;Z.set(e.x,0,e.z),this.ctx.decals.spawn(R.DUSTRING,Z,{radius:1.2*t,life:.9,intensity:.55,colorA:j(n.colorDirt),colorB:j(n.colorBarkDark)});let i=ts(Z,Y);i.position.y=.05,i.radius=.3*t,i.speed=4*Math.sqrt(t),i.spread=.6,i.size=.05,i.sizeVariance=.6,i.life=1,i.spin=9,this.chips.emit(Math.round(12*t*r.particleCount),i),i.speed=1.1,i.spread=.9,i.size=.6*t,i.life=1.3,i.spin=1,this.dirt.emit(Math.round(3*t*r.particleCount),i)}_glyphFx(e,t,n,r){let i=-e.arc/2+(t+.5)/n*e.arc;X.set(Math.sin(i)*.87,Math.cos(i)*.87,.11).applyMatrix4(e.mesh.matrixWorld);let a=ts(X,Y);a.speed=0,a.spread=0,a.size=.45*r*.6,a.life=.2,a.spin=3,this.glints.emit(1,a),a.speed=.8,a.spread=1,a.size=.03,a.life=.8,a.spin=0,this.spores.emit(Math.round(5*D.global.particleCount),a)}_diveFx(e,t){let n=D.global,r=ts(e,Y);r.radius=.1,r.speed=5,r.spread=1,r.size=.04,r.life=.9,r.spin=10,this.chips.emit(Math.round(8*n.particleCount),r),r.speed=6,r.size=.03,r.life=.4,r.spin=0,this.sparks.emit(Math.round(10*n.particleCount),r),r.speed=0,r.spread=0,r.size=1.2,r.life=.14,r.spin=3,this.glints.emit(1,r),this.flare=Math.max(this.flare,.6),this.lightBoost=Math.max(this.lightBoost,6*n.explosionIntensity),this.ctx.shake.add(.03*n.explosionIntensity*n.cameraShake,6,30)}_ambient(e,t,n){let r=D.global,i=this._t,a=k(t.igniteAt,i.igniteEnd,n),o=this.clenched?1-k(i.witherAt,i.witherEnd,n):1,s=this._tips.tick(e,70*r.particleCount);for(let e=0;e<s;e++){let t=Math.floor(Math.random()*14),n=this.bank.state[t];if(n.x<=.02||n.x>=.999||n.w<=0||this._growth[t]<=0)continue;this.bank.sample(t,n.x,X);let r=ts(X,Y);r.radius=.05,r.speed=1.6,r.spread=.9,r.size=.03,r.life=.5,e&1?this.sparks.emit(1,r):this.spores.emit(1,r)}let c=this._spores.tick(e,t.sporeRate*(.5+a*1.2)*o*r.particleCount);for(let e=0;e<c;e++){let t=Math.random()<.7?Oo+(e&1):ko+(e&3),n=this.bank.state[t];if(n.w<=0||n.x<=.05)continue;this.bank.sample(t,Math.random()*n.x,X);let r=ts(X,Y);r.radius=.25,r.speed=.4,r.spread=.8,r.size=.035,r.sizeVariance=.6,r.life=2.2,r.lifeVariance=.4,this.spores.emit(1,r)}if(this.taken&&!this.clenched){let n=this._motes.tick(e,(20+60*a)*r.particleCount);this._bodyPoint(Vo);for(let e=0;e<n;e++){let e=Math.random()*Eo;X.set(Math.sin(e)*t.haloRadius*.9,Math.cos(e)*t.haloRadius*.9,0).applyQuaternion(this.frame).add(this.centre);let n=ts(X,Ho.subVectors(Vo,X).normalize());n.speed=1.8,n.spread=.15,n.size=.04,n.life=.7,n.lifeVariance=.2,this.spores.emit(1,n)}}let l=this.clenched?k(i.witherAt,i.witherAt+.3,n)*(1-k(i.witherEnd-.4,i.witherEnd,n)):0,u=this._leafFall.tick(e,(t.leafFall*+!!this.erupted+l*t.leafFall*6)*r.particleCount);for(let e=0;e<u;e++){let t=Math.random()<.65?Oo+(e&1):Ao+Math.floor(Math.random()*Po),n=this.bank.state[t];if(n.w<=0||n.x<=.1)continue;this.bank.sample(t,.15+Math.random()*(n.x-.15),X);let r=ts(X,Ho.set(Math.random()-.5,.2,Math.random()-.5).normalize());r.radius=.2,r.speed=.5,r.spread=1,r.size=.13,r.sizeVariance=.4,r.life=3,r.lifeVariance=.3,r.spin=3,this.leafParticles.emit(1,r)}if(this.bank.state[No].x>.9){let t=this._bud.tick(e,8*r.particleCount);this.bank.sample(No,1,X);for(let e=0;e<t;e++){let e=ts(X,Y);e.radius=.08,e.speed=.35,e.spread=.6,e.size=.03,e.life=1.6,this.spores.emit(1,e)}}}_sigilFrame(e,t,n,r){let i=this._sigilState,a=this._t,o=Math.max(.8,t.zoneRadius);i.radius=o,i.span=t.archSpan,i.quad=(Math.max(o,t.archSpan)+1.2)*2,i.draw=A.outCubic(O(n/Math.max(.05,t.drawTime))),i.veins=A.outCubic(O((n-t.archAt)/Math.max(.05,t.archGrow*.6))),i.side=Math.atan2(-this.side.z,this.side.x);for(let e=0;e<4;e++){let t=this.bindings[e],n=Math.atan2(-(t.sprout.z-this.target.z),t.sprout.x-this.target.x);i.sprouts.setComponent(e,this.victim||this.taken?n:0)}i.sproutR=this.bindStarted&&(this.victim||this.taken)?t.sproutRadius*O((n-t.bindAt)/.3):0,i.ignite=O((n-t.igniteAt)/Math.max(.05,t.igniteTime)),i.flare=Math.max(this.flare*.6,0),i.pulse=this.clenched?O((n-a.clenchAt)/.8):0,i.pulse>=1&&(i.pulse=0),i.fade=(this.clenched?1-.65*k(a.witherAt,a.witherEnd,n):1)*(1-r),this.sigil.position.set(this.target.x,.014,this.target.z),this.sigil.scale.set(i.quad,1,i.quad),this.sigilMaterial.userData.sync(i),this.sigil.visible=i.fade>.001}_auraFrame(e,t,n){let r=this._auraState,i=this._t,a=k(e.haloAt+e.haloRise*.5,e.haloAt+e.haloRise*1.5,t),o=k(e.igniteAt,i.igniteEnd,t),s=this.clenched?1-k(i.clenchAt,i.clenchAt+.9,t):1;r.radius=e.haloRadius*1.05,r.quad=e.haloRadius*2.8,r.amount=(a*.35+o*.75)*s*(1-n)+this.flare*.5*s,r.flare=this.flare+o*.3,this.aura.position.copy(this.centre).addScaledVector(this.direction,e.slabThickness*e.haloRadius*.6),this.aura.quaternion.copy(this.frame),this.aura.scale.set(r.quad,r.quad,1),this.auraMaterial.userData.sync(r),this.aura.visible=r.amount>.002}lateUpdate(){if(this.phase===`idle`||this.phase===`done`||this.phase===`travel`)return;let e=this.config,t=this.fieldAge,n=this.phase===`fade`?O(this.fadeTime/Math.max(.05,this.fadeDuration)):0;this.barkMaterial.userData.sync(),this.leafMaterial.userData.sync(),this._arch(e,t),this._vines(e,t),this._curls(e,t),this._ground(e,t),this._binding(e,t),this._sapling(e,t,n)}_wither(e,t,n){if(!this.clenched)return 0;let r=this._t;return A.inCubic(O((t-r.witherAt-n*e.witherTime*.35)/Math.max(.05,e.witherTime*.65)))}_sap(e,t){let n=this._t,r=k(e.archAt,this._t.archEnd,t)*.15,i=k(e.igniteAt,n.igniteEnd,t),a=r+(this.contacted&&this.taken?.25:0)+i*.8*e.sapGlow;return this.clenched&&(a=(a+this.flare*.8)*(1-k(n.dragEnd,n.witherAt+.4,t))),a}_arch(e,t){let n=this.bank,r=this._sap(e,t),i=A.outCubic(O((t-e.archAt)/Math.max(.05,e.archGrow))),a=this._wither(e,t,1),o=this.clenched?A.outBack(O((t-this._t.clenchAt)/.35)):0,s=zo.length,c=this.direction;for(let l=0;l<2;l++){let u=l===0?1:-1;n.begin();for(let r=0;r<s;r++){let[i,a]=zo[r],d=Math.max(0,a),f=r>1?this.jitter[l*24+r]:0,p=r>1?this.jitter[l*24+r+12]:0,m=u*(i+f*.06)*e.archSpan,h=(a+p*.035)*e.archHeight,g=u*e.archTwine*Math.sin(Math.PI*(r/(s-1))*1.7);m+=Math.sin(t*.9+r+l*2)*e.archSway*d,g+=Math.cos(t*.7+r*1.3+l)*e.archSway*d,m*=1-.16*o*d,h*=1-.14*o*d*d,Z.copy(this.archOrigin).addScaledVector(this.side,m).addScaledVector(c,g),Z.y=h,n.add(Z)}n.commit(Oo+l,e.archRadius,e.archTipRadius,e.archFlare,.22,l*3.7+this.jitter[0]*5,c.x,c.y,c.z),this._grow(Oo+l,i*(1-a),a,r),n.look[Oo+l].x=e.archTwist}}_vines(e,t){let n=this.bank,r=this._sap(e,t),i=e.vineTurns;for(let a=0;a<4;a++){let o=Oo+(a>>1),s=n.state[o].w;if(s<=0||e.vines<=(a&1)){n.hide(ko+a),this._growth[ko+a]=0;continue}let c=(a&1)*.5+this.jitter[40+a]*.1;n.begin();for(let t=0;t<=44;t++){let r=.02+t/44*.86;this._frameAt(o,r,X,Wo,Go),Ko.crossVectors(Wo,Go).normalize();let a=n.radius(o,r)*1.12+e.vineRadius,l=Eo*(c+r*s*i);Z.copy(X).addScaledVector(Wo,Math.cos(l)*a).addScaledVector(Ko,Math.sin(l)*a),n.add(Z)}n.commit(ko+a,e.vineRadius,e.vineRadius*.45,.4,.15,a*1.9,Wo.x,Wo.y,Wo.z);let l=n.state[o].x,u=O(l*1.06-.06-(a&1)*.06),d=this._wither(e,t,.6);this._grow(ko+a,u*(1-d),d,r*.8)}}_curls(e,t){let n=this.bank,r=this._sap(e,t),i=Fe(Math.round(e.curls),0,Po);Vo.copy(this.archOrigin).addScaledVector(Y,e.archHeight*.45);for(let a=0;a<Po;a++){let o=this.curls[a],s=Oo+(a&1),c=n.state[s];if(a>=i||c.w<=0){n.hide(Ao+a),this._growth[Ao+a]=0;continue}this._frameAt(s,o.u,X,Wo,Go),Uo.subVectors(X,Vo),Uo.addScaledVector(this.direction,o.lean*Uo.length()*.6).normalize(),qo.crossVectors(Uo,Go).normalize().multiplyScalar(o.hand),qo.lengthSq()<1e-4&&qo.copy(Y);let l=e.curlLength*o.length,u=n.radius(s,o.u);n.begin(),Z.copy(X).addScaledVector(Uo,-u*.3),n.add(Z);for(let e=1;e<=3;e++){let t=e/3;Z.copy(X).addScaledVector(Uo,u+t*l*.45).addScaledVector(qo,-t*t*l*.06),n.add(Z)}Bo.copy(X).addScaledVector(Uo,u+l*.45);let d=l*.22;Ho.copy(Bo).addScaledVector(qo,d);let f=1.55+Math.sin(o.seed)*.25;for(let e=1;e<=14;e++){let t=e/14,r=t*f*Eo,i=d*(1-.82*t);Z.copy(Ho).addScaledVector(qo,-Math.cos(r)*i).addScaledVector(Uo,Math.sin(r)*i),n.add(Z)}n.commit(Ao+a,e.curlRadius,e.curlRadius*.2,.5,.2,o.seed,qo.x,qo.y,qo.z);let p=(c.x-o.u)*c.w,m=A.outCubic(O(p/(l*1.1))),h=this._wither(e,t,0);this._grow(Ao+a,m*(1-h),h,r*.7),n.look[Ao+a].x=.6}}_ground(e,t){let n=this.bank,r=this._sap(e,t),i=Fe(Math.round(e.groundRoots),0,Fo),a=A.outCubic(O((t-e.archAt-.05)/Math.max(.05,e.archGrow*.65)));for(let o=0;o<Fo;o++){if(o>=i){n.hide(jo+o),this._growth[jo+o]=0;continue}let s=this.grounds[o],c=o<2?-1:1;X.copy(this.archOrigin).addScaledVector(this.side,c*e.archSpan),Uo.copy(this.direction).multiplyScalar(o&1?1:-1).addScaledVector(this.side,c*.6+s.yaw*.4).normalize(),qo.crossVectors(Y,Uo).normalize();let l=e.groundLength*s.length;n.begin();for(let t=0;t<=9;t++){let r=t/9,i=Math.sin(r*3.1+s.seed)*.35*r*l*.4+s.yaw*r*r*l*.3;Z.copy(X).addScaledVector(Uo,r*l+e.archRadius*.6).addScaledVector(qo,i),Z.y=t===0?.05:.02+.07*Math.sin(r*9+s.seed*2)*(1-r*.5),n.add(Z)}n.commit(jo+o,e.archRadius*.4,.015,.6,.25,s.seed,0,1,0);let u=this._wither(e,t,.3);this._grow(jo+o,a*(1-u),u,r*.6),n.look[jo+o].x=.5}}_binding(e,t){let n=this.bank,r=this.victim,i=this._t,a=this._sap(e,t);for(let o=0;o<4;o++){let s=this.bindings[o],c=Mo+o,l=s.spec;if(!s.active||!r||!this.bindStarted||this.victimDone&&this._wither(e,t,.2)>=1){n.hide(c),this._growth[c]=0;continue}let u=r.joint(l.from,X),d=r.joint(l.to,Bo);if(!u||!d){n.hide(c);continue}Uo.subVectors(Bo,X);let f=Math.max(.05,Uo.length());Uo.divideScalar(f),Ko.crossVectors(Uo,Math.abs(Uo.y)>.85?this.direction:Y).normalize(),qo.crossVectors(Uo,Ko).normalize(),s.caught||(Ho.subVectors(s.sprout,Bo),s.theta=Math.atan2(Ho.dot(qo),Ho.dot(Ko)));let p=e.wrapTurns,m=e.wrapRadius*(l.arm?1:1.25);Vo.copy(X).addScaledVector(Uo,f*.98).addScaledVector(Ko,Math.cos(s.theta)*m).addScaledVector(qo,Math.sin(s.theta)*m),n.begin(),Z.copy(s.sprout),Z.y=-.45,n.add(Z),Z.y=.3,n.add(Z);let h=s.caught?.12*Math.exp(-(t-i.contactAt)*4):.35*(1-O((t-e.bindAt)/e.whipTime));Ho.subVectors(Vo,s.sprout),Wo.crossVectors(Ho,Y),Wo.lengthSq()<1e-6&&Wo.copy(this.side),Wo.normalize();let g=Math.sin(t*16+o*1.7)*h,_=s.side*(s.spec.arm?.45:.3);Z.lerpVectors(s.sprout,Vo,.42).addScaledVector(Y,.45+h).addScaledVector(Wo,g).addScaledVector(this.side,_),n.add(Z),Z.lerpVectors(s.sprout,Vo,.78).addScaledVector(Y,.12).addScaledVector(Wo,-g*.6).addScaledVector(this.side,_*.5),n.add(Z);let v=s.sprout.distanceTo(Vo)*1.15+.75;for(let e=0;e<=18;e++){let t=e/18,r=.98-t*.62,i=s.theta+t*p*Eo;Z.copy(X).addScaledVector(Uo,f*r).addScaledVector(Ko,Math.cos(i)*m).addScaledVector(qo,Math.sin(i)*m),n.add(Z)}s.lead=v/(v+(p*Eo*m+f*.62)),n.commit(c,e.tendrilRadius,e.tendrilRadius*.45,.8,.15,7+o,Y.x,Y.y,Y.z);let y;y=s.caught?s.lead+(1-s.lead)*A.outCubic(O((t-i.contactAt)/Math.max(.05,e.wrapTime))):s.lead*A.outQuad(O((t-e.bindAt)/Math.max(.05,e.whipTime)));let b=this._wither(e,t,.2);this._grow(c,y*(1-b),b,a+(s.caught?.3:0)),n.look[c].x=.9}}_sapling(e,t,n){let r=this.bank,i=this._t;if(!this.clenched||e.saplingHeight<=0){r.hide(No),this._growth[No]=0;return}let a=e.saplingHeight;r.begin(),X.copy(this.target),Z.copy(X).setY(-.15),r.add(Z),Z.copy(X).setY(.05),r.add(Z),Z.copy(X).addScaledVector(this.side,a*.08).setY(a*.35),r.add(Z),Z.copy(X).addScaledVector(this.side,-a*.05).addScaledVector(this.direction,a*.04).setY(a*.7),r.add(Z),Z.copy(X).addScaledVector(this.side,a*.03).setY(a),r.add(Z),r.commit(No,e.saplingRadius,e.saplingRadius*.35,.6,.1,3.3,this.side.x,this.side.y,this.side.z);let o=A.outCubic(O((t-i.saplingAt)/Math.max(.05,e.saplingGrow))),s=k(.55,1,n);this._grow(No,o*(1-s),s,(.25+.1*Math.sin(t*3))*e.saplingGlow)}_grow(e,t,n,r){let i=this.bank.state[e];i.x=O(t),i.y=O(n),i.z=r,this._growth[e]=i.x}_frameAt(e,t,n,r,i){let a=this.bank;a.sample(e,t,n),a.sample(e,Math.min(1,t+1/63),Z),a.sample(e,Math.max(0,t-1/63),i),i.subVectors(Z,i).normalize();let o=Math.round(O(t)*63),s=(e*2+1)*64*4+o*4;r.set(a.data[s],a.data[s+1],a.data[s+2]),r.addScaledVector(i,-r.dot(i)).normalize()}_dress(e){let t=D.global;{let n=this.spores.uniforms;this.spores.setGradient(j(`#ffffff`),j(e.colorGlyphHot),j(e.colorVein),j(e.colorMoss)),n.uGravity.value.set(0,.35,0),n.uDrag.value=1.4,n.uTurbulence.value=.7*t.turbulence,n.uTurbFrequency.value=1.1,n.uEndSize.value=.3,n.uFadeIn.value=.15,n.uFadeOut.value=.5,n.uGlow.value=2*t.glow,n.uOpacity.value=1}{let n=this.leafParticles.uniforms;this.leafParticles.setGradient(j(e.colorLeaf),j(e.colorLeaf),j(e.colorLeafDark),j(e.colorDry)),n.uGravity.value.set(0,-1.6,0),n.uDrag.value=1.8,n.uTurbulence.value=1*t.turbulence,n.uTurbFrequency.value=.8,n.uEndSize.value=.85,n.uFadeIn.value=.05,n.uFadeOut.value=.25,n.uGlow.value=.9,n.uOpacity.value=1}{let n=this.dirt.uniforms;this.dirt.setGradient(j(e.colorDirt),j(e.colorDirt),j(e.colorBarkDark),j(e.colorBarkDark)),n.uGravity.value.set(0,.2,0),n.uDrag.value=2.2,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.9,n.uEndSize.value=2.6,n.uFadeIn.value=.08,n.uFadeOut.value=.55,n.uGlow.value=.25,n.uOpacity.value=.55}{let t=this.chips.uniforms;this.chips.setGradient(j(e.colorStone),j(e.colorDirt),j(e.colorBarkDark),j(e.colorBarkDark)),t.uGravity.value.set(0,-16,0),t.uDrag.value=.4,t.uTurbulence.value=0,t.uEndSize.value=.8,t.uFadeOut.value=.25,t.uGlow.value=.8,t.uOpacity.value=1}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorGlyphHot),j(e.colorVein),j(e.colorVein)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=.6,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.4,n.uGlow.value=2.6*t.glow,n.uOpacity.value=1}{let n=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorGlyphHot),j(e.colorVein),j(e.colorMoss)),n.uGravity.value.set(0,-5,0),n.uDrag.value=1.6,n.uTurbulence.value=.2,n.uStretch.value=.05,n.uEndSize.value=.3,n.uFadeOut.value=.5,n.uGlow.value=2.2*t.glow,n.uOpacity.value=1}}},os={transparent:!0,depthWrite:!1,blending:2,toneMapped:!1},ss=`
  uniform float uTime;
  uniform float uLength;
  uniform float uRadius;
  uniform float uStartScale;
  uniform float uTaper;
  uniform float uBulge;
  uniform float uWobble;
  uniform float uSeed;

  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vAlong;
  varying float vAround;

  ${N}

  void main() {
    float t = position.y;               // 0 at the hands, 1 at the mark
    float s = t * uLength;              // metres
    vAlong = t;
    vAround = uv.x;

    // Narrow where it leaves the hands, swelling into the mark.
    float r = uRadius * mix(uStartScale, 1.0, smoothstep(0.0, max(0.01, uTaper), s));
    r *= 1.0 + uBulge * smoothstep(uLength - 2.2, uLength, s);
    // A beam this hot does not hold a ruler line: the skin boils.
    float n = snoise(vec3(uv.x * 6.0, s * 0.9 - uTime * 7.0, uSeed));
    r *= 1.0 + uWobble * n;

    vec3 radial = normalize(vec3(position.x, 0.0, position.z));
    vec3 local = vec3(radial.x * r, s, radial.z * r);
    vec4 world = modelMatrix * vec4(local, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * radial);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,cs=`
  uniform float uTime;
  uniform float uLength;
  uniform float uHead;
  uniform float uTail;
  uniform float uIntensity;
  uniform float uPower;
  uniform float uStreaks;
  uniform float uStreakFreq;
  uniform float uStreakSpeed;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uGlobalGlow;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vAlong;
  varying float vAround;

  ${N}

  void main() {
    if (vAlong > uHead || vAlong < uTail) discard;
    float s = vAlong * uLength;

    float facing = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float body = pow(facing, uPower);

    // Striations streaming downrange — stretched along the axis, so they read
    // as energy moving rather than as a texture on a tube.
    float streak = snoise01(vec3(vAround * 9.0, s * uStreakFreq - uTime * uStreakSpeed, uSeed));
    streak = mix(1.0, 0.35 + 1.3 * streak * streak, uStreaks);

    // The head burns hottest; the tail, as it is pulled in, too.
    float head = exp(-(uHead - vAlong) * uLength * 1.6) * step(uHead, 0.999);
    float tail = exp(-(vAlong - uTail) * uLength * 2.5) * step(0.001, uTail);
    // Feather the ends so the open cylinder never shows its rim. Once it has
    // landed the last metre and a half melts into the star over the mark;
    // while it travels the head stays crisp.
    float toHead = (uHead - vAlong) * uLength;
    float feather = uHead >= 0.999 ? 1.6 : 0.15;
    float ends = smoothstep(0.0, 0.3, (vAlong - uTail) * uLength) * smoothstep(0.0, feather, toHead);

    vec3 col = mix(uColorB, uColorA, body);
    float a = body * streak * (1.0 + head * 1.5 + tail * 1.0) * ends;
    gl_FragColor = vec4(col * a * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function ls({power:e=2,streaks:t=1}={}){return new h({uniforms:F({uLength:{value:1},uRadius:{value:.3},uStartScale:{value:.4},uTaper:{value:1.5},uBulge:{value:.5},uWobble:{value:.05},uHead:{value:1},uTail:{value:0},uIntensity:{value:1},uPower:{value:e},uStreaks:{value:t},uStreakFreq:{value:.6},uStreakSpeed:{value:30},uOpacity:{value:1},uSeed:{value:Math.random()*10},uColorA:{value:new _(`#ffffff`)},uColorB:{value:new _(`#3d8bff`)}}),vertexShader:ss,fragmentShader:cs,side:2,...os})}var us=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform vec3 uStart;
  uniform vec3 uDir;
  uniform vec3 uRight;
  uniform vec3 uUp;
  uniform float uLength;
  uniform float uBehind;
  uniform float uRadius;
  uniform float uFlare;
  uniform float uFlareLength;
  uniform float uBulge;
  uniform float uTwist;
  uniform float uSpin;
  uniform float uWidth;
  uniform float uSpread;

  attribute float aPhase;
  attribute float aRadius;
  attribute float aTwist;
  attribute float aWidth;
  attribute float aHue;
  attribute float aSpeed;

  varying float vSide;
  varying float vS;
  varying float vHue;
  varying float vSeed;

  float radiusAt(float s) {
    // Wide where it leaves the caster — the tornado round the hands — tight
    // down the length of the shot, and opening again into the blast.
    float near = 1.0 - smoothstep(0.0, max(0.1, uFlareLength), s);
    float behind = smoothstep(0.0, uBehind + 0.001, -s);
    float r = uRadius * aRadius * (1.0 + uFlare * near * near + uFlare * 0.6 * behind);
    r *= 1.0 + uBulge * smoothstep(uLength - 2.5, uLength, s);
    return r * uSpread;
  }

  vec3 centreAt(float s) {
    float th = aPhase + s * uTwist * aTwist * TAU - uTime * uSpin * aSpeed;
    // Behind the caster the strands sweep back out round it, not straight on.
    vec3 axis = uStart + uDir * max(s, -uBehind * 0.35);
    return axis + (uRight * cos(th) + uUp * sin(th)) * radiusAt(s);
  }

  void main() {
    float t = position.x;
    float side = position.y;
    float s = mix(-uBehind, uLength, t);
    vSide = side;
    vS = s;
    vHue = aHue;
    vSeed = aPhase;

    vec3 c = centreAt(s);
    vec3 tangent = normalize(centreAt(s + 0.05) - c);
    vec3 view = normalize(cameraPosition - c);
    vec3 across = normalize(cross(tangent, view));

    // Thin at both ends, fullest just past the hands.
    float taper = smoothstep(-uBehind, -uBehind + 1.2, s) * (1.0 - 0.6 * smoothstep(uLength * 0.6, uLength, s));
    float w = uWidth * aWidth * (0.25 + taper);
    vec3 p = c + across * side * w;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,ds=`
  uniform float uTime;
  uniform float uLength;
  uniform float uBehind;
  uniform float uHead;
  uniform float uTail;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  varying float vSide;
  varying float vS;
  varying float vHue;
  varying float vSeed;

  ${N}

  void main() {
    // Strands are drawn out with the head and pulled in with the tail.
    if (vS > uHead * uLength || vS < mix(-uBehind, uLength, uTail)) discard;

    float edge = 1.0 - vSide * vSide;
    float core = pow(edge, 6.0);
    float soft = pow(edge, 1.5);

    // Broken into flowing dashes so a strand reads as moving, not painted.
    float flow = snoise01(vec3(vS * 0.55 - uTime * 6.0, vSeed * 3.1, 0.0));
    flow = smoothstep(0.15, 0.85, flow);

    float ends = smoothstep(-uBehind, -uBehind + 1.4, vS) * (1.0 - smoothstep(uLength - 0.4, uLength + 0.4, vS));
    vec3 hue = vHue < 0.5 ? mix(uColorA, uColorB, vHue * 2.0) : mix(uColorB, uColorC, vHue * 2.0 - 1.0);
    vec3 col = hue * soft * 0.8 + vec3(1.0) * core * 0.3;
    float a = (0.35 + 0.65 * flow) * ends;
    gl_FragColor = vec4(col * a * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function fs(){return new h({uniforms:F({uStart:{value:new v},uDir:{value:new v(0,0,1)},uRight:{value:new v(1,0,0)},uUp:{value:new v(0,1,0)},uLength:{value:10},uBehind:{value:2},uRadius:{value:.5},uFlare:{value:2},uFlareLength:{value:4},uBulge:{value:1},uTwist:{value:.3},uSpin:{value:6},uWidth:{value:.1},uSpread:{value:1},uHead:{value:1},uTail:{value:0},uIntensity:{value:2},uOpacity:{value:1},uColorA:{value:new _(`#c86bff`)},uColorB:{value:new _(`#5fd0ff`)},uColorC:{value:new _(`#ff7ad9`)}}),vertexShader:us,fragmentShader:ds,side:2,...os})}var ps=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // Turned to the camera here: the quad's own corners, laid along the view's
    // right and up, round the object's world position and scale.
    vec3 centre = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float size = length(modelMatrix[0].xyz);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 p = centre + (right * position.x + up * position.y) * size;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,ms=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uIntensity;
  uniform float uCore;
  uniform float uRays;
  uniform float uRayCount;
  uniform float uRing;
  uniform float uRingWidth;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColorCore;
  uniform vec3 uColorGlow;
  uniform vec3 uColorRing;
  varying vec2 vUv;
  ${N}

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float a = atan(p.y, p.x);

    float core = exp(-r * r * mix(120.0, 14.0, uCore));
    float halo = exp(-r * mix(10.0, 3.6, uCore)) * 0.6;

    // Ragged rays that never sit still.
    float ray = snoise(vec3(cos(a) * uRayCount * 0.35, sin(a) * uRayCount * 0.35, uTime * 3.0 + uSeed));
    ray = pow(max(0.0, ray), 3.0) * 3.0;
    float spikes = pow(abs(cos(a * 2.0 + uSeed)), 60.0) * 1.2;
    float rays = (ray + spikes) * exp(-r * 3.2) * uRays;

    // The ring it throws out, 0..1 across the quad.
    float ring = 0.0;
    if (uRing > 0.001 && uRing < 0.999) {
      float d = abs(r - uRing * 0.95);
      ring = exp(-d * d / max(1e-4, uRingWidth * uRingWidth)) * (1.0 - uRing);
    }

    float edge = 1.0 - smoothstep(0.75, 1.0, r);
    vec3 col = uColorCore * core * 1.6 + uColorGlow * (halo * 0.7 + rays * 0.6) + uColorRing * ring * 0.8;
    gl_FragColor = vec4(col * edge * uIntensity * uOpacity * uGlobalGlow, 1.0);
  }
`;function hs(){return new h({uniforms:F({uIntensity:{value:1},uCore:{value:.5},uRays:{value:1},uRayCount:{value:9},uRing:{value:0},uRingWidth:{value:.05},uSeed:{value:Math.random()*10},uOpacity:{value:1},uColorCore:{value:new _(`#ffffff`)},uColorGlow:{value:new _(`#5fb8ff`)},uColorRing:{value:new _(`#c8a0ff`)}}),vertexShader:ps,fragmentShader:ms,depthTest:!0,...os})}var gs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_s=`
  #define TAU 6.283185307179586
  #define PI 3.141592653589793
  uniform float uTime;
  uniform float uDraw;
  uniform float uSpin;
  uniform float uFlare;
  uniform float uFade;
  uniform float uIntensity;
  uniform float uLine;
  uniform float uSeed;
  uniform float uGlobalGlow;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(float n) { return fract(sin(n * 127.1 + uSeed) * 43758.5453); }

  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  float stroke(float d, float w) {
    float aa = fwidth(d) * 1.2;
    return 1.0 - smoothstep(w - aa, w + aa, d);
  }

  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float w = uLine;

    // The circle writes itself as a sweep round from the top.
    float ang = fract(atan(p.x, p.y) / TAU + 1.0);
    float written = step(ang, uDraw) + step(0.999, uDraw);
    float drawn = clamp(written, 0.0, 1.0);

    /* --- gold: the frame --- */
    float gold = 0.0;
    gold += stroke(abs(r - 0.96), w * 1.3);
    gold += stroke(abs(r - 0.88), w * 0.8);
    gold += stroke(abs(r - 0.42), w);

    // An octagram {8/3}, turning slowly one way.
    vec2 q = rot(uTime * uSpin) * p;
    float star = 1e3;
    for (int i = 0; i < 8; i++) {
      float a0 = float(i) / 8.0 * TAU;
      float a1 = float(i + 3) / 8.0 * TAU;
      star = min(star, segment(q, 0.88 * vec2(sin(a0), cos(a0)), 0.88 * vec2(sin(a1), cos(a1))));
    }
    gold += stroke(star, w * 0.9);

    /* --- blue: the runes, turning the other way --- */
    float blue = 0.0;
    vec2 k = rot(-uTime * uSpin * 1.6) * p;
    float rk = length(k);
    blue += stroke(abs(rk - 0.62), w * 0.7);
    blue += stroke(abs(rk - 0.78), w * 0.7);
    float ak = fract(atan(k.x, k.y) / TAU + 1.0);
    float cells = 28.0;
    float cell = floor(ak * cells);
    vec2 g = vec2(fract(ak * cells) * 2.0 - 1.0, (rk - 0.70) / 0.07);
    if (abs(g.y) < 1.0) {
      // A rune is three strokes on a 3×3 lattice, chosen by the cell's hash.
      float rune = 1e3;
      for (int j = 0; j < 3; j++) {
        float h0 = hash(cell * 7.0 + float(j) * 3.1);
        float h1 = hash(cell * 5.0 + float(j) * 1.7 + 11.0);
        vec2 a = vec2(floor(h0 * 3.0) - 1.0, floor(fract(h0 * 7.0) * 3.0) - 1.0) * 0.6;
        vec2 b = vec2(floor(h1 * 3.0) - 1.0, floor(fract(h1 * 7.0) * 3.0) - 1.0) * 0.6;
        rune = min(rune, segment(g, a, b));
      }
      blue += stroke(rune * 0.07, w * 0.55);
    }
    // Inner disc of fine concentric light.
    blue += stroke(abs(r - 0.22), w * 0.6) + exp(-r * r * 40.0) * 0.6;
    blue += smoothstep(0.42, 0.0, r) * 0.08 * (0.6 + 0.4 * sin(r * 60.0 - uTime * 6.0));

    // Ticks round the rim.
    float ta = fract(atan(p.x, p.y) / TAU * 72.0 + 1.0);
    blue += stroke(abs(ta - 0.5) * 0.05, w * 0.35) * step(0.885, r) * step(r, 0.955);

    float glow = (1.0 + uFlare * 1.0);
    vec3 col = uColorA * min(gold, 1.5) * 1.1 + uColorB * min(blue, 1.5) * 1.4;
    gl_FragColor = vec4(col * drawn * glow * uFade * uIntensity * uGlobalGlow, 1.0);
  }
`;function vs(){return new h({uniforms:F({uDraw:{value:0},uSpin:{value:.3},uFlare:{value:0},uFade:{value:1},uIntensity:{value:1},uLine:{value:.008},uSeed:{value:Math.random()*10},uColorA:{value:new _(`#e8c27a`)},uColorB:{value:new _(`#8fd4ff`)}}),vertexShader:gs,fragmentShader:_s,side:2,...os})}var ys=Math.PI*2,bs=12,xs=160,Ss=5,Cs=new v(0,1,0),ws=new v(0,1,0),Ts=new v(0,0,1),Es=new v,Ds=new v,Os=new v,ks=new v,Q={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0};function As(){let e=new pe,t=new Float32Array(322*3);for(let e=0;e<=xs;e++){let n=e/xs;t.set([n,-1,0,n,1,0],e*6)}let n=[];for(let e=0;e<xs;e++){let t=e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}e.setAttribute(`position`,new S(t,3)),e.setIndex(n);for(let t of[`aPhase`,`aRadius`,`aTwist`,`aWidth`,`aHue`,`aSpeed`])e.setAttribute(t,new C(new Float32Array(bs),1));return e.instanceCount=0,e.boundingSphere=new f(new v,1e4),e}var js=class extends Ve{constructor(e){super(`lance`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.landed?.5:O(1-this.u*.5)}get impactDuration(){let e=D.lance;return Math.max(.1,e.beamTime+e.collapseTime)}get fadeDuration(){return Math.max(.05,D.lance.fadeTime)}createShaders(){let e=new n(1,1,1,28,72,!0);e.translate(0,.5,0),this.beamLayers=[{key:`glow`,material:ls({power:1.8,streaks:.2}),order:12},{key:`sheath`,material:ls({power:2.2,streaks:.55}),order:13},{key:`core`,material:ls({power:2.6,streaks:.15}),order:14}].map(t=>{let n=new l(e,t.material);return n.name=`LanceBeam:${t.key}`,n.layers.set(M.VFX),n.renderOrder=t.order,n.frustumCulled=!1,n.visible=!1,this.group.add(n),{...t,mesh:n}}),this.ribbonMaterial=fs(),this.ribbons=new l(As(),this.ribbonMaterial),this.ribbons.name=`LanceRibbons`,this.ribbons.layers.set(M.VFX),this.ribbons.renderOrder=15,this.ribbons.frustumCulled=!1,this.ribbons.visible=!1,this.group.add(this.ribbons);let t=new w(2,2),r=e=>{let n=new l(t,hs());return n.name=e,n.layers.set(M.VFX),n.renderOrder=17,n.frustumCulled=!1,n.visible=!1,this.group.add(n),n};this.handFlare=r(`LanceHandFlare`),this.novaFlare=r(`LanceNova`);let i=new w(2,2);i.rotateX(-Math.PI/2),this.groundSigil=new l(i,vs()),this.groundSigil.name=`LanceSigil`,this.groundSigil.layers.set(M.VFX),this.groundSigil.renderOrder=5,this.groundSigil.frustumCulled=!1,this.groundSigil.visible=!1,this.group.add(this.groundSigil),this.handSigil=new l(t,vs()),this.handSigil.name=`LanceHandSigil`,this.handSigil.layers.set(M.VFX),this.handSigil.renderOrder=16,this.handSigil.frustumCulled=!1,this.handSigil.visible=!1,this.group.add(this.handSigil),this.arcs=Array.from({length:Ss},()=>{let e=new bi(ji());return this.group.add(e.mesh),e}),this._arcNext=0,this.target=new v,this.start=new v,this.end=new v,this.beamDir=new v(0,0,1),this.beamRight=new v(1,0,0),this.beamUp=new v(0,1,0),this.beamLength=1,this.victim=null,this.taken=!1,this.fired=!1,this.landed=!1,this.finaled=!1,this.handLight=null,this._targets=[],this._resetLook(),this._gather=new L(120),this._spray=new L(300),this._embers=new L(100),this._trail=new L(120),this._burn=new L(80),this._arcRate=new L(20)}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`lanceSpark`,{capacity:2600,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.embers=e.get(`lanceEmber`,{capacity:1400,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.gather=e.get(`lanceGather`,{capacity:900,shape:I.SOFT,additive:!0,softFade:.2}),this.motes=e.get(`lanceMote`,{capacity:1200,shape:I.SOFT,additive:!0,curl:!0,softFade:.2}),this.glints=e.get(`lanceGlint`,{capacity:120,shape:I.GLINT,additive:!0}),this.rings=e.get(`lanceRing`,{capacity:40,shape:I.RING,additive:!0})}_resetLook(){this.head=0,this.tail=0,this.width=0,this.spread=0,this.handK=0,this.novaK=0,this.novaRing=0,this.sigilDraw=0,this.sigilFade=1,this.sigilFlare=0,this.flash=0}onSpawn(){let e=this.config;this.victim=null,this.taken=!1,this.fired=!1,this.landed=!1,this.finaled=!1,this._resetLook(),this.pointAt(1,this.target);let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z));let n=this.ribbons.geometry.attributes;for(let t=0;t<bs;t++){let r=t&1?-1:1;n.aPhase.array[t]=t/bs*ys+Math.random()*.8,n.aRadius.array[t]=1+(Math.random()*2-1)*e.ribbonRadiusVariance,n.aTwist.array[t]=r*(.7+Math.random()*.6),n.aWidth.array[t]=.6+Math.random()*.8,n.aHue.array[t]=Math.random(),n.aSpeed.array[t]=r*(.7+Math.random()*.6)}for(let e of[`aPhase`,`aRadius`,`aTwist`,`aWidth`,`aHue`,`aSpeed`])n[e].needsUpdate=!0;for(let e of this.beamLayers)e.material.uniforms.uSeed.value=Math.random()*10;for(let e of this.arcs)e.kill();for(let e of[this._gather,this._spray,this._embers,this._trail,this._burn,this._arcRate])e.reset();this.handLight=this.ctx.lights.acquire(),this._solveBeam(e),this.position.copy(this.start)}onDestroy(){this.victim=null,this.taken=!1,this.ctx.lights.release(this.handLight),this.handLight=null;for(let e of this.beamLayers)e.mesh.visible=!1;for(let e of this.arcs)e.kill();this.ribbons.visible=!1,this.handFlare.visible=!1,this.novaFlare.visible=!1,this.groundSigil.visible=!1,this.handSigil.visible=!1}_solveBeam(e){this.start.copy(this.origin).addScaledVector(this.direction,e.handForward).setY(e.handHeight);let t=this.ctx.character?.handsPoint?.(ks);t&&this.start.lerp(t,Fe(e.handFollow,0,1)),this.start.addScaledVector(this.direction,e.muzzle);let n=this.victim;n&&n.state!==`gone`&&n.state!==`frozen`?this.taken&&n.bodyPoint(ks)?(this.end.copy(ks),this.end.y=Math.max(.3,this.end.y)):n.alive&&this.end.set(n.position.x,e.aimHeight,n.position.z):this.taken||this.end.set(this.target.x,e.aimHeight,this.target.z),this.beamDir.subVectors(this.end,this.start),this.beamLength=Math.max(.5,this.beamDir.length()),this.beamDir.multiplyScalar(1/this.beamLength),this.beamRight.crossVectors(this.beamDir,Cs),this.beamRight.lengthSq()<1e-6&&this.beamRight.set(1,0,0),this.beamRight.normalize(),this.beamUp.crossVectors(this.beamRight,this.beamDir).normalize()}advance(e){let t=this.config;if(this._solveBeam(t),this.age<t.chargeTime)return this.position.copy(this.start),!1;this.fired||this._fire(t);let n=this.u;return this.front+=t.speed*D.global.speed*e,this.u=O(this.front/this.beamLength),this.position.copy(this.start).addScaledVector(this.beamDir,this.u*this.beamLength),this.u>=1&&n<1}onTravel(e){let t=this.config,n=D.global,r=P.uTime.value,i=O(this.age/Math.max(.01,t.chargeTime));if(this.sigilDraw=A.outCubic(O(this.age/Math.max(.05,t.chargeTime*1.1))),this.sigilFlare=Math.max(0,this.sigilFlare-e*3),this.spread=A.outCubic(i),this.flash=Math.max(0,this.flash-e*4),this.fired)this.head=this.u,this.width=.75+.25*A.outCubic(O((this.age-t.chargeTime)/.1)),this.handK=1.1,this._trailMotes(e,t,.5);else{this.handK=.25+.75*A.inQuad(i);let a=this._gather.tick(e,t.gatherRate*n.particleCount);for(let e=0;e<a;e++){Os.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();let n=1+Math.random()*1.2,i=.25+Math.random()*.15;Q.position.copy(this.start).addScaledVector(Os,n),Q.direction.copy(Os).negate(),Q.radius=0,Q.speed=n/i,Q.speedVariance=.05,Q.spread=0,Q.size=.05,Q.sizeVariance=.5,Q.life=i,Q.lifeVariance=.05,Q.spin=0,Q.tint=e%3==0?j(t.colorRibbonA):null,Q.time=r,this.gather.emit(1,Q)}}this._render(e,t)}_fire(e){let t=D.global,n=P.uTime.value;this.fired=!0,this.sigilFlare=1,this.flash=1,Q.position.copy(this.start),Q.direction.copy(this.direction),Q.radius=.1,Q.speed=9,Q.speedVariance=.5,Q.spread=.7,Q.size=.035,Q.sizeVariance=.5,Q.life=.45,Q.lifeVariance=.4,Q.spin=0,Q.tint=null,Q.time=n,this.sparks.emit(Math.round(60*t.particleCount),Q),Q.speed=0,Q.spread=0,Q.size=1.2*e.handSize,Q.life=.16,Q.spin=2,this.glints.emit(1,Q),ks.copy(this.origin).setY(0),this.ctx.decals.spawn(R.SHOCKWAVE,ks,{radius:e.sigilRadius+1.5,life:.5,intensity:.6,width:.05,colorA:j(e.colorBeam),colorB:j(e.colorGlow)}),this.lightBoost=Math.max(this.lightBoost,e.fireLight*t.explosionIntensity),this.ctx.shake.add(e.fireShake*t.explosionIntensity*t.cameraShake,4,28)}onImpact(){let e=this.config,t=D.global,n=P.uTime.value;this.landed=!0,this.head=1,this.flash=1.4,this.novaRing=.001;let r=this.victim;r?.alive?(Os.copy(this.beamDir).setY(0),Os.lengthSq()<1e-6&&Os.copy(this.direction),Os.normalize(),r.kill(Os.x,Os.z,e.hit),this.taken=!0):r?.state===`dead`?this.taken=!0:this.victim=null;let i=this.end,a=Es.copy(this.beamDir).negate(),o=[j(e.colorSparkA),j(e.colorSparkB),j(e.colorSparkC)],s=Math.round(e.impactSparks*t.particleCount/3);for(let e=0;e<3;e++)Q.position.copy(i),Q.direction.copy(a).multiplyScalar(.4),Q.radius=.25,Q.speed=18,Q.speedVariance=.6,Q.spread=1,Q.size=.06,Q.sizeVariance=.6,Q.life=.8,Q.lifeVariance=.5,Q.spin=0,Q.tint=o[e],Q.time=n,this.sparks.emit(s,Q);Q.tint=null,Q.direction.copy(Cs),Q.speed=8,Q.spread=1,Q.size=.06,Q.life=1.6,this.embers.emit(Math.round(e.impactEmbers*t.particleCount),Q),Q.speed=0,Q.spread=0,Q.radius=0,Q.size=2.2,Q.sizeVariance=.1,Q.life=.2,Q.lifeVariance=.1,Q.spin=2,this.glints.emit(1,Q),ks.set(i.x,0,i.z),this.ctx.decals.spawn(R.SHOCKWAVE,ks,{radius:e.burstSize*2.2,life:.7,intensity:.8,width:.05,colorA:j(e.colorBeam),colorB:j(e.colorGlow)}),this.ctx.decals.spawn(R.SCORCH,ks,{radius:1.4,life:e.beamTime+e.collapseTime+e.fadeTime+2,intensity:.35,colorA:j(e.colorSheath),colorB:j(e.colorGlow)}),this.lightBoost=Math.max(this.lightBoost,e.impactLight*t.explosionIntensity),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,2.8,22),e.impactFlash>0&&this.ctx.flash.trigger(j(e.colorBeam),e.impactFlash*t.explosionIntensity)}onFade(e,t){let n=this.config,r=D.global,i=n.beamTime,a=n.beamTime+n.collapseTime,o=t<=1?this.impactTime:a+this.fadeTime,s=this.victim;if(s&&(s.state===`gone`||s.state===`frozen`||this.taken&&s.alive)&&(this.victim=null,this.taken=!1),this._solveBeam(n),this.flash=Math.max(0,this.flash-e*3),this.sigilFlare=Math.max(0,this.sigilFlare-e*3),this.victim&&this.taken&&o<a){this.victim.hold();let t=o<i?1:1-(o-i)/Math.max(.01,n.collapseTime);this.victim.shove(this.beamDir.x*n.push*t*e,n.pushLift*t*e,this.beamDir.z*n.push*t*e),n.disintegrate&&(this.victim.corrode(O(o/Math.max(.05,i*.5)),n.burn),this.victim.consume(k(i*n.burnStart,a,o)),this._burnSparks(e,n))}if(o<i){let t=1+.2*Math.exp(-o*9),i=1+n.pulse*Math.sin(this.age*n.pulseSpeed)*Math.sin(this.age*n.pulseSpeed*.37+1);this.head=1,this.tail=0,this.width=t*i,this.spread=1,this.handK=1+.15*Math.sin(this.age*31),this.novaK=A.outBack(O(o/.18))*i,this._spraySparks(e,n,1),this._trailMotes(e,n,1),this._crawl(e,n),this.ctx.shake.rumble(n.beamRumble*r.cameraShake,e)}else if(o<a){let t=O((o-i)/Math.max(.01,n.collapseTime));this.head=1,this.tail=A.inCubic(t),this.width=1-.65*A.inQuad(t),this.spread=1-t*.5,this.handK=Math.max(0,1-t*3),this.novaK=1+.3*t,this._spraySparks(e,n,1-t),this._crawl(e,n)}else{this.finaled||this._finale(n);let e=O(this.fadeTime/Math.max(.05,n.fadeTime));this.head=0,this.tail=1,this.width=0,this.spread=0,this.handK=0,this.novaK=Math.max(0,1.3*(1-A.outCubic(O(e*3)))),this.sigilFade=1-e}this.novaRing>0&&this.novaRing<1&&(this.novaRing=Math.min(1,this.novaRing+e*2.2)),this.sigilDraw=1,o<a&&(this.sigilFade=1-.4*k(i,a,o)),this.position.copy(this.end),this._render(e,n)}_finale(e){let t=D.global;this.finaled=!0,this.novaRing=.001,Q.position.copy(this.end),Q.direction.copy(Cs),Q.radius=.2,Q.speed=10,Q.speedVariance=.6,Q.spread=1,Q.size=.045,Q.sizeVariance=.6,Q.life=.6,Q.lifeVariance=.4,Q.spin=0,Q.tint=null,Q.time=P.uTime.value,this.sparks.emit(Math.round(e.impactSparks*.35*t.particleCount),Q),Q.speed=0,Q.spread=0,Q.size=1.6,Q.life=.18,Q.spin=2,this.glints.emit(1,Q),this.lightBoost=Math.max(this.lightBoost,e.impactLight*.5*t.explosionIntensity),this.ctx.shake.add(e.impactShake*.4*t.explosionIntensity*t.cameraShake,3,24)}_spraySparks(e,t,n){let r=D.global,i=P.uTime.value,a=this._spray.tick(e,t.sprayRate*n*r.particleCount),o=[j(t.colorSparkA),j(t.colorSparkB),j(t.colorSparkC)];for(let e=0;e<a;e++)Q.position.copy(this.end),Q.direction.copy(this.beamDir).multiplyScalar(-.6),Q.radius=.3,Q.speed=13,Q.speedVariance=.6,Q.spread=1,Q.size=.05,Q.sizeVariance=.6,Q.life=.55,Q.lifeVariance=.5,Q.spin=0,Q.tint=o[e%3],Q.time=i,this.sparks.emit(1,Q);let s=this._embers.tick(e,t.emberRate*n*r.particleCount);for(let e=0;e<s;e++)Q.position.copy(this.end),Q.direction.copy(Cs),Q.radius=.4,Q.speed=6,Q.speedVariance=.5,Q.spread=1,Q.size=.05,Q.sizeVariance=.5,Q.life=1.3,Q.lifeVariance=.4,Q.spin=0,Q.tint=null,Q.time=i,this.embers.emit(1,Q)}_trailMotes(e,t,n){let r=D.global,i=P.uTime.value,a=this.head*this.beamLength,o=this._trail.tick(e,t.trailRate*n*r.particleCount);for(let e=0;e<o;e++){let n=Math.random()*ys;Os.copy(this.beamRight).multiplyScalar(Math.cos(n)).addScaledVector(this.beamUp,Math.sin(n)),Q.position.copy(this.start).addScaledVector(this.beamDir,Math.random()*a).addScaledVector(Os,t.beamRadius*.8),Q.direction.copy(Os).addScaledVector(this.beamDir,.8).normalize(),Q.radius=.05,Q.speed=1.6,Q.speedVariance=.5,Q.spread=.3,Q.size=.04,Q.sizeVariance=.6,Q.life=.8,Q.lifeVariance=.4,Q.spin=0,Q.tint=e%2?j(t.colorRibbonA):null,Q.time=i,this.motes.emit(1,Q)}}_burnSparks(e,t){if(!this.victim?.bodyPoint(Ds))return;let n=D.global,r=this._burn.tick(e,35*n.particleCount);for(let e=0;e<r;e++)Q.position.copy(Ds),Q.direction.copy(Cs),Q.radius=.55,Q.speed=2.5,Q.speedVariance=.5,Q.spread=.5,Q.size=.045,Q.sizeVariance=.5,Q.life=.9,Q.lifeVariance=.4,Q.spin=0,Q.tint=null,Q.time=P.uTime.value,this.motes.emit(1,Q)}_crawl(e,t){let n=this._arcRate.tick(e,t.arcRate);for(let e=0;e<n;e++){let e=this.arcs[this._arcNext];this._arcNext=(this._arcNext+1)%Ss;let n=(this.tail+Math.random()*(1-this.tail)*.9)*this.beamLength,r=Math.min(this.beamLength,n+1+Math.random()*2.5),i=t.beamRadius*this.width*1.3,a=Math.random()*ys,o=a+(Math.random()-.5)*2.5;Es.copy(this.start).addScaledVector(this.beamDir,n).addScaledVector(this.beamRight,Math.cos(a)*i).addScaledVector(this.beamUp,Math.sin(a)*i),Ds.copy(this.start).addScaledVector(this.beamDir,r).addScaledVector(this.beamRight,Math.cos(o)*i).addScaledVector(this.beamUp,Math.sin(o)*i),Os.copy(this.beamRight).multiplyScalar(Math.cos(a)).addScaledVector(this.beamUp,Math.sin(a)),e.fire(Es,Ds,{width:.035,jag:.22,arch:.12,forks:1,life:.16,leader:.03,restrikes:2,restrikeRate:30,intensity:t.arcIntensity},Os)}}_render(e,t){let n=D.global,r=this.fired&&this.width>.001&&this.head>this.tail,i={glow:t.glowRadius,sheath:t.beamRadius,core:t.coreRadius},a={glow:t.glowIntensity,sheath:t.beamIntensity,core:t.coreIntensity},o={glow:[t.colorSheath,t.colorGlow],sheath:[t.colorBeam,t.colorSheath],core:[t.colorCore,t.colorBeam]};for(let e of this.beamLayers){let s=e.mesh;if(s.visible=r,!r)continue;s.position.copy(this.start),s.quaternion.setFromUnitVectors(ws,this.beamDir);let c=e.material.uniforms;c.uLength.value=this.beamLength,c.uRadius.value=i[e.key]*this.width,c.uStartScale.value=t.startTaper,c.uTaper.value=t.taperLength,c.uBulge.value=this.landed?t.impactBulge:.2,c.uWobble.value=t.wobble*n.noiseStrength,c.uHead.value=this.head,c.uTail.value=this.tail,c.uIntensity.value=a[e.key]*(1+this.flash*.25)*n.shaderIntensity,c.uStreakFreq.value=t.streakFrequency,c.uStreakSpeed.value=t.streakSpeed,c.uOpacity.value=n.opacity,c.uColorA.value.copy(j(o[e.key][0])),c.uColorB.value.copy(j(o[e.key][1]))}let s=Fe(Math.round(t.ribbons),0,bs);if(this.ribbons.visible=s>0&&this.spread>.01&&this.tail<.999,this.ribbons.visible){this.ribbons.geometry.instanceCount=s;let e=this.ribbonMaterial.uniforms;e.uStart.value.copy(this.start),e.uDir.value.copy(this.beamDir),e.uRight.value.copy(this.beamRight),e.uUp.value.copy(this.beamUp),e.uLength.value=this.beamLength,e.uBehind.value=t.ribbonBehind,e.uRadius.value=t.ribbonRadius*Math.max(.3,this.width),e.uFlare.value=t.ribbonFlare,e.uFlareLength.value=t.ribbonFlareLength,e.uBulge.value=this.landed?t.ribbonBulge:0,e.uTwist.value=t.ribbonTwist,e.uSpin.value=t.ribbonSpin,e.uWidth.value=t.ribbonWidth,e.uSpread.value=this.spread,e.uHead.value=this.fired?this.head:0,e.uTail.value=this.tail,e.uIntensity.value=t.ribbonIntensity*n.shaderIntensity*(.4+.6*this.spread),e.uOpacity.value=n.opacity,e.uColorA.value.copy(j(t.colorRibbonA)),e.uColorB.value.copy(j(t.colorRibbonB)),e.uColorC.value.copy(j(t.colorRibbonC))}if(this.handFlare.visible=this.handK>.01,this.handFlare.visible){this.handFlare.position.copy(this.start),this.handFlare.scale.setScalar(t.handSize*this.handK*(1+this.flash*.15));let e=this.handFlare.material.uniforms;e.uIntensity.value=t.handIntensity*n.shaderIntensity,e.uCore.value=this.fired?.75:.35+.4*this.handK,e.uRays.value=this.fired?1.2:.6,e.uRing.value=0,e.uColorCore.value.copy(j(t.colorCore)),e.uColorGlow.value.copy(j(t.colorBeam)),e.uColorRing.value.copy(j(t.colorRibbonA))}if(this.novaFlare.visible=this.novaK>.01,this.novaFlare.visible){this.novaFlare.position.copy(this.end),this.novaFlare.scale.setScalar(t.novaSize*this.novaK*(1+this.flash*.15));let e=this.novaFlare.material.uniforms;e.uIntensity.value=t.novaIntensity*n.shaderIntensity,e.uCore.value=.85,e.uRays.value=1.6,e.uRing.value=this.novaRing,e.uRingWidth.value=.05,e.uColorCore.value.copy(j(t.colorCore)),e.uColorGlow.value.copy(j(t.colorBeam)),e.uColorRing.value.copy(j(t.colorRibbonC))}let c=this.sigilDraw>.001&&this.sigilFade>.001;this.groundSigil.visible=c,c&&(this.groundSigil.position.set(this.origin.x,.02,this.origin.z),this.groundSigil.scale.setScalar(t.sigilRadius),this._sigilUniforms(this.groundSigil.material.uniforms,t,t.sigilIntensity,.006));let l=this.fired?Math.max(0,this.handK):this.sigilDraw;this.handSigil.visible=c&&l>.01,this.handSigil.visible&&(this.handSigil.position.copy(this.start).addScaledVector(this.beamDir,t.handSigilOffset),this.handSigil.quaternion.setFromUnitVectors(Ts,this.beamDir),this.handSigil.scale.setScalar(t.handSigilSize*(.6+.4*Math.min(1,l))*(1+this.flash*.1)),this._sigilUniforms(this.handSigil.material.uniforms,t,t.handSigilIntensity,.016),this.handSigil.material.uniforms.uSpin.value=t.sigilSpin*4);let u=this.ctx.camera.position;for(let n of this.arcs){if(!n.alive)continue;let r=n.material.uniforms;r.uColorCore.value.copy(j(t.colorCore)),r.uColorBolt.value.copy(j(t.colorBeam)),r.uColorGlow.value.copy(j(t.colorSheath)),n.update(e,u)}this.handLight&&this.ctx.lights.set(this.handLight,this.start,j(t.lightColor),t.handLight*this.handK*n.lightIntensity,t.lightRadius*.6*n.lightRadius,e),this._dress(t)}_sigilUniforms(e,t,n,r){e.uDraw.value=this.sigilDraw,e.uSpin.value=t.sigilSpin,e.uFlare.value=this.sigilFlare,e.uFade.value=this.sigilFade,e.uIntensity.value=n*D.global.shaderIntensity,e.uLine.value=r,e.uColorA.value.copy(j(t.colorSigilGold)),e.uColorB.value.copy(j(t.colorSigil))}lightShimmer(){return .85+.15*Math.sin(this.age*41)*Math.sin(this.age*13.7)}_dress(e){let t=D.global,n=j(`#ffffff`);{let e=this.sparks.uniforms;this.sparks.setGradient(n,n,j(`#c8c8d8`),j(`#303040`)),e.uGravity.value.set(0,-9,0),e.uDrag.value=1.6,e.uTurbulence.value=.1,e.uStretch.value=.1,e.uEndSize.value=.25,e.uFadeOut.value=.5,e.uGlow.value=1.4*t.glow,e.uOpacity.value=1}{let r=this.embers.uniforms;this.embers.setGradient(n,j(e.colorSparkA),j(e.colorSparkA),j(`#3a1208`)),r.uGravity.value.set(0,-11,0),r.uDrag.value=.7,r.uTurbulence.value=.2,r.uStretch.value=.05,r.uEndSize.value=.4,r.uFadeOut.value=.4,r.uGlow.value=1.3*t.glow,r.uOpacity.value=1}{let r=this.gather.uniforms;this.gather.setGradient(n,j(e.colorBeam),j(e.colorSheath),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=0,r.uTurbulence.value=0,r.uEndSize.value=.4,r.uFadeIn.value=.25,r.uFadeOut.value=.2,r.uGlow.value=2.4*t.glow,r.uOpacity.value=1}{let r=this.motes.uniforms;this.motes.setGradient(n,j(e.colorBeam),j(e.colorGlow),j(e.colorGlow)),r.uGravity.value.set(0,.6,0),r.uDrag.value=1.4,r.uTurbulence.value=.7*t.turbulence,r.uTurbFrequency.value=1.1,r.uEndSize.value=.2,r.uFadeIn.value=.1,r.uFadeOut.value=.5,r.uGlow.value=1.2*t.glow,r.uOpacity.value=1}{let r=this.glints.uniforms;this.glints.setGradient(n,j(e.colorBeam),j(e.colorRibbonA),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=.6,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.4,r.uGlow.value=1.4*t.glow,r.uOpacity.value=1}{let r=this.rings.uniforms;this.rings.setGradient(n,j(e.colorBeam),j(e.colorSheath),j(e.colorGlow)),r.uGravity.value.set(0,0,0),r.uDrag.value=0,r.uTurbulence.value=0,r.uEndSize.value=e.burstSize*4,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.8,r.uGlow.value=1.2*t.glow,r.uOpacity.value=1}}},Ms=Object.freeze({head:`Kopf_03`,jaw:`Unterkiefer_012`,upperLip:`Mauloben_021`,lowerLip:`Maulunten_011`,chest:`Brust_029`,pelvis:`Becken_05`,tail:`Schwanz_003_038`,eyeL:`aug_L_07`,eyeR:`Aug_R_06`,pawFL:`Vorderpfote_L_026`,pawFR:`Vorderpfote_R_035`,pawHL:`Pfote2_L_043`,pawHR:`Pfote2_R_047`}),Ns=Object.freeze({pounce:`Pounce`,run:`Gallop`}),Ps=13.5/16,Fs=13/16,Is=.5;function Ls(e){let t=`${e.material?.name??``} ${e.name}`.toLowerCase();return t.includes(`fur`)?`fur`:t.includes(`teeth`)?`teeth`:t.includes(`claw`)?`claws`:t.includes(`eye`)?`eyes`:`body`}function Rs(e){let t=e.index?e.toNonIndexed():e,n=t.attributes.position,r=n.count,i=new Float32Array(r*3),a=new v,o=new v,s=new v;for(let e=0;e<r;e+=3){a.fromBufferAttribute(n,e),o.fromBufferAttribute(n,e+1),s.fromBufferAttribute(n,e+2);let t=o.distanceToSquared(s),r=s.distanceToSquared(a),c=a.distanceToSquared(o),l=t>=r&&t>=c?0:r>=c?1:2;for(let t=0;t<3;t++){let n=(e+t)*3;i[n]=+(t===0),i[n+1]=+(t===1),i[n+2]=+(t===2),i[n+l]+=1}}return t.setAttribute(`bary`,new S(i,3)),t}var zs=new ue,Bs=new ue,Vs=new v,Hs=new v,Us=new v,Ws=new i;function Gs(e,{length:t=2.2}={}){let n=e.scene,r=new Map((e.animations??[]).map(e=>[e.name,e])),i=r.get(Ns.pounce)??null,a=r.get(Ns.run)??null;i||console.warn(`[WolfRig] the export carries no Pounce clip — the wolf will hold its pose`);for(let e of[i,a])e&&(e.tracks=e.tracks.filter(e=>n.getObjectByName(e.name.split(`.`)[0])));let o=new te(n),s=i??a;s&&o.clipAction(s).play(),o.update(0),n.updateMatrixWorld(!0);let c=[];n.traverse(e=>{e.isSkinnedMesh&&c.push(e)}),zs.makeEmpty();for(let e of c)Ls(e)===`body`&&(e.computeBoundingBox(),Bs.copy(e.boundingBox).applyMatrix4(e.matrixWorld),zs.union(Bs));zs.isEmpty()&&zs.setFromObject(n);let l=n.getObjectByName(Ms.head),u=n.getObjectByName(Ms.pelvis),d=n.getObjectByName(Ms.pawFL),f=n.getObjectByName(Ms.pawHL),p=n.getObjectByName(Ms.chest),m=new v(0,0,1);l&&u&&m.subVectors(l.getWorldPosition(Vs),u.getWorldPosition(Hs)).normalize();let h=new v(0,1,0);p&&d&&f&&(p.getWorldPosition(Vs),d.getWorldPosition(Hs),f.getWorldPosition(Us),h.copy(Vs).sub(Hs.add(Us).multiplyScalar(.5))),h.addScaledVector(m,-h.dot(m)).normalize();let g=new v().crossVectors(h,m).normalize();Ws.makeBasis(g,h,m).transpose();let _=new E().setFromRotationMatrix(Ws),y=1/0,b=-1/0,x=1/0,ee=-1/0;for(let e=0;e<8;e++){Us.set(e&1?zs.max.x:zs.min.x,e&2?zs.max.y:zs.min.y,e&4?zs.max.z:zs.min.z);let t=Us.dot(m),n=Us.dot(h);y=Math.min(y,t),b=Math.max(b,t),x=Math.min(x,n),ee=Math.max(ee,n)}let ne=t/Math.max(.001,b-y),re=zs.getCenter(new v),ie=c.find(e=>Ls(e)===`body`)??c[0],S={centre:new v,fwd:new v(0,0,1),scale:1};if(ie){ie.geometry.computeBoundingBox(),ie.geometry.boundingBox.getCenter(S.centre),Ws.copy(ie.matrixWorld).invert(),S.fwd.copy(m).transformDirection(Ws);let e=ie.geometry.boundingBox.getSize(Vs);S.scale=1/Math.max(1e-4,Math.abs(e.dot(S.fwd)))}let ae=new T;ae.name=`WolfPivot`,ae.position.copy(re).negate(),ae.add(n);let C=new T;C.name=`Wolf`,C.scale.setScalar(ne),C.quaternion.copy(_),C.add(ae),C.updateMatrixWorld(!0),o.stopAllAction(),o.uncacheRoot(n);for(let e of c){let t=Ls(e);e.userData.wolfPart=t,t!==`fur`&&(e.geometry=Rs(e.geometry)),e.frustumCulled=!1}return n.traverse(e=>{e.isMesh&&(e.frustumCulled=!1)}),{source:C,pounce:i,run:a,bones:Ms,bind:S,length:t,height:(ee-x)*ne}}function Ks(e){let t=ge(e.source);t.name=`Wolf`;let n=new te(t),r=null;e.pounce&&(r=n.clipAction(e.pounce),r.setLoop(p,1),r.clampWhenFinished=!0);let i=null;e.run&&(i=n.clipAction(e.run),i.setLoop(he,1/0));let a=[];t.traverse(e=>{e.isSkinnedMesh&&a.push(e)});let o=n=>t.getObjectByName(e.bones[n])??null;return{root:t,mixer:n,pounce:r,run:i,meshes:a,head:o(`head`),jaw:o(`jaw`),upperLip:o(`upperLip`),lowerLip:o(`lowerLip`),eyeL:o(`eyeL`),eyeR:o(`eyeR`),paws:[o(`pawFL`),o(`pawFR`),o(`pawHL`),o(`pawHR`)].filter(Boolean),chest:o(`chest`),pelvis:o(`pelvis`),tail:o(`tail`)}}var qs=`
  #include <common>
  #include <skinning_pars_vertex>

  attribute vec3 bary;
  uniform float uInflate;   // metres along the normal, world space

  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vBary;
  varying vec3 vBind;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vBary = bary;
    vBind = position;

    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    vec4 world = modelMatrix * vec4(transformed, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * objectNormal);
    world.xyz += n * uInflate;
    vWorld = world.xyz;
    vNormalW = n;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Js=`
  uniform vec4  uClipA;
  uniform vec4  uClipB;
  uniform float uTime;

  float wfPlane(vec4 pl) {
    return dot(pl.xyz, pl.xyz) < 0.5 ? 1e3 : dot(vWorld, pl.xyz) - pl.w;
  }

  /* Distance in front of the nearer rift, roughened so the cut tears. */
  float wfCut(out float grain) {
    grain = snoise(vec3(vWorld * 6.5 + vec3(0.0, uTime * 1.8, 0.0)));
    float d = min(wfPlane(uClipA), wfPlane(uClipB));
    return d + grain * 0.045;
  }
`,Ys=`
  uniform float uPart;        // 0 body, 1 teeth & claws, 2 eyes, 3 fur
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3  uBindCentre;
  uniform vec3  uBindFwd;
  uniform float uBindScale;
  uniform float uSeed;

  uniform float uRim;
  uniform float uRimPower;
  uniform float uWire;
  uniform float uWireWidth;
  uniform float uFlow;
  uniform float uFlowSpeed;
  uniform float uFlowBands;
  uniform float uStars;
  uniform float uDetail;
  uniform float uFill;
  uniform float uScan;
  uniform float uSeam;
  uniform float uSeamWidth;
  uniform float uFlare;
  uniform float uOpacity;

  uniform vec3 uColorDeep;
  uniform vec3 uColorCore;
  uniform vec3 uColorRim;
  uniform vec3 uColorWire;
  uniform vec3 uColorStar;
  uniform vec3 uColorHot;
  uniform float uGlobalGlow;

  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vBary;
  varying vec3 vBind;
  varying vec2 vUv;

  ${N}
  ${Js}

  void main() {
    float grain;
    float cut = wfCut(grain);
    if (cut < 0.0) discard;
    float seam = 1.0 - smoothstep(0.0, uSeamWidth, cut);

    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormalW);
    if (!gl_FrontFacing) N = -N;
    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fres = pow(1.0 - ndv, uRimPower);

    vec4 tex = uHasMap > 0.5 ? texture2D(uMap, vUv) : vec4(0.5, 0.5, 0.5, 1.0);
    float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

    // Where on the animal, in its rest pose: -0.5 the tail .. +0.5 the nose.
    vec3 o = (vBind - uBindCentre) * uBindScale;
    float along = dot(o, uBindFwd);

    // Light streaming back along the body, nose to tail, torn by noise.
    float bandPos = along * uFlowBands + uTime * uFlowSpeed + snoise(o * 5.0 + uSeed) * 0.22;
    float band = fract(bandPos);
    float flow = smoothstep(0.0, 0.06, band) * (1.0 - smoothstep(0.06, 0.42, band));
    flow *= flow;

    vec3 col;
    float alpha;

    if (uPart > 2.5) {
      /* ---- fur: strands of light, its card's alpha for the shape ---- */
      float a = tex.a * smoothstep(0.05, 0.6, lum + 0.3);
      float shimmer = 0.6 + 0.4 * sin(uTime * 7.0 + along * 40.0 + vUv.x * 30.0);
      col = mix(uColorRim, uColorHot, flow * 0.7) * (0.55 + 0.9 * flow + 0.4 * fres) * shimmer;
      alpha = a * (0.45 + 0.4 * flow) * uOpacity;
    } else if (uPart > 1.5) {
      /* ---- eyes: the hottest thing on it ---- */
      col = uColorHot * (1.6 + uFlare * 2.0);
      alpha = uOpacity;
    } else {
      /* ---- the lattice of its own quads ---- */
      float edge = min(min(vBary.x, vBary.y), vBary.z);
      float fe = max(fwidth(edge), 1e-5);
      float wire = 1.0 - smoothstep(fe * uWireWidth * 0.5, fe * (uWireWidth * 0.5 + 1.25), edge);

      // Stars caught in the body: one in a few cells of a rest-pose grid.
      vec3 sg = o * 46.0;
      vec3 cell = floor(sg);
      float h = hash13(cell + uSeed * 7.0);
      float star = step(0.955, h) * smoothstep(0.32, 0.0, length(fract(sg) - 0.5));
      star *= 0.55 + 0.45 * sin(uTime * (2.0 + h * 7.0) + h * 61.0);

      if (uPart > 0.5) {
        // Teeth and claws: ice, lit from inside.
        col = mix(uColorRim, uColorHot, 0.65 + 0.35 * fres) * (0.9 + wire * 0.6);
        alpha = (0.75 + 0.25 * fres) * uOpacity;
      } else {
        col = uColorDeep * uFill * (0.45 + lum * 1.2)
            + uColorCore * lum * uDetail * (0.35 + 0.65 * ndv)
            + uColorRim * fres * uRim
            + uColorWire * wire * uWire * (0.5 + 0.5 * fres + 1.6 * flow)
            + uColorRim * flow * uFlow * (0.25 + fres)
            + uColorStar * star * uStars;
        alpha = clamp(uFill * (0.22 + lum * 0.22) + fres * uRim * 0.55 + wire * uWire * 0.55 + flow * uFlow * 0.25 + star, 0.0, 1.0);
        alpha *= uOpacity;
      }
    }

    // A hologram's own interference, faint.
    float scan = 1.0 - uScan + uScan * (0.5 + 0.5 * sin(vWorld.y * 70.0 - uTime * 9.0));
    col *= scan;

    // Materialising through the rift, and the flash of the bite.
    col += uColorHot * seam * uSeam * (0.7 + 0.5 * grain);
    alpha = max(alpha, seam * uSeam * uOpacity);
    col += uColorHot * uFlare * (0.25 + fres) * 0.8;

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col * uGlobalGlow, clamp(alpha, 0.0, 1.0));
  }
`,Xs=`
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vBary;
  varying vec3 vBind;
  varying vec2 vUv;
  ${N}
  ${Js}
  void main() {
    float grain;
    if (wfCut(grain) < 0.0) discard;
    gl_FragColor = vec4(0.0);
  }
`,Zs=`
  uniform float uHalo;
  uniform float uHaloPower;
  uniform float uFlare;
  uniform float uOpacity;
  uniform vec3  uColorRim;
  uniform vec3  uColorHot;
  uniform float uGlobalGlow;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vBary;
  varying vec3 vBind;
  varying vec2 vUv;
  ${N}
  ${Js}
  void main() {
    float grain;
    float cut = wfCut(grain);
    if (cut < 0.0) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    // Drawn from the back: brightest just off the body, nothing at its own edge.
    float ndv = clamp(dot(-normalize(vNormalW), V), 0.0, 1.0);
    float glow = pow(ndv, uHaloPower) * uHalo * (1.0 + uFlare * 2.0);
    glow *= smoothstep(0.0, 0.25, cut);
    vec3 col = mix(uColorRim, uColorHot, uFlare * 0.6) * glow;
    gl_FragColor = vec4(col * uGlobalGlow * uOpacity, 1.0);
  }
`;function Qs(){return{uClipA:{value:new se},uClipB:{value:new se},uFlare:{value:0},uOpacity:{value:1},uSeed:{value:Math.random()*10}}}function $s(e,t){return F({...e,uPart:{value:0},uMap:{value:null},uHasMap:{value:0},uBindCentre:{value:t.centre.clone()},uBindFwd:{value:t.fwd.clone()},uBindScale:{value:t.scale},uInflate:{value:0},uRim:{value:1.4},uRimPower:{value:2.2},uWire:{value:.9},uWireWidth:{value:1.2},uFlow:{value:.8},uFlowSpeed:{value:1.6},uFlowBands:{value:3.5},uStars:{value:1},uDetail:{value:.6},uFill:{value:1},uScan:{value:.15},uSeam:{value:2},uSeamWidth:{value:.12},uHalo:{value:.8},uHaloPower:{value:2},uColorDeep:{value:new _},uColorCore:{value:new _},uColorRim:{value:new _},uColorWire:{value:new _},uColorStar:{value:new _},uColorHot:{value:new _}})}var ec={body:0,teeth:1,claws:1,eyes:2,fur:3};function tc(e,t,n,r=null){let i=$s(e,t);i.uPart.value=ec[n]??0,i.uMap.value=r,i.uHasMap.value=+!!r;let a=new h({name:`wolf-${n}`,transparent:!0,depthWrite:!1,depthTest:!0,blending:n===`fur`?2:1,side:n===`fur`?2:0,toneMapped:!1,uniforms:i,vertexShader:qs,fragmentShader:Ys});return a.userData.sync=()=>ic(i),a}function nc(e,t){let n=new h({name:`wolf-depth`,colorWrite:!1,depthWrite:!0,depthTest:!0,uniforms:$s(e,t),vertexShader:qs,fragmentShader:Xs});return n.userData.sync=()=>{},n}function rc(e,t){let n=$s(e,t),r=new h({name:`wolf-halo`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:1,toneMapped:!1,uniforms:n,vertexShader:qs,fragmentShader:Zs});return r.userData.sync=(e=1)=>{ic(n);let t=D.wolf;n.uInflate.value=t.haloWidth*e},r}function ic(e){let t=D.wolf,n=D.global;e.uRim.value=t.rim*n.fresnel,e.uRimPower.value=t.rimPower,e.uWire.value=t.wire*n.shaderIntensity,e.uWireWidth.value=t.wireWidth,e.uFlow.value=t.flow*n.shaderIntensity,e.uFlowSpeed.value=t.flowSpeed*n.noiseSpeed,e.uFlowBands.value=t.flowBands,e.uStars.value=t.innerStars,e.uDetail.value=t.furDetail,e.uFill.value=t.fill,e.uScan.value=t.scanlines,e.uSeam.value=t.seam*n.glow,e.uSeamWidth.value=t.seamWidth,e.uHalo.value=t.halo*n.glow,e.uHaloPower.value=t.haloPower,e.uColorDeep.value.copy(j(t.colorDeep)),e.uColorCore.value.copy(j(t.colorCore)),e.uColorRim.value.copy(j(t.colorRim)),e.uColorWire.value.copy(j(t.colorWire)),e.uColorStar.value.copy(j(t.colorStar)),e.uColorHot.value.copy(j(t.colorHot)),e.uGlobalGlow.value=n.glow}var ac=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,oc=`
  vec2 riftAxes(float open) {
    float ax = mix(0.035, 1.0, smoothstep(0.05, 0.8, open));
    float ay = mix(0.5, 1.0, smoothstep(0.0, 0.45, open)) * clamp(open * 4.0, 0.0, 1.0);
    return vec2(ax, ay);
  }
`,sc=`
  uniform float uTime;
  uniform float uQuad;
  uniform float uRadius;
  uniform float uOpen;
  uniform float uSpin;
  uniform float uFlare;
  uniform float uRune;
  uniform float uRuneSpin;
  uniform float uFade;
  uniform float uSeed;
  uniform float uNebula;
  uniform float uRimGlow;
  uniform float uFilaments;
  uniform float uStarsIn;
  uniform vec3  uColorDeep;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;
  uniform vec3  uColorHot;
  uniform vec3  uColorRune;
  uniform float uGlobalGlow;
  varying vec2 vUv;

  ${N}
  ${He}
  ${oc}

  #define RF_TAU 6.283185307179586

  void main() {
    vec2 p = (vUv - 0.5) * uQuad;
    vec2 axes = riftAxes(uOpen);
    vec2 q = p / max(vec2(uRadius) * axes, vec2(1e-3));
    float r = length(q);
    float ang = atan(q.y, q.x);

    // The lip boils.
    float wob = snoise(vec3(ang * 2.0, uTime * 1.3, uSeed)) * 0.05
              + snoise(vec3(ang * 7.0, uTime * 3.1, uSeed + 3.0)) * 0.025;
    float re = r + wob;
    float inside = 1.0 - smoothstep(0.95, 1.0, re);

    /* ---- the far side: a nebula turning, harder toward the middle ---- */
    float twist = uSpin + 1.8 / (0.22 + r);
    vec2 sp = rot2(twist * 0.55) * q;
    float neb = fbm3(vec3(sp * 1.5, uTime * 0.12 + uSeed));
    float neb2 = fbm3(vec3(sp * 3.1 + 4.0, -uTime * 0.18 + uSeed));
    float arms = 0.5 + 0.5 * sin(ang * 3.0 + log(r + 0.05) * 5.5 - uSpin * 2.0 + neb * 3.0);
    vec3 c = uColorDeep;
    c = mix(c, uColorB, smoothstep(0.15, 0.85, neb) * 0.75 * uNebula);
    c = mix(c, uColorA, smoothstep(0.5, 1.0, neb2) * arms * 0.9 * uNebula);
    c += uColorC * pow(arms, 5.0) * smoothstep(0.25, 0.9, r) * 0.55 * uNebula;
    // The eye of it, and how it flares when something comes through.
    c += uColorHot * exp(-r * r * 9.0) * (0.9 + uFlare * 3.0);
    c += uColorA * exp(-r * r * 2.5) * 0.35;

    vec2 sq = rot2(uSpin * 0.4) * q * 13.0;
    vec2 cell = floor(sq);
    float h = hash13(vec3(cell, uSeed));
    float star = step(0.88, h) * smoothstep(0.2, 0.0, length(fract(sq) - 0.5));
    star *= 0.55 + 0.45 * sin(uTime * 5.0 + h * 30.0);
    c += vec3(1.0) * star * uStarsIn;
    // Depth: the wall of the tunnel darkens before the rim takes over.
    c *= mix(1.0, 0.5, smoothstep(0.55, 0.96, r));

    /* ---- the rim, its filaments, the air round it ---- */
    float rim = exp(-pow((re - 1.0) * 20.0, 2.0));
    float rimCore = exp(-pow((re - 1.0) * 55.0, 2.0));
    float outside = step(1.0, re);
    float fil = 1.0 - abs(snoise(vec3(ang * 4.5, re * 2.6 - uTime * 2.2, uSeed + 9.0))) * 3.2;
    fil = pow(clamp(fil, 0.0, 1.0), 5.0) * smoothstep(1.75, 1.02, re) * outside;
    float flick = 0.7 + 0.3 * sin(uTime * 23.0 + ang * 3.0);
    float halo = exp(-max(re - 1.0, 0.0) * 4.0) * outside;

    vec3 col = c * inside;
    col += (uColorA * rim + uColorHot * rimCore * 0.8) * uRimGlow * (1.0 + uFlare * 1.5);
    col += uColorA * fil * uFilaments * flick;
    col += uColorB * halo * 0.45;
    float alpha = inside * 0.96 + rim * 0.9 + fil * uFilaments * 0.8 + halo * 0.35;

    /* ---- the rune ring, round, whatever shape the tear is ---- */
    float rr = length(p) / max(uRadius, 1e-3);
    float ra = atan(p.y, p.x);
    float sweep = fract((ra + 1.5707963) / RF_TAU);
    float written = step(sweep, uRune);
    float a2 = ra / RF_TAU + uTime * uRuneSpin;
    float ring1 = exp(-pow((rr - 1.2) * 70.0, 2.0));
    float ring2 = exp(-pow((rr - 1.33) * 90.0, 2.0));
    float band = step(1.225, rr) * step(rr, 1.305);
    float seg = floor(a2 * 40.0);
    float glyph = step(0.45, hash11(seg + uSeed)) * step(0.15, fract(a2 * 40.0)) * step(fract(a2 * 40.0), 0.85);
    float notch = step(0.5, fract(a2 * 160.0)) * step(0.7, hash11(seg * 1.7 + 3.0));
    float runes = (ring1 + ring2 + band * glyph * (0.55 + 0.45 * notch)) * written * uRune;
    col += uColorRune * runes * 1.4;
    alpha = max(alpha, runes * 0.9);

    alpha = clamp(alpha, 0.0, 1.0) * uFade;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col * uGlobalGlow, alpha);
  }
`;function cc(){let e=new h({name:`wolf-rift`,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:F({uQuad:{value:4},uRadius:{value:1.2},uOpen:{value:0},uSpin:{value:0},uFlare:{value:0},uRune:{value:0},uRuneSpin:{value:.05},uFade:{value:1},uSeed:{value:0},uNebula:{value:1},uRimGlow:{value:1.6},uFilaments:{value:1},uStarsIn:{value:1},uColorDeep:{value:new _},uColorA:{value:new _},uColorB:{value:new _},uColorC:{value:new _},uColorHot:{value:new _},uColorRune:{value:new _}}),vertexShader:ac,fragmentShader:sc});return e.userData.sync=t=>{let n=D.wolf,r=D.global,i=e.uniforms;i.uQuad.value=t.quad,i.uRadius.value=t.radius,i.uOpen.value=t.open,i.uSpin.value=t.spin,i.uFlare.value=t.flare,i.uRune.value=t.rune,i.uFade.value=t.fade*r.opacity,i.uSeed.value=t.seed,i.uRuneSpin.value=n.runeSpin,i.uNebula.value=n.nebula*r.shaderIntensity,i.uRimGlow.value=n.riftRim*r.glow,i.uFilaments.value=n.filaments*r.shaderIntensity,i.uStarsIn.value=n.riftStars,i.uColorDeep.value.copy(j(n.colorVoid)),i.uColorA.value.copy(j(n.colorRim)),i.uColorB.value.copy(j(n.colorNebula)),i.uColorC.value.copy(j(n.colorNebulaHot)),i.uColorHot.value.copy(j(n.colorHot)),i.uColorRune.value.copy(j(n.colorGold)),i.uGlobalGlow.value=r.glow},e}function lc(){let e=new h({name:`wolf-rift-occluder`,colorWrite:!1,depthWrite:!0,depthTest:!0,side:2,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4,uniforms:{uQuad:{value:4},uRadius:{value:1},uOpen:{value:0}},vertexShader:ac,fragmentShader:`
      uniform float uQuad;
      uniform float uRadius;
      uniform float uOpen;
      varying vec2 vUv;
      varying vec3 vWorld;
      ${oc}
      void main() {
        vec2 p = (vUv - 0.5) * uQuad;
        vec2 q = p / max(vec2(uRadius) * riftAxes(uOpen), vec2(1e-3));
        if (dot(q, q) > 0.81 || uOpen < 0.05) discard;
        gl_FragColor = vec4(0.0);
      }
    `});return e.userData.sync=t=>{e.uniforms.uQuad.value=t.quad,e.uniforms.uRadius.value=t.radius,e.uniforms.uOpen.value=t.open},e}function uc(){let e=new h({name:`wolf-rift-warp`,transparent:!0,depthWrite:!1,depthTest:!0,side:2,uniforms:F({uQuad:{value:4},uRadius:{value:1.2},uOpen:{value:0},uSpin:{value:0},uStrength:{value:1},uSeed:{value:0}}),vertexShader:ac,fragmentShader:`
      uniform float uTime;
      uniform float uQuad;
      uniform float uRadius;
      uniform float uOpen;
      uniform float uSpin;
      uniform float uStrength;
      uniform float uSeed;
      uniform float uShaderIntensity;
      varying vec2 vUv;
      varying vec3 vWorld;
      ${N}
      ${oc}
      void main() {
        vec2 p = (vUv - 0.5) * uQuad;
        vec2 q = p / max(vec2(uRadius) * riftAxes(uOpen), vec2(1e-3));
        float r = length(q);
        float band = smoothstep(0.75, 1.0, r) * (1.0 - smoothstep(1.0, 1.8, r));
        if (band < 0.004 || uOpen < 0.02) discard;
        vec2 tangent = vec2(-q.y, q.x) / max(r, 1e-3);
        vec2 n = vec2(snoise(vec3(q * 2.0, uTime + uSeed)), snoise(vec3(q * 2.0 + 9.0, uTime + uSeed)));
        vec2 offset = clamp(tangent * 0.8 + n * 0.5, vec2(-1.0), vec2(1.0));
        gl_FragColor = vec4(offset * 0.5 + 0.5, uStrength * uShaderIntensity * band, band);
      }
    `});return e.userData.sync=t=>{let n=e.uniforms;n.uQuad.value=t.quad,n.uRadius.value=t.radius,n.uOpen.value=t.open,n.uSpin.value=t.spin,n.uSeed.value=t.seed,n.uStrength.value=D.wolf.warp*t.fade},e}var dc=`
  uniform float uTime;
  uniform float uQuad;
  uniform float uRadius;
  uniform float uDraw;
  uniform float uPulse;      // 0.. seconds since the lift, < 0 none
  uniform float uGlow;
  uniform float uFade;
  uniform float uSpin;
  uniform float uSeed;
  uniform float uLines;
  uniform vec3  uColorGold;
  uniform vec3  uColorHot;
  uniform vec3  uColorGround;
  uniform float uGlobalGlow;
  varying vec2 vUv;

  ${N}

  #define SG_TAU 6.283185307179586
  #define SG_PI  3.141592653589793

  float sgLine(float d, float w) { return exp(-pow(d / w, 2.0)); }

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuad / max(uRadius, 1e-3);
    float r = length(p);
    if (r > 1.25) discard;
    float a = atan(p.y, p.x);
    float px = uQuad / max(uRadius, 1e-3) / 512.0;
    float w = max(0.006, px);

    // Drawn on: the rings sweep round, the star and its chords grow outward.
    float sweep = fract((a + SG_PI * 0.5) / SG_TAU);
    float ringOn = step(sweep, uDraw * 1.35);
    float starOn = step(r, uDraw * 1.6 - 0.25);

    /* ---- rings ---- */
    float rings = sgLine(r - 1.0, w * 1.6) + sgLine(r - 0.94, w) * 0.8 + sgLine(r - 0.74, w) * 0.7
                + sgLine(r - 0.68, w * 0.8) * 0.5 + sgLine(r - 0.16, w) * 0.8;

    /* ---- the band of runes between 0.94 and 1.0, turning ---- */
    float ar = a / SG_TAU + uTime * uSpin;
    float seg = floor(ar * 48.0);
    float f = fract(ar * 48.0);
    float glyph = step(0.35, hash11(seg + uSeed)) * step(0.18, f) * step(f, 0.82);
    float bar = step(0.5, hash11(seg * 3.1 + uSeed)) * sgLine(fract(ar * 144.0) - 0.5, 0.12);
    float runeBand = step(0.952, r) * step(r, 0.988) * (glyph * 0.6 + bar * 0.6);
    float ticks = step(0.75, r) * step(r, 0.92) * sgLine(fract(a / SG_TAU * 72.0) - 0.5, 0.07) * 0.35;

    /* ---- the compass rose: four long points, four short ---- */
    float k = a / (SG_TAU / 8.0);
    float idx = floor(k + 0.5);
    float dk = (k - idx) * (SG_TAU / 8.0);       // angle off the nearest point
    float longP = mod(idx, 2.0) < 0.5 ? 1.0 : 0.62;
    float tip = 0.92 * longP;
    float halfW = 0.16 * (1.0 - clamp(r / tip, 0.0, 1.0));
    float edgeD = abs(abs(dk) * r - halfW);
    float rose = sgLine(edgeD, w) * step(r, tip) + sgLine(dk * r, w * 0.6) * step(r, tip) * 0.6;
    float roseFill = step(abs(dk) * r, halfW) * step(r, tip) * (mod(idx + step(0.0, dk), 2.0) < 0.5 ? 0.18 : 0.06);

    /* ---- the octagram: chords between every third point ---- */
    float chords = 0.0;
    for (int i = 0; i < 8; i++) {
      float th = float(i) * SG_TAU / 8.0 + SG_TAU * 3.0 / 16.0;
      vec2 n = vec2(cos(th), sin(th));
      chords += sgLine(dot(p, n) - 0.74 * cos(SG_TAU * 3.0 / 16.0), w * 0.8);
    }
    chords *= step(r, 0.74) * 0.55;

    /* ---- stars of a constellation in the field ---- */
    vec2 sg = p * 9.0;
    vec2 cell = floor(sg);
    float h = hash13(vec3(cell, uSeed));
    float dots = step(0.86, h) * sgLine(length(fract(sg) - 0.5), 0.08) * step(r, 0.92);

    float lines = (rings + runeBand + ticks) * ringOn + (rose + chords) * starOn * uLines;
    float fill = roseFill * starOn;

    // The lift: a ring of light running out, and the whole thing flaring.
    float pulse = 0.0;
    float flare = 0.0;
    if (uPulse >= 0.0) {
      pulse = sgLine(r - uPulse * 2.2, 0.05 + uPulse * 0.08) * exp(-uPulse * 2.5);
      flare = exp(-uPulse * 3.0);
    }
    float shimmer = 0.85 + 0.15 * sin(uTime * 3.0 + r * 12.0);
    float pool = exp(-r * r * 2.2) * 0.35 * (0.6 + flare);

    vec3 col = uColorGold * (lines * shimmer * (1.0 + flare * 1.5) + fill) * uGlow
             + uColorHot * (dots * 0.8 + pulse * 2.0 + lines * flare * 0.6) * uGlow
             + uColorGround * pool * uGlow;
    float alpha = clamp(lines * 0.9 + fill + dots * 0.6 + pulse + pool * 0.6, 0.0, 1.0) * uFade;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col * uGlobalGlow, alpha);
  }
`;function fc(){let e=new h({name:`wolf-sigil`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uQuad:{value:6},uRadius:{value:2.5},uDraw:{value:0},uPulse:{value:-1},uGlow:{value:1},uFade:{value:1},uSpin:{value:.02},uSeed:{value:0},uLines:{value:1},uColorGold:{value:new _},uColorHot:{value:new _},uColorGround:{value:new _}}),vertexShader:ac,fragmentShader:dc});return e.userData.sync=t=>{let n=D.wolf,r=D.global,i=e.uniforms;i.uQuad.value=t.quad,i.uRadius.value=t.radius,i.uDraw.value=t.draw,i.uPulse.value=t.pulse,i.uFade.value=t.fade*r.opacity,i.uSeed.value=t.seed,i.uLines.value=t.lines,i.uGlow.value=n.sigilGlow*r.shaderIntensity,i.uSpin.value=n.runeSpin*.5,i.uColorGold.value.copy(j(n.colorGold)),i.uColorHot.value.copy(j(n.colorHot)),i.uColorGround.value.copy(j(t.ground??n.colorRim)),i.uGlobalGlow.value=r.glow},e}function pc(){let e=new h({name:`wolf-column`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uLife:{value:0},uStrength:{value:1},uSeed:{value:0},uColorGold:{value:new _},uColorHot:{value:new _}}),vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uLife;
      uniform float uStrength;
      uniform float uSeed;
      uniform vec3  uColorGold;
      uniform vec3  uColorHot;
      uniform float uGlobalGlow;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      ${N}
      void main() {
        vec3 V = normalize(cameraPosition - vWorld);
        float edge = 1.0 - abs(dot(normalize(vNormalW), V));
        float streak = snoise(vec3(vUv.x * 18.0, vUv.y * 2.0 - uTime * 4.0, uSeed));
        streak = smoothstep(0.1, 0.9, streak * 0.5 + 0.5);
        float up = pow(1.0 - vUv.y, 1.6);
        float a = up * (0.25 + 0.75 * edge) * (0.45 + 0.55 * streak) * uStrength;
        // The head of it runs up as it is born.
        a *= smoothstep(0.0, 0.05, uLife * 3.0 - vUv.y);
        vec3 col = mix(uColorGold, uColorHot, streak * 0.4 + (1.0 - vUv.y) * 0.3) * a;
        gl_FragColor = vec4(col * uGlobalGlow, 1.0);
      }
    `});return e.userData.sync=(t,n)=>{let r=D.wolf,i=e.uniforms;i.uLife.value=t,i.uStrength.value=n*D.global.shaderIntensity,i.uColorGold.value.copy(j(r.colorGold)),i.uColorHot.value.copy(j(r.colorHot)),i.uGlobalGlow.value=D.global.glow},e}var mc=Math.PI*2,hc=4,gc=new v(0,1,0),_c=new v,vc=new v,yc=new v,bc=new v,xc=new v,Sc=new v,Cc=new v,wc=new v,Tc=new i,Ec=new E,Dc=new E,$={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},Oc=class{constructor(e){this.centre=new v,this.normal=new v(0,0,1),this.plane={normal:this.normal,w:0},this.seed=0,this.radius=1,this.open=0,this.spin=0,this.flare=0,this.rune=0,this.draw=0,this.fade=1,this.light=null,this._state={quad:4,radius:1,open:0,spin:0,flare:0,rune:0,fade:1,seed:0},this._sigilState={quad:4,radius:1.4,draw:0,pulse:-1,fade:1,seed:0,lines:.55,ground:null};let t=new w(1,1);this.occluderMaterial=lc(),this.occluder=new l(t,this.occluderMaterial),this.occluder.name=`WolfRiftOccluder`,this.occluder.layers.set(M.VFX),this.occluderMaterial.transparent=!0,this.occluder.renderOrder=4,this.occluder.frustumCulled=!1,this.material=cc(),this.disc=new l(t,this.material),this.disc.name=`WolfRift`,this.disc.layers.set(M.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.warpMaterial=uc(),this.warp=new l(t,this.warpMaterial),this.warp.layers.set(M.DISTORTION),this.warp.frustumCulled=!1;let n=new w(1,1);n.rotateX(-Math.PI/2),this.sigilMaterial=fc(),this.sigil=new l(n,this.sigilMaterial),this.sigil.name=`WolfRiftSigil`,this.sigil.layers.set(M.VFX),this.sigil.renderOrder=3,this.sigil.frustumCulled=!1,e.add(this.occluder,this.disc,this.warp,this.sigil),this.hide()}hide(){this.occluder.visible=!1,this.disc.visible=!1,this.warp.visible=!1,this.sigil.visible=!1}reset(){this.seed=Math.random()*10,this.open=0,this.spin=Math.random()*mc,this.flare=0,this.rune=0,this.draw=0,this.fade=1}place(e,t){this.centre.copy(e),this.normal.copy(t),this.plane.w=this.normal.dot(this.centre),Sc.crossVectors(gc,this.normal).normalize(),Tc.makeBasis(Sc,gc,this.normal);for(let t of[this.occluder,this.disc,this.warp])t.position.copy(e),t.quaternion.setFromRotationMatrix(Tc)}update(e,t){this.flare=Math.max(0,this.flare-this.flare*5*e-.2*e);let n=this.fade>.001,r=this.radius*2*1.85,i=this._state;i.quad=r,i.radius=this.radius,i.open=this.open,i.spin=this.spin,i.flare=this.flare,i.rune=this.rune,i.fade=this.fade,i.seed=this.seed;let a=n&&(this.open>.002||this.rune>.002);this.disc.visible=a,this.disc.scale.set(r,r,1),this.material.userData.sync(i),this.occluder.visible=a&&this.open>.05,this.occluder.scale.copy(this.disc.scale),this.occluderMaterial.userData.sync(i),this.warp.visible=this.occluder.visible&&t.warp>0,this.warp.scale.copy(this.disc.scale),this.warpMaterial.userData.sync(i);let o=t.riftSigilRadius,s=this._sigilState;s.quad=o*2.6,s.radius=o,s.draw=this.draw,s.fade=this.fade*O(this.draw*3),s.seed=this.seed,s.ground=t.colorNebula,this.sigil.visible=n&&this.draw>.002,this.sigil.position.set(this.centre.x,.014,this.centre.z),this.sigil.scale.set(s.quad,1,s.quad),this.sigilMaterial.userData.sync(s)}},kc=class{constructor(e,t,{echo:n=!1}={}){if(this.root=new T,this.root.name=n?`WolfEcho`:`WolfRoot`,this.frame=new T,this.root.add(this.frame),t.add(this.root),this.root.visible=!1,this.look=Qs(),this.materials=[],this.halos=[],this.wolf=e?Ks(e):null,!this.wolf)return;let r=this.wolf;for(let t of r.meshes){let r=t.userData.wolfPart??`body`,i=t.material?.map??null;if(n&&r!==`body`){t.visible=!1;continue}let a=tc(this.look,e.bind,r,i);if(t.material=a,t.layers.set(M.VFX),t.castShadow=!1,t.receiveShadow=!1,t.renderOrder=r===`fur`?11:r===`eyes`?12:9,this.materials.push(a),n||r!==`body`)continue;let o=new d(t.geometry,nc(this.look,e.bind));o.bind(t.skeleton,t.bindMatrix),o.layers.set(M.VFX),o.renderOrder=7,o.frustumCulled=!1,o.position.copy(t.position),o.quaternion.copy(t.quaternion),o.scale.copy(t.scale);let s=rc(this.look,e.bind),c=new d(t.geometry,s);c.bind(t.skeleton,t.bindMatrix),c.layers.set(M.VFX),c.renderOrder=8,c.frustumCulled=!1,c.position.copy(t.position),c.quaternion.copy(t.quaternion),c.scale.copy(t.scale),this.halos.push(s),t.parent.add(o,c)}r.pounce&&r.pounce.play(),r.run&&r.run.play(),this.frame.add(r.root)}setClip(e,t){let n=this.look;e?n.uClipA.value.set(e.normal.x,e.normal.y,e.normal.z,e.w):n.uClipA.value.set(0,0,0,0),t?n.uClipB.value.set(t.normal.x,t.normal.y,t.normal.z,t.w):n.uClipB.value.set(0,0,0,0)}pose(e,t,n){let r=this.wolf;if(!r)return;let{pounce:i,run:a}=r,o=a?n:1;if(i){let e=i.getClip().duration;i.enabled=!0,i.paused=!1,i.time=Math.min(e-1e-4,Math.max(0,t*e)),i.setEffectiveWeight(o)}if(a){let t=a.getClip().duration;a.enabled=!0,a.paused=!1,a.time=(e-Math.floor(e))*t,a.setEffectiveWeight(i?1-o:1)}r.mixer.update(0)}sync(e,t,n){this.look.uOpacity.value=e,this.look.uFlare.value=t;for(let e of this.materials)e.userData.sync();for(let e of this.halos)e.userData.sync(n)}},Ac={shark:an,chains:Gn,dragon:oi,gyro:Qi,amethyst:xa,tome:Za,reliquary:as,lance:js,wolf:class extends Ve{constructor(e){super(`wolf`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?O(1-this.u*.4):.72}get impactDuration(){let e=this.plan,t=e?e.closeB+D.wolf.closeTime+.15:0;return Math.max(t,D.wolf.showTime*D.global.lifetime)}get fadeDuration(){return Math.max(.05,D.wolf.fadeTime)}get scaleK(){return this.rig?D.wolf.length/Math.max(.01,this.rig.length):1}createShaders(){let e=this.ctx.models?.wolf??null;this.rig=e,this.hero=new kc(e,this.group),this.echoes=[];for(let t=0;t<hc;t++)this.echoes.push(new kc(e,this.group,{echo:!0}));this.rifts=[new Oc(this.group),new Oc(this.group)];let t=new w(1,1);t.rotateX(-Math.PI/2),this.sigilMaterial=fc(),this.sigil=new l(t,this.sigilMaterial),this.sigil.name=`WolfSigil`,this.sigil.layers.set(M.VFX),this.sigil.renderOrder=3,this.sigil.frustumCulled=!1,this.sigil.visible=!1,this._sigilState={quad:6,radius:2.4,draw:0,pulse:-1,fade:1,seed:0,lines:1,ground:null};let r=new n(1,1,1,48,1,!0);r.translate(0,.5,0),this.columnMaterial=pc(),this.column=new l(r,this.columnMaterial),this.column.name=`WolfColumn`,this.column.layers.set(M.VFX),this.column.renderOrder=10,this.column.frustumCulled=!1,this.column.visible=!1,this.group.add(this.sigil,this.column),this.plan=null,this._plan={T:new v,s:new v,lat:new v,A:new v,B:new v,nA:new v,nB:new v,bite:new v,span:5,h:1,v:10,g:10,tl:.6,tb:.25,xK:2,runUp:2,tExitR:0,tTakeR:0,tBiteR:0,tLandR:0,tEntryR:0,tEndR:0,start:0,tLift:0,tBite:0,tExit:0,tEntry:0,tEnd:0,openA:0,openB:0,closeA:0,closeB:0},this.target=new v,this.sweep=1,this.socketUnit=new v(0,0,.45),this.standUnit=1,this._pawDown=[!0,!0,!0,!0],this.socket=new v,this.wolfPos=new v,this.wolfVel=new v,this.fieldAge=0,this.victim=null,this.held=!1,this.victimDone=!1,this.hips0=new v,this.flags={lift:!1,exit:!1,takeoff:!1,bite:!1,land:!1,entry:!1,closeA:!1,closeB:!1},this._targets=[],this._stain={color:``,rimColor:``,rimEmissive:0,edgeColor:``,edgeEmissive:0,edgeWidth:.08},this._seamLook={color:``,glow:0,width:.08},this._eye=new v,this._trail=new L(140),this._sparkle=new L(30),this._eyes=new L(60),this._riftDust=new L(30),this._riftWisps=new L(8),this._travel=new L(60),this._paw=new v}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`wolfSpark`,{capacity:900,shape:I.STREAK,additive:!0,stretch:!0,softFade:.1}),this.motes=e.get(`wolfMote`,{capacity:1400,shape:I.SOFT,additive:!0,curl:!0,softFade:.2}),this.wisps=e.get(`wolfWisp`,{capacity:220,shape:I.SMOKE,additive:!0,curl:!0,softFade:.5}),this.glints=e.get(`wolfGlint`,{capacity:260,shape:I.GLINT,additive:!0}),this.rings=e.get(`wolfRing`,{capacity:24,shape:I.RING,additive:!0})}_ring(e,t,n){$.position.copy(e),$.direction.set(0,1,0),$.radius=0,$.speed=0,$.speedVariance=0,$.spread=0,$.size=t,$.sizeVariance=.05,$.life=n,$.lifeVariance=.05,$.spin=0,$.tint=null,$.time=P.uTime.value,this.rings.emit(1,$)}onSpawn(){this.fieldAge=0,this.plan=null,this.victim=null,this.held=!1,this.victimDone=!1;for(let e of Object.keys(this.flags))this.flags[e]=!1;this.hero.root.visible=!1;for(let e of this.echoes)e.root.visible=!1;for(let e of this.rifts)e.reset(),e.hide();this.sigil.visible=!1,this.column.visible=!1;for(let e of[this._trail,this._sparkle,this._eyes,this._riftDust,this._riftWisps,this._travel])e.reset()}onDestroy(){this._letGo();for(let e of this.rifts)this.ctx.lights.release(e.light),e.light=null,e.hide();this.hero.root.visible=!1;for(let e of this.echoes)e.root.visible=!1;this.sigil.visible=!1,this.column.visible=!1,this.plan=null}_letGo(){let e=this.victim;e&&(e.unpin(),e.clip(null,null),this.held&&e.release()),this.held=!1,this.victim=null}onTravel(e){let t=this._travel.tick(e,60*D.global.particleCount);for(let e=0;e<t;e++)$.position.copy(this.position).setY(.1),$.direction.set(0,1,0),$.radius=.2,$.speed=.8,$.speedVariance=.5,$.spread=.8,$.size=.05,$.sizeVariance=.5,$.life=.6,$.lifeVariance=.3,$.spin=0,$.tint=null,$.time=P.uTime.value,this.motes.emit(1,$);this._dress(this.config)}onImpact(){let e=this.config;this.fieldAge=0,this.pointAt(1,this.target),this.victim=null;let t=this.ctx.dummies?.findTargets?.(this.target.x,this.target.z,Math.max(.6,e.snapRadius*.6),this._targets);t?.length&&(this.victim=t[0],this.target.set(this.victim.position.x,0,this.victim.position.z)),this.sweep=Math.random()<.5?1:-1,this._sigilState.seed=Math.random()*10,this._measureSocket(),this._pawDown.fill(!0),this._solve(e);for(let e of this.rifts)e.reset(),e.light||=this.ctx.lights.acquire();this.position.copy(this.target).setY(1.2)}_measureSocket(){let e=this.hero,t=e.wolf;if(!t)return;e.root.position.set(0,0,0),e.root.quaternion.identity(),e.frame.scale.setScalar(1);let n=1/0;if(t.run)for(let r=0;r<16;r++){e.pose(r/16,0,0),e.root.updateMatrixWorld(!0);for(let e of t.paws)n=Math.min(n,e.getWorldPosition(_c).y)}this.standUnit=Number.isFinite(n)?Math.max(.2,-n):1,e.pose(0,Is,1),e.root.updateMatrixWorld(!0),this._socketWorld(this.socketUnit)}_socketWorld(e){let t=this.hero.wolf;return t?.upperLip&&t.lowerLip&&t.head?(t.upperLip.getWorldPosition(_c),t.lowerLip.getWorldPosition(vc),t.head.getWorldPosition(yc),e.addVectors(_c,vc).multiplyScalar(.5).lerp(yc,O(D.wolf.socketDepth))):e.set(0,0,.45).applyMatrix4(this.hero.root.matrixWorld)}_solve(e){let t=this._plan,n=this.scaleK;t.T.copy(this.target),t.s.copy(this.side).multiplyScalar(this.sweep).setY(0).normalize(),t.lat.crossVectors(gc,t.s).normalize();let r=Math.max(e.riftRadius+1,e.riftSpan),i=Math.max(e.riftRadius*.95,e.riftHeight);t.span=r,t.A.copy(t.T).addScaledVector(t.s,-r).setY(i),t.B.copy(t.T).addScaledVector(t.s,r).setY(i),t.nA.copy(t.s).addScaledVector(this.direction,-e.riftFacing).setY(0).normalize(),t.nB.copy(t.s).negate().addScaledVector(this.direction,-e.riftFacing).setY(0).normalize();let a=Math.max(.2,this.standUnit*n+e.footHeight),o=Math.max(2,e.runSpeed),s=Math.max(.25,e.leapTime),c=s*Math.min(.6,Math.max(.15,e.biteAt)),l=this.socketUnit.z*n,u=this.socketUnit.y*n,d=e.arcPitch,f=0,p=10;for(let t=0;t<4;t++){let t=Math.cos(f),n=l*Math.sin(f)+u*t;p=Math.max(e.minArc,2*(e.biteHeight-n-a)/(c*(s-c))),f=Math.atan2(p*(s*.5-c)*d,o)}let m=Math.cos(f),h=Math.sin(f),g=l*m-u*h,_=Math.max(.6,r-g-o*c);t.h=a,t.v=o,t.g=p,t.tl=s,t.tb=c,t.xK=_,t.runUp=Math.max(.5,e.runUp),t.tExitR=t.runUp/o,t.tTakeR=(t.runUp+_)/o,t.tBiteR=t.tTakeR+c,t.tLandR=t.tTakeR+s,t.tEntryR=(t.runUp+2*r)/o,t.tEndR=t.tEntryR+Math.max(e.runOut,e.length*1.2+1)/o;let v=a+.5*p*c*(s-c);return t.bite.copy(t.T).addScaledVector(t.s,_+o*c+g-r).setY(v+l*h+u*m),t.tLift=e.liftDelay,t.tBite=t.tLift+Math.max(.15,e.hangTime),t.start=t.tBite-t.tBiteR,t.tExit=t.start+t.tExitR,t.tEntry=t.start+t.tEntryR,t.tEnd=t.start+t.tEndR,t.openA=Math.min(e.riftDelay,t.tExit-e.openTime*.6),t.openB=Math.min(t.tBite-e.farRiftLead,t.tEntry-e.openTime*.8),t.closeA=t.tExit+e.length*1.1/o+e.closeDelay,t.closeB=t.tEnd+e.closeDelay,this.plan=t,t}_path(e,t,n){let r=this._plan,i=-r.runUp+r.v*e;t.copy(r.T).addScaledVector(r.s,i-r.span).setY(r.h),n.copy(r.s).multiplyScalar(r.v);let a=e-r.tTakeR;a>0&&a<r.tl&&(t.y=r.h+.5*r.g*a*(r.tl-a),n.y=r.g*(r.tl*.5-a))}_clipAt(e,t,n){let r=Math.max(.001,t),i=Math.max(.001,n-t),a=Is/r,o=(1-Is)/i,s=2*a*o/(a+o),c=Math.min(3*a,Math.max(0,2*a-s)),l=Math.min(3*o,Math.max(0,2*o-s)),u=(e,t,n,r,i,a)=>{let o=e*e,s=o*e;return(2*s-3*o+1)*n+(s-2*o+e)*t*i+(-2*s+3*o)*r+(s-o)*t*a};return e<=0?0:e>=n?1:e<t?u(e/r,r,0,Is,c,s):u((e-t)/i,i,Is,1,s,l)}onFade(e,t){let n=this.config;this.fieldAge+=e;let r=this._solve(n),i=this.fieldAge,a=t>1?O(t-1):0;this._riftFrame(e,n,i,a),this._sigilFrame(e,n,i,a),this._wolfFrame(e,n,i),this._victimFrame(e,n,i),this._ambient(e,n),this._dress(n),this._lights(e,n);let o=k(r.tBite,r.tEntry,i);this.position.copy(r.T).lerp(r.B,o).setY(1.3)}_riftFrame(e,t,n,r){let i=this._plan,a=Math.max(.05,t.openTime),o=Math.max(.05,t.closeTime),s=[i.A,i.B],c=[i.nA,i.nB],l=[i.openA,i.openB],u=[i.closeA,i.closeB],d=[`closeA`,`closeB`];for(let i=0;i<2;i++){let f=this.rifts[i];f.place(s[i],c[i]),f.radius=t.riftRadius;let p=n-l[i],m=p>0?A.outBack(O(p/a)):0,h=O((n-u[i])/o),g=Math.sin(O(h*1.6)*Math.PI)*.12,_=A.inCubic(O((h-.25)/.75));f.open=Math.max(0,m)*(1+g)*(1-_),f.spin+=e*t.riftSwirl*(1+6*h*(1-h)*4),f.rune=O(p/(a*1.4))*(1-k(.3,1,h)),f.draw=O((p+.1)/(a*1.6)),f.fade=1-r,p>0&&p-e<=0&&this._tear(f,t),h>=1&&!this.flags[d[i]]&&(this.flags[d[i]]=!0,this._implode(f,t)),f.update(e,t)}}_tear(e,t){let n=D.global,r=P.uTime.value;e.flare=1;for(let t=0;t<Math.round(40*n.particleCount);t++){let t=(Math.random()-.5)*2*e.radius*.8;$.position.copy(e.centre).addScaledVector(gc,t),$.direction.copy(e.normal).multiplyScalar(Math.random()<.5?1:-1).addScaledVector(Sc.crossVectors(gc,e.normal),(Math.random()-.5)*2).normalize(),$.radius=.05,$.speed=5,$.speedVariance=.6,$.spread=.4,$.size=.03,$.sizeVariance=.5,$.life=.45,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=r,this.sparks.emit(1,$)}this.ctx.shake.add(t.riftShake*.6*n.explosionIntensity*n.cameraShake,2.4,20),this.lightBoost=Math.max(this.lightBoost,t.riftLight*.8*n.explosionIntensity)}_implode(e,t){let n=D.global,r=P.uTime.value;Sc.crossVectors(gc,e.normal).normalize();let i=Math.round(36*n.particleCount);for(let t=0;t<i;t++){let n=t/i*mc,a=e.radius*(1.3+Math.random()*.4);$.position.copy(e.centre).addScaledVector(Sc,Math.cos(n)*a).addScaledVector(gc,Math.sin(n)*a),$.direction.copy(e.centre).sub($.position).normalize(),$.radius=0,$.speed=a/.28,$.speedVariance=.1,$.spread=.05,$.size=.03,$.sizeVariance=.4,$.life=.28,$.lifeVariance=.1,$.spin=0,$.tint=null,$.time=r,this.sparks.emit(1,$)}$.position.copy(e.centre),$.radius=0,$.speed=0,$.spread=0,$.size=2.6,$.sizeVariance=.1,$.life=.22,$.lifeVariance=0,$.spin=2,this.glints.emit(1,$),this._ring(e.centre,e.radius*.5,.25),this.ctx.shake.add(t.riftShake*.5*n.explosionIntensity*n.cameraShake,2.8,22),t.closeFlash>0&&this.ctx.flash.trigger(j(t.colorRim),t.closeFlash*n.explosionIntensity)}_sigilFrame(e,t,n,r){let i=this._plan,a=this._sigilState,o=t.sigilRadius;a.quad=o*2.6,a.radius=o,a.draw=O(n/Math.max(.05,t.sigilTime)),a.pulse=n>=i.tLift?n-i.tLift:-1;let s=k(i.tEntry,i.closeB+t.closeTime,n);a.fade=(1-r)*(1-s*.55),a.lines=1,a.ground=t.colorRim,this.sigil.visible=a.fade>.002,this.sigil.position.set(i.T.x,.016,i.T.z),this.sigil.scale.set(a.quad,1,a.quad),this.sigilMaterial.userData.sync(a);let c=(n-i.tLift)/Math.max(.1,i.tBite-i.tLift+.25),l=c>0&&c<1;if(this.column.visible=l&&t.column>0,l){let e=k(0,.08,c)*(1-k(.6,1,c))*t.column;this.column.position.set(i.T.x,0,i.T.z),this.column.scale.set(t.columnRadius,Math.max(1,i.bite.y+1.6),t.columnRadius),this.columnMaterial.userData.sync(c,e)}}_wolfFrame(e,t,n){let r=this._plan,i=n-r.start,a=r.tEndR,o=this.hero,s=!!o.wolf&&i>-.05&&i<a+.1;o.root.visible=s;let c=i-r.tExitR,l=i-r.tBiteR,u=Math.max(c>-.05?Math.exp(-Math.max(0,c)*7)*.8:0,l>0?Math.exp(-l*9):0);s&&(this._placeWolf(o,i,t,r,!0),o.setClip(this.rifts[0].plane,this.rifts[1].plane),o.sync(1,u*t.flareGlow,this.scaleK),o.root.updateMatrixWorld(!0),this._socketWorld(this.socket));let d=Math.min(hc,Math.max(0,Math.round(t.echoes)));for(let e=0;e<hc;e++){let n=this.echoes[e],o=i-(e+1)*t.echoLag,c=s&&e<d&&o>r.tExitR*.5&&o<a;if(n.root.visible=c&&!!n.wolf,!n.root.visible)continue;this._placeWolf(n,o,t,r,!1),n.setClip(this.rifts[0].plane,this.rifts[1].plane);let l=k(r.tExitR*.5,r.tExitR+.15,o)*(1-k(r.tEntryR-.1,a,o));n.sync(t.echoOpacity*l*(1-e/(d+1)),0,this.scaleK)}i>=r.tExitR&&!this.flags.exit&&(this.flags.exit=!0,this._crossing(this.rifts[0],1,t)),i>=r.tTakeR&&!this.flags.takeoff&&(this.flags.takeoff=!0,this._groundHit(t,.6)),i>=r.tLandR&&!this.flags.land&&(this.flags.land=!0,this._groundHit(t,1)),i>=r.tEntryR&&!this.flags.entry&&(this.flags.entry=!0,this._crossing(this.rifts[1],-1,t)),s&&(i>r.tTakeR&&i<r.tLandR||this._footfalls(t),i>r.tExitR-.05&&i<r.tEntryR+.15&&this._shed(e,t))}_placeWolf(e,t,n,r,i){this._path(t,bc,xc),i&&(this.wolfPos.copy(bc),this.wolfVel.copy(xc)),e.root.position.copy(bc),wc.copy(xc),wc.y*=n.arcPitch,wc.lengthSq()<1e-6&&wc.copy(r.s),wc.normalize(),Sc.copy(r.lat),Cc.crossVectors(wc,Sc).normalize(),Sc.crossVectors(Cc,wc).normalize(),Tc.makeBasis(Sc,Cc,wc),Ec.setFromRotationMatrix(Tc);let a=t-r.tBiteR-.03,o=a>0?k(0,.1,a)*(1-k(0,Math.max(.1,n.thrashTime),a)):0,s=n.thrashRoll*Math.PI/180*o*Math.sin(a*mc*n.thrashRate);Dc.setFromAxisAngle(_c.set(0,0,1),s*this.sweep),e.root.quaternion.copy(Ec).multiply(Dc),e.frame.scale.setScalar(this.scaleK);let c=r.v/Math.max(.5,n.stride*this.scaleK),l=Math.max(.01,n.gaitBlend),u=t-r.tTakeR;if(u<0)e.pose(Ps+u*c,0,k(-l,0,u));else if(u<r.tl)e.pose(Ps,this._clipAt(u,r.tb,r.tl),1);else{let t=u-r.tl;e.pose(Fs+t*c,1,1-k(0,l,t))}}_footfalls(e){let t=this.hero.wolf;if(!t||e.footDust<=0)return;let n=D.global,r=P.uTime.value,i=e.footHeight+.12*this.scaleK;for(let a=0;a<t.paws.length;a++){let o=t.paws[a].getWorldPosition(this._paw),s=o.y<i;s&&!this._pawDown[a]&&this._inFront(o)&&($.position.copy(o).setY(.05),$.direction.copy(this.wolfVel).normalize().multiplyScalar(-.6).addScaledVector(gc,1).normalize(),$.radius=.12,$.speed=1.6,$.speedVariance=.6,$.spread=.7,$.size=.05,$.sizeVariance=.5,$.life=.7,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=r,this.motes.emit(Math.round(10*e.footDust*n.particleCount),$),$.speed=.3,$.size=.35,$.life=.6,$.spin=1,this.wisps.emit(Math.max(1,Math.round(e.footDust*n.particleCount)),$),$.radius=.05,$.speed=.05,$.spread=0,$.size=.25,$.life=.2,$.spin=2,this.glints.emit(1,$)),this._pawDown[a]=s}}_groundHit(e,t){let n=D.global,r=P.uTime.value;bc.copy(this.wolfPos).setY(.06);for(let e=0;e<Math.round(50*t*n.particleCount);e++){let e=Math.random()*mc;$.position.copy(bc),$.direction.set(Math.cos(e),.35,Math.sin(e)).normalize(),$.radius=.3,$.speed=3.5*t,$.speedVariance=.5,$.spread=.2,$.size=.06,$.sizeVariance=.5,$.life=.8,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=r,this.motes.emit(1,$)}this.ctx.decals.spawn(R.SHOCKWAVE,bc,{radius:2.2*t,life:.5,intensity:.6*t,width:.05,colorA:j(e.colorHot),colorB:j(e.colorRim)}),this.ctx.decals.spawn(R.DUSTRING,bc,{radius:1.8*t,life:1,intensity:.3,growth:.5,colorA:j(e.colorRim),colorB:j(e.colorNebula)}),this.ctx.shake.add(e.landShake*t*n.explosionIntensity*n.cameraShake,2.6,22)}_crossing(e,t,n){let r=D.global,i=P.uTime.value;e.flare=1.4,Sc.crossVectors(gc,e.normal).normalize();let a=Math.round(n.crossSparks*r.particleCount);for(let n=0;n<a;n++){let n=Math.random()*mc,r=Math.sqrt(Math.random())*e.radius*.9;$.position.copy(e.centre).addScaledVector(Sc,Math.cos(n)*r).addScaledVector(gc,Math.sin(n)*r),$.direction.copy(e.normal).multiplyScalar(t>0?1.2:.6).addScaledVector(Sc,Math.cos(n)*.8).addScaledVector(gc,Math.sin(n)*.8).addScaledVector(this._plan.s,.6).normalize(),$.radius=.05,$.speed=6+Math.random()*6,$.speedVariance=.3,$.spread=.25,$.size=.025+Math.random()*.025,$.sizeVariance=.3,$.life=.55,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=i,this.sparks.emit(1,$)}for(let t=0;t<Math.round(60*r.particleCount);t++){let t=Math.random()*mc,n=e.radius*(.9+Math.random()*.2);$.position.copy(e.centre).addScaledVector(Sc,Math.cos(t)*n).addScaledVector(gc,Math.sin(t)*n),$.direction.copy(e.normal).multiplyScalar(.5).addScaledVector(Sc,Math.cos(t)).addScaledVector(gc,Math.sin(t)).normalize(),$.radius=.05,$.speed=2.5,$.speedVariance=.5,$.spread=.3,$.size=.06,$.sizeVariance=.5,$.life=.9,$.lifeVariance=.4,$.spin=0,this.motes.emit(1,$)}$.position.copy(e.centre),$.radius=.2,$.speed=.4,$.spread=1,$.size=.5,$.sizeVariance=.5,$.life=.3,$.lifeVariance=.3,$.spin=3,this.glints.emit(Math.round(10*r.particleCount),$),this._ring(e.centre,e.radius*.6,.35),bc.copy(e.centre).setY(0),this.ctx.decals.spawn(R.SHOCKWAVE,bc,{radius:e.radius*2.6,life:.6,intensity:.7,width:.05,colorA:j(n.colorHot),colorB:j(n.colorRim)}),this.lightBoost=Math.max(this.lightBoost,n.riftLight*2*r.explosionIntensity),this.ctx.shake.add(n.riftShake*r.explosionIntensity*r.cameraShake,2.2,20)}_shed(e,t){let n=D.global,r=P.uTime.value,i=this.scaleK;wc.copy(this.wolfVel).normalize();let a=this._trail.tick(e,t.trailRate*n.particleCount);for(let e=0;e<a;e++){let e=(Math.random()-.55)*t.length*.9;$.position.copy(this.wolfPos).addScaledVector(wc,e),$.direction.copy(this.wolfVel).multiplyScalar(-.2).addScaledVector(gc,.3).normalize(),$.radius=.3*i,$.speed=.6,$.speedVariance=.6,$.spread=.8,$.size=.045,$.sizeVariance=.6,$.life=.9,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=r,this.hero.look&&this._inFront($.position)&&this.motes.emit(1,$)}let o=this._sparkle.tick(e,30*n.particleCount);for(let e=0;e<o;e++)$.position.copy(this.wolfPos).addScaledVector(wc,(Math.random()-.5)*t.length*.8),$.direction.set(0,1,0),$.radius=.35*i,$.speed=.1,$.spread=1,$.size=.22,$.sizeVariance=.5,$.life=.35,$.lifeVariance=.4,$.spin=2,this._inFront($.position)&&this.glints.emit(1,$);let s=this.hero.wolf;if(!s?.eyeL||!s.eyeR)return;let c=this._eyes.tick(e,t.eyeTrail*n.particleCount);for(let e=0;e<c;e++)(e%2?s.eyeL:s.eyeR).getWorldPosition(this._eye),this._inFront(this._eye)&&($.position.copy(this._eye),$.direction.copy(this.wolfVel).negate().normalize(),$.radius=.01,$.speed=1.5,$.speedVariance=.3,$.spread=.05,$.size=.035,$.sizeVariance=.2,$.life=.32,$.lifeVariance=.2,$.spin=0,$.tint=null,$.time=r,this.sparks.emit(1,$))}_inFront(e){for(let t of this.rifts)if(e.dot(t.normal)<t.plane.w)return!1;return!0}_victimFrame(e,t,n){let r=this._plan,i=this.victim;if(!i||this.victimDone)return;if(n>=r.tLift&&!this.flags.lift){if(this.flags.lift=!0,!i.alive){this.victim=null;return}i.kill(this.direction.x,this.direction.z,t.lift),i.bodyPoint(this.hips0)||this.hips0.copy(i.position).setY(1),this._liftFx(t)}if(!this.flags.lift)return;if(!this.held&&n<r.tBite){let e=Math.max(.05,r.tBite-r.tLift),a=n-r.tLift,o=-D.dummies.ragdoll.gravity,s=this.hips0.y,c=(r.bite.y-s+.5*o*e*e)/e,l=k(0,1,a/e);bc.set(this.hips0.x+(r.bite.x-this.hips0.x)*l,s+c*a-.5*o*a*a,this.hips0.z+(r.bite.z-this.hips0.z)*l),i.pin(`Hips`,bc,t.hangGrip);return}if(!this.flags.bite){if(this.flags.bite=!0,i.state===`gone`||i.state===`frozen`){this.victim=null;return}i.unpin(`Hips`),this.held=!0,this._biteFx(t)}let a=O((n-r.tBite)/Math.max(.01,t.biteSnap)),o=t.grabJoint||`Spine`;if(i.pin(o,this.socket,.2+.8*a)||i.pin(`Hips`,this.socket,.2+.8*a),i.hold(),o!==`Hips`&&t.carryGrip>0){let e=this.scaleK;Cc.set(0,1,0).applyQuaternion(this.hero.root.quaternion),wc.set(0,0,1).applyQuaternion(this.hero.root.quaternion),bc.copy(this.socket).addScaledVector(Cc,-t.carryDrop*e).addScaledVector(wc,-.12*e),i.pin(`Hips`,bc,t.carryGrip*a)}let s=this._stain;s.color=t.colorPrey,s.rimColor=t.colorRim,s.rimEmissive=t.preyRim,s.edgeColor=t.colorHot,s.edgeEmissive=t.preyEdge,i.corrode(O((n-r.tBite)/Math.max(.1,t.stainTime)),s);let c=this._seamLook;if(c.color=t.colorHot,c.glow=t.preySeam,c.width=t.seamWidth,i.clip(null,this.rifts[1].normal,this.rifts[1].centre,c),i.bodyPoint(bc)){let e=this.rifts[1].plane.w-bc.dot(this.rifts[1].normal);e>0&&i.consume(O(e/Math.max(.1,t.consumeDepth)))}n>r.tEnd+.15&&(i.consume(1),i.unpin(),this.victimDone=!0,this.held=!1,this.victim=null)}_liftFx(e){let t=D.global,n=this._plan,r=P.uTime.value;for(let i=0;i<Math.round(80*t.particleCount);i++){let t=Math.random()*mc,i=Math.random()*e.columnRadius;$.position.set(n.T.x+Math.cos(t)*i,.1+Math.random()*.4,n.T.z+Math.sin(t)*i),$.direction.set(0,1,0),$.radius=.05,$.speed=4+Math.random()*6,$.speedVariance=.3,$.spread=.08,$.size=.05,$.sizeVariance=.5,$.life=.7,$.lifeVariance=.4,$.spin=0,$.tint=j(e.colorGold),$.time=r,this.motes.emit(1,$)}$.tint=null,bc.copy(n.T).setY(0),this.ctx.decals.spawn(R.SHOCKWAVE,bc,{radius:e.sigilRadius*1.5,life:.6,intensity:.8,width:.04,colorA:j(e.colorHot),colorB:j(e.colorGold)}),this.lightBoost=Math.max(this.lightBoost,e.riftLight*t.explosionIntensity),this.ctx.shake.add(e.liftShake*t.explosionIntensity*t.cameraShake,2.4,22)}_biteFx(e){let t=D.global,n=P.uTime.value;$.position.copy(this.socket),$.direction.copy(this.wolfVel).normalize(),$.radius=.2,$.speed=9,$.speedVariance=.5,$.spread=1,$.size=.035,$.sizeVariance=.5,$.life=.5,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=n,this.sparks.emit(Math.round(e.biteSparks*t.particleCount),$),$.speed=3,$.size=.07,$.life=1,this.motes.emit(Math.round(e.biteSparks*.6*t.particleCount),$),$.radius=0,$.speed=0,$.spread=0,$.size=3.2,$.sizeVariance=.1,$.life=.18,$.lifeVariance=0,$.spin=2,this.glints.emit(1,$),this._ring(this.socket,.5,.25),this._ring(this.socket,.9,.4),bc.copy(this.socket).setY(0),this.ctx.decals.spawn(R.SHOCKWAVE,bc,{radius:3.4,life:.55,intensity:.7,width:.05,colorA:j(e.colorHot),colorB:j(e.colorRim)}),this.lightBoost=Math.max(this.lightBoost,e.biteLight*t.explosionIntensity),this.ctx.shake.add(e.biteShake*t.explosionIntensity*t.cameraShake,3.2,26),e.biteFlash>0&&this.ctx.flash.trigger(j(e.colorRim),e.biteFlash*t.explosionIntensity)}_ambient(e,t){let n=D.global,r=P.uTime.value;for(let t of this.rifts){if(t.open<.3)continue;Sc.crossVectors(gc,t.normal).normalize();let i=this._riftDust.tick(e,26*t.open*n.particleCount);for(let e=0;e<i;e++){let e=Math.random()*mc,n=t.radius*(1.5+Math.random()*.8);$.position.copy(t.centre).addScaledVector(Sc,Math.cos(e)*n).addScaledVector(gc,Math.sin(e)*n).addScaledVector(t.normal,.2+Math.random()*.6),$.direction.copy(t.centre).sub($.position).normalize().addScaledVector(Sc,-Math.sin(e)*.6).addScaledVector(gc,Math.cos(e)*.6).normalize(),$.radius=.05,$.speed=n/.9,$.speedVariance=.2,$.spread=.05,$.size=.04,$.sizeVariance=.5,$.life=.8,$.lifeVariance=.2,$.spin=0,$.tint=null,$.time=r,this.motes.emit(1,$)}let a=this._riftWisps.tick(e,7*t.open*n.particleCount);for(let e=0;e<a;e++){let e=Math.random()*mc,n=t.radius*1.02;$.position.copy(t.centre).addScaledVector(Sc,Math.cos(e)*n).addScaledVector(gc,Math.sin(e)*n),$.direction.set(Math.cos(e),Math.sin(e),0),$.direction.copy(Sc).multiplyScalar(Math.cos(e)).addScaledVector(gc,Math.sin(e)).addScaledVector(t.normal,.4).normalize(),$.radius=.1,$.speed=.5,$.speedVariance=.5,$.spread=.3,$.size=.5,$.sizeVariance=.4,$.life=1.1,$.lifeVariance=.3,$.spin=1,this.wisps.emit(1,$)}}}_lights(e,t){for(let n of this.rifts)n.light&&(bc.copy(n.centre).addScaledVector(n.normal,.6),this.ctx.lights.set(n.light,bc,j(t.colorRim),t.riftLight*Math.min(1,n.open)*(1+n.flare*2)*n.fade,t.riftLightRadius,e))}_dress(e){let t=D.global;{let n=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorHot),j(e.colorRim),j(e.colorNebula)),n.uGravity.value.set(0,-3,0),n.uDrag.value=1.6,n.uTurbulence.value=.15,n.uStretch.value=.06,n.uEndSize.value=.4,n.uFadeOut.value=.5,n.uGlow.value=1.6*t.glow,n.uOpacity.value=.9}{let n=this.motes.uniforms;this.motes.setGradient(j(e.colorHot),j(e.colorRim),j(e.colorNebula),j(e.colorNebulaHot)),n.uGravity.value.set(0,.2,0),n.uDrag.value=1.4,n.uTurbulence.value=.8*t.turbulence,n.uTurbFrequency.value=1.2,n.uEndSize.value=.3,n.uFadeIn.value=.05,n.uFadeOut.value=.5,n.uGlow.value=1.5*t.glow,n.uOpacity.value=.85}{let n=this.wisps.uniforms;this.wisps.setGradient(j(e.colorRim),j(e.colorNebula),j(e.colorNebula),j(e.colorVoid)),n.uGravity.value.set(0,.15,0),n.uDrag.value=1.8,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.8,n.uEndSize.value=2.2,n.uFadeIn.value=.15,n.uFadeOut.value=.5,n.uGlow.value=.7*t.glow,n.uOpacity.value=.18}{let n=this.rings.uniforms;this.rings.setGradient(j(`#ffffff`),j(e.colorHot),j(e.colorRim),j(e.colorNebula)),n.uGravity.value.set(0,0,0),n.uDrag.value=0,n.uTurbulence.value=0,n.uEndSize.value=4,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.85,n.uGlow.value=1.2*t.glow,n.uOpacity.value=.55}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorHot),j(e.colorRim),j(e.colorRim)),n.uGravity.value.set(0,0,0),n.uDrag.value=1,n.uTurbulence.value=0,n.uEndSize.value=.5,n.uSizeIn.value=.001,n.uFadeIn.value=0,n.uFadeOut.value=.5,n.uGlow.value=2.4*t.glow,n.uOpacity.value=1}}}},jc=4,Mc=class{constructor(e){this.ctx=e,this.active=[],this.selected=Ee[0],this.pools=new Map;for(let[e,t]of Object.entries(Ac))this.pools.set(e,new Ye(()=>{let e=new t(this.ctx);return this.ctx.scene.add(e.group),e.group.visible=!1,e}))}select(e){Ac[e]&&(this.selected=e)}get elements(){return Ee.filter(e=>Ac[e])}prewarm(e){let t=this.pools.get(e);if(!t)return null;let n=t.acquire();return t.release(n),n}cast(e,t,n,r=this.selected){if(!Ac[r])return null;if(this.active.length>=jc){let e=this.active.shift();e.destroy(),this.pools.get(e.element).release(e)}let i=this.pools.get(r).acquire();return i.spawn(e,t,n),this.active.push(i),i}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.update(e),n.isFinished&&(this.active.splice(t,1),n.destroy(),this.pools.get(n.element).release(n))}}lateUpdate(e){for(let t of this.active)t.lateUpdate?.(e)}clear(){for(let e of this.active)e.destroy(),this.pools.get(e.element).release(e);this.active.length=0}get focus(){for(let e=this.active.length-1;e>=0;e--)if(this.active[e].isActive)return this.active[e];return null}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.dispose());this.pools.clear()}},Nc=class{constructor(){this._listeners=new Map}on(e,t){return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this._listeners.get(e)?.delete(t)}emit(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)e(...t)}clear(){this._listeners.clear()}},Pc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Fc=`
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
  ${He}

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
`,Ic=class{constructor(){this.geometry=new w(1,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5),this.material=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uQuadLength:{value:10},uQuadWidth:{value:6},uQuadBack:{value:1},uLength:{value:8},uStart:{value:.9},uShaftWidth:{value:.42},uHeadLength:{value:2.6},uHeadWidth:{value:1.35},uRound:{value:.12},uEdge:{value:.09},uEdgeGlow:{value:2.6},uSoftness:{value:.06},uFill:{value:.3},uFillFalloff:{value:1.1},uStripes:{value:.55},uStripeSharp:{value:.62},uStripeDepth:{value:.55},uScrollSpeed:{value:2.4},uPulse:{value:.28},uPulseSpeed:{value:2.2},uNoise:{value:.45},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.35},uCrystals:{value:.55},uCrystalScale:{value:2.4},uBaseRing:{value:.62},uBaseRingWidth:{value:.06},uTipGlyph:{value:.9},uTipGlyphSize:{value:1.15},uTipSpin:{value:.45},uRangeArc:{value:.55},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.98,1)},uColorEdge:{value:new _(.24,.7,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:Pc,fragmentShader:Fc}),this.mesh=new l(this.geometry,this.material),this.mesh.name=`AimIndicator`,this.mesh.layers.set(M.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=D.aim,o=this.material.uniforms,s=Math.max(a.baseRing,.2)+.4,c=n+Math.max(a.tipGlyphSize,.3)+.5,l=Math.max(a.headWidth,a.shaftWidth,a.baseRing,a.tipGlyphSize)+a.edge+a.round+.5,u=s+c,d=l*2;o.uQuadLength.value=u,o.uQuadWidth.value=d,o.uQuadBack.value=s,o.uLength.value=n,o.uStart.value=a.startOffset,o.uShaftWidth.value=a.shaftWidth,o.uHeadLength.value=a.headLength,o.uHeadWidth.value=a.headWidth,o.uRound.value=a.round,o.uEdge.value=a.edge,o.uEdgeGlow.value=a.edgeGlow,o.uSoftness.value=a.softness,o.uFill.value=a.fill,o.uFillFalloff.value=a.fillFalloff,o.uStripes.value=a.stripes,o.uStripeSharp.value=a.stripeSharp,o.uStripeDepth.value=a.stripeDepth,o.uScrollSpeed.value=a.scrollSpeed,o.uPulse.value=a.pulse,o.uPulseSpeed.value=a.pulseSpeed,o.uNoise.value=a.noise,o.uNoiseScale.value=a.noiseScale,o.uNoiseSpeed.value=a.noiseSpeed,o.uCrystals.value=a.crystals,o.uCrystalScale.value=a.crystalScale,o.uBaseRing.value=a.baseRing,o.uBaseRingWidth.value=a.baseRingWidth,o.uTipGlyph.value=a.tipGlyph,o.uTipGlyphSize.value=a.tipGlyphSize,o.uTipSpin.value=a.tipSpin,o.uRangeArc.value=a.rangeArc,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*D.global.opacity,o.uColorCore.value.copy(j(a.colorCore)),o.uColorEdge.value.copy(j(a.colorEdge)),o.uColorInvalid.value.copy(j(a.colorInvalid)),this.mesh.position.set(e.x-Math.sin(t)*s,a.height,e.z-Math.cos(t)*s),this.mesh.rotation.set(0,t,0),this.mesh.scale.set(d,1,u)}setVisible(e){this.mesh.visible=e}dispose(){this.geometry.dispose(),this.material.dispose()}};Math.PI*2;function Lc(e=72,t=24){let n=Math.max(2,Math.round(e)),r=Math.max(1,Math.round(t)),i=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=e/(n-1),r=e*6;i[r+0]=t,i[r+1]=-1,i[r+3]=t,i[r+4]=1}let a=new Uint16Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2,n=e*6;a[n+0]=t,a[n+1]=t+1,a[n+2]=t+2,a[n+3]=t+1,a[n+4]=t+3,a[n+5]=t+2}let o=new Float32Array(r);for(let e=0;e<r;e++)o[e]=e;let s=new pe;return s.setAttribute(`position`,new S(i,3)),s.setAttribute(`aStrand`,new C(o,1)),s.setIndex(new S(a,1)),s.instanceCount=r,s.boundingSphere=new f(new v,1e4),s}var Rc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zc=`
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
  ${He}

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
`,Bc=`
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
`,Vc=`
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
`,Hc=class{constructor(){this.group=new T,this.group.name=`ZoneIndicator`,this.group.matrixAutoUpdate=!1,this.discGeometry=new w(1,1,1,1).rotateX(-Math.PI/2),this.discMaterial=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.34},uBias:{value:.35},uBoundaryGlow:{value:2.4},uLiner:{value:.05},uSoftness:{value:.05},uFill:{value:.18},uFillFalloff:{value:1.5},uRings:{value:2},uRingWidth:{value:.05},uRingSpeed:{value:.35},uCrawl:{value:.6},uCrawlScale:{value:1.3},uCrawlSpeed:{value:.45},uNoise:{value:.4},uNoiseScale:{value:1.2},uTicks:{value:24},uTickLength:{value:.42},uTickWidth:{value:.2},uTickSpin:{value:.06},uSweep:{value:.55},uSweepSpeed:{value:.4},uCore:{value:.85},uCoreSize:{value:.4},uCrosshair:{value:.5},uCrosshairLength:{value:1.1},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.97,1)},uColorEdge:{value:new _(.49,.42,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:Rc,fragmentShader:zc}),this.disc=new l(this.discGeometry,this.discMaterial),this.disc.name=`ZoneFootprint`,this.disc.layers.set(M.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.reachGeometry=Lc(D.zone.reachSegments+1,1),this.reachMaterial=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:F({uCentre:{value:new v},uRadius:{value:20},uWidth:{value:.05},uSpin:{value:.03},uDashes:{value:64},uDashGap:{value:.42},uLead:{value:0},uLeadStrength:{value:.9},uIntensity:{value:.7},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.97,1)},uColorEdge:{value:new _(.49,.42,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:Bc,fragmentShader:Vc}),this.reach=new l(this.reachGeometry,this.reachMaterial),this.reach.name=`ZoneReachRing`,this.reach.layers.set(M.VFX),this.reach.renderOrder=5,this.reach.frustumCulled=!1,this.group.add(this.disc,this.reach),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o){let s=D.zone,c=s.opacity*D.global.opacity,l=+!o,u=O(a),d=Math.sin(Math.PI*u**1.7),f=r*A.outCubic(u)*(1+(s.snap-1)*d),p=(r*Math.max(1,s.snap)+s.boundary+.6)*2,m=this.discMaterial.uniforms;m.uQuadSize.value=p,m.uRadius.value=Math.max(.05,f),m.uBoundary.value=s.boundary,m.uBias.value=s.boundaryBias,m.uBoundaryGlow.value=s.boundaryGlow,m.uLiner.value=s.liner,m.uSoftness.value=s.softness,m.uFill.value=s.fill,m.uFillFalloff.value=s.fillFalloff,m.uRings.value=s.rings,m.uRingWidth.value=s.ringWidth,m.uRingSpeed.value=s.ringSpeed,m.uCrawl.value=s.crawl,m.uCrawlScale.value=s.crawlScale,m.uCrawlSpeed.value=s.crawlSpeed,m.uNoise.value=s.noise,m.uNoiseScale.value=s.noiseScale,m.uTicks.value=Math.max(0,Math.round(s.ticks)),m.uTickLength.value=s.tickLength,m.uTickWidth.value=s.tickWidth,m.uTickSpin.value=s.tickSpin,m.uSweep.value=s.sweep,m.uSweepSpeed.value=s.sweepSpeed,m.uCore.value=s.core,m.uCoreSize.value=s.coreSize,m.uCrosshair.value=s.crosshair,m.uCrosshairLength.value=s.crosshairLength,m.uPulse.value=s.pulse,m.uPulseSpeed.value=s.pulseSpeed,m.uReveal.value=u,m.uInvalid.value=l,m.uOpacity.value=c,m.uColorCore.value.copy(j(s.colorCore)),m.uColorEdge.value.copy(j(s.colorEdge)),m.uColorInvalid.value.copy(j(s.colorInvalid)),this.disc.position.set(e.x+Math.sin(t)*n,s.height,e.z+Math.cos(t)*n),this.disc.rotation.set(0,t,0),this.disc.scale.set(p,1,p);let h=this.reachMaterial.uniforms;h.uCentre.value.set(e.x,s.height,e.z),h.uRadius.value=Math.max(.2,i),h.uWidth.value=s.reachWidth,h.uSpin.value=s.reachSpin,h.uDashes.value=Math.max(0,Math.round(s.reachDashes)),h.uDashGap.value=s.reachDashGap,h.uLead.value=(t/(Math.PI*2)%1+1)%1,h.uLeadStrength.value=s.reachLead,h.uIntensity.value=s.reach,h.uReveal.value=u,h.uInvalid.value=l,h.uOpacity.value=c,h.uColorCore.value.copy(j(s.colorCore)),h.uColorEdge.value.copy(j(s.colorEdge)),h.uColorInvalid.value.copy(j(s.colorInvalid)),this.reach.visible=s.reach>.001}setVisible(e){this.group.visible=e}dispose(){this.discGeometry.dispose(),this.discMaterial.dispose(),this.reachGeometry.dispose(),this.reachMaterial.dispose()}},Uc=new ce(new v(0,1,0),0),Wc=class extends Nc{constructor(e){super(),this.camera=e,this.raycaster=new ae,this.raycaster.far=500,this.indicator=new Ic,this.zone=new Hc,this.group=new T,this.group.name=`AimIndicators`,this.group.add(this.indicator.object3D,this.zone.object3D),this.element=Ee[0],this.armed=!1,this.reveal=0,this.origin=new v,this.direction=new v(0,0,1),this.distance=0,this.yaw=0,this.valid=!0,this.targets=null,this.target=null,this.lock=0,this._found=[],this._pointer=new ne,this._hasPointer=!1,this._hit=new v,this._flat=new v}get object3D(){return this.group}get config(){return D[this.element]??D[Ee[0]]}get shape(){return ke(this.element)}get zoneRadius(){return Math.max(.05,this.config.zoneRadius??1)}setElement(e){D[e]&&(this.element=e)}get isArmed(){return this.armed}get facing(){return this.yaw}setOrigin(e){this.origin.set(e.x,0,e.z)}arm(){this.armed||(this.armed=!0,this.emit(`arm`))}cancel(){this.armed&&(this.armed=!1,this.emit(`cancel`))}toggle(){this.armed?this.cancel():this.arm()}get pointer(){return this._hasPointer?this._pointer:null}point(e){this._pointer.copy(e),this._hasPointer=!0}confirm(){return this.armed?this.valid?(this.armed=!1,this.emit(`cast`,this.origin,this.direction,this.distance),!0):(this.emit(`reject`),!1):!1}_resolve(){let e=this.config;if(this._hasPointer&&(this.raycaster.setFromCamera(this._pointer,this.camera),this.raycaster.ray.intersectPlane(Uc,this._hit))){this._flat.copy(this._hit).sub(this.origin),this._flat.y=0;let t=this._snap(e);if(t&&this._flat.set(t.position.x-this.origin.x,0,t.position.z-this.origin.z),this._flat.lengthSq()>1e-6){let t=this._flat.length();this.direction.copy(this._flat).multiplyScalar(1/t),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.valid=t>=e.minRange,this.distance=o.clamp(t,Math.max(.2,e.minRange),Math.max(.4,e.range));return}}this.valid=!1,this.distance=o.clamp(this.distance,Math.max(.2,e.minRange),Math.max(.4,e.range))}_snap(e){if(!this.targets||!Oe(this.element))return this.target=null,null;let t=this.targets.findTargets(this._hit.x,this._hit.z,Math.max(0,e.snapRadius??0),this._found),n=null,r=Math.max(.4,e.range)+.25;for(let e of t){let t=e.position.x-this.origin.x,i=e.position.z-this.origin.z;if(t*t+i*i<=r*r){n=e;break}}return n!==this.target&&(this.lock=0),this.target=n,n}update(e){this._resolve(),this.armed||(this.target=null),this.lock=this.target?Math.min(1,this.lock+e/.22):0;let t=this.shape===Te.ZONE,n=Math.max(.01,t?D.zone.reveal:D.aim.reveal),r=+!!this.armed,i=e/n;this.reveal=o.clamp(this.reveal+o.clamp(r-this.reveal,-i,i),0,1);let a=this.reveal>.001;this.indicator.setVisible(a&&!t),this.zone.setVisible(a&&t),a&&(t?this.zone.update(this.origin,this.yaw,this.distance,this.zoneRadius,this.config.range,this.reveal,this.valid):this.indicator.update(this.origin,this.yaw,this.distance,this.reveal,this.valid))}dispose(){this.indicator.dispose(),this.zone.dispose(),this.clear()}},Gc=e=>`<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true" fill="none"
     stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Kc=Gc(`
  <ellipse cx="17" cy="82" rx="12" ry="4.5"/>
  <ellipse cx="83" cy="82" rx="12" ry="4.5"/>
  <path d="M17 77C22 52 34 40 44 36M60 36C70 40 78 52 83 77" stroke-dasharray="4 5"/>
  <path d="M28 40C38 30 56 28 72 34C66 38 58 41 48 42C40 43 33 42 28 40Z"/>
  <path d="M49 30L54 20L58 31"/>
  <path d="M28 40L20 32M28 40L21 47"/>
  <path d="M64 37L74 40L66 42"/>
  <path d="M43 90L50 62L57 90"/>
  <path d="M38 90L42 78M62 90L58 78"/>
`),qc=Gc(`
  <circle cx="13" cy="13" r="8"/>
  <circle cx="13" cy="13" r="3.5"/>
  <circle cx="87" cy="13" r="8"/>
  <circle cx="87" cy="13" r="3.5"/>
  <circle cx="13" cy="87" r="8"/>
  <circle cx="13" cy="87" r="3.5"/>
  <circle cx="87" cy="87" r="8"/>
  <circle cx="87" cy="87" r="3.5"/>
  <path d="M19 19L34 34M81 19L66 34M19 81L36 64M81 81L64 64" stroke-dasharray="5 3.4"/>
  <circle cx="50" cy="36" r="6"/>
  <path d="M50 43V60"/>
  <path d="M46 46L39 39M54 46L61 39"/>
  <path d="M47 63L41 69M53 63L59 69"/>
`),Jc=Gc(`
  <path d="M18 74A36 12 0 0 0 82 74"/>
  <path d="M82 74A36 12 0 0 0 18 74" stroke-dasharray="4 6"/>
  <path d="M30 84L28 78M44 87L44 80M58 87L59 80M72 83L75 77" stroke-width="3"/>
  <path d="M50 22V48C50 54 54 58 60 58"/>
  <path d="M50 30C42 22 30 18 14 18C20 24 22 28 22 33C28 30 32 31 35 36C38 33 42 34 45 38"/>
  <path d="M50 30C58 22 70 18 86 18C80 24 78 28 78 33C72 30 68 31 65 36C62 33 58 34 55 38"/>
  <path d="M47 18L50 14L53 18"/>
  <path d="M53 22C62 34 74 48 82 70" stroke-dasharray="3 4" stroke-width="3"/>
`),Yc=Gc(`
  <circle cx="44" cy="38" r="24"/>
  <ellipse cx="44" cy="38" rx="24" ry="9" transform="rotate(-25 44 38)"/>
  <ellipse cx="44" cy="38" rx="9" ry="24" transform="rotate(-25 44 38)"/>
  <path d="M44 31L46 36L51 38L46 40L44 45L42 40L37 38L42 36Z"/>
  <path d="M54 50L62 62L56 66L68 80L64 84L80 94" stroke-width="3.6"/>
  <path d="M62 72L54 80" stroke-width="2.6"/>
  <path d="M14 94H88" stroke-dasharray="4 5"/>
`),Xc=Gc(`
  <circle cx="50" cy="52" r="36" stroke-width="2.6"/>
  <circle cx="50.0" cy="16.0" r="7"/>
  <circle cx="81.2" cy="34.0" r="7"/>
  <circle cx="81.2" cy="70.0" r="7"/>
  <circle cx="50.0" cy="88.0" r="7"/>
  <circle cx="18.8" cy="70.0" r="7"/>
  <circle cx="18.8" cy="34.0" r="7"/>
  <path d="M50 34L58 46L55 66L50 72L45 66L42 46Z"/>
  <path d="M50 34V72" stroke-width="2.4"/>
  <path d="M26 46L33 52L26 58M74 46L67 52L74 58" stroke-width="3"/>
`),Zc=Gc(`
  <path d="M14 70L50 60L86 70L50 82Z"/>
  <path d="M14 70V78L50 90L86 78V70" stroke-width="3.4"/>
  <ellipse cx="50" cy="71" rx="10" ry="3.6" stroke-width="3"/>
  <path d="M44 68L36 34M56 68L64 34" stroke-width="2.6" stroke-dasharray="3 4"/>
  <circle cx="50" cy="28" r="7"/>
  <ellipse cx="50" cy="28" rx="34" ry="10" transform="rotate(-18 50 28)" stroke-width="2.8"/>
  <circle cx="81" cy="18" r="4" fill="currentColor" stroke="none"/>
  <path d="M22 12V18M19 15H25" stroke-width="2.6"/>
`),Qc=Gc(`
  <path d="M18 92C14 62 18 30 44 16C58 9 72 14 76 30"/>
  <path d="M82 92C86 62 82 30 56 16C42 9 28 14 24 30"/>
  <path d="M32 66A20 20 0 0 1 34 40" stroke-width="6"/>
  <path d="M40 34A20 20 0 0 1 60 34" stroke-width="6"/>
  <path d="M66 40A20 20 0 0 1 68 66" stroke-width="6"/>
  <rect x="44" y="46" width="12" height="12" rx="1.5" transform="rotate(12 50 52)"/>
  <path d="M76 30C84 26 90 32 86 38C83 42 78 38 81 35" stroke-width="3"/>
  <path d="M10 92H90" stroke-width="3"/>
`),$c=Gc(`
  <circle cx="20" cy="50" r="12" stroke-width="3"/>
  <path d="M32 50H70" stroke-width="6"/>
  <path d="M32 43L68 47M32 57L68 53" stroke-width="2.4"/>
  <path d="M24 32C40 40 46 62 58 60C66 59 66 44 74 42" stroke-width="2.6"/>
  <circle cx="78" cy="50" r="7"/>
  <path d="M78 34V28M78 66V72M90 50H96M88 38L92 34M88 62L92 66M68 38L64 34M68 62L64 66" stroke-width="3"/>
`),el={wolf:Gc(`
  <ellipse cx="11" cy="52" rx="6" ry="19"/>
  <ellipse cx="89" cy="52" rx="6" ry="19"/>
  <path d="M17 52C21 57 25 59 31 59" stroke-dasharray="4 4"/>
  <path d="M31 59L37 41L40 27L48 38L55 28L59 41L79 46L82 49L66 52L60 55L77 61L73 64L56 67Z"/>
  <circle cx="60" cy="45" r="1.6"/>
  <path d="M50 76L52.5 84L60 86L52.5 88L50 96L47.5 88L40 86L47.5 84Z" stroke-width="3"/>
`),lance:$c,reliquary:Qc,tome:Zc,amethyst:Xc,gyro:Yc,dragon:Jc,chains:qc,shark:Kc},tl=`frost-sandbox.presets.v1`,nl=`frost-sandbox.lastPreset`,rl=class{constructor(){this.presets=this._read()}_read(){try{let e=localStorage.getItem(tl);return e?JSON.parse(e):{}}catch(e){return console.warn(`[PresetManager] could not read presets`,e),{}}}_write(){try{localStorage.setItem(tl,JSON.stringify(this.presets))}catch(e){console.warn(`[PresetManager] could not persist presets`,e)}}get names(){return Object.keys(this.presets).sort()}has(e){return Object.prototype.hasOwnProperty.call(this.presets,e)}save(e){return e?(this.presets[e]=Pe(),this._write(),localStorage.setItem(nl,e),!0):!1}load(e){let t=this.presets[e];return t?(Me(t),localStorage.setItem(nl,e),!0):!1}duplicate(e){if(!this.has(e))return null;let t=`${e} copy`,n=2;for(;this.has(t);)t=`${e} copy ${n++}`;return this.presets[t]=structuredClone(this.presets[e]),this._write(),t}remove(e){return this.has(e)?(delete this.presets[e],this._write(),!0):!1}reset(){Me(structuredClone(je))}exportJSON(e=null){let t=e&&this.has(e)?this.presets[e]:Pe(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${(e??`frost-settings`).replace(/\s+/g,`-`).toLowerCase()}.json`,i.click(),URL.revokeObjectURL(r)}exportAll(){let e=new Blob([JSON.stringify(this.presets,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`frost-presets.json`,n.click(),URL.revokeObjectURL(t)}importFromFile(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`application/json,.json`,t.onchange=async()=>{let n=t.files?.[0];if(!n)return e({imported:[],applied:!1});try{let t=JSON.parse(await n.text());if(t&&t.global&&t.aim)Me(t),e({imported:[],applied:!0});else{let n=[];for(let[e,r]of Object.entries(t))r&&typeof r==`object`&&(this.presets[e]=r,n.push(e));this._write(),e({imported:n,applied:!1})}}catch(t){console.error(`[PresetManager] import failed`,t),e({imported:[],applied:!1})}},t.click()})}get current(){return D}},il=class e{constructor(e={}){this.hooks=e,this.presets=new rl,this.gui=new ve({title:`VFX Editor`,width:330}),this.gui.domElement.style.setProperty(`--title-height`,`30px`),this._presetState={name:`My preset`,selected:this.presets.names[0]??``},this._buildPresets(),this._buildGlobal(),this._buildAim(),this._buildZone(),this._buildShark(),this._buildWolf(),this._buildChains(),this._buildDragon(),this._buildGyro(),this._buildAmethyst(),this._buildTome(),this._buildReliquary(),this._buildLance(),this._buildEnvironment(),this._buildHall(),this._buildPost(),this._buildCamera(),this._buildCharacter(),this._buildDummies(),this.gui.foldersRecursive().forEach(e=>e.close())}static range(e,t,n,r,i,a,o){return e.add(t,n,r,i,a).name(o??n)}static castAnimation(e,t){return e.add(t,`castAnim`,we).name(`cast animation`)}static gradient(e,t,n,r){let i=e.addFolder(r);return i.addColor(t,`${n}A`).name(`birth`),i.addColor(t,`${n}B`).name(`early`),i.addColor(t,`${n}C`).name(`late`),i.addColor(t,`${n}D`).name(`death`),i}refresh(){this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}toggle(){this.setHidden(!this._hidden)}get hidden(){return this._hidden}setHidden(e){this._hidden=e,this.gui.show(!e)}_buildPresets(){let e=this.gui.addFolder(`Presets`),t=this._presetState,n=e.add(t,`selected`,this.presets.names.length?this.presets.names:[``]).name(`preset`),r=()=>{let e=this.presets.names;n=n.options(e.length?e:[``]).name(`preset`),n.setValue(e.includes(t.selected)?t.selected:e[0]??``)};e.add(t,`name`).name(`name`),e.add({save:()=>{this.presets.save(t.name),t.selected=t.name,r(),this.hooks.onToast?.(`Saved preset "${t.name}"`)}},`save`).name(`Save preset`),e.add({load:()=>{this.presets.load(t.selected)&&(this.refresh(),this.hooks.onToast?.(`Loaded "${t.selected}"`))}},`load`).name(`Load preset`),e.add({duplicate:()=>{let e=this.presets.duplicate(t.selected);e&&(t.selected=e,r(),this.hooks.onToast?.(`Duplicated to "${e}"`))}},`duplicate`).name(`Duplicate`),e.add({remove:()=>{this.presets.remove(t.selected)&&(r(),this.hooks.onToast?.(`Preset deleted`))}},`remove`).name(`Delete`),e.add({exportOne:()=>this.presets.exportJSON()},`exportOne`).name(`Export current (JSON)`),e.add({exportAll:()=>this.presets.exportAll()},`exportAll`).name(`Export all presets`),e.add({import:async()=>{let e=await this.presets.importFromFile();r(),this.refresh(),this.hooks.onToast?.(e.applied?`Settings imported`:e.imported.length?`Imported ${e.imported.length} preset(s)`:`Nothing imported`)}},`import`).name(`Import JSON…`),e.add({reset:()=>{this.presets.reset(),this.refresh(),this.hooks.onToast?.(`Reset to defaults`)}},`reset`).name(`Reset to defaults`),this.presetFolder=e}_buildGlobal(){let t=this.gui.addFolder(`Global`),n=D.global,r=e.range;r(t,n,`timeScale`,.02,2,.01,`time scale`),r(t,n,`speed`,.1,4,.01,`cast speed`),r(t,n,`lifetime`,.1,4,.01,`lifetime`),r(t,n,`glow`,0,5,.01,`glow intensity`),r(t,n,`shaderIntensity`,0,2,.01,`shader intensity`),r(t,n,`opacity`,0,2,.01,`opacity`),r(t,n,`noiseFrequency`,.1,4,.01,`noise frequency`),r(t,n,`noiseSpeed`,0,4,.01,`noise speed`),r(t,n,`turbulence`,0,4,.01,`turbulence`),r(t,n,`randomness`,0,2,.01,`randomness`),r(t,n,`fresnel`,0,3,.01,`fresnel strength`),r(t,n,`distortion`,0,3,.01,`heat distortion`);let i=t.addFolder(`Particles`);r(i,n,`particleCount`,0,3,.01,`count`),r(i,n,`particleLifetime`,.1,3,.01,`lifetime`),r(i,n,`particleSpeed`,.1,3,.01,`speed`),r(i,n,`particleSize`,.1,3,.01,`size`),r(i,n,`emissionRate`,0,3,.01,`emission rate`);let a=t.addFolder(`Lighting & impact`);r(a,n,`lightIntensity`,0,4,.01,`light intensity`),r(a,n,`lightRadius`,.1,4,.01,`light radius`),r(a,n,`explosionIntensity`,0,3,.01,`impact intensity`),r(a,n,`cameraShake`,0,3,.01,`camera shake`),r(a,n,`animationSpeed`,0,3,.01,`animation speed`),this.globalFolder=t}_buildAim(){let t=this.gui.addFolder(`➤  Aim indicator`),n=D.aim,r=e.range,i=t.addFolder(`Silhouette (metres)`);r(i,n,`shaftWidth`,.05,2,.01,`shaft half-width`),r(i,n,`headLength`,.2,8,.05,`head length`),r(i,n,`headWidth`,.1,5,.01,`head half-width`),r(i,n,`round`,0,.6,.01,`corner rounding`),r(i,n,`startOffset`,0,5,.05,`gap at the caster`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`Rendering`);r(a,n,`edge`,.01,.5,.005,`outline thickness`),r(a,n,`edgeGlow`,0,8,.05,`outline glow`),r(a,n,`softness`,.005,.5,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,4,.05,`fill falloff`),r(a,n,`opacity`,0,2,.01,`opacity`),a.addColor(n,`colorCore`).name(`core colour`),a.addColor(n,`colorEdge`).name(`edge colour`),a.addColor(n,`colorInvalid`).name(`too-close colour`);let o=t.addFolder(`Energy & frost`);r(o,n,`stripes`,0,4,.01,`chevrons / metre`),r(o,n,`stripeSharp`,0,1,.01,`chevron sharpness`),r(o,n,`stripeDepth`,0,1,.01,`chevron depth`),r(o,n,`scrollSpeed`,-10,10,.05,`scroll speed`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`noise`,0,1.5,.01,`frost noise`),r(o,n,`noiseScale`,.1,8,.05,`noise scale`),r(o,n,`noiseSpeed`,0,3,.01,`noise speed`),r(o,n,`crystals`,0,2,.01,`frost plates`),r(o,n,`crystalScale`,.2,10,.05,`plate scale`);let s=t.addFolder(`Rings & rosette`);r(s,n,`baseRing`,0,3,.01,`base ring radius`),r(s,n,`baseRingWidth`,.005,.4,.005,`base ring width`),r(s,n,`tipGlyph`,0,2,.01,`tip rosette`),r(s,n,`tipGlyphSize`,.1,4,.05,`rosette radius`),r(s,n,`tipSpin`,-3,3,.01,`rosette spin`),r(s,n,`rangeArc`,0,2,.01,`range arc`),r(s,n,`reveal`,.01,1,.005,`sweep-out time`)}_buildZone(){let t=this.gui.addFolder(`◎  Far-cast circle`),n=D.zone,r=e.range,i=t.addFolder(`The boundary (metres)`);r(i,n,`boundary`,.02,2,.01,`band thickness`),r(i,n,`boundaryBias`,0,1,.01,`band bias out/in`),r(i,n,`boundaryGlow`,0,8,.05,`band glow`),r(i,n,`liner`,.005,.4,.005,`inner liner`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The interior`);r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`rings`,0,12,.1,`contour rings`),r(a,n,`ringWidth`,.005,.5,.005,`ring width`),r(a,n,`ringSpeed`,-4,4,.01,`ring speed`),r(a,n,`crawl`,0,3,.01,`filaments`),r(a,n,`crawlScale`,.1,8,.05,`filaments / metre`),r(a,n,`crawlSpeed`,-4,4,.01,`filament crawl`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,8,.05,`break-up scale`);let o=t.addFolder(`Ticks, sweep & reticle`);r(o,n,`ticks`,0,96,1,`boundary ticks`),r(o,n,`tickLength`,.05,3,.01,`tick length`),r(o,n,`tickWidth`,.02,.9,.01,`tick duty`),r(o,n,`tickSpin`,-2,2,.005,`tick spin`),r(o,n,`sweep`,0,3,.01,`radar sweep`),r(o,n,`sweepSpeed`,-3,3,.01,`sweep speed`),r(o,n,`core`,0,3,.01,`centre mark`),r(o,n,`coreSize`,.05,3,.01,`centre size`),r(o,n,`crosshair`,0,3,.01,`reticle arms`),r(o,n,`crosshairLength`,.1,6,.05,`arm length`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`snap-out time`),r(c,n,`snap`,1,2,.01,`snap overshoot`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildShark(){let t=this.gui.addFolder(`🦈  Abyssal Maw`),n=D.shark,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,.3,4,.05,`target ring (m)`),r(i,n,`snapRadius`,0,8,.05,`locks onto bodies within (m)`),r(i,n,`speed`,4,150,.5,`run to the target (m/s)`),r(i,n,`showTime`,1,12,.05,`portals stand for at least (s)`),r(i,n,`fadeTime`,.1,8,.05,`stains dry over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`rockDelay`,0,2,.01,`rock bursts up at (s)`),r(a,n,`rockRise`,.02,.6,.005,`rock stands in (s)`),r(a,n,`hangTime`,.1,1.5,.01,`kick to bite (s)`),r(a,n,`emergeTime`,.05,1,.01,`climbs its well in (s)`),r(a,n,`flightTime`,.3,3,.01,`in the air for (s)`),r(a,n,`diveTime`,.1,2,.01,`dives for (s)`);let o=t.addFolder(`1 · The rock`);r(o,n,`rockHeight`,.3,5,.05,`height (m)`),r(o,n,`rockWidth`,.3,3,.05,`girth`),r(o,n,`rockHold`,0,5,.05,`stands for (s)`),r(o,n,`rockSink`,.1,3,.05,`crumbles over (s)`),r(o,n,`rockChips`,0,32,1,`chunks thrown`),r(o,n,`rockGrit`,0,300,1,`grit`),r(o,n,`rockDust`,0,60,1,`dust puffs`),r(o,n,`rockShake`,0,1.5,.01,`shake`);let s=o.addFolder(`The kick`);r(s,n.kick,`impulse`,0,10,.05,`along the cast (m/s)`),r(s,n.kick,`lift`,0,25,.1,`up (m/s)`),r(s,n.kick,`spin`,0,5,.05,`tumble`),r(s,n,`hangGrip`,0,.5,.005,`steered onto the jaw`);let c=o.addFolder(`The stone`);r(c,n,`texScale`,.3,8,.05,`scan tile (m)`),r(c,n,`texAmount`,0,1,.01,`scan amount`),r(c,n,`normalScale`,0,3,.05,`relief`),r(c,n,`stoneRough`,.2,1.5,.01,`roughness`),r(c,n,`rockDamp`,0,1,.01,`damp root`),r(c,n,`dustCoat`,0,1,.01,`dust settling on it`),r(c,n,`stoneDesat`,0,1,.01,`desaturate`),r(c,n,`stoneGrade`,0,1,.01,`grade`),c.addColor(n,`colorStoneGrade`).name(`grade colour`),c.addColor(n,`colorStone`).name(`stone`),c.addColor(n,`colorStoneDeep`).name(`stone, deep`),c.addColor(n,`colorDustCoat`).name(`dust coat`),c.addColor(n,`colorDust`).name(`dust cloud`);let l=t.addFolder(`2 · The portals`);r(l,n,`portalRadius`,.5,4,.01,`radius (m)`),r(l,n,`portalSpan`,1.5,12,.05,`from the target (m)`),r(l,n,`openTime`,.02,2,.01,`tear open in (s)`),r(l,n,`closeDelay`,0,3,.01,`close after the shark (s)`),r(l,n,`closeTime`,.05,3,.01,`spiral shut in (s)`),r(l,n,`swirl`,0,6,.05,`vortex (rad/s)`),r(l,n,`closeSwirl`,0,20,.1,`vortex closing`);let u=l.addFolder(`The water`);r(u,n,`clarity`,0,1,.01,`opacity head-on`),r(u,n,`ripple`,0,.3,.001,`waves (m)`),r(u,n,`rippleScale`,.1,5,.01,`wave scale`),r(u,n,`rippleSpeed`,0,4,.01,`wave speed`),r(u,n,`sheen`,0,4,.01,`sun highlight`),r(u,n,`gloss`,0,1,.01,`gloss`),r(u,n,`reflection`,0,2,.01,`sky reflection`),r(u,n,`caustic`,0,2,.01,`caustics`),r(u,n,`foam`,0,2,.01,`foam at the wall`),r(u,n,`foamWidth`,.02,1,.01,`foam width (m)`),r(u,n,`churnDecay`,.1,6,.05,`white water settles`),r(u,n,`abyssGlow`,0,3,.01,`glow from the deep`);let d=l.addFolder(`The well`);r(d,n,`wellDepth`,2,30,.1,`depth (m)`),r(d,n,`depthFog`,.05,2,.01,`depth fog (1/m)`),r(d,n,`wellRays`,0,4,.01,`light shafts`);let f=l.addFolder(`The stone round it`);r(f,n,`lip`,0,.5,.005,`torn lip (m)`),r(f,n,`wetReach`,1,3,.01,`wet stain reach`),r(f,n,`wetDark`,0,1,.01,`wet stain`),r(f,n,`cracks`,0,2,.01,`cracks`),r(f,n,`crackReach`,1,3.5,.01,`cracks reach`),r(f,n,`crackGlow`,0,6,.05,`crack glow`),r(f,n,`rune`,0,3,.01,`rune`),r(f,n,`runeRadius`,1.05,2.5,.01,`rune radius`),r(f,n,`runeSpin`,-3,3,.01,`rune turn (rad/s)`);let p=l.addFolder(`Refraction`);r(p,n,`warpStrength`,0,3,.01,`strength`),r(p,n,`warpScale`,.1,5,.01,`scale`),r(p,n,`warpSpeed`,0,4,.01,`speed`);let m=t.addFolder(`3 · The shark`);r(m,n,`length`,1.5,10,.05,`length (m)`),r(m,n,`biteHeight`,.8,6,.05,`bites at (m)`),r(m,n,`emergeDepth`,.5,10,.05,`starts its run from (m down)`),r(m,n,`diveDepth`,.5,15,.05,`dives to (m down)`),r(m,n,`diveDrift`,-2,3,.01,`carries on under water (m)`),r(m,n,`socketDepth`,0,1,.01,`held how far back in the mouth`),r(m,n,`biteSnap`,.01,.5,.005,`jaw takes hold in (s)`),r(m,n,`deathRoll`,-3,3,.05,`death roll (turns)`),r(m,n,`rollTime`,.05,2,.01,`roll takes (s)`),r(m,n,`thrashRoll`,0,60,1,`thrash rock (deg)`),r(m,n,`thrashRate`,.5,5,.05,`thrash rocks / s`),r(m,n,`thrashTime`,.1,2,.01,`thrash dies in (s)`),r(m,n,`dissolveDepth`,.2,8,.05,`body taken over (m down)`),r(m,n,`wetness`,0,1,.01,`wet skin`),r(m,n,`sharkRim`,0,3,.01,`rim`),r(m,n,`sharkRimPower`,.5,8,.05,`rim tightness`),m.addColor(n,`colorRim`).name(`rim colour`);let h=t.addFolder(`4 · The splash`);r(h,n,`crownHeight`,0,6,.05,`crown height (m)`),r(h,n,`crownRadius`,.2,2,.01,`crown radius`),r(h,n,`crownSpread`,0,2,.01,`crown flare`),r(h,n,`crownTime`,.2,3,.01,`crown lasts (s)`),r(h,n,`crownOpacity`,0,1,.01,`crown opacity`),r(h,n,`entryScale`,.3,3,.01,`going in, × coming out`),r(h,n,`sprayCount`,0,800,1,`droplets`),r(h,n,`spraySpeed`,1,25,.1,`droplet speed (m/s)`),r(h,n,`mistCount`,0,80,1,`mist puffs`),r(h,n,`dripRate`,0,400,1,`drips/s in the air`),r(h,n,`splashShake`,0,1.5,.01,`shake`),r(h,n,`splashLight`,0,200,1,`light punch`),r(h,n,`splashFlash`,0,.5,.005,`screen flash`);let g=t.addFolder(`5 · The bite`);r(g,n,`biteSpray`,0,400,1,`spray off the teeth`),r(g,n,`biteShake`,0,1.5,.01,`shake`),r(g,n,`biteLight`,0,200,1,`light punch`),r(g,n,`biteFlash`,0,.5,.005,`screen flash`);let _=t.addFolder(`The palette`);_.addColor(n,`colorShallow`).name(`shallows`),_.addColor(n,`colorDeep`).name(`deep`),_.addColor(n,`colorFoam`).name(`foam`),_.addColor(n,`colorGlow`).name(`abyss glow`),_.addColor(n,`colorRune`).name(`rune`),_.addColor(n,`colorWet`).name(`wet stone`),_.addColor(n,`colorMist`).name(`mist`),_.addColor(n,`colorReticle`).name(`target lock`),_.addColor(n,`colorLocked`).name(`target locked`);let v=t.addFolder(`The light`);r(v,n,`lightIntensity`,0,80,.5,`intensity`),r(v,n,`lightRadius`,1,30,.1,`radius`),v.addColor(n,`lightColor`).name(`colour`),r(v,n,`portalLight`,0,80,.5,`portals`),r(v,n,`portalLightRadius`,1,30,.1,`portal radius`),this.sharkFolder=t}_buildWolf(){let t=this.gui.addFolder(`🐺  Astral Fang`),n=D.wolf,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,.3,4,.05,`target ring (m)`),r(i,n,`snapRadius`,0,8,.05,`locks onto bodies within (m)`),r(i,n,`speed`,4,150,.5,`run to the target (m/s)`),r(i,n,`showTime`,1,12,.05,`rifts stand for at least (s)`),r(i,n,`fadeTime`,.1,8,.05,`sigils burn off over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`sigilTime`,.05,2,.01,`rose writes itself in (s)`),r(a,n,`riftDelay`,0,1.5,.01,`near rift tears at (s)`),r(a,n,`openTime`,.05,2,.01,`rift opens in (s)`),r(a,n,`liftDelay`,.1,2,.01,`body thrown up at (s)`),r(a,n,`hangTime`,.15,1.5,.01,`throw to bite (s)`),r(a,n,`farRiftLead`,0,1.5,.01,`far rift opens before the bite (s)`),r(a,n,`closeDelay`,0,2,.01,`rift shuts after (s)`),r(a,n,`closeTime`,.05,2,.01,`implodes over (s)`);let o=t.addFolder(`1 · The rifts`);r(o,n,`riftRadius`,.5,3,.01,`radius (m)`),r(o,n,`riftHeight`,.5,4,.01,`height (m)`),r(o,n,`riftSpan`,2,12,.05,`from the target (m)`),r(o,n,`riftFacing`,0,2,.01,`turned toward the caster`),r(o,n,`riftSwirl`,0,6,.05,`vortex turns (rad/s)`),r(o,n,`riftRim`,0,4,.01,`rim`),r(o,n,`filaments`,0,3,.01,`filaments`),r(o,n,`nebula`,0,2,.01,`nebula`),r(o,n,`riftStars`,0,3,.01,`stars inside`),r(o,n,`runeSpin`,-.5,.5,.005,`rune ring turns (/s)`),r(o,n,`warp`,0,3,.01,`refraction`),r(o,n,`riftSigilRadius`,0,4,.05,`floor sigil (m)`),r(o,n,`riftShake`,0,1.5,.01,`shake`),r(o,n,`riftLight`,0,80,.5,`light`),r(o,n,`riftLightRadius`,1,30,.1,`light radius`),r(o,n,`closeFlash`,0,.5,.005,`flash on closing`);let s=t.addFolder(`2 · The mark`);r(s,n,`sigilRadius`,.5,6,.05,`rose radius (m)`),r(s,n,`sigilGlow`,0,3,.01,`rose glow`),r(s,n,`column`,0,3,.01,`column`),r(s,n,`columnRadius`,.1,2,.01,`column radius (m)`);let c=s.addFolder(`The throw`);r(c,n.lift,`impulse`,0,10,.05,`along the cast (m/s)`),r(c,n.lift,`lift`,0,25,.1,`up (m/s)`),r(c,n.lift,`spin`,0,5,.05,`tumble`),r(c,n,`hangGrip`,0,.5,.005,`steered onto the jaw`),r(s,n,`liftShake`,0,1.5,.01,`shake`);let l=t.addFolder(`3 · The wolf`);r(l,n,`length`,1,8,.05,`length (m)`),r(l,n,`biteHeight`,.8,5,.05,`bites at (m)`),r(l,n,`runSpeed`,2,25,.1,`runs at (m/s)`),r(l,n,`stride`,.5,8,.05,`stride (m)`),r(l,n,`gaitBlend`,.01,.4,.005,`gallop ↔ pounce blend (s)`),r(l,n,`footHeight`,-.5,.5,.005,`ride height (m)`),r(l,n,`leapTime`,.25,1.5,.01,`leap lasts (s)`),r(l,n,`biteAt`,.15,.6,.01,`bites this far through the leap`),r(l,n,`arcPitch`,0,1,.01,`pitches along the leap`),r(l,n,`minArc`,0,30,.1,`least leap (m/s²)`),r(l,n,`runUp`,.5,8,.05,`starts inside the rift (m)`),r(l,n,`runOut`,.5,8,.05,`carries on into the far one (m)`),r(l,n,`socketDepth`,0,1,.01,`held how far back in the mouth`),r(l,n,`biteSnap`,.01,.5,.005,`jaw takes hold in (s)`),r(l,n,`thrashRoll`,0,60,1,`twists with the shake (deg)`),r(l,n,`thrashRate`,.5,6,.05,`twists / s`),r(l,n,`thrashTime`,.1,2,.01,`twist dies in (s)`),r(l,n,`echoes`,0,4,1,`afterimages`),r(l,n,`echoLag`,.01,.2,.005,`afterimage lag (s)`),r(l,n,`echoOpacity`,0,1,.01,`afterimage opacity`),r(l,n,`flareGlow`,0,3,.01,`flare coming through / biting`);let u=t.addFolder(`4 · The hologram`);r(u,n,`rim`,0,4,.01,`rim`),r(u,n,`rimPower`,.5,8,.05,`rim tightness`),r(u,n,`wire`,0,3,.01,`lattice`),r(u,n,`wireWidth`,.2,4,.05,`lattice width (px)`),r(u,n,`flow`,0,3,.01,`flowing light`),r(u,n,`flowSpeed`,-5,5,.05,`flow speed`),r(u,n,`flowBands`,.5,12,.1,`flow bands`),r(u,n,`innerStars`,0,3,.01,`stars inside it`),r(u,n,`furDetail`,0,2,.01,`its pelt showing through`),r(u,n,`fill`,0,2,.01,`body fill`),r(u,n,`scanlines`,0,1,.01,`scanlines`),r(u,n,`seam`,0,6,.05,`seam where a rift cuts it`),r(u,n,`seamWidth`,.01,.6,.005,`seam width (m)`),r(u,n,`halo`,0,3,.01,`halo`),r(u,n,`haloWidth`,0,.3,.005,`halo width (m)`),r(u,n,`haloPower`,.3,6,.05,`halo falloff`);let d=t.addFolder(`5 · The prey`);d.add(n,`grabJoint`,[`Spine`,`Hips`,`Neck`,`Head`]).name(`held by`),r(d,n,`carryDrop`,0,2,.01,`hips carried under the jaw (m)`),r(d,n,`carryGrip`,0,.6,.005,`how hard they are carried`),r(d,n,`stainTime`,.05,3,.01,`starlight covers it in (s)`),r(d,n,`preyRim`,0,6,.05,`rim`),r(d,n,`preyEdge`,0,6,.05,`burn edge`),r(d,n,`preySeam`,0,6,.05,`seam through the rift`),r(d,n,`consumeDepth`,.1,4,.05,`gone after (m) through`);let f=t.addFolder(`6 · The hits`);r(f,n,`crossSparks`,0,400,1,`sparks through a rift`),r(f,n,`trailRate`,0,500,1,`star dust / s`),r(f,n,`footDust`,0,4,.05,`dust off each paw`),r(f,n,`landShake`,0,1.5,.01,`landing shake`),r(f,n,`eyeTrail`,0,200,1,`eye trails / s`),r(f,n,`biteSparks`,0,500,1,`bite sparks`),r(f,n,`biteShake`,0,1.5,.01,`bite shake`),r(f,n,`biteLight`,0,150,.5,`bite light`),r(f,n,`biteFlash`,0,.5,.005,`bite flash`);let p=t.addFolder(`The palette`);for(let[e,t]of[[`colorDeep`,`body`],[`colorCore`,`pelt light`],[`colorRim`,`rim`],[`colorWire`,`lattice`],[`colorStar`,`stars`],[`colorHot`,`hot white`],[`colorVoid`,`rift, void`],[`colorNebula`,`rift, nebula`],[`colorNebulaHot`,`rift, nebula hot`],[`colorGold`,`sigils`],[`colorPrey`,`the prey, taken`],[`colorReticle`,`reticle`],[`colorLocked`,`reticle, locked`]])p.addColor(n,e).name(t);let m=t.addFolder(`The light`);r(m,n,`lightIntensity`,0,60,.5,`intensity`),r(m,n,`lightRadius`,1,30,.1,`radius`),m.addColor(n,`lightColor`).name(`colour`),this.wolfFolder=t}_buildChains(){let t=this.gui.addFolder(`⛓  Chains of Penance`),n=D.chains,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,.3,4,.05,`target ring (m)`),r(i,n,`snapRadius`,0,8,.05,`locks onto bodies within (m)`),r(i,n,`speed`,4,150,.5,`run to the target (m/s)`),r(i,n,`showTime`,1,12,.05,`rite lasts at least (s)`),r(i,n,`fadeTime`,.1,8,.05,`seal and blood fade over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`portalStagger`,0,.3,.005,`portals open apart (s)`),r(a,n,`portalOpen`,.05,1.5,.01,`a portal opens in (s)`),r(a,n,`fireDelay`,0,2,.01,`first chain thrown at (s)`),r(a,n,`fireStagger`,0,.4,.005,`chains thrown apart (s)`),r(a,n,`flightTime`,.03,1,.005,`chain flies for (s)`),r(a,n,`wrapTime`,.02,1,.005,`winds round its limb in (s)`),r(a,n,`liftTime`,.05,2,.01,`body hauled up in (s)`),r(a,n,`strainStart`,.3,4,.01,`hauling begins at (s)`),r(a,n,`ratchets`,1,6,1,`hauls before it gives`),r(a,n,`ratchetPeriod`,.1,1.5,.01,`between hauls (s)`),r(a,n,`ratchetSnap`,.01,.4,.005,`one haul takes (s)`),r(a,n,`tearStagger`,0,.6,.005,`limbs come away apart (s)`),r(a,n,`recoilTime`,.05,1.5,.01,`limb dragged home in (s)`),r(a,n,`dragDelay`,0,2,.01,`trunk taken after (s)`),r(a,n,`dragTime`,.1,3,.01,`trunk goes down in (s)`),r(a,n,`closeDelay`,0,1,.01,`portal shuts after (s)`),r(a,n,`closeTime`,.05,1.5,.01,`shuts in (s)`);let o=t.addFolder(`1 · The portals`);r(o,n,`portalRadius`,.1,1.5,.01,`radius (m)`),r(o,n,`floorPortalRadius`,.2,2,.01,`floor portal radius (m)`),r(o,n,`portalDistance`,1,8,.05,`from the body (m)`),r(o,n,`portalSpread`,0,4,.05,`random extra (m)`),r(o,n,`portalJitter`,0,1,.01,`random swing`),r(o,n,`portalMinHeight`,0,3,.05,`lowest (m)`),r(o,n,`groundSpan`,.4,4,.05,`leg portals out (m)`),r(o,n,`blades`,3,12,1,`iris blades`),r(o,n,`irisOpen`,0,1.25,.01,`iris opens`),r(o,n,`portalSpin`,-4,4,.01,`filigree turn (rad/s)`),r(o,n,`tunnelDepth`,0,6,.05,`tunnel depth`),r(o,n,`tunnelSpeed`,0,3,.01,`tunnel streams`),r(o,n,`runeGlow`,0,6,.05,`tunnel runes`),r(o,n,`lineGlow`,0,8,.05,`gold`),r(o,n,`halo`,0,3,.01,`halo`),r(o,n,`voidOpacity`,0,1,.01,`void`),r(o,n,`igniteFlash`,0,4,.01,`ignition spark`),r(o,n,`warpStrength`,0,3,.01,`lens`),r(o,n,`warpSwirl`,-2,2,.01,`lens swirl`);let s=t.addFolder(`2 · The chains`);r(s,n,`linkLength`,.04,.4,.005,`link (m)`),r(s,n,`linkThickness`,.4,2,.01,`link thickness`),r(s,n,`hookSize`,.05,1,.01,`barbed head (m)`),r(s,n,`curl`,0,3,.01,`throw arc (m)`),r(s,n,`whip`,0,1.5,.01,`whip (m)`),r(s,n,`whipWaves`,.5,6,.05,`whip waves`),r(s,n,`sag`,0,.6,.005,`slack sag`),r(s,n,`vibration`,0,.15,.001,`thrum (m)`),r(s,n,`vibrationFreq`,1,60,.5,`thrum (Hz)`),r(s,n,`jerkWave`,0,.6,.005,`haul wave (m)`),r(s,n,`wrapTurns`,.5,6,.05,`coil turns`),r(s,n,`wrapReach`,.2,1.5,.01,`coil length`),r(s,n,`wrapRadius`,.5,2.5,.01,`coil girth`);let c=s.addFolder(`The iron`);r(c,n,`metalness`,0,1,.01,`metalness`),r(c,n,`roughness`,0,1,.01,`roughness`),r(c,n,`ironEnv`,0,3,.01,`probe`),r(c,n,`runeScale`,.5,10,.05,`runes per link`),r(c,n,`chainRuneGlow`,0,6,.05,`rune glow`),r(c,n,`heatGlow`,0,10,.05,`heat glow`),r(c,n,`crackScale`,2,60,.5,`crust scale`),c.addColor(n,`colorIron`).name(`iron`);let l=t.addFolder(`3 · The hold`);r(l,n,`hangHeight`,.8,4,.05,`hangs at (m)`),r(l,n,`reach`,.3,2,.01,`limbs held out`),r(l,n,`grip`,0,.6,.005,`limb grip`),r(l,n,`waistGrip`,0,.8,.005,`trunk grip`),r(l,n,`catchTime`,.01,1,.01,`grip takes (s)`);let u=l.addFolder(`The first chain to land`);r(u,n.kick,`impulse`,0,10,.05,`along the cast (m/s)`),r(u,n.kick,`lift`,0,15,.05,`up (m/s)`),r(u,n.kick,`spin`,0,5,.05,`tumble`);let d=t.addFolder(`4 · The strain`);r(d,n,`stretch`,0,.6,.005,`out of the socket (m)`),r(d,n,`reachGain`,0,1.5,.01,`each haul drags further`),r(d,n,`seamStrain`,0,1,.01,`seams glow`),r(d,n.tear,`veins`,0,3,.01,`veins of heat`),r(d,n,`jerkShake`,0,1,.005,`haul shake`),r(d,n,`strainRumble`,0,.3,.001,`rumble`),r(d,n,`ratchetLight`,0,150,.5,`haul light`);let f=t.addFolder(`5 · The tear`);r(f,n.tear,`tearNoise`,0,.48,.005,`ragged seam`),r(f,n.tear,`tearNoiseScale`,2,60,.5,`seam detail`),r(f,n.tear,`tearEdge`,.005,.3,.005,`hot band`),r(f,n.tear,`seamGlow`,0,20,.1,`seam glow`),r(f,n.tear,`meatGlow`,0,3,.01,`wound glow`),f.addColor(n.tear,`colorSeam`).name(`seam`),f.addColor(n.tear,`colorMeat`).name(`wound`),r(f,n.tear,`portalRimGlow`,0,20,.1,`portal burn`),r(f,n.tear,`portalRimWidth`,.005,.3,.005,`portal burn width (m)`),r(f,n,`recoilDepth`,0,4,.05,`dragged past its portal (m)`),r(f,n,`bloodCount`,0,600,1,`blood`),r(f,n,`bloodSpeed`,0,15,.05,`blood speed (m/s)`),r(f,n,`goreCount`,0,40,1,`gore`),r(f,n,`emberCount`,0,300,1,`embers`),r(f,n,`mistCount`,0,40,1,`mist`),r(f,n,`tearShake`,0,1.5,.01,`shake`),r(f,n,`tearLight`,0,200,1,`light punch`),r(f,n,`tearFlash`,0,.5,.005,`screen flash`);let p=t.addFolder(`6 · The seal`);r(p,n,`sealRadius`,.3,5,.05,`radius (m)`),r(p,n,`sealGlow`,0,6,.05,`glow`),r(p,n,`sealDraw`,.05,3,.01,`inscribed in (s)`),r(p,n,`bloodPool`,0,4,.05,`blood pool (m)`),r(p,n,`bloodGrow`,.1,6,.05,`spreads over (s)`);let m=t.addFolder(`The air round it`);r(m,n,`sparkRate`,0,200,1,`sparks`),r(m,n,`emberRate`,0,120,1,`embers per portal`),r(m,n,`smokeRate`,0,40,.5,`smoke per portal`);let h=t.addFolder(`The palette`);h.addColor(n,`colorGold`).name(`gold`),h.addColor(n,`colorCore`).name(`white heat`),h.addColor(n,`colorHeat`).name(`heat`),h.addColor(n,`colorDeep`).name(`crimson`),h.addColor(n,`colorVoid`).name(`void`),h.addColor(n,`colorLacquer`).name(`lacquer`),h.addColor(n,`colorBlood`).name(`blood`),h.addColor(n,`colorBloodDark`).name(`blood, dark`),h.addColor(n,`colorEmber`).name(`embers`),h.addColor(n,`colorSmoke`).name(`smoke`),h.addColor(n,`colorReticle`).name(`target lock`),h.addColor(n,`colorLocked`).name(`target locked`);let g=t.addFolder(`The light`);r(g,n,`lightIntensity`,0,80,.5,`intensity`),r(g,n,`lightRadius`,1,30,.1,`radius`),g.addColor(n,`lightColor`).name(`colour`),r(g,n,`portalLight`,0,80,.5,`portals`),r(g,n,`portalLightRadius`,1,30,.1,`portal radius`),this.chainsFolder=t}_buildDragon(){let t=this.gui.addFolder(`🐉  Dragonfire Circle`),n=D.dragon,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,2,12,.1,`circle radius (m)`),r(i,n,`speed`,4,120,.5,`fuse speed (m/s)`),r(i,n,`fuseEmbers`,0,800,1,`fuse embers/s`),r(i,n,`fadeTime`,.5,20,.1,`floor cools over (s)`),r(i,n,`cooldown`,0,20,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`portalOpen`,.05,3,.01,`sky tears open (s)`),r(a,n,`arriveTime`,.3,5,.01,`the dive (s)`),r(a,n,`traceTime`,.6,12,.05,`the lap (s)`),r(a,n,`departTime`,.4,5,.01,`the leaving (s)`),r(a,n,`spreadDelay`,0,3,.01,`fire turns inward after (s)`),r(a,n,`spreadTime`,.3,10,.05,`fire runs inward (s)`);let o=t.addFolder(`1 · The tear in the sky`);r(o,n,`portalHeight`,4,30,.1,`height (m)`),r(o,n,`portalBack`,-10,20,.1,`past the circle (m)`),r(o,n,`portalRadius`,.5,10,.05,`radius (m)`),r(o,n,`portalTilt`,0,1.5,.01,`turned to the circle (rad)`),r(o,n,`portalSpin`,-6,6,.05,`vortex spin (rad/s)`),r(o,n,`portalIntensity`,0,8,.05,`fire`),r(o,n,`portalVoid`,0,1,.01,`void darkness`),r(o,n,`portalShake`,0,1.5,.005,`shake as it comes through`),r(o,n,`portalLight`,0,200,.5,`light`),r(o,n,`portalLightRadius`,1,50,.1,`light radius`),r(o,n,`revealWidth`,.02,2,.01,`molten edge (m)`),r(o,n,`revealGlow`,0,30,.1,`molten edge glow`);let s=t.addFolder(`2 · The dragon`),c=s.addFolder(`The flight`);r(c,n,`wingspan`,2,20,.05,`wingspan (m)`),r(c,n,`altitude`,1,12,.05,`lap height (m)`),r(c,n,`orbitRadius`,.6,2,.01,`lap (of circle radius)`),r(c,n,`lag`,-1,1.5,.01,`trails its fire by (rad)`),r(c,n,`bank`,0,3,.01,`bank`),r(c,n,`bob`,0,1,.005,`bob per beat (m)`);let l=s.addFolder(`The wings, the neck, the jaw`);r(l,n,`idleWeight`,0,1,.01,`authored idle shows`),r(l,n,`flapRate`,.1,4,.01,`beats/s on the lap`),r(l,n,`flapAmplitude`,0,1.4,.01,`stroke on the lap (rad)`),r(l,n,`climbRate`,.1,4,.01,`beats/s leaving`),r(l,n,`climbAmplitude`,0,1.4,.01,`stroke leaving (rad)`),r(l,n,`diveSweep`,0,1.5,.01,`folded in the dive (rad)`),r(l,n,`dihedral`,-.5,.8,.01,`held up (rad)`),r(l,n,`tailSway`,0,.6,.005,`tail sway (rad)`),r(l,n,`neckCurl`,-.8,1,.01,`neck carried down (rad)`),r(l,n,`aimLimit`,0,3,.01,`neck turns up to (rad)`),r(l,n,`snarlJaw`,0,1.2,.01,`jaw snarling out of the tear (rad)`),r(l,n,`breathJaw`,0,1.2,.01,`jaw to breathe (rad)`),r(l,n,`inwardShake`,0,1.5,.005,`fire turns inward: shake`),r(l,n,`inwardFlash`,0,.5,.005,`fire turns inward: flash`);let u=s.addFolder(`The hide`);r(u,n,`underGlow`,0,4,.01,`fire under it`),r(u,n,`throatGlow`,0,10,.05,`throat glow`),r(u,n,`dragonRim`,0,3,.01,`ember rim`),r(u,n,`dragonRimPower`,.5,8,.05,`rim tightness`),u.addColor(n,`colorRim`).name(`rim colour`);let d=t.addFolder(`3 · The breath`);r(d,n,`breathWidth`,.02,1,.005,`at the lips (m)`),r(d,n,`breathSpread`,.1,4,.01,`where it lands (m)`),r(d,n,`breathCore`,0,1,.01,`white core`),r(d,n,`breathSpeed`,2,60,.5,`gas speed (m/s)`),r(d,n,`breathBend`,0,2,.01,`left behind as it flies`),r(d,n,`breathNoiseScale`,.2,4,.05,`noise scale`),r(d,n,`breathShred`,0,3,.01,`shred`),r(d,n,`breathIntensity`,0,8,.05,`intensity`),r(d,n,`breathPuffs`,0,400,1,`puffs/s down the jet`),r(d,n,`splashRate`,0,300,1,`splash puffs/s`),r(d,n,`breathSparks`,0,300,1,`sparks/s`),r(d,n,`breathLight`,0,200,.5,`light`),r(d,n,`breathShake`,0,.5,.005,`shake`);let f=t.addFolder(`4 · The ring`);r(f,n,`ringHeight`,.2,6,.05,`wall height (m)`),r(f,n,`ringThick`,0,1.5,.01,`wall depth (m)`),r(f,n,`ringGrow`,.05,2,.01,`catches over (rad)`),r(f,n,`ringFlare`,0,3,.01,`leaps where it catches`),r(f,n,`ringNoiseScale`,.2,5,.05,`noise scale`),r(f,n,`ringRise`,0,6,.05,`tongues climb (m/s)`),r(f,n,`ringShred`,0,3,.01,`shred`),r(f,n,`ringIntensity`,0,8,.05,`intensity`),r(f,n,`ringBand`,.05,2,.01,`scorched band (m)`),r(f,n,`ringEmbers`,0,400,1,`embers/s`),r(f,n,`closeShake`,0,1.5,.005,`shake as it closes`),r(f,n,`closeFlash`,0,.5,.005,`flash as it closes`),r(f,n,`closeLight`,0,300,.5,`light as it closes`);let p=t.addFolder(`5 · The fire runs inward`);r(p,n,`frontHeight`,.1,5,.05,`front wall (m)`),r(p,n,`frontWobble`,0,2,.01,`edge torn by (m)`),r(p,n,`frontWidth`,.05,2,.01,`burning line (m)`),r(p,n,`frontGlow`,0,8,.05,`burning line glow`),r(p,n,`heatReach`,.1,6,.05,`burns hot behind it (m)`),r(p,n,`blazeHeight`,.1,5,.05,`tongues (m)`),r(p,n,`blazeWidth`,.1,3,.01,`tongue width (m)`),r(p,n,`blazeBurn`,.3,8,.05,`roars for (s)`),r(p,n,`blazeSustain`,0,1,.01,`share that burn on`),r(p,n,`blazeLeap`,0,3,.01,`leaps as it catches`),r(p,n,`blazeIntensity`,0,8,.05,`intensity`),r(p,n,`blazeNoiseScale`,.2,5,.05,`noise scale`),r(p,n,`fieldPuffs`,0,300,1,`fire puffs/s`),r(p,n,`fieldEmbers`,0,500,1,`embers/s`),r(p,n,`smokeRate`,0,80,1,`smoke/s`),r(p,n,`smokeOpacity`,0,1,.01,`smoke opacity`),r(p,n,`eruptionShake`,0,1.5,.005,`eruption shake`),r(p,n,`eruptionFlash`,0,.6,.005,`eruption flash`),r(p,n,`eruptionLight`,0,400,1,`eruption light`),r(p,n,`eruptionEmbers`,0,800,1,`eruption embers`);let m=t.addFolder(`6 · The floor`);r(m,n,`charDark`,0,1,.01,`char`),r(m,n,`crackScale`,.2,5,.05,`plates per metre`),r(m,n,`crackWidth`,.005,.4,.005,`crack width`),r(m,n,`crackGlow`,0,8,.05,`crack glow`),r(m,n,`groundEmbers`,0,5,.05,`embers in the crust`),r(m,n,`ash`,0,2,.01,`ash`),m.addColor(n,`colorChar`).name(`char`),m.addColor(n,`colorAsh`).name(`ash`),m.addColor(n,`colorHot`).name(`heat`),m.addColor(n,`colorCrack`).name(`cracks`),r(m,n,`heatHaze`,0,3,.01,`heat haze`),r(m,n,`hazeHeight`,.5,12,.1,`haze height (m)`),r(m,n,`lingerEmbers`,0,300,1,`embers/s as it cools`);let h=t.addFolder(`7 · The bodies`),g=n.burn;r(h,g,`stain`,0,8,.05,`chars at (1/s)`),r(h,g,`onset`,0,4,.01,`starts to go after (s)`),r(h,g,`rate`,.05,4,.01,`burns away at (1/s)`),r(h,g,`flames`,0,200,1,`fire puffs/s each`),r(h,g.look,`rimEmissive`,0,8,.05,`burnt rim glow`),r(h,g.look,`edgeEmissive`,0,16,.05,`burn line glow`),r(h,g.look,`edgeWidth`,.005,.4,.005,`burn line width`),h.addColor(g.look,`color`).name(`charred`),h.addColor(g.look,`rimColor`).name(`burnt rim`),h.addColor(g.look,`edgeColor`).name(`burn line`),r(h,n.burnHit,`impulse`,0,15,.1,`stagger (m/s)`),r(h,n.burnHit,`lift`,0,10,.1,`lift`),r(h,n.burnHit,`spin`,0,6,.05,`spin`);let _=t.addFolder(`The fire`);r(_,n,`tempCore`,1500,8e3,10,`core (K)`),r(_,n,`tempEdge`,1e3,4e3,10,`edge (K)`),r(_,n,`emissionCurve`,.5,6,.05,`radiance exponent`),r(_,n,`palette`,0,1,.01,`radiator → palette`),_.addColor(n,`colorCore`).name(`core`),_.addColor(n,`colorMid`).name(`mid`),_.addColor(n,`colorEdge`).name(`edge`),_.addColor(n,`colorEmber`).name(`ember`);let v=t.addFolder(`The light`);r(v,n,`lightIntensity`,0,120,.5,`on the dragon`),r(v,n,`lightRadius`,1,40,.1,`dragon light radius`),v.addColor(n,`lightColor`).name(`dragon light colour`),r(v,n,`lightGutter`,0,1,.01,`gutter`),r(v,n,`lightGutterSpeed`,.5,30,.1,`gutter speed`),r(v,n,`fieldLight`,0,160,.5,`the field`),r(v,n,`fieldLightRadius`,1,40,.1,`field light radius`),this.dragonFolder=t}_buildGyro(){let t=this.gui.addFolder(`⚛  Stormheart Gyroscope`),n=D.gyro,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,2,14,.1,`circle radius (m)`),r(i,n,`speed`,4,120,.5,`arc speed (m/s)`),r(i,n,`fuseSparks`,0,600,1,`arc sparks/s`),r(i,n,`fuseArcs`,0,60,1,`arc licks/s`),r(i,n,`cooldown`,0,20,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`summonTime`,.2,5,.01,`summoning (s)`),r(a,n,`chargeTime`,.1,5,.01,`charge (s)`),r(a,n,`stormTime`,.2,15,.05,`storm (s)`),r(a,n,`overloadTime`,.2,3,.01,`overload (s)`),r(a,n,`departTime`,.2,4,.01,`leaving (s)`);let o=t.addFolder(`1 · The summoning`);r(o,n,`size`,.5,8,.05,`height (m)`),r(o,n,`arriveDrop`,0,10,.05,`condenses this high (m)`),r(o,n,`landAt`,.3,1,.01,`lands at (× summoning)`),r(o,n,`departRise`,0,6,.05,`lifts as it leaves (m)`),r(o,n,`revealWidth`,.01,1,.01,`condensing edge (m)`),r(o,n,`revealGlow`,0,30,.1,`condensing edge glow`),o.addColor(n,`revealColor`).name(`condensing edge colour`),r(o,n,`columnRadius`,.2,5,.05,`shaft radius (m)`),r(o,n,`columnIntensity`,0,4,.01,`shaft`),r(o,n,`moteRate`,0,800,1,`motes/s`),r(o,n,`moteSize`,.01,.4,.005,`mote size`),r(o,n,`moteSwirl`,-10,10,.05,`mote swirl (rad/s)`),r(o,n,`formShake`,0,1.5,.005,`shake when whole`),r(o,n,`formFlash`,0,.5,.005,`flash when whole`);let s=t.addFolder(`2 · The construct`);r(s,n,`spinRate`,0,5,.05,`ring spin, at rest`),r(s,n,`spinSummon`,0,15,.05,`ring spin, condensing`),r(s,n,`spinStorm`,0,8,.05,`ring spin, storm`),r(s,n,`spinDepart`,0,20,.05,`ring spin, leaving`),r(s,n,`strikeKick`,0,10,.05,`spin kick per strike`),r(s,n,`yawSpeed`,-3,3,.01,`turn (rad/s)`),r(s,n,`sway`,0,.5,.005,`sway (rad)`),r(s,n,`bobAmplitude`,0,1,.005,`bob (m)`),r(s,n,`bobRate`,0,2,.01,`bob rate`),s.addColor(n,`rimColor`).name(`rim`),r(s,n,`rimStrength`,0,3,.01,`rim strength`),r(s,n,`rimPower`,.5,8,.05,`rim tightness`),r(s,n,`gemGlow`,0,12,.05,`rune glow with charge`);let c=t.addFolder(`3 · The core`);r(c,n,`coreSize`,.2,8,.05,`size (m)`),r(c,n,`coreIntensity`,0,6,.01,`intensity`),r(c,n,`coreRays`,1,16,1,`rays`),r(c,n,`coreFlicker`,0,1,.01,`gutter`),r(c,n,`starRate`,0,400,1,`stars/s`),r(c,n,`starSize`,.01,.6,.005,`star size`),r(c,n,`starReach`,.1,3,.01,`star reach (× rings)`),r(c,n,`crawlRate`,0,40,.5,`crawling arcs/s`),r(c,n,`chargeRumble`,0,.4,.005,`charge rumble`);let l=t.addFolder(`4 · The sigil`);r(l,n,`sigilIntensity`,0,4,.01,`intensity`),r(l,n,`sigilSpin`,-2,2,.01,`spin`),r(l,n,`sigilFill`,0,1,.01,`fill`);let u=t.addFolder(`5 · The strikes`);r(u,n,`strikeInterval`,.05,2,.01,`between strikes (s)`),r(u,n,`chainJumps`,0,4,1,`chain jumps`),r(u,n,`chainRange`,.5,12,.1,`chain reach (m)`),r(u,n,`chainDelay`,0,.6,.005,`between links (s)`),r(u,n,`idleStrikeRate`,0,10,.1,`floor strikes/s, nobody left`),r(u,n,`aimHeight`,0,1,.01,`aim height (× body)`),r(u,n,`boltWidth`,.01,.6,.005,`bolt width (m)`),r(u,n,`boltCore`,.02,1,.01,`white spine`),r(u,n,`boltJag`,0,.6,.005,`jaggedness`),r(u,n,`boltArch`,-.5,.5,.005,`arch`),r(u,n,`boltForks`,0,4,1,`forks`),r(u,n,`boltLife`,.05,1.5,.01,`life (s)`),r(u,n,`boltLeader`,.005,.4,.005,`leader (s)`),r(u,n,`boltRestrikes`,0,8,1,`re-strikes`),r(u,n,`boltIntensity`,0,8,.05,`intensity`),r(u,n,`impactSparks`,0,200,1,`sparks per hit`),r(u,n,`strikeShake`,0,1.5,.005,`shake`),r(u,n,`strikeFlash`,0,.5,.005,`flash`),r(u,n,`strikeLight`,0,200,.5,`light`),r(u,n,`strikeLightRadius`,1,30,.1,`light radius`),r(u,n.hit,`impulse`,0,20,.1,`knock back (m/s)`),r(u,n.hit,`lift`,0,12,.1,`lift (m/s)`),r(u,n.hit,`spin`,0,6,.05,`spin`);let d=t.addFolder(`6 · The overload`);r(d,n,`novaBolts`,0,24,1,`bolts to the edge`),r(d,n,`novaShake`,0,2,.01,`shake`),r(d,n,`novaFlash`,0,.6,.005,`flash`),r(d,n,`novaLight`,0,300,1,`light`);let f=t.addFolder(`The palette`);f.addColor(n,`colorCore`).name(`white core`),f.addColor(n,`colorBolt`).name(`bolt`),f.addColor(n,`colorGlow`).name(`glow`),f.addColor(n,`colorArc`).name(`arc`),f.addColor(n,`colorStar`).name(`stars`),f.addColor(n,`colorSigil`).name(`sigil`),f.addColor(n,`colorSigilGold`).name(`sigil gold`);let p=t.addFolder(`The light`);r(p,n,`lightIntensity`,0,120,.5,`at the core`),r(p,n,`lightRadius`,1,40,.1,`core light radius`),p.addColor(n,`lightColor`).name(`core light colour`),r(p,n,`lightGutter`,0,1,.01,`gutter`),this.gyroFolder=t}_buildAmethyst(){let t=this.gui.addFolder(`◆  Amethyst Verdict`),n=D.amethyst,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,1.5,8,.05,`circle radius (m)`),r(i,n,`snapRadius`,.5,6,.05,`snap radius (m)`),r(i,n,`speed`,4,120,.5,`speed (m/s)`),r(i,n,`cooldown`,0,20,.05,`cooldown`),r(i,n,`fadeTime`,.1,5,.05,`fade (s)`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`drawTime`,.05,2,.01,`circle draws (s)`),r(a,n,`socketStagger`,0,.4,.005,`between sockets (s)`),r(a,n,`socketOpen`,.05,1.5,.01,`socket opens (s)`),r(a,n,`riseTime`,.1,2,.01,`stone rises (s)`),r(a,n,`riseStagger`,0,.5,.005,`between stones (s)`),r(a,n,`hoverTime`,0,3,.01,`hangs (s)`),r(a,n,`aimTime`,.05,2,.01,`turns to aim (s)`),r(a,n,`launchStagger`,0,.5,.005,`between throws (s)`),r(a,n,`flightTime`,.05,1,.005,`flight (s)`),r(a,n,`finaleDelay`,0,1,.01,`finale after last (s)`),r(a,n,`afterTime`,.1,4,.05,`holds after (s)`);let o=t.addFolder(`1 · The circle`);r(o,n,`stones`,3,8,1,`sockets / stones`),r(o,n,`socketRadius`,.2,1.5,.01,`socket radius (m)`),r(o,n,`circleIntensity`,0,4,.01,`intensity`),r(o,n,`circleSpin`,-3,3,.01,`spin`);let s=t.addFolder(`2 · The stones`);r(s,n,`stoneSize`,.3,4,.01,`height (m)`),r(s,n,`stoneSizeVariance`,0,.6,.01,`size variance`),r(s,n,`hoverHeight`,.5,6,.05,`hang height (m)`),r(s,n,`hoverVariance`,0,2,.01,`hang variance (m)`),r(s,n,`hoverBob`,0,.5,.005,`bob (m)`),r(s,n,`hoverSpin`,-6,6,.05,`turn (rad/s)`),r(s,n,`riseOvershoot`,0,1.5,.01,`rise overshoot (m)`),r(s,n,`windup`,0,2,.01,`draw back (m)`),r(s,n,`tremble`,0,.15,.001,`tremble (m)`),r(s,n,`flightSpin`,-40,40,.5,`drill (rad/s)`),r(s,n,`stopShort`,0,1,.01,`breaks short of (m)`),r(s,n,`aimHeight`,.2,2,.01,`aim height (m)`);let c=t.addFolder(`3 · The crystal`);r(c,n,`stoneCloud`,0,2,.01,`cloud`),r(c,n,`stoneVeins`,0,4,.01,`veins`),r(c,n,`stoneInner`,0,3,.01,`inner light`),r(c,n,`stoneRim`,0,3,.01,`rim`),r(c,n,`stoneEnv`,0,4,.01,`reflections`),r(c,n,`chargeGlow`,0,3,.01,`charge glow`);let l=t.addFolder(`4 · The shattering`);r(l,n,`shards`,0,30,1,`pieces per stone`),r(l,n,`shardSize`,.02,.8,.005,`piece size (m)`),r(l,n,`shardSpeed`,0,20,.1,`piece speed (m/s)`),r(l,n,`shardLife`,.2,8,.05,`pieces last (s)`),r(l,n,`chipCount`,0,200,1,`chips`),r(l,n,`sparkCount`,0,200,1,`sparks`),r(l,n,`dustCount`,0,40,1,`dust`),r(l,n,`impactShake`,0,1.5,.005,`shake`),r(l,n,`impactLight`,0,200,.5,`light`),r(l,n.hit,`impulse`,0,20,.1,`first blow (m/s)`),r(l,n.hit,`lift`,0,12,.1,`first blow lift (m/s)`),r(l,n.hit,`spin`,0,6,.05,`first blow spin`),r(l,n,`shove`,0,15,.1,`each blow after (m/s)`),r(l,n,`shoveLift`,0,10,.1,`each blow lift (m/s)`);let u=t.addFolder(`5 · The finale`);r(u,n,`finaleLift`,0,20,.1,`throws up (m/s)`),r(u,n,`finaleShards`,0,60,1,`pieces`),r(u,n,`finaleShake`,0,2,.01,`shake`),r(u,n,`finaleFlash`,0,.6,.005,`flash`),r(u,n,`finaleLight`,0,300,1,`light`);let d=t.addFolder(`The palette`);d.addColor(n,`colorDeep`).name(`stone, deep`),d.addColor(n,`colorStone`).name(`stone`),d.addColor(n,`colorPale`).name(`stone, cloud`),d.addColor(n,`colorGlow`).name(`inner light`),d.addColor(n,`colorVein`).name(`veins`),d.addColor(n,`colorCircle`).name(`circle`),d.addColor(n,`colorSocket`).name(`sockets`),d.addColor(n,`colorCharge`).name(`charge`),d.addColor(n,`colorSpark`).name(`sparks`),d.addColor(n,`colorDust`).name(`dust`);let f=t.addFolder(`The light`);r(f,n,`lightIntensity`,0,60,.5,`intensity`),r(f,n,`lightRadius`,1,30,.1,`radius`),f.addColor(n,`lightColor`).name(`colour`),this.amethystFolder=t}_buildTome(){let t=this.gui.addFolder(`✦  Astral Tome`),n=D.tome,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,1.5,12,.05,`circle radius (m)`),r(i,n,`cooldown`,0,20,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`conjureTime`,.2,3,.01,`conjures (s)`),r(a,n,`flySpeed`,1,40,.1,`flies (m/s)`),r(a,n,`flyMin`,.1,3,.01,`flight at least (s)`),r(a,n,`flyMax`,.2,5,.01,`flight at most (s)`),r(a,n,`growTime`,.1,3,.01,`grows (s)`),r(a,n,`openTime`,.1,3,.01,`opens (s)`),r(a,n,`judgeTime`,.2,10,.05,`judgement (s)`),r(a,n,`closeTime`,.2,4,.05,`closes (s)`);let o=t.addFolder(`1 · The conjuring`);r(o,n,`conjureSize`,.1,2,.01,`size (m)`),r(o,n,`conjureHeight`,.3,3,.01,`height (m)`),r(o,n,`conjureReach`,-1,3,.01,`ahead (m)`),r(o,n,`conjureSide`,-2,2,.01,`aside (m)`),r(o,n,`conjureMotes`,0,600,1,`motes/s`),r(o,n,`moteSize`,.01,.3,.005,`mote size`),r(o,n,`moteSwirl`,-8,8,.05,`mote swirl`),r(o,n,`edgeWidth`,.01,.4,.005,`burn-in edge`),r(o,n,`edgeGlow`,0,20,.1,`edge glow`),o.addColor(n,`colorEdge`).name(`edge colour`);let s=t.addFolder(`2 · The flight`);r(s,n,`flyArc`,0,8,.05,`arc (m)`),r(s,n,`flySpin`,-4,4,.05,`turns`),r(s,n,`flyTilt`,-1.5,1.5,.01,`bank (rad)`),r(s,n,`flyTrail`,0,600,1,`trail/s`);let c=t.addFolder(`3 · The book`);r(c,n,`size`,.4,6,.01,`size (m)`),r(c,n,`hoverHeight`,.3,5,.01,`hangs at (m)`),r(c,n,`hoverBob`,0,.5,.005,`bob (m)`),r(c,n,`bobRate`,0,3,.01,`bob rate`),r(c,n,`yawSpeed`,-3,3,.01,`turn (rad/s)`),r(c,n,`glyphGlow`,0,12,.05,`glyph glow`),r(c,n,`rimStrength`,0,3,.01,`rim`);let l=t.addFolder(`4 · The orrery`);r(l,n,`holoHeight`,.2,5,.01,`star height (m)`),r(l,n,`holoRadius`,.3,6,.01,`widest orbit (m)`),r(l,n,`planets`,0,6,1,`planets`),r(l,n,`orbitSpeed`,-4,4,.01,`orbit speed`),r(l,n,`orbitWidth`,.002,.08,.001,`orbit line (m)`),r(l,n,`orbitIntensity`,0,5,.01,`orbit intensity`),r(l,n,`planetSize`,.05,2,.01,`planet size`),r(l,n,`planetIntensity`,0,5,.01,`planet intensity`),r(l,n,`planetRegrow`,.05,4,.01,`planet regathers (s)`),r(l,n,`coreSize`,.2,5,.01,`star size`),r(l,n,`coreIntensity`,0,5,.01,`star intensity`),r(l,n,`fanRadius`,.1,4,.01,`fan radius (m)`),r(l,n,`fanIntensity`,0,5,.01,`fan intensity`),r(l,n,`fanMotes`,0,400,1,`fan motes/s`),r(l,n,`starRate`,0,400,1,`stars/s`),r(l,n,`starSize`,.01,.5,.005,`star mote size`),r(l,n,`starReach`,.2,3,.01,`star reach`),r(l,n,`openFlash`,0,.5,.005,`open flash`);let u=t.addFolder(`5 · The judgement`);r(u,n,`strikeInterval`,.05,2,.01,`between throws (s)`),r(u,n,`idleStrikeRate`,.1,10,.05,`floor throws/s`),r(u,n,`cometFlight`,.05,2,.01,`flight (s)`),r(u,n,`cometArc`,-.5,1,.01,`arc`),r(u,n,`cometSize`,.05,3,.01,`light size`),r(u,n,`cometIntensity`,0,5,.01,`light intensity`),r(u,n,`trailDensity`,0,80,1,`trail/m`),r(u,n,`beamWidth`,.005,.4,.005,`beam width`),r(u,n,`beamIntensity`,0,8,.05,`beam intensity`),r(u,n,`aimHeight`,0,1,.01,`aim height`),r(u,n,`impactSparks`,0,200,1,`sparks`),r(u,n,`strikeShake`,0,1.5,.005,`shake`),r(u,n,`strikeFlash`,0,.5,.005,`flash`),r(u,n,`strikeLight`,0,200,.5,`light`),r(u,n.hit,`impulse`,0,20,.1,`impulse`),r(u,n.hit,`lift`,0,12,.1,`lift`),r(u,n.hit,`spin`,0,6,.05,`spin`);let d=t.addFolder(`6 · The finale`);r(d,n,`finaleShake`,0,2,.01,`shake`),r(d,n,`finaleFlash`,0,.6,.005,`flash`),r(d,n,`finaleLight`,0,300,1,`light`);let f=t.addFolder(`7 · The zodiac`);r(f,n,`sigilIntensity`,0,4,.01,`intensity`),r(f,n,`sigilSpin`,-3,3,.01,`spin`);let p=t.addFolder(`The palette`);p.addColor(n,`colorCore`).name(`core`),p.addColor(n,`colorGlow`).name(`glow`),p.addColor(n,`colorLine`).name(`orbits, beams`),p.addColor(n,`colorSpark`).name(`sparks`),p.addColor(n,`colorStar`).name(`stars`),p.addColor(n,`colorSigil`).name(`zodiac`),p.addColor(n,`colorDeep`).name(`trail, deep`);let m=t.addFolder(`The light`);r(m,n,`lightIntensity`,0,60,.5,`intensity`),r(m,n,`lightRadius`,1,30,.1,`radius`),m.addColor(n,`lightColor`).name(`colour`),this.tomeFolder=t}_buildReliquary(){let t=this.gui.addFolder(`❦  Wildroot Reliquary`),n=D.reliquary,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,1.5,8,.05,`sigil radius (m)`),r(i,n,`snapRadius`,.5,6,.05,`snap radius (m)`),r(i,n,`speed`,4,120,.5,`seed speed (m/s)`),r(i,n,`cooldown`,0,20,.05,`cooldown`),r(i,n,`fadeTime`,.1,6,.05,`fade (s)`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`drawTime`,.05,2,.01,`sigil draws (s)`),r(a,n,`archAt`,0,2,.01,`arch breaks floor at (s)`),r(a,n,`archGrow`,.1,4,.01,`arch climbs (s)`),r(a,n,`haloAt`,0,4,.01,`stones rise at (s)`),r(a,n,`haloRise`,.1,3,.01,`a slab rises (s)`),r(a,n,`haloStagger`,0,.5,.005,`between slabs (s)`),r(a,n,`cubeStagger`,0,.2,.001,`between cubes (s)`),r(a,n,`bindAt`,0,5,.01,`tendrils come at (s)`),r(a,n,`whipTime`,.05,2,.01,`tendrils reach (s)`),r(a,n,`wrapTime`,.05,2,.01,`tendrils wind (s)`),r(a,n,`hoistTime`,.1,3,.01,`hoist (s)`),r(a,n,`igniteAt`,0,8,.01,`runes light at (s)`),r(a,n,`igniteTime`,.1,5,.01,`runes light over (s)`),r(a,n,`finaleDelay`,0,2,.01,`then waits (s)`),r(a,n,`diveTime`,.05,2,.01,`cubes dive (s)`),r(a,n,`dragTime`,.1,3,.01,`dragged under (s)`),r(a,n,`witherDelay`,0,3,.01,`then waits (s)`),r(a,n,`witherTime`,.2,5,.01,`roots wither (s)`),r(a,n,`saplingGrow`,.1,4,.01,`sapling grows (s)`);let o=t.addFolder(`1 · The sigil`);r(o,n,`sigilIntensity`,0,4,.01,`intensity`),r(o,n,`sigilSpin`,-3,3,.01,`spin`);let s=t.addFolder(`2 · The arch`);r(s,n,`archSpan`,.8,6,.01,`to each foot (m)`),r(s,n,`archHeight`,1.5,9,.01,`apex (m)`),r(s,n,`archBehind`,-2,2,.01,`behind the body (m)`),r(s,n,`archRadius`,.05,.8,.005,`foot radius (m)`),r(s,n,`archTipRadius`,.01,.4,.005,`tip radius (m)`),r(s,n,`archFlare`,0,3,.01,`foot flare`),r(s,n,`archTwist`,-2,2,.01,`braid (turns/m)`),r(s,n,`archTwine`,0,1.5,.01,`twine (m)`),r(s,n,`archSway`,0,.4,.005,`sway (m)`),r(s,n,`vines`,0,2,1,`vines per root`),r(s,n,`vineRadius`,.01,.2,.001,`vine radius (m)`),r(s,n,`vineTurns`,0,2,.01,`vine turns/m`),r(s,n,`curls`,0,8,1,`curling tendrils`),r(s,n,`curlLength`,.2,4,.01,`curl length (m)`),r(s,n,`curlRadius`,.01,.25,.001,`curl radius (m)`),r(s,n,`groundRoots`,0,4,1,`floor roots`),r(s,n,`groundLength`,.2,5,.01,`floor root length (m)`),r(s,n,`eruptShake`,0,1.5,.005,`eruption shake`);let c=t.addFolder(`3 · The bark and the leaves`);r(c,n,`barkBump`,0,4,.01,`bark relief`),r(c,n,`moss`,0,1.5,.01,`moss`),r(c,n,`lichen`,0,1.5,.01,`lichen`),r(c,n,`veinGlow`,0,5,.01,`crevice light`),r(c,n,`sapGlow`,0,4,.01,`sap glow`),r(c,n,`sapSpeed`,-4,4,.01,`sap speed`),r(c,n,`tipGlow`,0,20,.05,`growing tip`),r(c,n,`barkRim`,0,3,.01,`rim`),r(c,n,`barkEnv`,0,2,.01,`reflections`),r(c,n,`taper`,.05,3,.01,`tip taper (m)`),r(c,n,`leafSize`,.05,1.5,.005,`leaf length (m)`),r(c,n,`leafTranslucency`,0,4,.01,`leaf translucency`);let l=t.addFolder(`4 · The reliquary`);r(l,n,`haloHeight`,.8,6,.01,`ring height (m)`),r(l,n,`haloRadius`,.5,4,.01,`ring radius (m)`),r(l,n,`haloSpan`,90,350,1,`slabs span (°)`),r(l,n,`haloSway`,0,.6,.005,`rock (rad)`),r(l,n,`slabs`,2,5,1,`slabs`),r(l,n,`slabThickness`,.3,3,.01,`slab thickness`),r(l,n,`slabDropStagger`,0,.5,.005,`between falls (s)`),r(l,n,`sinkSpeed`,0,2,.01,`sinks after`),r(l,n,`cubes`,0,16,1,`cubes`),r(l,n,`cubeRadius`,.3,3,.01,`cube ring radius (m)`),r(l,n,`cubeSize`,.05,.6,.005,`cube size (m)`),r(l,n,`cubeSpan`,30,350,1,`cubes span (°)`),r(l,n,`cubeTumble`,-4,4,.01,`tumble (rad/s)`),r(l,n,`converge`,0,.8,.01,`close in`),r(l,n,`auraIntensity`,0,4,.01,`light in the ring`);let u=t.addFolder(`5 · The stone`);r(u,n,`patina`,0,1.5,.01,`patina`),r(u,n,`glyphGlow`,0,5,.01,`rune glow`),r(u,n,`carveDepth`,0,2,.01,`carving`),r(u,n,`stoneRim`,0,3,.01,`rim`),r(u,n,`stoneEnv`,0,4,.01,`reflections`);let d=t.addFolder(`6 · The binding`);r(d,n,`sproutRadius`,.3,4,.01,`sprouts out (m)`),r(d,n,`tendrilRadius`,.01,.2,.001,`tendril radius (m)`),r(d,n,`wrapTurns`,.5,6,.05,`wraps`),r(d,n,`wrapRadius`,.02,.25,.001,`wrap radius (m)`),r(d,n,`spreadArms`,0,2,.01,`arms out (m)`),r(d,n,`armsUp`,-1,2,.01,`arms up (m)`),r(d,n,`spreadLegs`,0,1.5,.01,`legs out (m)`),r(d,n,`legsDown`,0,2,.01,`legs down (m)`),r(d,n,`bindShake`,0,1,.005,`bite shake`),r(d,n,`overgrow`,0,1,.01,`bark over the body`),r(d,n.hit,`impulse`,0,10,.05,`bite impulse`),r(d,n.hit,`lift`,0,10,.05,`bite lift`),r(d,n.hit,`spin`,0,4,.05,`bite spin`),d.addColor(n.look,`color`).name(`body: bark`),d.addColor(n.look,`rimColor`).name(`body: rim`),r(d,n.look,`rimEmissive`,0,8,.05,`body: rim glow`),d.addColor(n.look,`edgeColor`).name(`body: edge`),r(d,n.look,`edgeEmissive`,0,16,.1,`body: edge glow`);let f=t.addFolder(`7 · The reclamation`);r(f,n,`dragDepth`,.5,6,.01,`dragged down (m)`),r(f,n,`finaleLeaves`,0,400,1,`leaves`),r(f,n,`finaleSpores`,0,400,1,`spores`),r(f,n,`finaleDirt`,0,60,1,`dirt`),r(f,n,`finaleShake`,0,2,.01,`shake`),r(f,n,`finaleFlash`,0,.6,.005,`flash`),r(f,n,`finaleLight`,0,300,1,`light`);let p=t.addFolder(`8 · The sapling`);r(p,n,`saplingHeight`,0,2.5,.01,`height (m)`),r(p,n,`saplingRadius`,.005,.15,.001,`radius (m)`),r(p,n,`saplingGlow`,0,4,.01,`glow`);let m=t.addFolder(`9 · The air`);r(m,n,`sporeRate`,0,400,1,`spores/s`),r(m,n,`leafFall`,0,120,1,`leaves/s`);let h=t.addFolder(`The palette`);h.addColor(n,`colorBarkDark`).name(`bark, deep`),h.addColor(n,`colorBark`).name(`bark`),h.addColor(n,`colorMoss`).name(`moss`),h.addColor(n,`colorLichen`).name(`lichen`),h.addColor(n,`colorVine`).name(`vines`),h.addColor(n,`colorVein`).name(`sap, veins`),h.addColor(n,`colorTip`).name(`growing tip`),h.addColor(n,`colorDry`).name(`withered`),h.addColor(n,`colorLeaf`).name(`leaf`),h.addColor(n,`colorLeafDark`).name(`leaf, deep`),h.addColor(n,`colorStoneDark`).name(`stone, deep`),h.addColor(n,`colorStone`).name(`stone`),h.addColor(n,`colorPatina`).name(`patina`),h.addColor(n,`colorGlyph`).name(`runes, cold`),h.addColor(n,`colorGlyphHot`).name(`runes, lit`),h.addColor(n,`colorSigil`).name(`sigil`),h.addColor(n,`colorAura`).name(`ring light`),h.addColor(n,`colorDirt`).name(`dirt`);let g=t.addFolder(`The light`);r(g,n,`lightIntensity`,0,60,.5,`intensity`),r(g,n,`lightRadius`,1,30,.1,`radius`),g.addColor(n,`lightColor`).name(`colour`),this.reliquaryFolder=t}_buildLance(){let t=this.gui.addFolder(`✦  Starbreaker Lance`),n=D.lance,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,.5,6,.05,`circle radius (m)`),r(i,n,`snapRadius`,.5,6,.05,`snap radius (m)`),r(i,n,`speed`,10,300,1,`beam speed (m/s)`),r(i,n,`cooldown`,0,20,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The timing`);r(a,n,`chargeTime`,0,2,.01,`charge (s)`),r(a,n,`beamTime`,.1,4,.01,`beam holds (s)`),r(a,n,`collapseTime`,.05,2,.01,`collapse (s)`),r(a,n,`fadeTime`,.05,4,.01,`fade (s)`);let o=t.addFolder(`1 · The hands`);r(o,n,`handHeight`,.3,2.5,.01,`height (m)`),r(o,n,`handForward`,0,2,.01,`forward (m)`),r(o,n,`handFollow`,0,1,.01,`follow real hands`),r(o,n,`muzzle`,0,1.5,.01,`muzzle (m)`),r(o,n,`handSize`,0,4,.01,`star size (m)`),r(o,n,`handIntensity`,0,6,.01,`star intensity`),r(o,n,`handLight`,0,80,.5,`light`),r(o,n,`gatherRate`,0,600,1,`motes drawn in /s`),r(o,n,`handSigilSize`,0,3,.01,`circle size (m)`),r(o,n,`handSigilOffset`,-1,2,.01,`circle offset (m)`),r(o,n,`handSigilIntensity`,0,5,.01,`circle intensity`);let s=t.addFolder(`2 · The beam`);r(s,n,`coreRadius`,.01,1,.005,`core radius (m)`),r(s,n,`beamRadius`,.05,2,.005,`sheath radius (m)`),r(s,n,`glowRadius`,.1,4,.01,`glow radius (m)`),r(s,n,`coreIntensity`,0,10,.05,`core intensity`),r(s,n,`beamIntensity`,0,8,.05,`sheath intensity`),r(s,n,`glowIntensity`,0,4,.01,`glow intensity`),r(s,n,`startTaper`,0,1,.01,`width at hands`),r(s,n,`taperLength`,.05,8,.05,`opens over (m)`),r(s,n,`impactBulge`,0,4,.01,`swell into mark`),r(s,n,`wobble`,0,.4,.005,`boil`),r(s,n,`streakFrequency`,0,3,.01,`striations /m`),r(s,n,`streakSpeed`,0,120,.5,`striation speed`),r(s,n,`pulse`,0,.5,.005,`pulse`),r(s,n,`pulseSpeed`,0,60,.5,`pulse speed`),r(s,n,`aimHeight`,.2,2,.01,`aim height (m)`),r(s,n,`trailRate`,0,600,1,`motes /s`),r(s,n,`arcRate`,0,80,.5,`arcs /s`),r(s,n,`arcIntensity`,0,8,.05,`arc intensity`);let c=t.addFolder(`3 · The streamers`);r(c,n,`ribbons`,0,12,1,`count`),r(c,n,`ribbonRadius`,0,2,.01,`radius (m)`),r(c,n,`ribbonRadiusVariance`,0,1,.01,`radius variance`),r(c,n,`ribbonTwist`,-2,2,.01,`twist (turns/m)`),r(c,n,`ribbonSpin`,-30,30,.1,`spin (rad/s)`),r(c,n,`ribbonWidth`,.005,.5,.005,`width (m)`),r(c,n,`ribbonFlare`,0,8,.05,`swirl round caster`),r(c,n,`ribbonFlareLength`,.1,15,.1,`closes in over (m)`),r(c,n,`ribbonBehind`,0,6,.05,`reach behind (m)`),r(c,n,`ribbonBulge`,0,5,.05,`open into blast`),r(c,n,`ribbonIntensity`,0,6,.05,`intensity`);let l=t.addFolder(`4 · The blast`);r(l,n,`novaSize`,0,10,.05,`star size (m)`),r(l,n,`novaIntensity`,0,8,.05,`star intensity`),r(l,n,`burstSize`,0,10,.05,`burst size (m)`),r(l,n,`impactSparks`,0,1500,5,`sparks`),r(l,n,`impactEmbers`,0,800,5,`embers`),r(l,n,`sprayRate`,0,2e3,5,`spray /s`),r(l,n,`emberRate`,0,800,5,`embers /s`),r(l,n,`impactShake`,0,2,.01,`shake`),r(l,n,`impactFlash`,0,.6,.005,`flash`),r(l,n,`impactLight`,0,300,1,`light`),r(l,n,`fireShake`,0,1,.005,`shake on fire`),r(l,n,`fireLight`,0,120,.5,`light on fire`),r(l,n,`beamRumble`,0,.5,.005,`rumble while held`),r(l,n.hit,`impulse`,0,25,.1,`blow (m/s)`),r(l,n.hit,`lift`,0,12,.1,`blow lift (m/s)`),r(l,n.hit,`spin`,0,6,.05,`blow spin`),r(l,n,`push`,0,40,.1,`beam drive (m/s²)`),r(l,n,`pushLift`,0,20,.1,`beam lift (m/s²)`),l.add(n,`disintegrate`).name(`burns the body away`),r(l,n,`burnStart`,0,1,.01,`burn starts at`),l.addColor(n.burn,`rimColor`).name(`burn rim`),l.addColor(n.burn,`edgeColor`).name(`burn edge`);let u=t.addFolder(`5 · The circle`);r(u,n,`sigilRadius`,.5,8,.05,`radius (m)`),r(u,n,`sigilIntensity`,0,5,.01,`intensity`),r(u,n,`sigilSpin`,-3,3,.01,`spin`);let d=t.addFolder(`The palette`);d.addColor(n,`colorCore`).name(`core`),d.addColor(n,`colorBeam`).name(`beam`),d.addColor(n,`colorSheath`).name(`sheath`),d.addColor(n,`colorGlow`).name(`glow`),d.addColor(n,`colorRibbonA`).name(`streamer A`),d.addColor(n,`colorRibbonB`).name(`streamer B`),d.addColor(n,`colorRibbonC`).name(`streamer C`),d.addColor(n,`colorSparkA`).name(`sparks A / embers`),d.addColor(n,`colorSparkB`).name(`sparks B`),d.addColor(n,`colorSparkC`).name(`sparks C`),d.addColor(n,`colorSigil`).name(`circle runes`),d.addColor(n,`colorSigilGold`).name(`circle frame`);let f=t.addFolder(`The light`);r(f,n,`lightIntensity`,0,60,.5,`intensity`),r(f,n,`lightRadius`,1,30,.1,`radius`),f.addColor(n,`lightColor`).name(`colour`),this.lanceFolder=t}_buildHall(){let t=this.gui.addFolder(`Duel hall`),n=D.hall,r=e.range;t.add(n,`enabled`).name(`hall`).listen(),t.add(n,`castle`).name(`castle walls`).listen(),r(t,n,`castleFade`,.2,6,.05,`burn time (s)`),t.addColor(n,`castleEdge`).name(`burn colour`),r(t,n,`castleEmbers`,0,3,.01,`embers`),r(t,n,`groundDepth`,-15,-.5,.1,`ground under platform (m)`),r(t,n,`lightIntensity`,0,3,.01,`hall lights`),r(t,n,`candleGlow`,0,3,.01,`candle glow`),r(t,n,`runeGlow`,0,3,.01,`rune glow`),r(t,n,`godRays`,0,3,.01,`god rays`),r(t,n,`carpetBrightness`,0,1,.01,`velvet brightness`),r(t,n,`motion`,0,3,.01,`motion`)}_buildEnvironment(){let t=this.gui.addFolder(`Environment`),n=D.environment,r=e.range;r(t,n,`sunIntensity`,0,8,.01,`key intensity`),t.addColor(n,`sunColor`).name(`key colour`),r(t,n,`sunAzimuth`,0,Math.PI*2,.01,`key azimuth`),r(t,n,`sunElevation`,.05,1.5,.01,`key elevation`),r(t,n,`ambientIntensity`,0,3,.01,`ambient`),t.addColor(n,`ambientColor`).name(`ambient colour`),r(t,n,`hemiIntensity`,0,3,.01,`hemisphere`),r(t,n,`envIntensity`,0,3,.01,`env (IBL)`),r(t,n,`shadowRadius`,0,8,.05,`shadow softness`),r(t,n,`shadowBias`,-.01,.001,1e-4,`shadow bias`),r(t,n,`contactShadow`,0,1.5,.01,`contact shadow`);let i=t.addFolder(`Rim light`);r(i,n,`rimIntensity`,0,4,.01,`rim intensity`),i.addColor(n,`rimColor`).name(`rim colour`),r(i,n,`rimAzimuth`,0,Math.PI*2,.01,`rim azimuth`),r(i,n,`rimElevation`,.05,1.5,.01,`rim elevation`),i.addColor(n,`hemiSkyColor`).name(`hemi sky`),i.addColor(n,`hemiGroundColor`).name(`hemi bounce`);let a=t.addFolder(`Backdrop, fog & dust`);a.addColor(n,`backgroundColor`).name(`backdrop`),a.add(n,`fogEnabled`).name(`fog enabled`),a.addColor(n,`fogColor`).name(`fog colour`),r(a,n,`fogNear`,1,200,1,`fog near`),r(a,n,`fogFar`,10,400,1,`fog far`),r(a,n,`dustAmount`,0,3,.01,`floating dust`);let o=t.addFolder(`Stage floor`);o.addColor(n,`floorColor`).name(`floor colour`),o.addColor(n,`floorTint`).name(`floor tint`),r(o,n,`floorRoughness`,.05,1,.01,`roughness`),r(o,n,`floorSheen`,0,1,.01,`sheen`),r(o,n,`floorPool`,0,1,.01,`light pool`)}_buildPost(){let t=this.gui.addFolder(`Post processing`),n=D.post,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`exposure`,.1,3,.01,`exposure`),r(t,n,`contrast`,.5,2,.01,`contrast`),r(t,n,`saturation`,0,2.5,.01,`saturation`),r(t,n,`temperature`,-.5,.5,.01,`temperature`),r(t,n,`lift`,-.2,.2,.005,`lift`),r(t,n,`gain`,.5,2,.01,`gain`),r(t,n,`vignette`,0,1.5,.01,`vignette`),r(t,n,`chromaticAberration`,0,3,.01,`chromatic aberration`),r(t,n,`grain`,0,.2,.001,`film grain`),r(t,n,`distortion`,0,.2,.001,`screen warp`),r(t,n,`flashStrength`,0,2,.01,`impact flash`)}_buildCamera(){let t=this.gui.addFolder(`Camera`),n=D.camera,r=e.range;r(t,n,`distance`,1,40,.1,`distance`).listen(),r(t,n,`minDistance`,1,20,.1,`min distance`),r(t,n,`maxDistance`,4,40,.1,`max distance`),r(t,n,`zoomSpeed`,.1,3,.01,`zoom speed`),r(t,n,`fov`,20,90,.5,`field of view`),r(t,n,`targetHeight`,0,4,.01,`target height`),r(t,n,`minPolar`,.05,1.5,.01,`min pitch`),r(t,n,`maxPolar`,.2,1.55,.01,`max pitch`),r(t,n,`damping`,.001,.5,.001,`follow damping`),r(t,n,`autoFrame`,0,1,.01,`auto framing`);let i=t.addFolder(`Edge panning`);r(i,n,`panDeadZone`,0,.95,.01,`dead zone`),r(i,n,`panSpeed`,0,20,.1,`pan speed`),r(i,n,`panRange`,0,30,.5,`pan range`),r(i,n,`panRecenter`,.01,1,.01,`recentre hold`),t.add({clear:()=>this.hooks.onClear?.()},`clear`).name(`Clear effects (C)`)}_buildCharacter(){let t=this.gui.addFolder(`Character`),n=D.character,r=e.range;r(t,D.global,`animationSpeed`,.1,3,.01,`playback rate`).listen();let i=t.addFolder(`Casting`);r(i,n,`castBlendIn`,.01,1,.01,`blend into cast`),r(i,n,`castBlendOut`,.01,1.5,.01,`blend back to idle`),i.add(n,`turnToAim`).name(`turn to aim`),r(i,n,`turnRate`,1e-6,.02,1e-6,`turn follow`);let a=t.addFolder(`Lunge`);r(a,n,`castLean`,0,1.2,.01,`lunge lean`),r(a,n,`castRecoil`,0,.8,.005,`lunge recoil`),r(a,n,`castSettle`,.2,8,.05,`lunge settle`)}_buildDummies(){let t=this.gui.addFolder(`Target dummies`),n=D.dummies,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`count`,0,16,1,`how many`);let i=t.addFolder(`Where they stand`);r(i,n,`radius`,4,40,.5,`ring radius`),r(i,n,`minRadius`,1,20,.5,`no nearer than`),r(i,n,`separation`,.5,6,.1,`apart, metres`),i.add(n,`watch`).name(`turn to watch`),r(i,n,`turnRate`,1e-6,.5,1e-6,`turn follow`);let a=t.addFolder(`The blow`);a.add(n.hit,`enabled`).name(`abilities kill`),r(a,n.hit,`radius`,.2,6,.05,`line reach, metres`),r(a,n.hit,`zoneScale`,.2,2.5,.05,`far-cast footprint`),r(a,n,`bodyRadius`,.1,1.5,.02,`body radius`),r(a,n.hit,`impulse`,0,30,.1,`impulse`),r(a,n.hit,`lift`,0,16,.1,`lift`),r(a,n.hit,`spin`,-3,4,.05,`spin (torque)`);let o=t.addFolder(`The fall`);r(o,n.ragdoll,`gravity`,-60,-2,.5,`gravity`),r(o,n.ragdoll,`damping`,0,.6,.005,`air drag`),r(o,n.ragdoll,`iterations`,1,16,1,`solver passes`),r(o,n.ragdoll,`brace`,0,1,.01,`torso stiffness`),r(o,n.ragdoll,`radius`,.01,.4,.005,`joint radius`),r(o,n.ragdoll,`friction`,0,1,.01,`ground friction`),r(o,n.ragdoll,`bounce`,0,.8,.01,`ground bounce`),r(o,n.ragdoll,`sleep`,.001,.5,.001,`sleep threshold`);let s=t.addFolder(`Corpse & respawn`);r(s,n,`corpseTime`,0,20,.1,`lies there, seconds`),r(s,n,`dissolveTime`,.1,6,.05,`burns away, seconds`),r(s,n,`respawnDelay`,0,15,.1,`respawn delay`);let c=t.addFolder(`The look`);c.addColor(n.look,`color`).name(`body`),r(c,n.look,`roughness`,0,1,.01,`roughness`),r(c,n.look,`metalness`,0,1,.01,`metalness`),c.addColor(n.look,`rimColor`).name(`rim`),r(c,n.look,`rimPower`,.5,8,.05,`rim tightness`),r(c,n.look,`rimEmissive`,0,6,.05,`rim strength`),c.addColor(n.look,`edgeColor`).name(`burn edge`),r(c,n.look,`edgeEmissive`,0,20,.1,`burn glow`),r(c,n.look,`edgeWidth`,.01,.5,.005,`burn width`),r(c,n.look,`dissolveDetail`,1,30,.5,`burn detail`)}dispose(){this.gui.destroy()}},al=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`,ol=/(^|\/)[A-Za-z]:[\\/]|^\\\\/,sl=class{constructor(){this.manager=new u,this.manager.setURLModifier(e=>ol.test(e)?al:e),this.fbx=new ye(this.manager),this.gltf=new xe(this.manager),this.hdr=new be(this.manager),this.texture=new a(this.manager),this._onProgress=null,this._loaded=0,this._total=0,this._settleWaiters=[],this.manager.onStart=(e,t,n)=>{this._loaded=t,this._total=n},this.manager.onProgress=(e,t,n)=>{this._loaded=t,this._total=n,this._onProgress?.(n?t/n:0,e)},this.manager.onLoad=()=>{this._loaded=this._total,this._settleWaiters.splice(0).forEach(e=>e())},this.manager.onError=e=>console.error(`[AssetLoader] failed: ${e}`)}onProgress(e){this._onProgress=e}settled(){return this._total===0||this._loaded>=this._total?Promise.resolve():new Promise(e=>this._settleWaiters.push(e))}loadFBX(e){return new Promise((t,n)=>{this.fbx.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadGLTF(e){return new Promise((t,n)=>{this.gltf.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadTexture(e){return new Promise((t,n)=>{this.texture.load(encodeURI(e),t,void 0,n)})}loadHDR(e){return new Promise((t,n)=>{this.hdr.load(encodeURI(e),t,void 0,n)})}},cl=new ue,ll=new v;function ul(e){let t=new Map;if(e?.scene?.updateMatrixWorld(!0),e?.scene?.traverse(e=>{if(!e.isMesh)return;let n=Array.isArray(e.material)?e.material[0]:e.material,r=e.geometry.clone();r.applyMatrix4(e.matrixWorld);let i=t.get(n.name)??{material:n,geometries:[]};i.geometries.push(r),t.set(n.name,i)}),!t.size)return console.warn(`[TomeRig] no tome in the export — the cast will have no book`),null;cl.makeEmpty();for(let{geometries:e}of t.values())for(let t of e)t.computeBoundingBox(),cl.union(t.boundingBox);cl.getCenter(ll);let n=1/Math.max(.001,cl.max.x-cl.min.x,cl.max.z-cl.min.z),r=new T;r.name=`Tome`;let i=(cl.max.y-ll.y)*n;for(let[e,{material:a,geometries:o}]of t){for(let e of o)e.translate(-ll.x,-ll.y,-ll.z),e.scale(n,n,n);let t=_e(dl(o),!1);if(!t)continue;t.computeBoundingSphere();let s=new l(t,a);s.name=e,r.add(s),e===`Tome_Core`&&(t.computeBoundingBox(),i=t.boundingBox.max.y)}return{source:r,width:(cl.max.x-cl.min.x)*n,depth:(cl.max.z-cl.min.z)*n,thickness:(cl.max.y-cl.min.y)*n,dialY:i}}function dl(e){let t=e.some(e=>e.attributes.uv);for(let n of e)t&&!n.attributes.uv&&n.setAttribute(`uv`,new S(new Float32Array(n.attributes.position.count*2),2));let n=Object.keys(e[0].attributes).filter(t=>e.every(e=>e.attributes[t])),r=e.every(e=>e.index);for(let t of e){for(let e of Object.keys(t.attributes))n.includes(e)||t.deleteAttribute(e);for(let e of Object.keys(t.morphAttributes))delete t.morphAttributes[e]}return r?e:e.map(e=>e.index?e.toNonIndexed():e)}async function fl(e){let t=Se({pack:`casting`,host:e,config:Ce,AbilityManager:Mc,ParticleEngine:Je,DecalSystem:Qe,BurstSystem:nt,AimController:Wc,frame:P,sigils:el,Editor:il,builders:{shark:`_buildShark`,chains:`_buildChains`,dragon:`_buildDragon`,gyro:`_buildGyro`,amethyst:`_buildAmethyst`,tome:`_buildTome`,reliquary:`_buildReliquary`,lance:`_buildLance`,wolf:`_buildWolf`},flushWithTime:!0,lateUpdate:!0,aimTargets:!0}),{settings:n}=Ce,r=t.models,i=new sl,a=e=>i.loadGLTF(e).catch(()=>null),[o,s,c,l,u,d,f]=await Promise.all([i.loadGLTF(`./models/shark.glb`),a(`./models/wolf.glb`),i.loadGLTF(`./models/dragon.glb`),i.loadGLTF(`./models/magical_gyroscope.glb`),a(`./models/amethyst_stones.glb`),a(`./models/arcane_tome.glb`),a(`./models/wildroot_reliquary.glb`)]);return await i.settled?.(),r.shark=pt(o,{length:n.shark.length}),r.wolf=s?Gs(s,{length:n.wolf.length}):null,r.dragon=ir(c,{wingspan:n.dragon.wingspan}),r.gyro=Ei(l,{height:n.gyro.size}),r.amethyst=ea(u),r.tome=ul(d),r.reliquary=$a(f),t}export{fl as create};