import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{_ as t,ai as n,ii as r}from"./three.core-DmEIKn_3.js";var i=e({BOOST_META:()=>u,CAST_ANIMATIONS:()=>a,CastShape:()=>s,DEFAULT_SETTINGS:()=>g,ELEMENTS:()=>c,ELEMENT_META:()=>l,FIRE_META:()=>f,MAGIC_META:()=>d,applySettings:()=>_,castShapeOf:()=>p,resetSettings:()=>v,ringRadiusOf:()=>m,settings:()=>o,snapshotSettings:()=>y,zoneRadiusOf:()=>h}),a=[`cast1`,`cast2`,`cast3`],o={global:{timeScale:1,speed:1,lifetime:1,glow:1,shaderIntensity:1,noiseStrength:1,noiseFrequency:1,noiseSpeed:1,turbulence:1,randomness:1,particleCount:1,particleLifetime:1,particleSpeed:1,particleSize:1,emissionRate:1,lightIntensity:1,lightRadius:1,distortion:1,fresnel:1,opacity:1,animationSpeed:1,cameraShake:1,explosionIntensity:1},aim:{shaftWidth:.42,headLength:2.6,headWidth:1.35,round:.12,startOffset:.9,edge:.09,edgeGlow:2.6,softness:.06,fill:.3,fillFalloff:1.1,opacity:1,stripes:.55,stripeSharp:.62,stripeDepth:.55,scrollSpeed:2.4,pulse:.28,pulseSpeed:2.2,noise:.45,noiseScale:1.6,noiseSpeed:.35,crystals:.55,crystalScale:2.4,baseRing:.62,baseRingWidth:.06,tipGlyph:.9,tipGlyphSize:1.15,tipSpin:.45,rangeArc:.55,reveal:.055,colorCore:`#ecfbff`,colorEdge:`#3fb4ff`,colorInvalid:`#ff6a5c`,height:.035},zone:{boundary:.34,boundaryGlow:1.8,boundaryBias:.35,liner:.05,softness:.05,fill:.22,fillFalloff:1.5,rings:2,ringWidth:.05,ringSpeed:.35,crawl:.75,crawlScale:1.3,crawlSpeed:.45,noise:.4,noiseScale:1.2,ticks:24,tickLength:.42,tickWidth:.2,tickSpin:.06,sweep:.55,sweepSpeed:.4,core:.85,coreSize:.4,crosshair:.5,crosshairLength:1.1,pulse:.22,pulseSpeed:2,reach:.7,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.03,reachLead:.9,reachSegments:192,opacity:1,reveal:.07,snap:1.18,height:.035,colorCore:`#eaf7ff`,colorEdge:`#7c6bff`,colorInvalid:`#ff6a5c`},gate:{thresholdDepth:.55,jambPad:.62,edge:.075,edgeGlow:2.4,softness:.05,fill:.24,ticks:9,tickWidth:.055,ghost:1,ghostLine:.075,ghostGlow:2.2,ghostFill:.14,ghostFillFalloff:1.4,ghostDashes:1.6,ghostDashGap:.42,ghostScroll:1.1,ghostRise:.55,ghostNoise:.35,ghostNoiseScale:1.3,reach:.6,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.02,reachLead:.9,reachSegments:192,pulse:.2,pulseSpeed:1.8,opacity:1,reveal:.09,height:.035,colorCore:`#f2ffd8`,colorEdge:`#6ee02a`,colorInvalid:`#ff6a5c`},ring:{lobes:6,lobeDepth:.035,band:.16,bandGlow:2.3,softness:.05,fill:.16,fillFalloff:1.6,spokes:12,spokeWidth:.16,spokeLength:.55,ticks:24,tickWidth:.35,tickLength:.3,spin:.05,noise:.3,noiseScale:1.2,sweep:.6,ghost:1,ghostLine:.07,ghostGlow:2,ghostFill:.12,ghostFillFalloff:1.5,ghostDashes:2.2,ghostDashGap:.45,ghostScroll:.8,ghostNoise:.3,ghostNoiseScale:1.2,ghostRise:.55,reach:.6,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:-.02,reachLead:.9,reachSegments:192,opacity:1,pulse:.22,pulseSpeed:2,reveal:.075,height:.035,colorCore:`#eafdff`,colorEdge:`#2fd8ff`,colorInvalid:`#ff6a5c`},scribe:{line:.055,lineGlow:2.1,fill:.08,fillFalloff:2.4,dashes:1.6,dashGap:.4,scroll:.9,sweep:.7,reach:.6,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:-.02,reachLead:.9,reachSegments:192,opacity:1,pulse:.2,pulseSpeed:2.4,reveal:.11,height:.035,colorCore:`#fff2d0`,colorEdge:`#ff7a1e`,colorInvalid:`#ff5142`},character:{castBlendIn:.12,castBlendOut:.3,turnToAim:!0,turnRate:2e-4,castLean:.34,castRecoil:.16,castSettle:2.6},pyre:{range:18,minRange:0,zoneRadius:4.2,speed:46,snapTime:.2,lifetime:4,burnDelay:.45,burnSweep:.5,burnStagger:.4,ashTime:1.1,cooldown:1.6,castAnim:`cast1`,handHeight:1.22,handForward:.6,handSide:.18,spikeCount:159,density:.65,ringShare:.66,coreShare:0,lateShare:.14,ringSeat:.93,ringScatter:.2,skirtSeat:.7,skirtBand:.46,skirtBias:.9,coreSpread:.16,ringHeight:1.5,ringWave:.33,skirtHeight:1.35,coreHeight:6.05,heightJitter:.98,ringLean:-.46,skirtLean:.34,coreLean:.16,leanJitter:1.35,fan:1.25,twist:1,rubble:.52,rubbleScale:.24,radius:.45,radiusJitter:.58,belly:1.67,bellyAt:.34,taper:.12,facets:10,roughness:.68,bend:1.5,riseTime:.18,riseSnap:.65,creep:.06,creepTime:1.4,sweepTime:.38,skirtDelay:.09,skirtWave:.24,coreDelay:.18,stagger:.06,bloomSpread:.7,sink:.3,colorChar:`#150402`,colorEmber:`#c01807`,colorFlame:`#ff7d1a`,colorCore:`#fff0bd`,colorRock:`#2a1310`,colorRim:`#ff9a3c`,colorAsh:`#4a4038`,rock:0,flameScale:3.25,flameStretch:.77,flameSpeed:1,flameGain:1.52,curl:.71,sharp:.15,heatBias:1.24,soot:.48,sootHeight:.3,rim:.5,rimPower:2.2,tipStart:.51,tipGlow:1.6,flicker:.22,flickerSpeed:7.5,envIntensity:.71,specular:1.35,glow:1.28,opacity:1,birthGlow:2.6,birthFade:.45,frontRough:.4,frontWidth:.14,frontGlow:3.2,charRough:.5,charEdge:.09,charGlow:3.4,ashDrain:.85,fieldBoundary:.56,fieldBoundaryGlow:.75,fieldFill:1.39,fieldFalloff:.65,fieldPlates:.8,fieldCrackScale:3.45,fieldCrackWidth:.22,fieldCracks:1.99,fieldVeins:1.36,fieldVeinScale:1.5,fieldWarp:.6,fieldCrawl:.16,fieldEmbers:.9,fieldEmberScale:5,fieldRings:4.2,fieldRingSpeed:-.75,fieldSweep:0,fieldSweepSpeed:-.58,fieldCore:1.4,fieldCoreSize:.31,fieldPulse:.35,fieldPulseSpeed:2.4,fieldOpacity:1,fieldHeight:.03,colorField:`#ff4314`,colorFieldEdge:`#ffbd80`,veil:.84,veilHeight:1.5,veilRadius:.99,veilFlare:.18,veilBillow:.3,veilScale:1.6,veilStretch:.35,veilFlow:1.6,veilErode:.75,veilFalloff:1.5,veilSpin:.125,veilSoftFade:2.25,colorVeil:`#ff9f80`,colorVeilCrest:`#f4930b`,colorVeilSmoke:`#2a1109`,haze:0,hazeHeight:3.4,hazeRadius:1.3,hazeFrequency:2.4,hazeSpeed:1.6,hazeFalloff:1.2,trailScorchRate:2.2,trailScorchRadius:1,scorchSpread:1.5,scorchLife:7.5,scorchIntensity:.9,scorchCollar:2.4,scorchRate:3,scorchRadius:1,fractureSpread:1.15,fractureWidth:.45,fractureIntensity:1.1,colorScorch:`#140b08`,colorScorchEmber:`#ff7a22`,colorFracture:`#ffb347`,shockRadius:8,ringRate:.9,colorShockA:`#ff7a22`,colorShockB:`#ffe6b0`,smokeRate:220,smokeSize:1.15,smokeSpeed:2.2,smokeLifetime:3.2,smokeOpacity:.075,smokeRise:.85,smokeTurbulence:.55,colorSmokeA:`#5a3020`,colorSmokeB:`#3a2418`,colorSmokeC:`#241a15`,colorSmokeD:`#0d0908`,cinderSize:.07,cinderSpeed:6.5,cinderLifetime:1.8,cinderGravity:-14,breachCinders:3,gutterCinders:4,colorCinderA:`#fff0bd`,colorCinderB:`#ff8a2a`,colorCinderC:`#8e2408`,colorCinderD:`#1a0f0b`,emberRate:260,emberSize:.05,emberSpeed:3.4,emberLifetime:2.2,emberRise:1.4,emberTurbulence:.9,emberStretch:.4,emberGlow:1.4,breachEmbers:6,gutterEmbers:10,colorEmberA:`#fff4cf`,colorEmberB:`#ffb03c`,colorEmberC:`#ff4a10`,colorEmberD:`#4a0d04`,updraftRate:120,updraftSize:.06,updraftSpeed:1.2,updraftLifetime:3.4,updraftLift:1.1,updraftSwirl:1.35,updraftExpand:.7,updraftGlow:1.2,updraftInset:.8,colorUpdraftA:`#ffdc8a`,colorUpdraftB:`#ff8a2a`,colorUpdraftC:`#c02a08`,colorUpdraftD:`#2a0a04`,lightIntensity:4,lightRadius:17,lightHeight:.45,lightColor:`#ff7a26`,castFlash:.09,colorCastFlash:`#ffb066`,burstCinders:130,burstSmoke:80,burstEmbers:170,impactShake:.95,shakeDuration:.85,holdShake:.06,impactFlash:.24,rumble:.05,colorFlash:`#ffb066`},kraken:{range:18,minRange:0,zoneRadius:4.6,speed:42,openTime:.3,lifetime:5.5,withdrawDelay:.35,withdrawTime:.85,withdrawStagger:.4,withdrawSink:.8,cooldown:2.2,castAnim:`cast2`,handHeight:1.22,handForward:.6,handSide:.18,armCount:9,whipCount:12,density:1,ringSeat:.97,ringScatter:.06,whipSeat:1.05,whipScatter:.14,reach:1.06,lengthJitter:.12,thickness:.4,thicknessJitter:.22,whipLength:.72,whipThickness:.42,splay:.32,rings:44,sides:12,taper:.05,swell:1.32,swellAt:.17,armRoughness:.15,flatten:.85,coilLean:.2,coilCurl:5.4,idleLean:-.7,idleCurl:2.4,rearLean:-1.3,rearCurl:1.6,strikeTurn:3.14159,turnJitter:.09,strikeSquash:.35,settle:.22,settleSpeed:26,waveIdle:.55,waveRear:.3,waveStrike:.04,waveCoil:.8,waveFreq:1.15,waveSpeed:.55,twist:.9,riseTime:.45,sweepTime:.7,stagger:.14,whipDelay:.12,smashPeriod:1.35,whipPeriod:.62,cycleScatter:.85,rearTime:.38,strikeTime:.19,holdTime:.22,peelTime:.45,finaleLead:.75,colorSkin:`#7a2f56`,colorSkinDeep:`#2a0f22`,colorBelly:`#e8b9a8`,colorFlush:`#ff3b5c`,colorBiolume:`#4ff2d8`,colorSucker:`#f2d8c8`,colorRim:`#ff6f9c`,mottle:.65,mottleScale:3.2,mottleWarp:.55,bellyBlend:.8,depthShade:.5,chroma:.5,chromaScale:2.4,chromaSpeed:.45,chromaSharp:3.4,chromaWarp:.7,suckers:1,suckerDensity:30,suckerSize:.62,suckerSpan:.85,suckerRows:.46,suckerRelief:.65,suckerGlow:1.2,suckerStart:.06,biolume:.85,biolumeScale:2.6,biolumeSpeed:.7,biolumePulse:.4,specular:1.5,gloss:52,envIntensity:.55,rim:.65,rimPower:3.2,translucency:.5,glow:1,opacity:1,frontRough:.3,frontWidth:.12,frontGlow:2,strikeFlash:1.5,fieldBoundary:.5,fieldBoundaryGlow:1.5,fieldFill:.45,fieldFalloff:1.15,fieldPlates:.7,fieldCrackScale:2.6,fieldCrackWidth:.2,fieldCracks:1.25,fieldSpiral:.75,fieldSpiralArms:3,fieldSpiralTwist:1.1,fieldSpin:.1,fieldWarp:.65,fieldCrawl:.45,fieldSparks:1,fieldSparkScale:5,fieldRings:3,fieldRingSpeed:-.55,fieldGlyphRing:.8,fieldGlyphSeat:.6,fieldGlyphTicks:18,fieldThroat:1.4,fieldThroatSize:.28,fieldPulse:.28,fieldPulseSpeed:1.3,fieldOpacity:1,fieldHeight:.03,colorField:`#0e6f7a`,colorFieldEdge:`#7ff5e2`,veil:.55,veilHeight:1.6,veilRadius:1,veilLean:-.14,veilBillow:.35,veilScale:1.1,veilStretch:.6,veilFlow:.45,veilSwirl:.12,veilErode:.8,veilFalloff:1.35,veilSpin:.05,veilSoftFade:1.8,veilGlint:.7,colorVeil:`#2c5b63`,colorVeilFoam:`#cfeff5`,colorVeilInk:`#070d12`,trailSlickRate:2,trailSlickRadius:1.1,slickSpread:1.5,slickLife:8,slickIntensity:.9,slickRate:2.5,slickRadius:1,rippleRate:.8,tearShock:8.5,colorSlick:`#0a1a20`,colorFoam:`#bfe8ef`,colorDrowned:`#050d14`,colorShockA:`#3fd8d0`,colorShockB:`#e8fffb`,colorRippleA:`#2aa7b8`,colorRippleB:`#d8fbff`,colorDust:`#3a4a4e`,smashShock:.85,smashDust:.7,smashDebris:26,smashSpray:44,smashInk:10,smashShake:.5,smashShakeDecay:.5,whipPower:.42,finalePower:1.7,finaleFlash:.26,finaleShock:13,tearSpray:150,tearInk:70,tearDebris:90,tearShake:.9,shakeDuration:.8,tearFlash:.18,holdShake:.05,rumble:.05,castFlash:.08,colorCastFlash:`#5fe6dc`,colorFlash:`#8ff5e6`,breachSpray:22,breachInk:5,breachDebris:10,inkRate:153,inkSize:.56,inkSpeed:0,inkLifetime:2.55,inkOpacity:.105,inkRise:.36,inkTurbulence:0,colorInkA:`#123838`,colorInkB:`#0b1d26`,colorInkC:`#9fbedf`,colorInkD:`#ffffff`,sprayRate:180,spraySize:.08,sprayFxSpeed:9.1,sprayLifetime:2.45,sprayGravity:-13,sprayOpacity:.75,sprayTurbulence:.35,colorSprayA:`#ffffff`,colorSprayB:`#cfeef5`,colorSprayC:`#7fb8c6`,colorSprayD:`#2a4a55`,debrisSize:.07,debrisSpeed:7.5,debrisLifetime:1.9,debrisGravity:-16,colorDebrisA:`#6b7a7e`,colorDebrisB:`#4a585c`,colorDebrisC:`#2c3639`,colorDebrisD:`#141a1c`,moteRate:90,moteSize:.05,moteSpeed:.9,moteLifetime:4.5,moteDrift:.06,moteSwirl:.55,moteExpand:.35,moteGlow:1.3,moteTurbulence:.6,moteInset:.85,moteSeat:2.2,colorMoteA:`#d8fff6`,colorMoteB:`#5ef0d8`,colorMoteC:`#1e9fb0`,colorMoteD:`#06202c`,lightIntensity:14,lightRadius:16,lightHeight:.9,lightColor:`#2ed6c8`},boost:{duration:13.7,rampIn:.35,rampOut:.9,cooldown:1,playAnimation:!0,castAnim:`cast3`,fresnel:.2,fresnelPower:1.55,fresnelBias:0,fresnelGlow:2.35,fresnelPulse:.5,fresnelPulseSpeed:4.2,fresnelFlicker:.2,fresnelFlickerSpeed:20,veins:.72,veinScale:1.1,veinSpeed:2.05,veinSharp:1,scan:.45,scanSpeed:.5,scanWidth:.18,colorRim:`#7fc9ff`,colorCore:`#009dff`,colorVein:`#4a92ff`,arcs:25,arcRate:5.4,arcLife:.74,arcSpan:.47,arcSweep:3.2,arcEscape:.09,arcReach:.9,arcBow:.035,bodyRadius:.39,bodyDepth:.1,bodyLow:-.2,bodyHigh:1.01,bodyProfile:1,arcJitter:.16,arcJitterScale:3.3,arcOctaves:4,arcJitterFalloff:.53,arcCrawl:4.2,arcPinch:.225,arcWidth:.017,arcTaper:1.02,arcCoreWidth:1.39,arcCoreSharp:3.4,arcGlowWidth:6,arcGlowFalloff:2.4,arcGlowOpacity:.4,arcSoftFade:.35,arcFlicker:.33,arcFlickerSpeed:30,arcStrandFlash:.45,arcGlow:3.24,arcOpacity:1,colorArcCore:`#ffffff`,colorArcInner:`#c9ecff`,colorArcOuter:`#3aa0ff`,colorArcHalo:`#0b3fc8`,sparkRate:800,sparkSize:.045,sparkSpeed:16.5,sparkLifetime:1.12,sparkGravity:-11,sparkStretch:.16,colorSparkA:`#73ccf2`,colorSparkB:`#4d9aff`,colorSparkC:`#c9ecff`,colorSparkD:`#1e5b95`,moteRate:70,moteSize:.05,moteSpeed:1.1,moteLifetime:1.5,moteRise:2,moteTurbulence:.8,colorMoteA:`#53c7ee`,colorMoteB:`#c9ecff`,colorMoteC:`#3aa0ff`,colorMoteD:`#02195f`,groundRate:3.5,groundRadius:1,groundSpread:.9,groundLife:.55,groundIntensity:.9,groundBranches:.6,colorGround:`#9fdcff`,colorGroundEmber:`#4aa8ff`,fieldRadius:1,fieldHeight:.01,fieldEdge:.02,fieldEdgeGlow:6,fieldTear:.055,fieldDark:1,fieldDarkScale:1.7,fieldDarkContrast:1.6,fieldPlateScale:5.65,fieldPlateTone:.68,fieldSeamWidth:.04,fieldSeams:1.31,fieldVeins:.75,fieldVeinScale:2.4,fieldWarp:.55,fieldCrawl:.45,fieldEmbers:.85,fieldEmberScale:5,fieldFalloff:3.5,fieldPulse:.21,fieldPulseSpeed:1.8,fieldOpacity:1,fieldGlow:2.6,colorFieldCrust:`#03060c`,colorFieldPlate:`#0b1622`,colorFieldSeam:`#3aa0ff`,colorFieldEmber:`#c9ecff`,ringCount:6,ringRate:3.2,ringLife:.8,ringInner:1.43,ringOuter:1.02,ringLift:.55,ringSweep:.78,ringWobble:.22,ringWobbleScale:2.1,ringRipple:.1,ringWrithe:.4,ringWidth:.016,spireCount:30,spireRate:9.4,spireLife:.64,spireHeight:.7,spireCross:.28,spireSpan:1.9,spireSpread:.3,spireLean:.3,spireWidth:.02,coilJitter:.035,coilJitterScale:4.2,coilOctaves:4,coilJitterFalloff:.62,coilCrawl:3,coilPinch:.16,coilTaper:.6,coilCoreWidth:1.4,coilCoreSharp:3.4,coilGlowWidth:6,coilGlowFalloff:4.05,coilGlowOpacity:.37,coilSoftFade:.8,coilFlicker:.28,coilFlickerSpeed:62,coilStrandFlash:.4,coilGlow:3,coilOpacity:1,colorCoilCore:`#ffffff`,colorCoilInner:`#c9ecff`,colorCoilOuter:`#3aa0ff`,colorCoilHalo:`#0b3fc8`,lightIntensity:11,lightRadius:9,lightHeight:1.1,lightColor:`#63b8ff`,lightFlicker:.35,lightFlickerSpeed:22,burstSparks:140,ringRadius:4.5,activateFlash:.16,activateShake:.5,shakeDuration:.5,endFlash:.1,rumble:.018,colorFlash:`#c9ecff`},magic:{duration:14,rampIn:.7,rampOut:1.4,cooldown:1,playAnimation:!0,castAnim:`cast2`,fresnel:.8,fresnelPower:1.35,fresnelBias:.05,fresnelGlow:2.6,fresnelPulse:.35,fresnelPulseSpeed:1.9,fresnelFlicker:.06,fresnelFlickerSpeed:9,veins:.85,veinScale:1.35,veinSpeed:.9,veinSharp:.88,scan:.5,scanSpeed:.32,scanWidth:.22,colorRim:`#c46bff`,colorCore:`#ffffff`,colorVein:`#8b3cff`,ribbons:12,ribbonRate:.96,ribbonLife:.81,ribbonRadius:.7,ribbonRadiusVary:.28,ribbonDepth:1,ribbonFlare:.5,ribbonLow:-.08,ribbonHigh:1.86,ribbonScatter:2.6,ribbonTurns:1.05,ribbonTurnVary:.25,ribbonSpin:.26,ribbonSpinVary:.3,ribbonCounter:.22,ribbonClimb:.32,ribbonWobble:.2,ribbonWobbleScale:2.4,ribbonWave:.22,ribbonWaveScale:1.9,ribbonCrawl:.3,ribbonWidth:.17,ribbonWidthVary:.55,ribbonTaper:2.12,ribbonBank:1,ribbonFill:.22,ribbonFillFalloff:1.7,ribbonEdge:.6,ribbonEdgeWidth:.36,ribbonGlowWidth:2.2,ribbonGlowFalloff:2.2,ribbonGlowOpacity:.22,ribbonWisp:.8,ribbonWispScale:3.2,ribbonWispCross:.9,ribbonWispSpeed:.55,ribbonWispSharp:1.5,ribbonEndFade:.24,ribbonSoftFade:.6,ribbonFlicker:.1,ribbonFlickerSpeed:8,ribbonStrandFade:.5,ribbonGlow:1.7,ribbonOpacity:1,colorRibbonCore:`#ffdcff`,colorRibbonInner:`#e05cff`,colorRibbonOuter:`#8a1fd6`,colorRibbonHalo:`#2b0455`,fieldRadius:1.8,fieldHeight:.012,fieldFeather:.33,fieldTear:.015,fieldDark:1,fieldSmokeScale:.6,fieldSmokeContrast:1.5,fieldSwirl:.22,fieldCurl:.4,fieldBillow:.65,fieldCrawl:.28,fieldPool:.7,fieldPoolFalloff:2.8,fieldRing:.25,fieldRingWidth:.14,fieldRingSeat:.7,fieldGlints:2.03,fieldGlintScale:8.8,fieldPulse:.18,fieldPulseSpeed:1.5,fieldOpacity:1,fieldGlow:2,colorFieldSmoke:`#171032`,colorFieldSmokeLit:`#160828`,colorFieldPool:`#8a2be2`,colorFieldGlint:`#e3b6ff`,smokeRate:33,smokeSize:.28,smokeSpeed:.35,smokeLifetime:1.85,smokeRise:0,smokeSpread:.25,smokeSeat:.32,smokeTurbulence:.16,smokeGlow:.46,colorSmokeA:`#2a1240`,colorSmokeB:`#1f0835`,colorSmokeC:`#1f0042`,colorSmokeD:`#1b0d30`,moteRate:138,moteSize:.055,moteSpeed:.5,moteLifetime:2.4,moteRise:.75,moteRadius:1.05,moteLow:0,moteHigh:1.15,moteSwirl:1.15,moteExpand:-.29,moteTurbulence:0,moteGlow:1.4,colorMoteA:`#ffe4ff`,colorMoteB:`#d07bff`,colorMoteC:`#8a2be2`,colorMoteD:`#1e0538`,groundRate:1.6,groundRadius:1.4,groundSpread:1.1,groundLife:1.6,groundIntensity:.55,colorGround:`#7b3cff`,colorGroundEmber:`#d9a6ff`,lightIntensity:9,lightRadius:10,lightHeight:1,lightColor:`#a44bff`,lightPulse:.3,lightPulseSpeed:.55,burstMotes:220,ringRadius:4.2,activateFlash:.14,activateShake:.42,shakeDuration:.7,endFlash:.09,rumble:.012,colorFlash:`#c98bff`},fire:{duration:13.5,rampIn:.5,rampOut:1.4,cooldown:1,playAnimation:!0,castAnim:`cast2`,fresnel:.42,fresnelPower:1.5,fresnelBias:.02,fresnelGlow:2.4,fresnelPulse:.35,fresnelPulseSpeed:3,fresnelFlicker:.28,fresnelFlickerSpeed:16,veins:.85,veinScale:1.6,veinSpeed:2.6,veinSharp:.85,scan:.3,scanSpeed:.7,scanWidth:.22,colorRim:`#ff6a1e`,colorCore:`#ffd27a`,colorVein:`#ff9a2e`,boneThickness:1,flames:80,flameRate:1.15,flameLife:.59,flameSprout:.56,flameLength:.5,flameLengthVary:.5,flameBend:2.1,flameLimbTaper:.85,flameWrap:1.2,flameLean:.06,flameClimb:0,flameOffset:0,flameSway:.16,flameSwayPower:2.9,flameSwayScale:2.2,flameSwaySpeed:1.8,flameWidth:.1,flameWidthVary:.45,flameTaper:1.2,flameRootPinch:.1,flameBank:.35,flameGlowWidth:2.8,flameGlowFalloff:2.4,flameGlowOpacity:.28,flameSharp:1.3,flameTear:.9,flameTearScale:3,flameTearCross:.9,flameTearSpeed:1.2,flameTearBias:.6,flameHeat:1.55,flameCoreSize:.85,flameSmoke:.5,flameFlicker:.2,flameFlickerSpeed:18,flameStrandFade:.5,flameSoftFade:.3,flameGlow:2.5,flameOpacity:1,colorFlameCore:`#fff3d0`,colorFlameBody:`#ff8a20`,colorFlameEmber:`#e0430a`,colorFlameSmoke:`#160705`,orbs:8,orbCling:1,orbCloud:.075,orbSpiral:.26,orbWhip:2.8,orbRadius:1.09,orbRadiusVary:.16,orbSeat:.55,orbTilt:.95,orbPrecess:.385,orbRate:.38,orbRateVary:.25,orbBob:.12,orbBobRate:.3,orbSize:.025,orbSizeVary:.04,orbStretch:.43,orbFalloff:.78,orbRim:.81,orbRimPower:2.4,orbCells:.78,orbCellScale:2.8,orbCellWarp:.6,orbBoil:1,orbHeat:1.4,orbCoreSize:.8,orbCoronaSize:2.8,orbCoronaFalloff:1.5,orbCoronaOpacity:.3,orbFlicker:.15,orbFlickerSpeed:16,orbGlow:2.8,orbOpacity:1,orbEmberRate:160,orbEmberSpeed:1.6,colorOrbCore:`#fff7e0`,colorOrbFlame:`#ff9524`,colorOrbEmber:`#e6440a`,colorOrbSmoke:`#180806`,trailSpan:.95,trailRise:.12,trailWander:.035,trailWanderScale:2.9,trailWanderSpeed:.7,trailWidth:1.15,trailTaper:.9,trailHeadSwell:.4,trailGlowWidth:2.8,trailGlowFalloff:2.2,trailGlowOpacity:.3,trailSharp:1.35,trailTear:.75,trailTearScale:3.4,trailTearSpeed:1,trailTearBias:.55,trailHeat:1.5,trailCoreSize:.75,trailCool:1.4,trailEndFade:.28,trailFlicker:.12,trailFlickerSpeed:14,trailSoftFade:.35,trailGlow:1.88,trailOpacity:.95,colorTrailCore:`#fff2cc`,colorTrailFlame:`#ff7a14`,colorTrailEmber:`#cc2c06`,colorTrailSmoke:`#140705`,fieldRadius:1.5,fieldHeight:.065,fieldFeather:.17,fieldTear:.075,fieldChar:.57,fieldCharScale:3.1,fieldCharContrast:1.6,fieldCrackScale:1.8,fieldCrackWidth:.15,fieldCracks:1.3,fieldWarp:.6,fieldCrawl:.22,fieldEmbers:1,fieldEmberScale:5.5,fieldRing:1.1,fieldRingWidth:.14,fieldSweep:.4,fieldSweepSpeed:.15,fieldFalloff:1.3,fieldPulse:.18,fieldPulseSpeed:.55,fieldOpacity:2,fieldGlow:5.94,colorFieldChar:`#0a0503`,colorFieldCrack:`#ff5a10`,colorFieldEmber:`#ffc46a`,colorFieldRing:`#ff7a1e`,emberRate:220,emberSize:.03,emberSpeed:2.2,emberLifetime:1.25,emberRise:1.6,emberTurbulence:.9,emberGlow:1.6,colorEmberA:`#fff0c0`,colorEmberB:`#ffa32e`,colorEmberC:`#e0430a`,colorEmberD:`#3a0a02`,smokeRate:8,smokeSize:.28,smokeSpeed:.9,smokeLifetime:2.6,smokeRise:1.1,smokeTurbulence:0,smokeGlow:2.1,colorSmokeA:`#3a2118`,colorSmokeB:`#241611`,colorSmokeC:`#150d0a`,colorSmokeD:`#080505`,groundRate:3,groundRadius:.9,groundSpread:1,groundLife:2.6,groundIntensity:.9,colorGround:`#120806`,colorGroundEmber:`#ff6a1e`,lightIntensity:13,lightRadius:9.5,lightHeight:1,lightColor:`#ff8a3c`,lightFlicker:.3,lightFlickerSpeed:9,burstEmbers:260,burstSpread:.55,ringRadius:4.8,activateFlash:.18,activateShake:.55,shakeDuration:.55,endFlash:.1,endSmoke:70,rumble:.016,colorFlash:`#ffb066`},camera:{distance:11.5,minDistance:3.5,maxDistance:30,zoomSpeed:1,zoomDamping:.002,minPolar:.35,maxPolar:1.32,fov:46,targetHeight:1.35,damping:.06,autoFrame:.35},environment:{sunIntensity:2.6,sunColor:`#e8f3ff`,sunAzimuth:2.95,sunElevation:.6,ambientIntensity:.14,ambientColor:`#8ea8d8`,hemiIntensity:.36,hemiSkyColor:`#bdd7ff`,hemiGroundColor:`#3a4552`,rimIntensity:1.1,rimColor:`#9ec2ff`,rimAzimuth:5.45,rimElevation:.35,envIntensity:.32,backgroundColor:`#121820`,fogEnabled:!0,fogColor:`#121820`,fogNear:26,fogFar:135,shadowBias:-8e-4,shadowRadius:2.2,floorColor:`#191f27`,floorTint:`#232b35`,floorRoughness:.88,floorSheen:.34,floorPool:.8,floorTexture:!1,floorTextureScale:12,floorNormalScale:.85,floorTexTint:.4,dustAmount:.85,contactShadow:.55},post:{enabled:!0,exposure:1.05,bloomStrength:.03,bloomRadius:.6,bloomThreshold:.88,vignette:.52,chromaticAberration:.4,contrast:1.12,saturation:1.08,temperature:-.03,lift:-.008,gain:1,grain:.045,distortion:.045,flashStrength:1},electrical:{range:18,minRange:0,zoneRadius:4.5,speed:60,snapTime:.35,lifetime:3.6,collapseTime:.55,fadeTime:.45,cooldown:2,castAnim:`cast3`,handHeight:1.28,handForward:.55,handSide:.16,sphereRadius:1.4,hoverHeight:2,hoverAmplitude:.06,hoverSpeed:.5,opacity:1,distortion:.12,glow:1.2,envIntensity:0,envRoughness:.08,reflectivity:.55,fresnelPower:2.6,specular:3.4,specSharp:220,shellDiffuse:.3,shellRipple:3,colorShell:`#0d0b0c`,colorDeep:`#030203`,plasmaScale:2.4,plasmaSpeed:.45,plasmaIntensity:.5,plasmaCore:2.2,plasmaWarp:.5,colorCore:`#fff7d6`,colorInner:`#ffd166`,colorMid:`#ff7a20`,colorOuter:`#ff3a0a`,colorEdge:`#ff1503`,hexScale:6,hexWidth:.18,hexIntensity:0,hexPulse:0,colorHex:`#ffa040`,colorPulse:`#fff8e6`,surfaceArcScale:3.2,surfaceArcSpeed:.6,surfaceArcCrawl:.5,surfaceArcWidth:.07,surfaceArcGlowWidth:.16,surfaceArcIntensity:1.6,surfaceArcFlicker:.35,surfaceArcRestrike:5,surfaceArcWarp:0,surfaceArcCharge:.7,colorSurfaceArcCore:`#fffbf0`,colorSurfaceArcGlow:`#ff8614`,rimPower:2.5,rimIntensity:3.56,rimWidth:.86,fresnelGlowPower:5.25,fresnelGlow:4.36,platformRadius:4.5,platformRings:8,platformRingWidth:.08,platformRingGlow:.5,platformInnerGlow:.55,platformInnerPad:.4,platformHexScale:4,platformHexIntensity:.3,platformOpacity:.85,platformGlow:.9,colorPlatformRing:`#ff8c25`,colorPlatformInner:`#ff661a`,colorPlatformHex:`#ff8024`,colorPlatformDeep:`#150503`,arcCount:35,arcLength:2.7,arcVariance:.7,arcJitter:.35,arcEscape:1.01,arcCurl:.45,arcReach:1,arcUpBias:.05,arcBranchFraction:.45,arcBow:.25,arcJitterAmp:.16,arcJitterFreq:2.2,arcOctaves:4,arcJitterFalloff:.56,arcCrawl:-3.7,arcPinch:.285,arcConverge:.5,arcWidth:.03,arcWidthTip:.3,arcCoreWidth:1.5,arcCoreSharp:3,arcGlowFalloff:2,arcHaloWidth:3,arcHaloOpacity:.6,arcOpacity:1,arcGlow:2,arcSoftFade:.4,arcFlicker:.45,arcFlickerSpeed:32,arcStrandFlash:.5,arcRate:16,arcLife:.62,colorArcCore:`#fff4d6`,colorArcInner:`#ffb24a`,colorArcOuter:`#ff6a18`,colorArcHalo:`#ff3a0c`,pulseFrequency:8,pulseStrength:.51,pulseParticleBoost:3.15,sparkRate:240,sparkSize:.16,sparkSpeed:9,sparkLifetime:.5,sparkGravity:-8,sparkStretch:.18,sparkGlow:2,colorSparkA:`#fff4d6`,colorSparkB:`#ffd07a`,colorSparkC:`#ff6a14`,colorSparkD:`#7a1d04`,moteRate:120,moteSize:.06,moteSpeed:1.8,moteLifetime:1.5,moteRise:.8,moteTurbulence:.7,colorMoteA:`#ffd07a`,colorMoteB:`#ff8a30`,colorMoteC:`#ff3a0a`,colorMoteD:`#1c0500`,emberRate:90,emberSize:.05,emberSpeed:1.5,emberLifetime:1.2,emberRise:1.2,emberTurbulence:.4,emberGlow:1.4,emberStretch:.16,colorEmberA:`#ffe8a0`,colorEmberB:`#ff7a1a`,colorEmberC:`#ff2a08`,colorEmberD:`#220a02`,smokeRate:35,smokeSize:1.1,smokeSpeed:1.2,smokeLifetime:2.4,smokeOpacity:.06,smokeRise:.5,colorSmokeA:`#3a2a1c`,colorSmokeB:`#2a1c14`,colorSmokeC:`#1a0e0a`,colorSmokeD:`#0a0604`,fieldSparkRate:380,fieldSparkSpeed:6,fieldSparkLifetime:.5,fieldMoteRate:180,fieldMoteSpeed:2,fieldMoteLifetime:1.4,fieldEmberRate:140,fieldEmberSpeed:2.5,fieldEmberLifetime:1.3,fieldSmokeRate:30,fieldSmokeSpeed:1,fieldSmokeLifetime:2,platformScorchRate:1.4,platformScorchRadius:.7,platformScorchLife:4.5,platformScorchIntensity:.3,platformInnerScorchRadius:3,platformInnerScorchLife:7,platformInnerScorchIntensity:.3,colorScorch:`#0a0302`,colorEmber:`#ff3a0a`,burstSparks:200,burstEmbers:80,shockRadius:6.5,colorShockA:`#ff8a30`,colorShockB:`#fff7d6`,scorchRadius:3.6,scorchLife:6,scorchIntensity:.35,muzzleSize:.6,muzzleIntensity:1.8,colorMuzzleA:`#ff4a0a`,colorMuzzleB:`#ffb04a`,colorMuzzleC:`#fff4d6`,castFlash:.1,colorCastFlash:`#ffd07a`,impactShake:.8,impactFlash:.22,shakeDuration:.6,colorFlash:`#ffd07a`,lightIntensity:18,lightRadius:14,lightColor:`#ff7a30`,lightFlicker:.35,lightFlickerSpeed:28,holdShake:.05,rumble:.025},earth:{range:18,minRange:0,speed:26,crackDelay:.35,crackSharpness:.16,crustDensity:1.6,crustWidth:1.2,paintTime:.18,plateSize:.7,plateThickness:.16,plateTilt:.33,plateLift:0,plateSpread:0,crackDepth:.33,towerRiseTime:.76,towerHold:1.3,towerWidth:1.35,towerHeight:5.8,towerRockRadius:1.8,towerRocks:18,lifetime:3.65,sinkDelay:.22,cooldown:1.4,castAnim:`cast3`,handHeight:.25,handForward:.7,handSide:.18,rockCount:14,rockSpacing:3.3,rockSize:.43,rockRandomness:0,tumble:5.9,riseHeight:1,riseSpeed:4.6,groundDisplacement:.2,colorRock:`#7c5634`,colorRockDark:`#3a2618`,colorMoss:`#5a6b3a`,glow:.76,glassColor:`#ffe9a8`,glassTransmission:.95,glassRoughness:.08,glassIor:1.5,glassThickness:.45,glassAttenuationColor:`#ffd54a`,glassAttenuationDistance:.4,glassOpacity:.55,glassEmissive:`#2a1a05`,glassEmissiveStrength:.4,outlineColor:`#ffd54a`,outlineThickness:.06,outlineStrength:1.6,outlinePulseSpeed:2.4,outlinePulseDepth:.6,outlinePulseOnImpact:2.4,outlinePulseSettle:.6,outlinePulseRampDown:1.5,dustAmount:1,dustSize:.85,dustLifetime:2.2,debrisSize:.1,debrisVelocity:5.7,debrisLifetime:1.6,pebbleRate:22,shakeIntensity:1,explosionFlash:.59,impactShake:.65,shakeDuration:.9,castFlash:.06,colorCastFlash:`#cba37a`,colorFlash:`#e9a56c`,lightIntensity:9,lightRadius:12,lightColor:`#ff9a3c`,startOffset:1.8},portal:{range:17,minRange:3,speed:34,cooldown:2.6,castAnim:`cast2`,handHeight:.9,handForward:.75,handSide:.2,castFlash:.12,colorCastFlash:`#9bff5a`,gateWidth:3.6,gateHeight:2.5,gateDepth:.85,stoneSize:.66,stoneStep:.58,stoneCourses:2,stoneCourseStep:.52,stoneRandomness:1,stoneTilt:.22,buildTime:1.25,stoneFly:.5,stoneStart:1.4,stoneArc:.9,stoneSpin:3.2,landShake:.09,keystoneShake:.5,openDelay:.1,openTime:.85,closeTime:1.3,spin:.22,twist:1.1,focus:.62,turbulence:1,noiseScale:1.1,flow:.18,core:.3,coreSize:.5,column:.15,rim:.9,rimWidth:.95,rimFalloff:2.2,rimHot:1.2,updraft:.6,clear:.85,clearSize:.6,clearFalloff:.2,halo:0,haloWidth:.7,overlap:.34,surfaceOpacity:1,colorCore:`#f4ffd6`,colorMid:`#86e02a`,colorDeep:`#1c3d1a`,colorRim:`#c9f757`,colorRock:`#6b4a2b`,colorRockDark:`#22160b`,colorMoss:`#5fa22f`,colorLeaf:`#2f8a2a`,colorLeafLight:`#a6dc4a`,leafSize:.55,moteRate:34,moteSize:.11,moteLife:2.6,moteRise:1.5,mistRate:16,mistSize:.9,mistLife:2.4,dustAmount:1,dustSize:.8,dustLifetime:1.8,debrisSize:.11,debrisVelocity:4.6,debrisLifetime:1.4,lightIntensity:11,lightRadius:15,lightColor:`#7bff33`,lightHeight:1.5,lightFlicker:.12,explosionFlash:.34,shakeIntensity:1},aether:{range:18,minRange:3.5,speed:40,cooldown:2.8,castAnim:`cast3`,handHeight:1,handForward:.8,handSide:.15,castFlash:.14,colorCastFlash:`#7ff0ff`,ringRadius:2.15,ringDepth:.2,ringHover:.28,layHeight:.06,lobes:6,lobeDepth:.035,segmentSize:.5,segmentStep:.42,courses:1,courseStep:.42,spurs:0,segmentRandomness:1,segmentTilt:.13,assembleTime:1.15,segmentFly:.55,swarmRadius:3.4,swarmTurns:.42,swarmDepth:1.1,segmentSpin:5,spinTurns:.85,idleSpin:.015,lockShake:.05,crownShake:.45,riseDelay:.15,riseTime:.95,openDelay:.14,openTime:.55,closeTime:1.4,churn:.22,spin:.09,twist:1.3,turbulence:1.6,noiseScale:1.25,flow:.61,ripples:3.5,rippleSpeed:.5,rippleDepth:.45,rim:1,rimWidth:.85,rimFalloff:2,rimHot:1.1,eye:.95,eyeSize:.46,eyeClear:.55,sparkle:.9,sparkleScale:3.1,halo:2.17,haloWidth:.31,runes:1.18,runeCount:14,runeRadius:0,runeWidth:.01,runeGap:.21,runeGlow:.14,overlap:0,surfaceOpacity:1,scatterOut:2.6,scatterSpin:1.2,colorCore:`#e6ffff`,colorMid:`#31d9ff`,colorDeep:`#03142c`,colorRim:`#8ef4ff`,colorMetal:`#3d5468`,colorMetalDark:`#101a26`,moteRate:40,moteSize:.09,moteLife:1.5,moteDraw:2.4,moteCurl:.55,sprayRate:26,spraySize:.14,sprayLife:1.1,sprayRise:2.6,surgeSpeed:11,mistRate:14,mistSize:1,mistLife:2.2,debrisSize:.09,debrisVelocity:4.2,debrisLifetime:1.3,lightIntensity:13,lightRadius:16,lightColor:`#3fd8ff`,lightFlicker:.14,explosionFlash:.38,shakeIntensity:1},firePortal:{range:18,minRange:3,speed:48,cooldown:3,castAnim:`cast1`,ringRadius:2.15,ringHover:.55,lean:0,scribeTime:.62,scribeFeather:.16,scribeHead:3.6,scribeHeadSize:.19,scribeTrail:2.4,scribeTrailHeat:1.8,scribeRate:6500,scribeTail:.55,scribeSpeed:7.4,scribeOut:.85,scribeSpread:.4,scribeInherit:.15,openTime:.22,apertureDelay:.76,apertureTime:.5,closeTime:1,ring:1.42,ringWidth:.33,ringInner:.06,ringHot:1.24,colorRing:`#ff8c1e`,surfaceOpacity:1,voidDark:.26,voidWarm:1.27,voidFeather:.02,colorVoid:`#150400`,sparkRate:3200,sparkSize:.085,sparkLife:.89,sparkLifeVariance:.64,sparkSpeed:6.1,sparkSpeedVariance:.51,sparkSwirl:1.45,sparkOut:.3,sparkSpread:.11,sparkJitter:0,sparkDrag:3.56,sparkGravity:-.8,sparkStretch:.7,sparkEndSize:.12,sparkFadeOut:.55,sparkWander:0,colorBirth:`#fff6e0`,colorEarly:`#ffab34`,colorLate:`#ff4a0a`,colorDeath:`#4a0a00`,lightIntensity:40,lightRadius:18.5,lightColor:`#ff7a22`,lightFlicker:.38}},s=Object.freeze({LINE:`line`,ZONE:`zone`,GATE:`gate`,RING:`ring`,SCRIBE:`scribe`}),c=[`pyre`,`kraken`,`electrical`,`earth`,`portal`,`aether`,`firePortal`],l={pyre:{label:`Pyre Crown`,accent:`#ff6a1e`,key:`Q`,hint:`Pyre Crown`,cast:s.ZONE},kraken:{label:`Kraken Crown`,accent:`#3fe0c8`,key:`E`,hint:`Kraken Crown`,cast:s.ZONE},electrical:{label:`Electrical Sphere`,accent:`#ff7a30`,key:`R`,hint:`Electrical Sphere`,cast:s.ZONE},earth:{label:`Earthen Spire`,accent:`#a8704a`,key:`F`,hint:`Earthen Spire`,cast:s.LINE},portal:{label:`Verdant Gate`,accent:`#79ef27`,key:`V`,hint:`Verdant Gate`,cast:s.GATE},aether:{label:`Tidewrought Ring`,accent:`#3fd8ff`,key:`X`,hint:`Tidewrought Ring`,cast:s.RING},firePortal:{label:`Fire Portal`,accent:`#ffb02e`,key:`Z`,hint:`Fire Portal`,cast:s.SCRIBE}},u=Object.freeze({label:`Electric Boost`,accent:`#7fc9ff`,key:`B`,hint:`Electric Boost`}),d=Object.freeze({label:`Magic Boost`,accent:`#c46bff`,key:`M`,hint:`Magic Boost`}),f=Object.freeze({label:`Fire Boost`,accent:`#ff7a1e`,key:`K`,hint:`Fire Boost`});function p(e){return l[e]?.cast??s.LINE}function m(e){let t=p(e);return t===s.RING||t===s.SCRIBE?o[e]?.ringRadius??0:0}function h(e){return p(e)===s.ZONE?o[e]?.zoneRadius??0:0}var g=structuredClone(o);function _(e,t=o){for(let n of Object.keys(e)){let r=e[n];r&&typeof r==`object`&&!Array.isArray(r)?t[n]&&typeof t[n]==`object`&&_(r,t[n]):n in t&&(t[n]=r)}return t}function v(){_(structuredClone(g))}function y(){return structuredClone(o)}var b=`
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
`,x={uTime:{value:0},uDelta:{value:0},uResolution:{value:new r(1,1)},uSceneDepth:{value:null},uCameraNear:{value:.1},uCameraFar:{value:400},uEnvMap:{value:null},uLightDir:{value:new n(.45,.78,.44).normalize()},uShaderIntensity:{value:1},uGlobalGlow:{value:1}};function S(e={}){return{uTime:x.uTime,uResolution:x.uResolution,uSceneDepth:x.uSceneDepth,uCameraNear:x.uCameraNear,uCameraFar:x.uCameraFar,uLightDir:x.uLightDir,uShaderIntensity:x.uShaderIntensity,uGlobalGlow:x.uGlobalGlow,...e}}var C=new Map;function w(e){let n=C.get(e);return n||(n=new t(e),C.set(e,n)),n}var T={uTime:x.uTime,uAuraStrength:{value:0},uAuraPower:{value:2.5},uAuraBias:{value:.06},uAuraGlow:{value:2.6},uAuraPulse:{value:.22},uAuraPulseSpeed:{value:3.2},uAuraFlicker:{value:.2},uAuraFlickerSpeed:{value:20},uAuraVeins:{value:.6},uAuraVeinScale:{value:5.5},uAuraVeinSpeed:{value:1.3},uAuraVeinSharp:{value:.6},uAuraScan:{value:.45},uAuraScanSpeed:{value:.5},uAuraScanWidth:{value:.18},uAuraBaseY:{value:0},uAuraHeight:{value:1.8},uAuraColorRim:{value:new t(.5,.79,1)},uAuraColorCore:{value:new t(.92,.97,1)},uAuraColorVein:{value:new t(.29,.57,1)}},E=`
  varying vec3 vAuraBind;
  varying vec3 vAuraWorld;
`,D=`
  uniform float uTime;
  uniform float uAuraStrength;
  uniform float uAuraPower;
  uniform float uAuraBias;
  uniform float uAuraGlow;
  uniform float uAuraPulse;
  uniform float uAuraPulseSpeed;
  uniform float uAuraFlicker;
  uniform float uAuraFlickerSpeed;
  uniform float uAuraVeins;
  uniform float uAuraVeinScale;
  uniform float uAuraVeinSpeed;
  uniform float uAuraVeinSharp;
  uniform float uAuraScan;
  uniform float uAuraScanSpeed;
  uniform float uAuraScanWidth;
  uniform float uAuraBaseY;
  uniform float uAuraHeight;
  uniform vec3  uAuraColorRim;
  uniform vec3  uAuraColorCore;
  uniform vec3  uAuraColorVein;
  varying vec3  vAuraBind;
  varying vec3  vAuraWorld;
`,O=`
  if (uAuraStrength > 0.001) {
    vec3  N   = normalize(normal);
    vec3  V   = normalize(vViewPosition);
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    /* --- the rim --- */
    float rim = pow(1.0 - ndv, max(uAuraPower, 0.05)) + uAuraBias;
    rim = clamp(rim, 0.0, 2.0);

    /* --- the veins, in the bind pose so they stay welded to the skin --- */
    // Scrolled downward: the charge reads as running *up* the body, and the
    // pattern has to travel the other way for that to be what you see.
    vec3  vp    = vAuraBind * uAuraVeinScale + vec3(0.0, -uTime * uAuraVeinSpeed, uTime * 0.27);
    float field = fbm3(vp);
    // Distance to the zero crossing, thresholded — the same trick the meteor's
    // lava seams use, and the reason these read as filaments and not blotches.
    float width = mix(0.42, 0.045, clamp(uAuraVeinSharp, 0.0, 1.0));
    float vein  = 1.0 - smoothstep(0.0, width, abs(field));

    /* --- the band sweeping up the body --- */
    float h    = (vAuraWorld.y - uAuraBaseY) / max(uAuraHeight, 0.01);
    // The sweep starts below the feet and ends above the head, so the band is
    // fully off screen between passes rather than clipping at the ankles.
    float head = fract(uTime * uAuraScanSpeed) * 1.4 - 0.2;
    float d    = (h - head) / max(uAuraScanWidth, 0.01);
    float band = exp(-d * d);

    /* --- how hard all of it is driven --- */
    float pulse   = 1.0 + uAuraPulse * sin(uTime * uAuraPulseSpeed);
    float flicker = 1.0 - uAuraFlicker * hash11(floor(uTime * uAuraFlickerSpeed) * 1.37);

    vec3 aura = mix(uAuraColorRim, uAuraColorCore, smoothstep(0.35, 1.0, rim)) * rim;
    // Veins are brightest where the surface turns away, so they gather into the
    // rim instead of sitting flat across the chest.
    aura += uAuraColorVein * vein * uAuraVeins * (0.35 + 0.85 * rim);
    aura += uAuraColorCore * band * uAuraScan;
    aura *= pulse * flicker * uAuraStrength * uAuraGlow;

    totalEmissiveRadiance += aura;
    // A touch of it in the albedo as well: charged skin, not a decal floating
    // in front of it.
    diffuseColor.rgb += uAuraColorVein * vein * uAuraVeins * uAuraStrength * 0.06;
  }
`;function k(e,t){return t.registerShadowCasterWithPatch(e,e=>{Object.assign(e.uniforms,T),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${E}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vAuraBind = transformed;`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
         vAuraWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${D}\n${b}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${O}`)})}var A=new Map;function j(e,t=0,n=1.8,r=o.boost,i=`boost`){let a=A.get(i);a||(a={strength:0,baseY:t,height:n,config:r},A.set(i,a)),a.strength=Math.max(0,e),a.baseY=t,a.height=n,a.config=r;let s=a;for(let e of A.values())e.strength>s.strength&&(s=e);M(s)}function M({strength:e,baseY:t,height:n,config:r}){let i=r,a=o.global;T.uAuraStrength.value=Math.max(0,e)*i.fresnel*a.fresnel,T.uAuraPower.value=i.fresnelPower,T.uAuraBias.value=i.fresnelBias,T.uAuraGlow.value=i.fresnelGlow*a.glow*a.shaderIntensity,T.uAuraPulse.value=i.fresnelPulse,T.uAuraPulseSpeed.value=i.fresnelPulseSpeed,T.uAuraFlicker.value=i.fresnelFlicker,T.uAuraFlickerSpeed.value=i.fresnelFlickerSpeed,T.uAuraVeins.value=i.veins,T.uAuraVeinScale.value=i.veinScale*a.noiseFrequency,T.uAuraVeinSpeed.value=i.veinSpeed*a.noiseSpeed,T.uAuraVeinSharp.value=i.veinSharp,T.uAuraScan.value=i.scan,T.uAuraScanSpeed.value=i.scanSpeed,T.uAuraScanWidth.value=i.scanWidth,T.uAuraBaseY.value=t,T.uAuraHeight.value=n,T.uAuraColorRim.value.copy(w(i.colorRim)),T.uAuraColorCore.value.copy(w(i.colorCore)),T.uAuraColorVein.value.copy(w(i.colorVein))}var N=Object.freeze({WORLD:0,VFX:1,DISTORTION:2,CONTACT:3});export{o as _,x as a,u as c,g as d,c as f,p as g,_ as h,w as i,a as l,d as m,k as n,S as o,f as p,j as r,b as s,N as t,s as u,i as v,y};