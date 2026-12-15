import{Kt as e,Tr as t,_ as n,ai as r,gn as i,ii as a,kr as o,l as s,oi as c,q as l,u}from"./three.core-DmEIKn_3.js";import{c as d}from"./settings-BEnZvoAk.js";import{n as f,t as p}from"./noise.glsl-CrYxO3qP.js";import{r as m}from"./elements-BREUHrhg.js";import{n as h,r as g}from"./ontology-0_5cZvz6.js";import{r as _}from"./CombatStateManager-5t-KdG2M.js";import{_ as v,g as y,p as b}from"./runtime-CJbvQL4j.js";import{N as x,s as S}from"./simulation-TxE-2K76.js";import{h as C}from"./schema-CeRoQkIq.js";import{h as w}from"./ReplayRecorder-CkHKNsVX.js";import{t as T}from"./package-MA-KbjZM.js";import{u as E}from"./creations-CGcsPFqS.js";import{t as D}from"./labDock-B2dfW6ky.js";import{n as O}from"./comboPlan-CLeu9WAR.js";import{a as k,c as A,d as ee,f as j,g as te,h as ne,i as re,l as ie,m as M,n as ae,o as N,p as oe,r as se,s as P,t as ce,u as le}from"./quality-GG1WQqxc.js";var ue={abilityEligibility:`Cast`,healingEligibility:`Healing`,mutationEligibility:`Mutation`,reactionInhibition:`Reactions`,spatialTraversal:`Fold`,movementSpeed:`Speed`,damageMitigation:`Guard`,resourceConsumption:`Cost`,mutationStability:`Stability`,localTime:`Tempo`,projectileVelocity:`Shot speed`,projectileSteering:`Turn`,gravityVector:`Gravity`,acceleration:`Accel`,targetAcquisition:`Aim`,visibility:`Sight`,resourceRegeneration:`Regen`,statusDuration:`Duration`,elementalAmplification:`Power`,elementalExposure:`Exposure`,elementalResistance:`Damage taken`,elementalSuppression:`Power`,reactionThreshold:`Threshold`,environmentalDeposition:`Deposit`};function de(e){let t=[],n=[];for(let[r,i]of Object.entries(ue)){let a=e[r];if(a!=null){if(Array.isArray(a))a.some(Boolean)&&t.push(i+` `+a.map(e=>+e.toFixed(1)).join(`/`));else if(typeof a==`boolean`)(r===`reactionInhibition`?a:!a)?t.push(i+` blocked`):n.push(i+` on`);else if(a!==ie[r].neutral){let e=r===`projectileSteering`?+a.toFixed(2)+` rad/s`:r===`damageMitigation`||r===`environmentalDeposition`?Math.round(a*100)+`%`:`×`+Number(a.toFixed(2));t.push(i+` `+e)}}}return t.concat(n)}function fe(){let e=document.createElement(`div`);e.dataset.territoryRules=``,e.style.cssText=`position:fixed;bottom:14px;left:50%;transform:translateX(-50%);pointer-events:none;z-index:5;background:#050a18ed;color:#f5f5f5;border-bottom:2px solid #00d9b5;padding:5px 9px;border-radius:4px;font:600 12px/1.4 system-ui;text-align:center;max-width:calc(100% - 140px);width:max-content`,e.hidden=!0,document.body.append(e);let t,n;return{update(r){if(t===r&&n===window.innerWidth)return;n=window.innerWidth,t=r;let i=de(r?.values??{});e.hidden=!i.length;let a=window.innerWidth<540;e.textContent=i.slice(0,a?2:3).join(`  ·  `),e.style.borderColor=i.some(e=>e.endsWith(`blocked`))?`#ff925b`:`#00d9b5`},dispose(){e.remove()}}}function pe(e,t,n){let r=new Map,i=Math.min(32,Math.floor(256/n.length));if(n.length<2)return r;for(let a of n){if(![`ACTIVE`,`CONTESTED`,`UNSTABLE`].includes(a.state))continue;let n=[],o=0;for(let e of ne(a.boundary,32))e.forEach((t,r)=>{let i=e[(r+1)%e.length],a=Math.hypot(i[0]-t[0],i[2]-t[2]);a&&n.push({p:t,q:i,len:a,end:o+=a})});let s=0,c=[];for(let r=0;r<i&&o;r++){let l=o*(r+.5)/i;for(;n[s].end<l;)s++;let{p:u,q:d,len:f,end:p}=n[s],m=1-(p-l)/f,h=u.map((e,t)=>a.origin[t]+(e+(d[t]-e)*m)*.9999),g=e.facts(h,t);if(g.domainIds.length<2||!g.domainIds.includes(a.id))continue;let _=e=>e.domainId===a.id,v=g.suppressed.some(_)?4:g.active.some(e=>_(e)&&e.contested)?3:g.active.some(e=>_(e)&&e.reinforced)?2:1;c.push({point:h,role:v})}r.set(a.id,c)}return r}function me(){let e=new u;e.setAttribute(`position`,new s(new Float32Array(99),3)),e.setAttribute(`role`,new s(new Float32Array(33),1));let n=new i(e,new t({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{shift:{value:new a},side:{value:0},health:{value:1},capture:{value:0},fade:{value:1},anchored:{value:0}},vertexShader:`
      attribute float role;
      uniform vec2 shift;
      varying float kind;
      void main(){
        kind=role;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        if(role<.5) gl_Position.xy+=shift*gl_Position.w;
        gl_PointSize=role<.5?34.:10.;
      }`,fragmentShader:`
      varying float kind;
      uniform float side,health,capture,fade,anchored;
      void main(){
        vec2 p=gl_PointCoord*2.-1., a=abs(p);
        vec3 ink=vec3(.012,.019,.042);
        vec3 c=side>0.?vec3(.055,1.,.64):side<0.?vec3(1.,.23,.045):vec3(.82);
        float d;
        if(kind<.5){
          p.y+=.15;
          float frame=abs(p.x)+abs(p.y);
          d=frame-.66;
          float mark=side>0.?abs(length(p)-.18):side<0.?abs(abs(p.x)-abs(p.y)):abs(p.y);
          if(mark>.076 || frame>.35) c=ink;
          if(frame>.45 && frame<.55) c=vec3(.91,.95,1.);
          if(anchored>.5 && a.x>.48 && a.x<.80 && abs(p.y)<.23){
            d=-1.;
            c=a.x>.58 && abs(p.y)<.14?vec3(1.,.78,.28):ink;
          }
          if(a.x<.76 && p.y>.53 && p.y<.84){
            d=-1.;
            c=abs(p.y-.68)<.073 && p.x<health*1.36-.68 && a.x<.68?vec3(.89,.94,1.):ink;
          }
          if(capture>0. && p.y<-.58 && a.x<.68){
            d=-1.;
            c=p.x<capture*1.36-.68?vec3(1.,.62,.08):ink;
          }
        }else{
          if(kind>3.5){ d=abs(a.y-.30)-.12;c=vec3(.81,.77,1.); }
          else if(kind>2.5){ d=abs(a.x-a.y)-.18;c=vec3(1.,.56,.12); }
          else if(kind>1.5){ d=min(a.x,a.y)-.15;c=vec3(.16,1.,.72); }
          else d=abs(a.x+a.y-.46)-.14;
          d=max(d,max(a.x,a.y)-.65);
          if(d>0.) c=ink;
        }
        gl_FragColor=vec4(c,fade*(1.-smoothstep(0.,.18,d)));
      }`}));return n.layers.set(f.VFX),n.frustumCulled=!1,n.renderOrder=12,n}var he=new r(0,1,0),F=new r;function ge(e,t,n,r){let i=e.children[0],a=i.material.uniforms,{position:o,role:s}=i.geometry.attributes,c=(t,n,r,i)=>{F.fromArray(n).sub(e.position),F.y+=i,F.applyAxisAngle(he,-e.rotation.y).divide(e.scale),o.setXYZ(t,F.x,F.y,F.z),s.setX(t,r)};a.side.value=!t.ownerId||!t.teamId||t.teamId===`neutral`||!n?0:t.teamId===n.teamId||t.ownerId===n.id?1:-1,a.anchored.value=Number(!!t.anchor),a.health.value=(t.anchor??t).integrity/t.definition.integrity,a.capture.value=(t.capture?.progress??0)/100,a.fade.value=1-e.material.uniforms.uFall.value,c(0,t.anchor?.position??t.origin,0,t.anchor?2.55:1.85);let l=1;for(let e of r??[])c(l++,e.point,e.role,.13);o.needsUpdate=s.needsUpdate=!0,i.geometry.setDrawRange(0,l)}function _e(e){let t=new c,n;function r(r,i,a){if(a===n)return;n=a,r.getCurrentViewport(t);let o=[];for(let{mesh:n}of e.values()){let e=n.children[0],r=e.material.uniforms.shift.value.set(0,0);if(F.fromBufferAttribute(e.geometry.attributes.position,0).applyMatrix4(e.matrixWorld).project(a),Math.abs(F.z)>1||Math.abs(F.x)>1||Math.abs(F.y)>1)continue;let i=F.x*t.z/2,s=F.y*t.w/2;for(let e of[0,32,-32,64,-64,96,-96])if(!(Math.abs(i+e)>t.z/2-14||o.some(t=>Math.abs(i+e-t.x)<30&&Math.abs(s-t.y)<29))){r.x=2*e/t.z,o.push({x:i+e,y:s});break}}}for(let{mesh:t}of e.values())t.children[0].onBeforeRender=r}function ve(e){let n=new u,r=new s(new Float32Array(168),3),a=new s(new Float32Array(56),1);n.setAttribute(`position`,r),n.setAttribute(`strength`,a);let o=new t({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float strength;
      varying float v;
      void main(){
        v=strength;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=4.+6.*strength;
      }`,fragmentShader:`
      varying float v;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 c=mix(vec3(.04,.08,.16),vec3(.52,.94,1.),1.-smoothstep(.22,.32,r));
        gl_FragColor=vec4(c,v*(1.-smoothstep(.35,.5,r)));
      }`}),c=new i(n,o);return c.layers.set(f.VFX),c.renderOrder=8,c.frustumCulled=!1,c.visible=!1,e.add(c),{update(e,t){let i=0;if(!t&&e)for(let t of e.correctedFlights()){let e=t.history,n=Math.min(6,e.length);for(let o=n;o>=0;o--){let[n,s,c]=o?e[e.length-o]:t.position;r.setXYZ(i,n,s+.17,c),a.setX(i++,1-o/7)}}n.setDrawRange(0,i),c.visible=i>0,i&&(r.needsUpdate=a.needsUpdate=!0)},dispose(){c.removeFromParent(),n.dispose(),o.dispose()}}}var ye=8,be=120,xe=new Set([`frozen`,`rooted`,`entangled`,`stunned`,`immobilized`,`silenced`,`interrupted`]),Se=e=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite);function Ce(e,t,n){let r=e.boundary;if(r.kind!==`composite`||r.parts.length!==2||(r.motion??`static`)!==`static`||r.parts.some(e=>e.kind!==`cylinder`||!e.offset||e.offset[1]!==0||e.r<=n))return null;let i=Math.cos(r.yaw??0),a=Math.sin(r.yaw??0),o=r.parts.map(t=>{let[r,,o]=t.offset;return{origin:[e.origin[0]+i*r+a*o,e.origin[1],e.origin[2]-a*r+i*o],boundary:{...t,r:t.r-n}}});M(o[0],t)||o.reverse();let[s,c]=o,l=c.origin[0]-s.origin[0],u=c.origin[2]-s.origin[2],d=Math.hypot(l,u);if(d>ye||d<=r.parts[0].r+r.parts[1].r||!M(s,t))return null;let f=[t[0]+l,t[1],t[2]+u];return M(c,f)?f:null}function we(e,t){let{manager:n,engine:r}=t,i=e=>t.lastResult={ok:!1,reason:e},a=n.mechanics,o=n.entities.get(`caster`);if(!e.combat?.enabled||e.combat.manager!==n||n.territory!==t||t.paused||e.paused||!o?.alive||o.pendingKill||!o.health||!d.move.enabled||!a||!e.character.root.visible||e.locomotion.dashing||e._summonOut()||e.abilities.active.length||o.statuses.some(e=>xe.has(e.tag))||!(a.speed(`caster`)>0)||a.actors.get(`caster`)?.recoveryUntil>n.tick||a.pending.some(e=>e.ownerId===`caster`))return i(`movement locked`);if(r.tick-(t.lastFoldTick??-1/0)<be)return i(`fold cooldown`);let s=e.character.position.toArray(),c=d.move.bodyRadius;if(!Se(s)||!Se(o.position)||s.some((e,t)=>Math.abs(e-o.position[t])>.001)||!(c>0)||!Number.isFinite(c))return i(`unconfirmed position`);let l={id:o.id,teamId:o.teamId,element:`cosmic`},u=e=>e.values.spatialTraversal&&e.values.abilityEligibility!==!1&&e.active.find(e=>e.channel===`spatialTraversal`&&e.value)?.domainId,f=u(r.facts(s,l)),p=r.instances.find(e=>e.id===f);if(!p||!p.ownerId||p.teamId!==o.teamId||p.state!==`ACTIVE`)return i(`no allied active fold`);let m=Ce(p,s,c),h=Math.min(d.move.arenaRadius,a.b.arenaRadius)-c;if(!Se(m)||![s,m].every(e=>Math.hypot(e[0],e[2])<=h)||u(r.facts(m,l))!==f||u(r.facts(m,l,s))!==f)return i(`invalid fold path`);let g={kind:`capsule`,ax:s[0],az:s[2],bx:m[0],bz:m[2],r:c},v=a.worldshape;if(v.blocked(s,m,c)||s[1]!==0||v.heightAt(m)!==0||[...v.regions.values()].some(e=>_(g,{kind:`disc`,x:e.position[0],z:e.position[2],r:a.preset(e).radius})))return i(`terrain blocks fold`);for(let e of n.entities.values())if(!(e===o||!e.alive)&&(!Se(e.position)||_(g,{kind:`disc`,x:e.position[0],z:e.position[2],r:d.dummies.bodyRadius})))return i(`occupied path`);return n.setPosition(o.id,...m),e.character.position.fromArray(m),t.lastFoldTick=r.tick,t.lastResult={ok:!0,id:f,destination:m,tick:r.tick}}var I=`caster`,Te=Object.freeze({}),Ee=new Set([`create`,`cancel`,`step`,`action`,`removeOwner`,`queue`]),De=new Set([`frozen`,`stunned`,`immobilized`,`interrupted`,`silenced`]),Oe=new Set([`ACTIVE`,`CONTESTED`,`UNSTABLE`,`SUPPRESSED`]),L=e=>e?.alive&&!e.pendingKill&&e.health>0&&e.teamId&&e.teamId!==`neutral`&&Array.isArray(e.position)&&e.position.length===3&&e.position.every(e=>Number.isFinite(e)&&Math.abs(e)<=1e6),ke=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Ae=24,je=class{constructor(e,t,n=7){if(e.budget.tickRate!==30)throw Error(`territories require the 30 Hz UCSM adapter`);this.manager=e,this.world=t,this.reset(n),e.territory=this,this.unsubscribe=e.onEvent(e=>this.commit(e))}reset(e=7){this.engine=new P({seed:e}),this.seed=e,this.aimYaw=null,this.awaiting=new Map,this.serial=0,this.starts=new Set,this.registeredRival=this.manager.entities.has(`rival`),this.nextChallenge=0,this.nextCombatChallenge=0,this.lastFoldTick=null,this.pending=null,this.log=[],this.start=this.engine.snapshot(),this.lastResult=null,this.metrics={deposits:0,refusals:0,steps:0}}dispose(){this.unsubscribe(),this.disarm(),this.disabled=!0,this.manager.territory===this&&delete this.manager.territory,this.manager.catalyst?.engine.territory===this&&delete this.manager.catalyst.engine.territory,this.mutation?.territory===this&&delete this.mutation.territory}attachMutation(e){this.mutation&&this.mutation!==e&&delete this.mutation.territory,this.mutation=e,e&&(e.territory=this)}record(e,...t){if(!Ee.has(e))return this.lastResult={ok:!1,reason:`unsupported host command`};let n;try{n=A(t,2048)}catch{return this.lastResult={ok:!1,reason:`invalid command data`}}this.log.length>=1800&&(this.start=this.engine.snapshot(),this.log=[]);let r=this.engine[e](...n);return this.log.push(C([e,...n])),e!==`step`&&(this.lastResult=r),r}replay(){let e=new P({seed:this.seed});e.restore(this.start);for(let[t,...n]of this.log){if(!Ee.has(t))return this.lastResult={ok:!1,reason:`invalid replay operation`};e[t](...n)}let t=e.hash();return this.lastResult={ok:t===this.engine.hash(),hash:t,commands:this.log.length}}arm(e){if(this.disabled||this.paused||!L(this.manager.entities.get(I)))return this.lastResult={ok:!1,reason:`inactive caster or paused`};this.aimYaw=null,this.pending=null;try{this.pending=C(ee(A(e)))}catch{return this.lastResult={ok:!1,reason:`invalid definition`}}return this.lastResult={ok:!0,armed:e.id}}aim(e){this.pending&&Number.isFinite(e?.x)&&Number.isFinite(e?.z)&&Math.hypot(e.x,e.z)>.001&&(this.aimYaw=Math.atan2(e.x,e.z))}disarm(){this.pending=null,this.aimYaw=null,this.awaiting.clear()}challenge(){let{manager:e,engine:t}=this,n=e.entities.get(I),r=e.mechanics,i=e=>this.lastResult={ok:!1,reason:e};if(this.disabled||this.paused||e.territory!==this||!L(n)||n.statuses.some(e=>De.has(e.tag))||r?.actors.get(I)?.recoveryUntil>e.tick||r?.pending.some(e=>e.ownerId===I)||this.values(I).abilityEligibility===!1)return i(`challenge unavailable`);if(t.tick<this.nextChallenge||e.tick<this.nextCombatChallenge)return i(`challenge cooldown`);let a=n.position,o;for(let e of t.instances){if(!Oe.has(e.state)||!e.ownerId||e.ownerId===I||!e.teamId||e.teamId===n.teamId||e.teamId===`neutral`||e.conflict?.type===`fuse`)continue;let i=e.anchor&&ke(a,e.anchor.position)<=3,s=i?e.anchor.position:e.origin;if(!i&&(!e.definition.contestable||e.lockedUntil>t.tick||e.capture?.tick===t.tick||!M(e,a))||r?.worldshape.blocked(a,s))continue;let c=ke(a,s);!Number.isFinite(c)||o&&(c>o.range||c===o.range&&e.id>=o.id)||(o={id:e.id,range:c,type:i?`damageAnchor`:`capture`})}if(!o)return i(`no reachable rival anchor or occupied territory`);let{id:s,type:c}=o,l=this.action(s,c===`damageAnchor`?{type:c,actorId:I,amount:35}:{type:c,actorId:I,teamId:n.teamId,position:a,amount:25});if(!l.ok)return l;this.nextChallenge=t.tick+Ae,this.nextCombatChallenge=e.tick+Ae/2;let u=t.instances.find(e=>e.id===s);return this.lastResult={ok:!0,id:s,type:c,nextTick:this.nextChallenge,...c===`damageAnchor`?{remaining:u.anchor.integrity}:{progress:u.ownerId===I?100:u.capture.progress}}}action(e,t){return this.record(`action`,e,t)}cancel(e){return this.record(`cancel`,e)}interrupt(e){e===I&&this.disarm(),this.engine.instances.some(t=>(Oe.has(t.state)||t.state===`FORMING`)&&(t.anchor?.id===e||t.ownerId===e||t.boundary.motion===`follow`&&(t.boundary.followIds??[t.followId]).includes(e)))&&this.record(`removeOwner`,e)}place(e,t=!1){let n=this.manager.entities.get(I);return!L(n)||this.paused||this.disabled?this.lastResult={ok:!1,reason:`inactive caster or paused`}:this.record(`create`,e,{ownerId:t?`rival`:I,teamId:t?`opponents`:n.teamId,castId:`lab-`+ ++this.serial,origin:[...n.position]})}commit(e){if(e.type===`interrupt`)for(let t of e.targetIds)this.interrupt(t);if(e.type===`hit`)for(let t of e.targetIds){let e=this.manager.entities.get(t);(!e?.alive||e.pendingKill||e.health<=0)&&this.interrupt(t)}if(e.type!==`cast-start`||e.ownerId!==I||this.disabled)return;let t=this.manager.entities.get(I);if(!L(t)||t.teamId!==e.teamId||typeof e.castId!=`string`||!e.castId.trim()||e.castId.length>128||e.depth>0||e.reaction){this.pending&&(this.lastResult={ok:!1,reason:`unauthorized cast`});return}if(this.starts.has(e.castId)){this.pending&&(this.lastResult={ok:!1,reason:`duplicate cast`});return}if(this.starts.add(e.castId),this.starts.size>4096&&this.starts.delete(this.starts.values().next().value),!this.pending||this.paused)return;let n=this.pending;if(this.aimYaw!=null&&[`cone`,`corridor`].includes(n.boundary.kind)&&(n={...n,boundary:{...n.boundary,yaw:(n.boundary.yaw??0)+this.aimYaw}}),this.pending=null,this.aimYaw=null,e.mechanic!==`standard`){if(!this.manager.mechanics?.pending.some(t=>t.id===e.castId&&t.ownerId===I&&t.family===e.mechanic&&t.uid===e.abilityUid))return this.lastResult={ok:!1,reason:`unmatched anticipation`};let{castId:t,teamId:r,abilityUid:i,element:a}=e;this.awaiting.set(t,{event:{castId:t,teamId:r,abilityUid:i,element:a},def:n});return}this.admit(e,n,t)}activation(e,t){let n=this.awaiting.get(e);if(n){if(this.awaiting.delete(e),t)return this.lastResult={ok:!1,reason:t};this.admit(n.event,n.def,this.manager.entities.get(I))}}admit(e,t,n){if(this.disabled||this.paused||!e.castId||!e.abilityUid||!L(n)||n.teamId!==e.teamId||this.values(I,e.element).abilityEligibility===!1){this.lastResult={ok:!1,reason:`unauthorized cast`};return}this.record(`create`,t,{ownerId:I,teamId:n.teamId,castId:e.castId,abilityId:e.abilityUid,origin:[...n.position]})}values(e,t){let n=this.manager.entities.get(e);return n&&!this.paused&&!this.disabled&&this.engine.instances.length?this.engine.facts(n.position,{id:e,teamId:n.teamId,element:t}).values:Te}damage(e,t,n){let r=this.values(e.ownerId,e.element),i=this.values(t,e.element),a=(r.elementalAmplification??1)*(r.elementalSuppression??1)*(i.elementalResistance??1)*(i.elementalExposure??1)*(1-(i.damageMitigation??0));return a===1?n:Math.min(10,n*Math.min(2,Math.max(.1,a)))}at(e,t,n,r,i){return!e||this.paused||this.disabled||!this.engine.instances.length?Te:this.engine.facts(e,{id:t,teamId:n,element:r},i).values}advance(){if(!(this.paused||this.disabled)){this.manager.catalyst&&(this.manager.catalyst.engine.territory=this);for(let e=0;e<2;e++)this.step(e===1)}}step(e=!1){let t={};this.registeredRival||=this.manager.entities.has(`rival`),(this.pending||this.awaiting.size)&&!L(this.manager.entities.get(I))&&this.disarm();for(let e of this.engine.instances){if(!Oe.has(e.state)&&e.state!==`FORMING`)continue;let n=this.manager.entities.get(e.ownerId);if(e.ownerId&&(e.ownerId!==`rival`||this.registeredRival)&&!n||n&&!L(n)){this.interrupt(e.ownerId);continue}if(e.anchor){let n=this.manager.entities.get(e.anchor.id);if(n?.alive&&!n.pendingKill&&n.health>0)t[e.anchor.id]=[...n.position];else if(n||e.anchor.id!==e.id+`@anchor`){this.cancel(e.id);continue}}if(e.boundary.motion===`follow`)for(let n of e.boundary.followIds??[e.followId]){let r=this.manager.entities.get(n);r?.alive&&!r.pendingKill&&r.health>0?t[n]=[...r.position]:n===`rival`&&!r&&!this.registeredRival?t.rival=e.origin:n&&this.cancel(e.id)}}if(this.record(`step`,t,e),this.metrics.steps++,this.paused||this.disabled)return;let n=this.engine.tick,r=0;for(let e of this.engine.instances){if((n-Math.max(e.activationTick,e.createdTick+1))%60||!e.definition.rules.some(e=>e.channel===`environmentalDeposition`))continue;let t=this.engine.facts(e.origin,{id:e.ownerId,teamId:e.teamId,element:e.definition.element}),i=t.active.filter(e=>e.channel===`environmentalDeposition`);if(!(!i.some(t=>t.domainId===e.id)||!(t.values.environmentalDeposition>0))){if(r++>=16||!this.world||this.manager.catalyst?.genesisBridge?.enabled===!1){this.metrics.refusals++,this.lastResult={ok:!1,reason:`deposit capacity or Genesis unavailable`,id:e.id};continue}this.world.enqueue({eventId:`territory/`+e.id+`/`+n,element:e.definition.element,position:e.origin,radius:Math.min(2,e.boundary.r),intensity:t.values.environmentalDeposition/i.length,ownerId:e.ownerId,castId:e.castId,abilityUid:e.abilityId}),this.metrics.deposits++}}}inspect(){let[e,,t]=this.manager.entities.get(I)?.position??[0,0,0],n=this.mutation?[]:[...new Set(this.engine.instances.flatMap(e=>e.definition.rules.map(e=>e.channel).filter(e=>[`localTime`,`projectileVelocity`,`projectileSteering`,`visibility`,`targetAcquisition`,`mutationEligibility`,`mutationStability`].includes(e))))];return{genesis:this.world?S(this.world,e,t):null,catalyst:{...this.manager.catalyst?.engine.counts},metamorphosis:this.mutation?{enabled:!0,mutations:this.mutation.stats.mutations}:{enabled:!1,reason:`opt-in required`,unsupported:n},entities:[...this.manager.entities.values()].slice(0,128).map(({id:e,teamId:t,position:n})=>({id:e,teamId:t,position:[...n]})),lastResult:this.lastResult,metrics:{...this.metrics}}}},{sin:R,cos:z,PI:B}=Math,V=2*B,H=e=>R(B*e),U=e=>1-.996*e,W=e=>Math.sqrt(Math.max(0,H(e))),G=()=>1;function Me(e,t,n){let r=t%2?-1:1,i=(e,t,r,i,a=0)=>n(24,4,n=>[e*z(n*V),t+e*R(n*V)*z(r),a+e*R(n*V)*R(r)],i,G),a=(e,t,r,i)=>n(6,7,n=>[e,t+(2*n-1)*i,r],i,W);switch(e){case`fire`:for(let e of[-1,0,1])n(12,5,t=>[e*.23*U(t)+.22*R(6*t+e)*t,t*(1.4-.58*Math.abs(e)),.2*H(t+e*.2)],e?.115:.18,e=>U(e)*(.8+.4*R(5*e)));a(.08,1.49,.1,.055);break;case`frost`:for(let e of t%3==0?[-1,0,1]:[0,r]){n(4,5,t=>[e*.46*t,t*(1.36-.65*Math.abs(e)),-.22*t],.16,e=>e<.7?1-.36*e:U(e)*2);for(let t of[-1,1])n(2,4,n=>[e*.2+t*.17*n,.4+.28*n,-.1],.047,U)}break;case`storm`:for(let e of[-1,1])n(5,5,t=>[e*.23,.73*t,.05],.047,G),a(e*.23,.76,.05,.09),n(8,3,t=>[e*.23*U(t)+.09*R(38*t+e)*H(t),.76+.7*t,.12*R(15*t)*H(t)],.04,U);break;case`water`:for(let e=0;e<4;e++)n(16,5,t=>[-.67+1.35*t+.12*R(t*V),(.25+.15*e)*H(t)+.12,.14*e+.14*z(t*V)],.095,e=>W(e)*(.5+e));a(.38,.89,.11,.08);break;case`earth`:for(let e=-1;e<=1;e++)n(5,6,t=>[e*.32+.13*t,(1-.43*Math.abs(e))*t,.08*e],.22,e=>e<.9?1:.79);break;case`crystal`:for(let e of[-1,1])n(4,4,t=>[e*.38*H(t),1.46*t,.22*r*t],.12,W),n(2,4,t=>[e*.48,.65+.4*t,0],.105,W);n(2,5,e=>[0,.35+.81*e,.1],.19,W);break;case`wind`:for(let e=0;e<3;e++)n(16,4,t=>[1.66*t-.83,.04+t*(.51+.27*e)+.21*H(2*t),.42*R(t*4+.52*e)],.066,W);break;case`sound`:for(let e=-4;e<=4;e++)n(3,5,n=>[e*.13,.1+n*(.6+.43*z(e*1.7+t)),0],.048,G);break;case`nature`:n(12,5,e=>[.16*R(5*e),1.23*e,.11*R(8*e)],.079,U);for(let e=1;e<=6;e++){let t=e*.13,r=e%2?1:-1;n(7,4,e=>[.16*R(5*t)+r*e*.45,.16+t+.36*e+.11*H(e),.11*R(8*t)+.13*H(e)],.138,H,.28)}for(let e=0;e<5;e++)n(5,4,t=>[-.16+.21*t*z(V*e/5),1.23+.24*t,.11+.21*t*R(V*e/5)],.09,H);break;case`poison`:for(let e=0;e<3;e++){let r=(e-1)*.29,i=.46+.42*R(t+e*1.8);n(7,6,e=>[r*e,i*e,0],.13,e=>.4+.68*e**3),a(r,i+.07,0,.182),a(r,i+.39,.05,.046)}break;case`light`:for(let e=-3;e<=3;e++)n(3,3,t=>[.16*e*t,(1.56-.26*Math.abs(e))*t,0],.05,W);i(.35,.6,0,.028);break;case`holy`:for(let e=1;e<=5;e++)for(let t of[-1,1])n(8,4,n=>[t*n*(.32+.075*e),.11*e+n*(.24+.11*e),.15*H(n)],.087,H,.45);i(.24,1.3,1.18,.037);break;case`cosmic`:a(0,.73,0,.2),i(.5,.73,1.26,.026),i(.5,.73,-.53,.021),a(-.5,.73,0,.079),a(0,.73+.5*z(-.53),.5*R(-.53),.059);break;case`gravity`:for(let e=0;e<3;e++){let t=.2+e*.41;n(2,5,n=>[.09*e,t+.28*n,.066*e],.26-.043*e,W)}break;case`shadow`:for(let e of[-1,1])n(14,5,t=>[r*(.52*t*t-.31*H(t))+.13*e,t*(1.11+.34*e),.26*R(5*t)],.21,e=>U(e)*(.63+.44*H(e)));break;case`void`:for(let e of[-1,1])n(16,3,t=>[.4*e*z(t*B),.62+.57*e*R(t*B),.22*e],.121,W);n(2,4,e=>[0,.15+.94*e,0],.07,W);break;case`blood`:for(let e of[-1,1])n(8,5,t=>[.35*e*H(t),.64*t,.08*R(6*t)],.071,U);n(12,8,e=>[0,.49+.81*e,0],.206,e=>W(e)*1.73*U(e)),a(.26,.97,0,.051);break;case`arcane`:for(let e of[-1,1])n(4,4,t=>[e*.47*z(t*V),.73+e*.67*R(t*V),e*.12],.046,G),n(3,3,t=>[e*.44*z(t*V+B/2),.73+e*.44*R(t*V+B/2),0],.035,G);a(0,.73,0,.078);break;case`illusion`:for(let e=-1;e<=1;e++)n(18,4,t=>[.48*z(t*V)+e*.19,.65+.49*R(2*t*V),.32*R(t*V)+e*.11],.052,G);break;case`time`:for(let e of[-1,1])i(.28,.7+.54*e,B/2,.045),n(6,6,t=>[0,.7+e*.51*t,0],.23,e=>.14+.86*e*e),n(3,4,t=>[e*.29,.16+1.08*t,0],.029,G);break;case`motion`:for(let e=0;e<3;e++)for(let t of[-1,1])n(4,4,n=>[-.31+e*.39+.29*n,.56+t*.35*U(n),-.2*n],.082,e=>.51+.49*e);break;case`tech`:for(let e=-2;e<=2;e++){let t=.68+.39*z(e*1.46);n(3,4,n=>[.19*e*(n>.4?1:.41),n*t,0],.037,G),n(2,4,n=>[.19*e,t+.14*n,0],.085,G)}break;case`force`:for(let e=-1;e<=1;e++)n(6,4,t=>[.45*z(t*V),.65+.52*R(t*V),.18*e],e===0?.093:.039,G);n(2,4,e=>[0,.66,.5*e-.25],.28,W)}}function Ne(e,t,n,i=!0,s=null){let c=[],d=[],f=[],p=ne({...e,yaw:0},i?64:32),m=(e,t,n,r,i)=>(c.push(...e),d.push(t,n,r,i),c.length/3-1),h=0;for(let t of e.parts??[e]){let e=p.slice(h,h+(t.kind===`ring`?2:1));h+=e.length;let[n,...r]=e.map(e=>e.map(([e,,t])=>new a(e,t))),i=c.length/3;for(let t of e)for(let e of t)m(e,0,e[0],e[2],0);for(let e of o.triangulateShape(n,r))for(let t of e)f.push(i+t)}function g(e,t,n,a,o){let s=new r(t.x,0,t.z).normalize(),l=new r(s.z,0,-s.x);return(t,u,d,p,h,g=1)=>{let _=c.length/3,v=i?u:Math.min(u,4),y=i||t<7?t:Math.ceil(t*.6),b=Array.from({length:y+1},(t,i)=>{let[a,o,c]=d(i/y);return e.clone().addScaledVector(s,a*n).addScaledVector(l,c*n).add(new r(0,o*n,0))});for(let e=0;e<=y;e++){let t=e/y,i=n*p*h(t),c=b[Math.min(e+1,y)].clone().sub(b[Math.max(e-1,0)]).normalize(),u=new r().crossVectors(c,Math.abs(c.dot(l))>.94?s:l).normalize(),d=new r().crossVectors(c,u);for(let n=0;n<v;n++){let r=n*V/v,s=b[e].clone().addScaledVector(u,i*z(r)).addScaledVector(d,i*R(r)*g),c=m(s.toArray(),o,t,n/v,a);if(e){let t=_+e*v+(n+1)%v;f.push(c-v,t-v,c,t-v,t,c)}}}}}function _(e,t,n){let r=c.length/3;for(let r of[-1,1])for(let i of[-1,1])m([e.x+t*r,e.y+.002,e.z+t*i],4,r,i,n);f.push(r,r+1,r+2,r+2,r+1,r+3)}let v=new Set,y=0;for(let t of e.parts??[e])y++,t.kind===`ring`&&v.add(p[y++]);for(let n of p){let s=n.map(e=>new r(...e)),c=[0];for(let e=0;e<s.length;e++){let t=s[e],n=s[(e+1)%s.length],r=c[e]+t.distanceTo(n);c.push(r);let i=m(t.toArray(),1,c[e],0,0);m(n.toArray(),1,r,0,0),m([t.x,t.y+1.12,t.z],1,c[e],1,0),m([n.x,n.y+1.12,n.z],1,r,1,0),f.push(i,i+1,i+2,i+2,i+1,i+3)}let l=Math.sign(o.area(n.map(([e,,t])=>new a(e,t))))*(v.has(n)?1:-1),u=c.at(-1),d=Math.min(i?14:6,Math.max(3,Math.round(u/(i?2.15:4)))),p=0;for(let n=0;n<d;n++){let r=(n+.5)*u/d;for(;p+1<s.length&&c[p+1]<r;)p++;let a=s[p],o=s[(p+1)%s.length],h=a.clone().lerp(o,(r-c[p])/Math.max(1e-6,c[p+1]-c[p])),v=Math.min(1,u/d*.59)*(.81+.17*z(n*2.39))*(t===`frost`?1+.48*R(n*7.12):1),y=o.clone().sub(a);_(h,v*.91,n);for(let e=0;e<(i?5:2);e++){let t=n*5+e+1,r=h.clone().addScaledVector(y.clone().normalize(),.66*R(t*7.9)),i=.035+.045*(1+z(t*5.6)),a=m(r.toArray(),8,0,0,t);m([r.x+i,r.y+.04,r.z+i],8,.2,1,t),m([r.x-i,r.y+.06,r.z+i],8,.3,0,t),m([r.x,r.y+2*i,r.z-i],8,1,1,t),f.push(a,a+1,a+2,a,a+3,a+1,a,a+2,a+3,a+1,a+3,a+2)}if(i){let r=g(h,y,v,n*2.39,5),i=Math.min(1,e.r*.35);if([`nature`,`poison`,`blood`,`shadow`,`void`].includes(t))for(let e of[-1,0,1])r(9,4,t=>[e*.63*t+.14*R(8*t+e+n)*H(t),.036+.14*H(2*t)**2,l*i*t*(1.34+.36*z(n+e))],.104,U);else if([`frost`,`earth`,`crystal`,`fire`].includes(t))for(let e=-2;e<=2;e++){let a=.27*e,o=.18+.22*(1+R(n+2*e)),s=(t===`earth`?.33:.19)*(.7+.38*z(e+n));r(3,5,e=>[a*(1+.3*e),s*e,l*i*(o+.24*e)],.16,e=>e<.9?1-.32*e:.42)}else if([`water`,`wind`,`cosmic`,`illusion`,`motion`].includes(t))for(let e=0;e<2;e++)r(12,4,t=>[1.9*t-.95,.055+.069*H(t),l*i*(.18+.14*e+.41*H(t))],.061,W,.56);else{for(let e of[-1,1])r(4,4,t=>[e*(.17+.22*t),.045+.06*H(t),l*i*t*.95],.084,U);r(6,6,e=>[0,.11*e,0],.32,e=>1-.18*e)}}Me(t,n,g(h,y,v,n*2.39,2))}}let{kind:b,r:x,inner:S=x/2,length:C=2*x,width:w=2*x,angle:T=B/2}=e,E=new r,D=new r(1,0,0);function O(e,t,n,r=24,i=W){g(E,D,1,e,6)(r,3,e=>{let[n,r,i]=t(e);return[n,r,-i]},n,i)}function k(e,t,n=20){let r=i?n:Math.ceil(n/2);for(let n=0;n<=r;n++){let i=n/r,a=m(t(i,0),7,i,0,e);m(t(i,1),7,i,1,e),n&&f.push(a-2,a-1,a,a,a-1,a+1)}}if(b===`sphere`&&t===`gravity`){let[t,n,r]=s?.rules?.find(e=>e.channel===`gravityVector`)?.value??[3,-4,0],i=Math.atan2(r,t)+(e.yaw??0),a=(e,t,n)=>[e*z(i)-n*R(i),t,n*z(i)+e*R(i)];for(let e=-2;e<=2;e++){let i=e*x*.38,o=Math.sqrt(x*x-i*i);O(e,e=>a(o*R(B*e*.5),o*z(B*e*.5),i),.037,24,G);let s=Math.min(.87,Math.hypot(t,r)/Math.max(.1,Math.abs(n)));O(e+.34,e=>a(o*(-.42+s*e*e),o*.86*(1-e),i),.054)}}if(b===`hemisphere`&&t===`sound`){for(let e=1;e<=3;e++){let t=x*e*.295,n=Math.sqrt(x*x-t*t);for(let r=0;r<4;r++)O(r+e*.34,i=>{let a=(r+.055+.89*i+e*.21)*B/2;return[n*z(a),t+.043*R(5*B*i),n*R(a)]},.035,16)}for(let e=0;e<4;e++)O(e,t=>{let n=e*B/2;return[x*z(n)*z(t*B/2),x*R(t*B/2),x*R(n)*z(t*B/2)]},.027)}if(b===`hemisphere`&&t===`arcane`){for(let e=0;e<6;e++){let t=(t,n)=>{let r=e*B/3+1.66*t+n*.24*H(t);return[x*z(r)*z(t*B/2),x*R(t*B/2),x*R(r)*z(t*B/2)]};k(e,t),O(e,e=>t(e,0),.039)}for(let e=0;e<2;e++)O(e,t=>{let n=t*V,r=x*(.16+.08*e);return[r*z(n),x*(.975-.038*e),r*R(n)]},.032,28,G)}if(b===`cone`){if(t===`fire`){for(let e=0;e<5;e++)k(e,(t,n)=>{let r=((e+t)/5-.5)*T,i=x-.42*H(t)*n;return[i*R(r),n*(.21+1.25*H(t)),i*z(r)]});for(let e=-3;e<=3;e++)O(e,t=>{let n=e*T*.124+.05*R(17*t+e)*H(t);return[x*t*R(n),.046+.044*H(t),x*t*z(n)]},.065)}if(t===`light`)for(let e=-3;e<=3;e++){let t=e*T/6;k(e,(e,n)=>[x*e*R(t),.11+n*(.6+1.74*e),x*e*z(t)]),O(e,e=>[x*e*R(t),.11+.18*e,x*e*z(t)],.034)}}if(b===`corridor`){if(t===`storm`)for(let e=0;e<3;e++)O(10+e,t=>[w*(t-.5)*.94,.67+H(t)*(.35+.15*R(t*58+e)),C*(e+1)/4+.21*R(83*t+e)*H(t)],.054,26);if(t===`wind`)for(let e of[-1,1])O(8+e,t=>[e*(.44+.23*R(t*9)),.046+.09*H(t),C*t],.041,32);for(let e of[-1,1])if(t===`storm`)for(let t=0;t<4;t++)O(t,n=>[e*w*(.465+.025*R(n*83)*H(n)),.67+.33*H(n)+.24*H(n)*R(42*n+t),C*(t+n)/4],.045,16);else if(t===`wind`)for(let t=0;t<3;t++)O(t,n=>[e*w*(.32+.055*t+.05*R(8*n+t)),.11+(.25+.36*t)*n+.15*H(n*3),C*n],.075,36)}if(b===`capsule`){for(let e of[-1,1])if(t===`water`)for(let t=0;t<3;t++)k(t,(n,r)=>[e*x*(.58+.14*t+.043*R(n*13+t)-.12*r),.033+r*(.2+.21*t+.15*z(17*n+t)),C*(n-.5)],28);else if(t===`shadow`)for(let t=0;t<7;t++)k(t,(n,r)=>[e*x*(.92-.25*n),r*H(n)*(.71+.7*R(t)**2),C*((t+n)/7-.5)+.51*r],9);else if(t===`motion`){for(let t=0;t<3;t++)O(t,n=>[e*x*(.55+.16*t),.075+.11*t,C*(n-.5)],.048,8);for(let e of[-1,1])O(1,t=>[x*z(B*t),.14+.28*H(t),e*(C/2+x*R(B*t))],.069)}}if(b===`ring`){let e=t===`holy`?8:11;for(let n=0;n<e;n++)t===`holy`&&O(n,t=>{let r=(n+.5)*V/e;return[z(r)*(S+(x-S)*t),.06+.14*H(t),R(r)*(S+(x-S)*t)]},.046,10),t===`void`&&k(n,(t,r)=>{let i=(n+t)*V/e+.16*r;return[(S+.46*r)*R(i),r*(.32+H(t)),(S+.46*r)*z(i)]})}if(b===`composite`&&t===`cosmic`)for(let t of e.parts){let[e,n,r]=t.offset??[0,0,0];for(let i of[-1,1])O(i,a=>[e+.26*i*H(a),n+t.r*.89*H(a),r+t.r*.88*z(a*B)],.047)}if(b===`terrain`&&t===`nature`){let[t,n]=e.slope??[0,0];for(let e=0;e<9;e++){let r=(r,i)=>{let a=e*V/9+.16*R(r*8+e)+i*(r-.57)*.41,o=x*r*z(a),s=x*r*R(a);return[o,o*t+s*n+.046+.077*H(r*4)**2,s]};O(e,e=>r(e,0),.132,26,U);for(let t of[-1,1])O(e,e=>r(.57+.38*e,t),.068,10,U)}}if(b===`terrain`&&t===`frost`){let[t,n]=e.slope??[0,0];for(let e=0;e<9;e++)O(e,r=>{let i=e*V/9+.058*R(43*r+e),a=x*(1-.62*r)*z(i),o=x*(1-.62*r)*R(i);return[a,a*t+o*n+.031,o]},.079,9,U)}if(b===`cylinder`){if(t===`poison`)for(let e=0;e<9;e++)k(e,(t,n)=>{let r=(e+t)*V/9,i=x*(.87+.09*n);return[i*R(r),(.41+.67*H(t))*n,i*z(r)]});if(t===`time`)for(let e=0;e<12;e++)O(e,t=>{let n=e*V/12,r=x*(1-(e%3==0?.41:.21)*t);return[r*z(n),.04,r*R(n)]},e%3==0?.066:.037,5,G)}if(b===`box`)for(let e of[-1,1]){if(t===`earth`)for(let t=0;t<3;t++)O(t,n=>[w*(n-.5),.04+.17*t+.11*H(n*6)**2,e*(C*.5-.29+.11*t)],.132,24,G);if(t===`tech`)for(let t=-1;t<=1;t++)O(t,n=>[e*w*(.5-.33*n),.065,C*(.22*t+.072*Math.min(1,Math.max(0,6*n-2)))],.046,12,G);if(t===`illusion`)for(let t=0;t<4;t++)k(t,(n,r)=>[e*w*(.47-.042*r),.12+1.64*r,C*((t+.12+.76*n)/4-.5)],5)}if(b===`polygon`){let n=e.points;for(let e=0;e<n.length;e++){let[r,i]=n[e],[a,o]=n[(e+1)%n.length];if(t===`crystal`)for(let t of[-1,1])k(e,(e,n)=>[r+(a-r)*.21*e*t,n*(1.84-1.29*e),i+(o-i)*.21*e*t],4);if(t===`force`)for(let e=0;e<3;e++)O(e,t=>[r+(a-r)*t,.08+.32*e+.36*H(t),i+(o-i)*t+.16*e],.074,12);if(t===`blood`)for(let t of[-1,1])O(e,e=>[r*e+.25*t*H(e*3),.045+.055*H(e*4)**2,i*e+.22*t*H(e*4)],.083,18)}}if(n){let e=g(new r,new r(1,0,0),1,0,3);e(2,6,e=>[0,.17+.79*e,0],.245,W);for(let t=0;t<4;t++)e(6,4,e=>[.32*z(e*2+t*B/2),.1+.75*e,.32*R(e*2+t*B/2)],.055,U)}let A=new u;return A.setAttribute(`position`,new l(c,3)),A.setAttribute(`aRelief`,new l(d,4)),A.setIndex(f),A}var Pe=`
attribute vec4 aRelief;
uniform float uTime, uGrowth, uStill, uMode, uFall;
uniform vec3 uAnchor;
varying vec4 vRelief;
varying vec3 vPosition, vEye, vWorld;
void main() {
  vec3 p = position;
  float t = aRelief.y;
  float phase = uTime * 2. + aRelief.w;
  float moving=1.-uStill;
  float phaseOffset=aRelief.w*2.37;
  if(aRelief.x>7.5){
    if(uFall<=0. || uStill>.5){gl_Position=vec4(2.,2.,2.,1.);return;}
    float seed=fract(phaseOffset*.381966);
    float age=clamp((uFall-.27*seed)*1.43,0.,1.);
    float arc=4.*age*(1.-age);
    vec2 dir=vec2(cos(phaseOffset),sin(phaseOffset));
    float reach=.42+seed*1.54;
    p.y+=arc*reach;
    p.xz+=dir*reach*age;
    if(uMode==0.||uMode==9.||uMode==14.){
      p.y+=age*(uMode==0.?2.7:uMode==9.?1.2:.38);
      p.xz+=dir.yx*sin(age*6.)*.32;
    }else if(uMode==2.||uMode==6.||uMode==20.){
      p.z+=age*(uMode==2.?-3.:uMode==6.?3.:5.);
      p.y*=uMode==2.?.76:.26;
    }else if(uMode==3.||uMode==7.||uMode==11.){
      p.xz*=1.+arc*(uMode==7.?.48:.17);
      p.y*=uMode==3.?.6:.14;
    }else if(uMode==8.||uMode==16.||uMode==13.){
      p.xz*=1.-age*age;
      p.y*=uMode==13.?1.-age:.23;
    }else if(uMode==12.||uMode==15.||uMode==17.||uMode==19.){
      float a=uMode==19.?floor(age*6.)*-.18:age*(uMode==12.?2.:uMode==15.?-2.:1.);
      p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.-age*.83);
    }else if(uMode==10.||uMode==18.||uMode==21.){
      p.y+=age*(uMode==10.?3.:1.);
      p.xz=mix(p.xz,floor(p.xz*2.)*.5,age);
    }else if(uMode==4.||uMode==22.){
      p.y*=.32;
      p.xz*=1.+age*(uMode==22.?.52:.14);
    }
  } else if (aRelief.x > 5.5) {
    float sail=aRelief.z;
    float travel=(1.-uStill)*uGrowth;
    float wave=sin(t*13.-uTime*3.+phaseOffset);
    if(uMode==0. || uMode==9. || uMode==14.){
      p.y*=1.+.23*wave*travel;
      p.x+=travel*sail*.11*cos(phaseOffset+uTime*3.+t*8.);
    } else if(uMode==3. || uMode==6.){
      p.y+=travel*.11*wave;
      p.x+=travel*.115*cos(t*11.-uTime*2.+phaseOffset);
    } else if(uMode==2.){
      p.y+=travel*.078*sin(t*35.+uTime*9.);
    } else if(uMode==8. || uMode==16.){
      p.y+=travel*.046*max(0.,wave);
    } else if(uMode==18.){
      p.x+=travel*.12*wave*sail;
    }
    float staging=mix(1.,smoothstep(.0,.74,uGrowth-.21*t),moving);
    p.y*=staging*uGrowth;
  } else if (aRelief.x > 3.5) {
    p.y *= uGrowth;
  } else if (aRelief.x > 2.5) {
    p.y *= uGrowth;
    p += uAnchor;
  } else if (aRelief.x > 1.5) {
    float drift = (1.-uStill)*uGrowth;
    float lift = min(1.,max(0.,p.y));
    if(uMode==0. || uMode==6. || uMode==8. || uMode==14.) {
      p.xz += drift*lift*lift*vec2(.109*sin(phase+p.y*4.),.077*cos(phase+t*3.));
    } else if(uMode==3. || uMode==7. || uMode==9. || uMode==16.) {
      p.y *= 1.+.22*sin(phase*1.6+p.x*4.+p.z*2.)*drift;
    } else if(uMode==12. || uMode==15. || uMode==18.) {
      p.y += drift*.16*sin(phase+2.*t);
    } else if(uMode==13.) {
      p.y += drift*.13*(1.+cos(phase));
    } else if(uMode==2.) {
      p.x += drift*.073*lift*sin(18.*phase+t*43.);
    }
    p.y *= mix(.05,1.,uGrowth);
  }
  // The collider is already inert during collapse. The border remains
  // registered to its last footprint. Physical forms retire by material.
  float loss=uFall*moving;
  if(loss>0. && aRelief.x<7.5 && aRelief.x>1.5 && abs(aRelief.x-4.)>.4){
    loss=smoothstep(.24*fract(phaseOffset*.61),1.,loss);
    float lift=sin(3.14159*loss);
    vec2 release=vec2(cos(phaseOffset),sin(phaseOffset));
    if(uMode==0. || uMode==6. || uMode==9. || uMode==14.){
      p.y+=loss*(.52+.83*t);
      p.xz+=.31*loss*release;
    } else if(uMode==1. || uMode==4. || uMode==5. || uMode==21.){
      p.y+=max(.0,sin(3.14159*min(1.,loss*1.4)))*(.14+.43*t);
      p.xz+=loss*release*(.36+.57*t);
    } else if(uMode==3. || uMode==7. || uMode==20.){
      p.y*=1.-loss;
      p.xz+=.15*lift*release;
    } else if(uMode==8. || uMode==16.){
      p.y*=1.-loss;
      p.xz*=1.-loss*loss;
    } else if(uMode==13.){
      p.y=max(.0,p.y-1.5*loss*loss);
    } else if(uMode==15. || uMode==12. || uMode==17.){
      float a=loss*1.47;
      p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.-loss*loss);
    } else {
      p.y+=lift*t*.39;
      p.xz+=loss*.22*release;
    }
  }
  vWorld=(modelMatrix*vec4(p,1.)).xyz;
  vPosition = p;
  vRelief = aRelief;
  vec4 eye = modelViewMatrix*vec4(p,1.);
  vEye = eye.xyz;
  gl_Position = projectionMatrix * eye;
}
`,Fe=`
${p}
uniform vec3 uDark,uBody,uHot;
uniform float uTime,uGrowth,uMode,uFall,uIntegrity,uOwner,uCharge,uContest,uMute,uLink,uMark,uPower;
varying vec4 vRelief;
varying vec3 vPosition,vEye,vWorld;
uniform sampler2D uStone,uWorldState,uWorldDetail;
uniform vec2 uWorldOrigin;
uniform vec4 uActor;
uniform float uTile,uWorldStrength,uWorldExtent,uSpeed,uCrowd,uSide,uStill;
uniform vec4 uShape,uEdges[16];
uniform int uProfile,uCount;
uniform float uAngle,uMouth;
float segment(vec2 p, vec2 a, vec2 b){
  vec2 v=b-a;
  return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.000001),0.,1.));
}
float edgeDistance(vec2 p){
  float d=length(p);
  if(uProfile==0) return min(uShape.x-d,d-uShape.y);
  if(uProfile==1) return uShape.x-length(p-vec2(0.,clamp(p.y,-uShape.w,uShape.w)));
  if(uProfile==2 || uProfile==3){
    if(uProfile==3) p.y-=uShape.w;
    vec2 bounds=uShape.zw-abs(p);
    return min(bounds.x,bounds.y);
  }
  if(uProfile==4) return min(uShape.x-d,segment(vec2(abs(p.x),p.y),vec2(0.),uShape.x*vec2(sin(uAngle),cos(uAngle))));
  if(uProfile==5){
    float span=100.;
    for(int j=0;j<16;j++){
      if(j>=uCount) break;
      span=min(span,segment(p,uEdges[j].xy,uEdges[j].zw));
    }
    return span;
  }
  if(uProfile==6){
    if(uCount==0) return 2.;
    float inside=0.;
    for(int j=0;j<6;j++){
      if(j>=uCount) break;
      inside=max(inside,uEdges[j].z-length(p-uEdges[j].xy));
    }
    return inside;
  }
  return uShape.x-d;
}
float hair(float p) {
  return 1.-smoothstep(.02,.045+min(.15,fwidth(p)),abs(fract(p)-.5));
}
float engraving(vec2 p,float t){
  float r=length(p), a=atan(p.y,p.x+.00001);
  float n=snoise(vec3(p*.84,.15*t));
  float m=uMode;
  if(m==0.) return hair(n*.91+r*.39-t*.29)*.73+.27*max(n,0.);
  if(m==1.) return .5*(hair(dot(abs(p),vec2(.9,.45))+n*.2)+hair(p.y*.79+.1*n));
  if(m==2.) return hair(p.x*.69+floor(p.y*3.)*.18)*(.6+.4*cos(p.y*2.-t*4.));
  if(m==3.) return .49*(hair(p.x+.41*n-t*.24)+hair(p.y*.67+n*.46+t*.18));
  if(m==4.) return hair(p.x*.65+.2*n+floor(p.y*.88)*.5);
  if(m==5.) return .56*(hair(p.x+p.y*.72)+hair(-p.x+p.y*.72));
  if(m==6.) return hair(p.x*.96+.17*sin(p.y-t))*smoothstep(.0,.96,sin(p.y*2.-t*3.));
  if(m==7.) return hair(r*1.7-.35*t)*(.56+.43*cos(a*8.));
  if(m==8.) return hair(.6*r+.66*n+sin(5.*a+r)*.39);
  if(m==9.) return smoothstep(.36,.63,n)*(.68+.32*sin(p.y*3.-t));
  if(m==10.) return hair(3.82*a)*smoothstep(.4,4.,r);
  if(m==11.) return hair((abs(p.x)+abs(p.y))*.68)*hair(p.y*.3);
  if(m==12.) return max(hair(.58*r+a*.4775-.11*t)*.58,step(.985,n));
  if(m==13.) return hair(.93*length(p-vec2(1.21,.0))+.23*t)*(.39+.26*cos(7.*a));
  if(m==14.) return smoothstep(.04,.77,-n)*hair(1.41*p.x-.26*p.y+n);
  if(m==15.) return hair(2.7*log(.2+r)+.34*t+n*.09);
  if(m==16.) return hair(n*.72+r*.21+.08*sin(4.*t));
  if(m==17.) return hair(cos(6.*a)*.42+r*.73)*hair(r*.23);
  if(m==18.) return hair(r+.14*sin(3.*t+p.x*2.))*hair(.72*length(p-vec2(2.,0.)));
  if(m==19.) return hair(a*9.5493)*max(hair(.72*r),step(.86,fract(.72*r)));
  if(m==20.) return hair(p.y*.87-abs(p.x)*.68-.9*t);
  if(m==21.) return hair(max(abs(fract(p.x)-.5),abs(fract(p.y)-.5))+.07)*step(.0,n);
  return hair(max(abs(p.x),abs(p.y))*.72-.18*t);
}
void main() {
  float role=vRelief.x, s=vRelief.y, h=vRelief.z, t=uTime;
  vec3 color;
  float opacity;
  if(role<.5){
    float mark=engraving(vPosition.xz,t);
    float dist=max(0.,edgeDistance(vPosition.xz));
    float haze=snoise(vec3(vPosition.xz*1.22,.27*t));
    float tide=exp(-2.1*dist);
    bool rock=uMode==1.||uMode==4.||uMode==5.;
    bool sap=uMode==0.||uMode==8.||uMode==9.||uMode==16.;
    bool surf=uMode==3.||uMode==6.||uMode==12.||uMode==14.||uMode==15.||uMode==18.;
    float grain=snoise(vec3(vPosition.xz*2.55+vec2(haze*.42),uMode));
    float stratum=rock?floor(haze*4.)*.05:sap?.29*haze+.061*grain:surf?.19*sin(2.*t+haze*3.):0.;
    float inlay=hair(dist*2.6+.13+stratum)*step(dist,.82);
    float filigree=hair(dist*1.88+.11*haze+.07*t)*step(dist,1.21);
    float moss=smoothstep(.19,.76,haze+.26*mark);
    // Directional microrelief from derivatives in view space. Mineral
    // facets hold still, liquid caustics advect, organic veins branch.
    float relief=rock?floor(grain*3.)*.067+haze*.5:sap?abs(grain+haze*.5):surf?sin(haze*3.+grain*.2+t):mark*.22;
    vec3 dp=vec3(vPosition.x,relief*.084,vPosition.z);
    vec3 bump=cross(dFdx(dp),dFdy(dp));
    bump*=inversesqrt(max(dot(bump,bump),1.e-16));
    float sun=clamp(dot(bump*sign(bump.y),normalize(vec3(-.62,.61,.42))),0.,1.);
    float glint=pow(sun,12.)*(sap?.21:.57);
    float seal=clamp(.28*inlay+.39*filigree*tide+mark*.46+tide*.23+.69*glint,0.,1.);
    color=mix(uDark,uBody,.52+.37*moss+.24*mark);
    color=mix(color,uHot,seal);
    color*=.38+.78*sun;
    opacity=clamp(.15+.12*moss+.22*mark+.22*tide+.18*inlay+.19*filigree*tide+.29*glint,0.,.76)*uGrowth;
    // Keep the floor quiet at the centre. Broad bands carry material cues
    // while the edge bears the saturated response and readable silhouette.
    float radius=length(vPosition.xz);
    if(uMode==0.){
      float kiln=smoothstep(.12,.64,mark+.27*haze+.24*tide);
      color=mix(uDark*.41,color,kiln);
      opacity*=.43+.56*kiln;
    } else if(uMode==3.||uMode==6.||uMode==20.){
      float lamina=hair(.51*vPosition.z+.12*haze-.44*t);
      color=mix(color,uHot,.29*lamina);
      opacity*=.62+.31*lamina;
    } else if(uMode==8.||uMode==9.||uMode==16.){
      opacity*=.46+.48*tide;
      color=mix(color,uDark,.34-.23*tide);
    } else if(uMode==11.){
      float lane=1.-smoothstep(.1,.84,abs(radius-(uShape.x+uShape.y)*.5));
      color=mix(color,uHot,.47*lane);
      opacity+=lane*.12*uGrowth;
    } else if(uMode==14.||uMode==15.){
      color=mix(uDark,color,.31+.39*tide);
      opacity*=.36+.58*tide+.21*moss;
    } else if(uMode==12.||uMode==17.||uMode==7.||uMode==13.){
      opacity*=.51+.41*tide;
    }
    // Ground's plane is rotated -90 degrees about X. Sample the same
    // stone crevices even under rotating or translating territories.
    vec2 uv=(vec2(vWorld.x,-vWorld.z)/400.+.5)*uTile;
    float cavity=uTile>0.?1.-texture2D(uStone,uv).r:0.;
    vec2 cell=(vWorld.xz-uWorldOrigin)/(2.*max(1.,uWorldExtent))+.5;
    float response=0.;
    if(uWorldStrength>0. && all(lessThan(abs(cell-.5),vec2(.5)))){
      vec4 state=texture2D(uWorldState,cell), detail=texture2D(uWorldDetail,cell);
      float heat=max(max(detail.r,detail.b),max(0.,state.r-.53)*2.15);
      response=uMode==0.?heat:uMode==1.?detail.g:uMode==2.?state.b:
        uMode==3.?state.g:uMode==9.?state.a:0.;
      response=clamp(response*uWorldStrength*2.4,0.,1.);
    }
    float vein=smoothstep(.05,.48,cavity+.11*grain);
    color=mix(color*(1.-.54*vein),uHot,response*(.28+.66*vein));
    opacity=(opacity+.38*response*uGrowth)*uCrowd;
    // Keep the actual limit sharp against pale spells. The shallow
    // recess lies entirely inside the footprint and separates it from
    // the material's reflected light. Widen by at most one small bevel
    // at grazing angles so narrow corridors retain their floor.
    float pixel=min(.085,.55*fwidth(dist));
    float contact=1.-smoothstep(.032,.105+pixel,dist);
    float recess=(1.-contact)*(1.-smoothstep(.17,.32+pixel,dist));
    float spill=(1.-smoothstep(.25,.73,dist))*(1.-recess);
    float scatter=rock?step(.12,grain)*sun:sap?moss:surf?.5+.5*sin(haze*4.+t*2.):mark;
    color=mix(color,uBody,spill*(.12+.32*scatter));
    color=mix(color,uDark*.14,recess*.87);
    opacity=max(opacity,(.66*recess+spill*(.09+.22*scatter))*uGrowth*uCrowd);
    opacity=max(opacity,contact*.76*uGrowth);
    color=mix(color,uHot,contact*.68);
    if(uFall>0. && uStill<.5){
      // Fracture across grain, drain along flow or fold around
      // the local origin. None of these fronts indicate live collision.
      float az=atan(vPosition.z,vPosition.x+.00001);
      float depth=dist, span=min(3.,uShape.x);
      if(uMode==0.) depth+=.38*haze+.22*sin(13.*az);
      else if(uMode==1.) depth+=.22*floor(3.*grain);
      else if(uMode==2.) {depth=uShape.w*2.-vPosition.z+.25*grain;span=2.*uShape.w;}
      else if(uMode==3.) depth+=.36*sin(3.*vPosition.z+2.*haze);
      else if(uMode==4.) depth+=.18*floor(vPosition.x*1.65);
      else if(uMode==5.) depth+=.4*abs(sin(5.*az));
      else if(uMode==6.) {depth=vPosition.z+.54*haze;span=2.*uShape.w;}
      else if(uMode==7.) depth=mod(dist,1.4)*2.;
      else if(uMode==8.) depth+=.72*sin(7.*az+radius);
      else if(uMode==9.) depth+=.8*haze;
      else if(uMode==10.) {depth=radius;span=uShape.x;}
      else if(uMode==11.) {depth=radius-uShape.y;span=uShape.x-uShape.y;}
      else if(uMode==12.) depth=length(vec2(abs(vPosition.x)-uMouth,vPosition.z));
      else if(uMode==13.) depth+=.4*vPosition.x;
      else if(uMode==14.) depth+=.42*grain+.27*vPosition.z;
      else if(uMode==15.) depth+=.74*sin(3.*az+radius);
      else if(uMode==16.) depth+=.7*mark;
      else if(uMode==17.) depth+=.54*cos(6.*az-radius);
      else if(uMode==18.) depth+=.56*sin(vPosition.z*3.);
      else if(uMode==19.) {depth=(az+3.14159)*.477465;span=3.;}
      else if(uMode==20.) {depth=vPosition.z+uShape.w+abs(vPosition.x);span=uShape.w*2.+uShape.x;}
      else if(uMode==21.) depth+=.17*floor(4.*haze);
      else depth+=.4*cos(6.*az);
      float front=depth-.03*haze-uFall*span;
      float wake=1.-smoothstep(.02,.19,abs(front));
      opacity=opacity*smoothstep(-.1,.14,front)+.72*wake;
      // The intact side fractures just ahead of the collapsing edge.
      float fissure=front-.26-.12*(grain-.5);
      float aa=max(.012,fwidth(fissure));
      float split=(1.-smoothstep(.018,.044+aa,abs(fissure)))*(1.-smoothstep(.08,.3,aa));
      color=mix(color,uDark,split*.74);
      color=mix(color,uHot,wake*(.66+.34*haze));
    }
    if(uSpeed!=1. && uActor.w>.5){
      vec2 foot=vWorld.xz-uActor.xz;
      float band=length(foot)-.52;
      float clock=uStill>.5?0.:fract(t*1.65)-.5;
      float stripe=1.-smoothstep(.045,.1,abs(band-.23*clock*sign(uSpeed-1.)));
      stripe*=.76+.24*cos(clock*6.283);
      color=mix(color,uSpeed>1.?vec3(.06,1.,.69):vec3(1.,.31,.05),stripe);
      opacity=max(opacity,stripe*.97);
    }
  } else if(role<1.5){
    float mist=snoise(vec3(s*.96,h*2.2-t*.58,uMode*.31));
    float flux=sin(s*3.-t*2.+mist*1.5);
    float plume=smoothstep(.06,.9,mist+.25*flux+.52-h)*uGrowth;
    plume+=.62*exp(-h*6.)*uGrowth;
    float foot=1.-smoothstep(.018,.094,h);
    float tooth=step(.68,fract(s*(1.+uOwner*.35))) * (1.-smoothstep(.12,.17,h));
    float thread=hair(h*5.-.23*flux)*step(h,.19);
    float crossed=clamp(hair(s-h)+hair(s+h),0.,1.)*uContest;
    float link=hair(4.*h+.51*sin(s*4.-t))*uLink;
    color=mix(uDark,uBody,.69+.27*flux);
    float skin=sin(s*(1.4+.11*uMode)+uMode);
    float rim=.46+.26*skin+.24*flux;
    if(uMode==0.||uMode==8.||uMode==9.||uMode==16.){
      plume*=1.36;
      thread*=.06;
      rim*=.62;
    } else if(uMode==1.||uMode==4.||uMode==5.){
      plume*=.31;
      thread*=step(.52,skin);
      rim=.51*step(.35,skin);
    } else if(uMode==3.||uMode==6.||uMode==15.){
      thread=hair(h*3.-.31*sin(s*1.6-t))*step(h,.33);
      plume*=.62;
    }
    color=mix(color,uHot,clamp(rim*foot+.4*thread+.63*tooth+link,0.,1.));
    color=mix(color,vec3(1.,.42,.13),crossed);
    opacity=clamp(foot*(.36+.35*rim)+tooth*.51+thread*.34+plume*.43+crossed*.67+link*.63,0.,1.);
    opacity*=mix(.31,1.,step(fract(s*.38),uIntegrity));
    opacity*=1.-smoothstep(.72,1.,h);
    // A solid allied seam and a notched rival seam survive both
    // desaturation and bloom. The outer smoke stays subordinate.
    float seam=1.-smoothstep(.025,.065,h);
    float dash=uSide<0.?step(.31,fract(s*1.35)):1.;
    vec3 team=uSide>0.?vec3(.09,.97,.77):uSide<0.?vec3(1.,.32,.05):uHot;
    color=mix(color,team,seam*dash*.88);
    opacity=max(opacity*mix(uCrowd,1.,foot),seam*(.32+.62*dash));
    if(uFall>0.) opacity*=.27;
  } else if(role>7.5){
    float chip=fract(vRelief.w*2.37*.381966);
    float age=clamp((uFall-.27*chip)*1.43,0.,1.);
    color=mix(uBody,uHot,.24+.64*h+.12*s);
    opacity=smoothstep(.0,.16,age)*(1.-smoothstep(.63,1.,age));
  } else if(role>6.5) {
    // Low-opacity curtains. Their vertical span and cross section are
    // independently sampled from the physical boundary and authored medium.
    float phase=vRelief.w*1.76;
    float turbulence=snoise(vec3(s*3.+phase,h*2.6-.63*t,t*.14));
    float softness=smoothstep(.0,.17,s)*smoothstep(.0,.17,1.-s);
    float peak=1.-smoothstep(.53,.99,h);
    color=mix(uBody,uHot,.31+.21*turbulence);
    opacity=softness*peak*.36;
    if(uMode==0.){
      float heat=clamp(1.-h*1.27+.49*turbulence,0.,1.);
      color=mix(uDark,uBody,smoothstep(.08,.6,heat));
      color=mix(color,uHot,smoothstep(.52,.97,heat));
      opacity=smoothstep(.12,.66,heat)*peak*.8;
    } else if(uMode==3.){
      float foam=smoothstep(.74,.96,h+.11*turbulence);
      color=mix(uBody*.62,uHot,.18+.73*foam);
      opacity=softness*(.23+.39*foam+.24*hair(2.3*s-.42*t+.24*turbulence));
    } else if(uMode==5.){
      float bevel=min(min(h,1.-h),min(s,1.-s));
      float refractBand=hair(.67*s+.38*h-.14*t);
      color=mix(uBody,uHot,.35+refractBand*.61);
      opacity=.16+.53*(1.-smoothstep(.02,.08,bevel))+.22*refractBand;
    } else if(uMode==9.){
      float pocket=smoothstep(.02,.84,turbulence+.59-h);
      opacity=softness*peak*pocket*.48;
      color=mix(uDark,uBody,.19+.61*pocket);
    } else if(uMode==10.){
      float dust=pow(max(.0,turbulence),3.);
      color=mix(uBody,uHot,.42+dust);
      opacity=(.14+.14*dust)*peak*(1.-s*.52);
    } else if(uMode==14.||uMode==15.){
      color=mix(uDark,uBody,.22+.24*turbulence);
      opacity=softness*peak*(.41+.28*turbulence);
    } else if(uMode==17.){
      float script=step(.57,fract(9.*s+.28*h))*hair(h*2.+.22*sin(93.*s));
      opacity=.09+.43*script+.17*(1.-h);
    } else if(uMode==18.){
      float seam=hair(.47*h+.28*s+.24*sin(t+phase));
      color=mix(uBody,uHot,seam);
      opacity=.1+.24*seam+.42*step(.971,h);
    }
    opacity*=uGrowth;
  } else if(role>5.5){
    float lane=vRelief.w;
    float rate=uMode==2.?1.38:uMode==13.?.64:uMode==19.?.16:.42;
    float p=fract(s-t*rate+lane*.13);
    float head=pow(p,5.);
    float trace=.29+.65*head;
    color=mix(uBody,uHot,.26+.69*head);
    if(uMode==2.){
      trace=.46+.47*pow(.5+.5*cos(t*8.-lane*2.+s*4.),3.);
      if(lane>=10.){
        float gate=.5+.5*cos(t*4.2-(lane-10.)*2.0944);
        trace=pow(gate,5.)*.96;
        color=mix(uBody,uHot,gate);
      }
    } else if(uMode==4.){
      trace=.94;
      color=mix(uDark,uBody,.46+.31*sin(6.*s+lane));
    } else if(uMode==8.||uMode==16.){
      float pulse=uMode==8.?head:pow(abs(sin(3.7*t+lane*.21-3.*s)),8.);
      trace=.88;
      color=mix(uDark,uBody,.38+.54*pulse);
    } else if(uMode==7.||uMode==17.){
      trace=.18+.57*head+.12*hair(6.*s);
    } else if(uMode==13.){
      // Increase point density at the downstream end of a stream.
      trace=.16+.76*pow(fract(s*2.-rate*t+lane*.1),4.);
      color=mix(uBody,uHot,trace);
    } else if(uMode==11.){
      trace=.34+.37*hair(s*5.);
    } else if(uMode==19.){
      trace=.83;
      color=mix(uBody,uHot,.5+.5*cos(t*6.2831853-lane*.523599));
    } else if(uMode==22.){
      trace=.36+.49*pow(.5+.5*cos(t*4.+lane*1.67),3.);
    }
    opacity=trace*uGrowth;
  } else if(role>3.5 && role<4.5) {
    color=uDark*.18;
    opacity=(1.-smoothstep(.0,.96,length(vec2(s,h))))*.89*uGrowth;
  } else {
    vec3 normal=cross(dFdx(vEye),dFdy(vEye));
    normal*=inversesqrt(max(dot(normal,normal),1.e-16));
    vec3 V=normalize(-vEye);
    vec3 L=normalize(vec3(-.42,.82,.46));
    float fresnel=pow(1.-clamp(abs(dot(normal,V)),0.,1.),3.);
    float diffuse=.48+.5*dot(normal,L);
    float spec=pow(max(0.,dot(normal,normalize(L+V))),24.);
    float seam=hair(s*1.6-.41*t+vRelief.w*.66);
    float glaze=.5+.5*sin(h*8.+s*9.-t*2.5+vRelief.w);
    color=mix(uDark,uBody,.24+.54*diffuse+.19*glaze);
    color=mix(color,uHot,clamp(.45*fresnel+.22*seam+.69*spec+.16*s+uMark*.4,0.,1.));
    opacity=.83;
    if(uMode==1.||uMode==5.){
      color=mix(color,uHot,.26*glaze*fresnel);
      color*=.73+.42*diffuse;
    } else if(uMode==4.){
      // Sediment runs across adjoining blocks, with recessed fault lines.
      float bed=vPosition.y*4.7+.19*sin(vPosition.x*2.+vPosition.z);
      float fault=abs(fract(bed)-.5);
      float width=max(.015,fwidth(bed));
      float strata=(1.-smoothstep(.025,.054+width,fault))*(1.-smoothstep(.09,.48,width));
      color*=.76+.12*sin(bed*6.283)+.21*diffuse;
      color=mix(color,uDark*.18,.77*strata);
      opacity=.96;
    } else if(uMode==14.||uMode==15.){
      // Dark cores and violet grazing light retain the silhouette under overlap.
      color=mix(uDark*.28,uBody,.13+.42*diffuse);
      color=mix(color,uHot,.68*fresnel+.16*seam);
      opacity=.63+.34*fresnel;
    } else if(uMode==13.){
      color=mix(uDark,color,.32+.58*fresnel);
      opacity=.95;
    } else if(uMode==20.){
      color=mix(uBody,color,.53);
    }
    if(role>4.5){
      color=mix(uDark*.39,color,.19+.44*diffuse+.21*seam);
      opacity=.91*uGrowth;
    } else if(role>2.5){
      if(uCharge<=0.) discard;
      float lit=step(vPosition.y, uCharge);
      color=mix(color,uHot,.14+.29*lit)*(.4+.68*lit);
      opacity=.94;
    }
  }
  if(uMute>0.){
    color=mix(color,vec3(.25,.32,.37),uMute*.82);
    opacity*=1.-uMute*.76*step(.45,fract((vPosition.x+vPosition.z)*1.87));
  }
  if(role<7.5) opacity*=1.-uFall;
  // Feather only foreground ornament along the camera-to-caster ray.
  // Keep the tactical floor and rim visible across a crossing.
  if(role>1.5 && role<7.5 && abs(role-4.)>.4){
    opacity*=mix(.48,1.,uCrowd);
    if(uActor.w>.5){
      vec3 ray=uActor.xyz+vec3(0.,.97,0.)-cameraPosition;
      float along=dot(vWorld-cameraPosition,ray)/max(.001,dot(ray,ray));
      float gap=length(vWorld-cameraPosition-ray*along);
      opacity*=mix(.13,1.,max(smoothstep(.64,1.46,gap),smoothstep(.99,1.035,along)));
    }
  }
  if(opacity<.008) discard;
  gl_FragColor=vec4(color*(.79+.23*uPower),opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ie=e=>Math.min(1,Math.max(0,e)),Le=new r(0,1,0);function Re(e){if(!e)return 0;let t=0;for(let n of e)t=Math.imul(t,31)+n.codePointAt(0)>>>0;return t%5+1}function ze(i,o,s,l){let{element:u,anchor:d,intensity:p}=i.definition,m=O[u],{r:g,inner:_=g*.5,width:v=2*g,length:y=2*g,angle:x=Math.PI/2,points:S=[]}=o,C=[`ring`,`capsule`,`box`,`corridor`,`cone`,`polygon`,`composite`].indexOf(o.kind),w=Array.from({length:16},(e,t)=>t<S.length?new c(...S[t],...S[(t+1)%S.length]):new c),T=C===6&&o.parts.every(e=>e.kind===`cylinder`)?o.parts:[];T.forEach(({offset:e=[0,0,0],r:t},n)=>w[n].set(e[0],e[2],t,0));let E=new t({vertexShader:Pe,fragmentShader:Fe,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{uWorldOrigin:l?.uniforms.uWorldOrigin??{value:new a},uWorldExtent:l?.uniforms.uWorldExtent??{value:1},uWorldStrength:l?.uniforms.uWorldStrength??{value:0},uWorldState:l?.uniforms.uWorldState??{value:null},uWorldDetail:l?.uniforms.uWorldDetail??{value:null},uStone:{value:null},uTile:{value:0},uActor:{value:new c},uSpeed:{value:1},uCrowd:{value:1},uSide:{value:0},uMouth:{value:Math.abs(o.parts?.[0]?.offset?.[0]??0)},uShape:{value:new c(g,_,v*.5,y*.5)},uProfile:{value:C},uAngle:{value:x*.5},uCount:{value:C===6?T.length:S.length},uEdges:{value:w},uTime:{value:0},uStill:{value:0},uGrowth:{value:0},uFall:{value:0},uOwner:{value:0},uMute:{value:0},uContest:{value:0},uIntegrity:{value:1},uLink:{value:0},uMark:{value:0},uPower:{value:p},uMode:{value:h.indexOf(u)},uAnchor:{value:new r},uCharge:{value:0},uDark:{value:new n(m.dark).multiplyScalar(.48)},uBody:{value:new n(b[u][0])},uHot:{value:new n(m.hot)}}}),D=new e(Ne(o,u,d,s,i.definition),E);return D.name=`Sovereignty `+i.id,D.layers.set(f.VFX),D.renderOrder=2,D.add(me()),D.frustumCulled=!d,D}var Be=class{constructor(e,{high:t=!0,ground:n=null}={}){this.ground=n,this.scene=e,this.high=t,this.views=new Map}update(e,t,n=[],r=!1,i=null,a=null,o=null){let s=new Set,c=new Map;for(let e=n.length-1;e>=0&&n[e].tick>=t-24;e--){let t=n[e];t.type===`ownership`&&!c.has(t.id)&&c.set(t.id,t.tick)}let l=new Set(i?.active?.filter(e=>e.channel===`movementSpeed`).map(e=>e.domainId)),u=i?.values?.movementSpeed??1;o&&(i=null);let d=new Set(i?.suppressed?.map(e=>e.domainId)),f=new Set,p=new Set;for(let e of i?.active??[])e.reinforced&&f.add(e.domainId),e.contested&&p.add(e.domainId);for(let n of e){if([`REQUESTED`,`VALIDATING`,`DISPOSED`,`EXPIRED`].includes(n.state))continue;s.add(n.id);let i=n.boundary,m=n.definition,h=n.conflict?i:m.boundary,g=this.high&&e.length<=8,_=JSON.stringify([m.element,m.intensity,m.anchor,h,g,m.rules.find(e=>e.channel===`gravityVector`)?.value]),v=this.views.get(n.id);v?.key!==_&&(v&&this.retire(n.id),v={mesh:ze(n,h,g,this.ground),key:_},this.views.set(n.id,v),this.scene.add(v.mesh));let{mesh:y}=v,b=i.r/h.r,x=i.yaw??0;y.scale.set(b,i.kind===`terrain`||i.kind===`composite`?b:1,b),y.position.fromArray(n.origin),y.position.y+=.026,y.rotation.y=x;let S=y.material.uniforms;S.uStone.value=this.ground?.material.aoMap??null,S.uTile.value=S.uStone.value?.repeat.x??0,S.uActor.value.set(...a?.position??[0,0,0],Number(!!a?.position)),S.uSpeed.value=l.has(n.id)?u:1,S.uCrowd.value=1/Math.sqrt(Math.max(1,e.length)),S.uTime.value=r?0:(t-n.createdTick)/60,S.uStill.value=Number(r),S.uFall.value=n.state===`COLLAPSING`?Ie((t-n.collapseTick)/12):0;let C=n.state===`FORMING`?Ie((t-n.createdTick)/Math.max(1,m.formation)):1;S.uGrowth.value=r?n.state===`FORMING`?.4:1:C*(1-S.uFall.value),S.uOwner.value=Re(n.ownerId),S.uIntegrity.value=Ie(n.integrity/m.integrity),S.uContest.value=Number(n.state===`CONTESTED`||p.has(n.id)),S.uMute.value=n.state===`SUPPRESSED`?1:d.has(n.id)?.55:0,S.uLink.value=Number(n.conflict?.type===`fuse`||f.has(n.id)),S.uMark.value=c.has(n.id)?r?1:1-(t-c.get(n.id))/24:0,S.uCharge.value=n.anchor?Ie(n.anchor.integrity/m.integrity):0,ge(y,n,a,o?.get(n.id)),S.uSide.value=y.children[0].material.uniforms.side.value,n.anchor&&S.uAnchor.value.fromArray(n.anchor.position).sub(y.position).applyAxisAngle(Le,-x).divide(y.scale)}for(let e of this.views.keys())s.has(e)||this.retire(e);this.views.size&&_e(this.views)}retire(e){let{mesh:t}=this.views.get(e);t.removeFromParent(),t.traverse(e=>{e.geometry.dispose(),e.material.dispose()}),this.views.delete(e)}dispose(){for(let e of this.views.keys())this.retire(e)}},Ve=`ability-matrix/graph@2`,He=`ability-matrix/foundry-package@2`,Ue=`demiurge/territory@2`,K=Object.freeze({ucsm:1,sovereignty:1,genesis:1,catalyst:1,metamorphosis:1}),We=new WeakSet,q=[`priority`,`intensity`,`cost`,`maintenance`,`budget`,`duration`,`formation`,`integrity`,`conflict`],J=[`anchor`,`contestable`,`presentation`,`counterplay`],Ge=[`id`,`name`,`element`,`family`],Ke=[`motion`,`rate`,`followId`],qe=[`target`,`policy`,`element`,`priority`,`weight`],Je=Array.from({length:12},(e,t)=>`rule`+t),Ye=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e,t)).map(t=>[t,e[t]])),Y=C({domain:{inputs:{...(e=>Object.fromEntries(e.map(e=>[e,e])))([`identity`,`boundary`,...q,...J,`ownership`,`cast`]),...Object.fromEntries(Je.map(e=>[e,`rule`]))},output:null},identity:{inputs:{},output:`identity`,fields:Ge},geometry:{inputs:{},output:`boundary`},motion:{inputs:{shape:`boundary`},output:`boundary`,fields:Ke},orientation:{inputs:{shape:`boundary`},output:`boundary`,unit:`radians`},ownership:{inputs:{},output:`ownership`,fields:[`ownerId`,`teamId`,`abilityId`]},cast:{inputs:{},output:`cast`,schema:`ability-matrix/graph@1`},...Object.fromEntries([...q,...J].map(e=>[e,{inputs:{},output:e}])),...Object.fromEntries(qe.map(e=>[`rule.`+e,{inputs:{base:`rule`},output:`rule`}])),...Object.fromEntries(Object.entries(ie).map(([e,t])=>[`channel.`+e,{inputs:{},output:`rule`,channel:e,min:t.min,max:t.max,unit:t.unit,policies:t.policies}]))});function X(e,t,n=null,r=`validate`){if(!e)throw Object.assign(Error((n?n+` · `:``)+t),{nodeId:n,stage:r})}function Z(e,t,n){X(e&&typeof e==`object`&&!Array.isArray(e)&&Object.keys(e).every(e=>t.includes(e)),`Unknown field or invalid record`,n)}function Q(e,t=65536){return typeof e==`string`&&(X(e.length<=t,`Input exceeds limit`),e=JSON.parse(e)),JSON.parse(y(e,t))}function Xe(e,{ownership:t,cast:n}={}){let r=Q(e);Z(r,[...Ge,...q,...J,`boundary`,`rules`]),ee(r);let i=[{id:`domain`,type:`domain`}],a=[];function o(e,t,n,r,a){return i.push({id:e,type:t,value:n}),r&&s(r,e,a),e}function s(e,t,n){a.push({from:e,out:`value`,to:t,in:n})}function c(e,t=e){s(e,`domain`,t)}c(o(`identity`,`identity`,Ye(r,Ge)));let{yaw:l,...u}=r.boundary,d=Ye(u,Ke);for(let e of Ke)delete u[e];let f=o(`geometry`,`geometry`,u);l!==void 0&&(f=o(`orientation`,`orientation`,l,f,`shape`)),Object.keys(d).length&&(f=o(`motion`,`motion`,d,f,`shape`)),c(f,`boundary`);for(let e of[...q,...J])Object.hasOwn(r,e)&&c(o(e,e,r[e]));return t!==void 0&&c(o(`ownership`,`ownership`,Q(t))),n!==void 0&&c(o(`cast`,`cast`,Q(n))),r.rules.forEach((e,t)=>{Z(e,[`channel`,`value`,...qe]);let n=Je[t],r=o(n,`channel.`+e.channel,e.value);for(let t of qe)Object.hasOwn(e,t)&&(r=o(n+`.`+t,`rule.`+t,e[t],r,`base`));c(r,n)}),{schema:Ve,dependencies:Ze(r,!!n),nodes:i,edges:a}}function Ze(e,t){let n={ucsm:1,sovereignty:1};if(t)return{...K};for(let{channel:t}of e.rules){let e=ie[t].consumer.toLowerCase();[`localTime`,`visibility`,`targetAcquisition`,`gravityVector`].includes(t)&&(n.metamorphosis=1),Object.hasOwn(K,e)&&(n[e]=1)}return n}function Qe(e,t){for(let[n,r]of Object.entries(e))X(t&&Object.hasOwn(t,n)&&t[n]===r,`Incompatible host dependency `+n,null,`resolve`)}function $e({type:e,value:t,id:n},r){let i=Y[e];if(i.fields&&Z(t,i.fields,n),e===`cast`){let{definition:e,hash:n}=v(t);return{uid:e.uid,element:e.element,hash:n}}if(e===`ownership`&&X(Object.keys(t).length>0&&Object.values(t).every(e=>typeof e==`string`&&/^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,95}$/.test(e)),`Expected a bounded owner, team or ability ID`,n),e===`geometry`&&X(t&&typeof t==`object`&&!Array.isArray(t)&&![`yaw`,...Ke].some(e=>Object.hasOwn(t,e)),`Separate geometry from orientation and motion`,n),e===`orientation`)return X(Number.isFinite(t)&&!Object.hasOwn(r.shape,`yaw`),`Invalid or repeated orientation`,n),{...r.shape,yaw:t};if(e===`motion`)return X(Object.keys(t).length&&!Ke.some(e=>Object.hasOwn(r.shape,e)),`Missing or repeated motion`,n),{...r.shape,...t};if(i.channel)return{channel:i.channel,value:t};if(e.startsWith(`rule.`)){let i=e.slice(5);return X(!Object.hasOwn(r.base,i),`Repeated rule assignment `+i,n),{...r.base,[i]:t}}return t}function et(e,t=K){let n=Q(e);Z(n,[`schema`,`dependencies`,`nodes`,`edges`]),X(n.schema===Ve,`Unsupported domain graph schema`),Z(n.dependencies,Object.keys(K)),X(Array.isArray(n.nodes)&&n.nodes.length<=128&&Array.isArray(n.edges)&&n.edges.length<=192,`Domain graph exceeds budget`);let r=new Map,i=new Map,a=[];for(let e of n.nodes)Z(e,[`type`,`id`,`value`]),X(typeof e.id==`string`&&/^[A-Za-z][A-Za-z0-9_.-]{0,79}$/.test(e.id)&&!r.has(e.id),`Invalid or duplicate node id`,e.id),X(typeof e.type==`string`&&Object.hasOwn(Y,e.type),`Unknown domain node`,e.id),X(Object.hasOwn(e,`value`)===(e.type!==`domain`),`Expected parameters on source and transform nodes only`,e.id),r.set(e.id,e),i.set(e.id,new Map),e.type===`domain`&&a.push(e.id);X(a.length===1,`Expected one domain output`);for(let e of n.edges){Z(e,[`from`,`to`,`out`,`in`]),X(r.has(e.from)&&r.has(e.to),`Missing endpoint`,e.to);let t=Y[r.get(e.from).type],n=Y[r.get(e.to).type];X(t.output&&e.out===`value`&&typeof e.in==`string`&&Object.hasOwn(n.inputs,e.in)&&n.inputs[e.in]===t.output,`Incompatible domain ports`,e.to,`type`),X(!i.get(e.to).has(e.in),`Duplicate input `+e.in,e.to),i.get(e.to).set(e.in,e.from)}let o=a[0],s=new Map,c=new Set;function l(e){if(s.has(e))return s.get(e);X(!c.has(e),`Cycle in domain graph`,e),c.add(e);let t=r.get(e),n=e===o?[`identity`,`boundary`,...q,`rule0`]:Object.keys(Y[t.type].inputs);for(let t of n)X(i.get(e).has(t),`Missing connected `+t,e);let a=Object.fromEntries([...i.get(e)].sort(([e],[t])=>x(e,t)).map(([e,t])=>[e,l(t)])),u=e===o?a:$e(t,a);return c.delete(e),s.set(e,u),u}let u=l(o);X(s.size===r.size,`Disconnected domain node`);let d=[];for(let e of Je)if(Object.hasOwn(u,e)){X(e===`rule`+d.length,`Sparse rule ports`,o);try{j(u[e])}catch(t){X(!1,t.message,i.get(o).get(e),`rule`)}d.push(u[e])}let f={...u.identity,...Ye(u,[...q,...J,`boundary`]),rules:d};try{ee(f)}catch(e){X(!1,e.message,o,`lower`)}X(f.budget>=f.maintenance,`Insufficient first maintenance payment`,i.get(o).get(`budget`),`budget`);let p={...u.ownership};u.cast&&(X(u.cast.element===f.element&&(!p.abilityId||p.abilityId===u.cast.uid),`Incompatible source cast`,i.get(o).get(`cast`),`resolve`),p.abilityId=u.cast.uid);let m=Ze(f,!!u.cast);X(y(n.dependencies)===y(m),`Missing or unsupported domain dependency`,o,`resolve`),Qe(m,t);let{duration:h,cost:g,maintenance:_,budget:v}=f,b={nodes:r.size,edges:n.edges.length,rules:d.length,creation:g,maximumUpkeep:Math.min(h*_,v)},S={compiler:Ue,definition:f,binding:p,requires:m,cast:u.cast??null},T=w(y(S,131072)),E=C({...S,budgets:b,hash:T});return We.add(E),E}function tt(e){X(Array.isArray(e)&&e.length&&e.length<=69,`Expected 1–69 domain graphs`);let t=Q(e,T).map(e=>({graph:e,artifact:et(e)}));X(new Set(t.map(e=>e.artifact.definition.id)).size===t.length,`Domain namespace collision`);let n={schema:He,compiler:Ue,domains:t},r=`foundry-domains/`+w(y(n,T-100));return Q({...n,id:r},T)}function nt(e,t=K){let n=Q(e,T);X(n?.schema===`ability-matrix/foundry-package@2`&&Array.isArray(n.domains),`Unsupported domain package`);let r=n.domains.map(e=>e?.graph),i=tt(r);X(y(n,T)===y(i,T),`Domain package integrity mismatch`);for(let{artifact:e}of i.domains)Qe(e.requires,t);return r}function rt(e,t){let n=document.createElement(`details`);n.innerHTML=`
    <summary>Foundry · domain graph v2</summary>
    <p>Load the current selection or paste a graph below. Loading replaces this draft.</p>
    <button type="button">Load selection</button>
    <label>Connected node<select></select></label>
    <pre></pre>
    <label>Value as JSON<input autocomplete="off" spellcheck="false"></label>
    <button type="button">Apply value to graph</button>
    <label>Graph or package JSON<textarea spellcheck="false" rows="7"
      style="display:block;width:100%;resize:vertical;padding:8px;font:14px/1.5 monospace;background:#07101f;color:#d7e6f7"></textarea></label>
    <div class="sv-grid">
      <button type="button">Compile graph</button>
      <button type="button">Place graph</button>
      <button type="button">Export package</button>
      <button type="button">Import package</button>
    </div>
    <p role="status" style="overflow-wrap:anywhere">Drafts stay on this page. Copy exported JSON to keep a package.</p>`;let r=n.querySelector(`select`),i=n.querySelector(`pre`),a=n.querySelector(`input`),o=n.querySelector(`textarea`),s=n.querySelector(`[role=status]`),[c,l,u,d,f,p]=n.querySelectorAll(`button`),m,h=e=>e.definition.name+` · `+e.hash+` · `+e.budgets.nodes+` nodes · `+e.budgets.rules+` rules`;function g(){let e=m?.nodes.find(e=>e.id===r.value);if(!e)return;let t=Y[e.type],n=m.edges.filter(t=>t.from===e.id).map(e=>e.to+`.`+e.in);i.textContent=[e.type+` → `+t.output,n.join(`, `),t.channel?t.min+` to `+t.max+` `+t.unit:``].filter(Boolean).join(`
`),a.value=JSON.stringify(e.value)}function _(){m=null,r.replaceChildren(),a.value=i.textContent=``,l.disabled=a.disabled=r.disabled=!0}function v(e){let t=et(e),n=r.value;return m=e,o.value=JSON.stringify(m,null,2),r.replaceChildren(...m.nodes.filter(e=>e.type!==`domain`).map(e=>new Option(e.id+` · `+e.type,e.id))),m.nodes.some(e=>e.id===n&&e.type!==`domain`)&&(r.value=n),l.disabled=a.disabled=r.disabled=!1,g(),s.textContent=h(t),t}function y(e,t){e.addEventListener(`click`,e=>{e.stopPropagation();try{t()}catch(e){s.textContent=(e.stage??`Draft`)+` · `+e.message}})}_(),o.addEventListener(`input`,_),r.addEventListener(`change`,g),y(c,()=>v(Xe(e()))),y(l,()=>{let e=structuredClone(m);e.nodes.find(e=>e.id===r.value).value=JSON.parse(a.value),v(e)});function b(){if(o.value.length>65536)throw Error(`Graph too large. Use Import for a package.`);return JSON.parse(o.value)}return y(u,()=>v(b())),y(d,()=>{let e=v(b());if(Object.keys(e.binding).length)throw Error(`This graph requires an authorized cast receipt. Direct placement disabled.`);let n=t(e.definition);if(!n?.ok)throw Error(n?.reason??`Placement refused`);s.textContent=`Placed · `+h(e)}),y(f,()=>{let e=tt([b()]);_(),o.value=JSON.stringify(e),o.focus(),o.select(),s.textContent=`Copy selected package JSON. Import to return to editing.`}),y(p,()=>{let e=nt(o.value);if(e.length!==1)throw Error(`The lab edits one domain at a time. Import a single-domain package.`);v(e[0])}),n}var it=e=>g[e.element]+` · `+e.name,at=e=>JSON.stringify(e,null,2)??`Unavailable`,$=e=>typeof e==`number`?+e.toFixed(3):JSON.stringify(e),ot=e=>Object.entries(e).map(([e,t])=>e+`  `+$(t)).join(`
`)||`No local change`,st=[`static`,`follow`,`expand`,`contract`,`rotate`],ct=[[`r`,`Radius`,.1,20],[`rate`,`Motion / s`,-20,20],[`intensity`,`Intensity`,0,2],[`integrity`,`Integrity`,1,1e4],[`budget`,`Reserve`,0,1e6],[`maintenance`,`Upkeep / tick`,0,1e3]];function lt(e,t,n,r){let i=new P({seed:r}),a={a:[0,0,0],b:[0,0,0]},o=(e,t,n)=>i.create(e,{ownerId:t,teamId:n,origin:a[t],castId:`matrix-`+t}),s=[o(e,`a`,`player`),o(t,`b`,n?`player`:`opponents`)];for(let n=0;n<=Math.max(e.formation,t.formation);n++)i.step(a);let c=i.instances,l=null;if(c.length===2)search:for(let e=0;e<=20;e+=.25)for(let t=0;t<24;t++){let n=[e*Math.sin(t*Math.PI/12),0,e*Math.cos(t*Math.PI/12)];if(c.every(e=>M(e,n))){l=n;break search}}let u=(e,t,n)=>i.facts(l??a[e],{id:e,teamId:t,element:n}),d=[u(`a`,`player`,e.element),u(`b`,n?`player`:`opponents`,t.element)],f=e.rules.filter(e=>t.rules.some(t=>e.channel===t.channel)).map(e=>e.channel),p=[...s.filter(e=>!e.ok).map(e=>`Refused · `+e.reason),l?`Shared sample · `+l.map($).join(`, `):`No shared sample found · probing origin`,`Common channels · `+(f.join(`, `)||`none`),...c.map(e=>e.definition.name+` · `+e.definition.conflict+`
`+e.ownerId+` / `+e.teamId+` · `+e.state+`
Reserve `+$(e.budget)+` · ends at `+e.expirationTick),`Account A `+i.balance(`a`)+` · B `+i.balance(`b`),...d.map((e,t)=>(t?`B`:`A`)+` · effective at tick `+i.tick+`
`+ot(e.values)+`
Suppressed · `+(e.suppressed.map(e=>e.channel+` (`+e.reason+`)`).join(`, `)||`none`))],m=d.reduce((e,t)=>e+t.suppressed.length,0),h=s.some(e=>!e.ok)?`Refused`:l?m?`Suppressed · `+m:f.length?`Shared channel`:`Distinct channels`:`No sample`;return{lines:p,actors:d,history:i.history,category:h}}function ut(e,t){let n=document.createElement(`button`);n.type=`button`,n.textContent=`Domains`,n.className=`sv-launch`,n.dataset.sovereignty=``,n.setAttribute(`aria-haspopup`,`dialog`),D().append(n);let r=document.createElement(`dialog`);r.className=`sv-lab`,r.setAttribute(`aria-labelledby`,`sv-title`),r.innerHTML=`
    <header><div><small>PROJECT SOVEREIGNTY</small><h2 id="sv-title">Domain laboratory</h2></div>
      <button data-sv="close" autofocus>Arena</button></header>
    <div class="sv-clock"><span data-sv="tick"></span><button data-sv="pause">Pause</button>
      <button data-sv="step">Step</button><button data-sv="replay">Replay</button></div>
    <nav aria-label="Domain laboratory sections"><button data-tab="author">Create</button>
      <button data-tab="inspect">Inspect</button><button data-tab="matrix">Matrix</button></nav>
    <output role="status" data-sv="status">Test in the arena or bind a domain to your next cast.</output>
    <div class="sv-scroll">
      <section data-panel="author">
        <fieldset class="sv-create"><legend>Create a new domain</legend>
          <div class="sv-grid"><label>Element<select data-c="element"></select></label><label>Family<select data-c="family"></select></label></div>
          <label>Name<input data-c="name" maxlength="40" placeholder="Generated"></label>
          <div class="sv-create-actions"><button data-c="new">New domain</button><button data-c="polish">Polish to the bar</button><button data-c="save" class="sv-save">Add to spellbook</button></div>
          <output data-c="quality" class="sv-quality"></output><ul data-c="notes" class="sv-notes"></ul>
          <small>The territory below is scored out of 10 on a real domain engine as you edit it. Only ${E} or better can be saved; new domains are polished to the bar before you see them.</small>
        </fieldset>
        <label>Territory<select data-sv="domain"></select></label>
        <p data-sv="purpose"></p>
        <div class="sv-grid"><label>Boundary<select data-sv="kind"></select></label>
          <label>Movement<select data-sv="motion"></select></label>
          ${ct.map(([e,t,n,r])=>`<label>${t}<input data-sv="${e}" type="number" min="${n}" max="${r}" step="${n===.1||e===`rate`||e===`intensity`?`any`:1}" required></label>`).join(``)}
        </div>
        <button class="sv-main" data-sv="arm">Bind to next arena cast</button>
        <div class="sv-grid"><button data-sv="place">Place for player</button><button data-sv="rival">Place for rival</button></div>
        <button data-sv="fold">Attempt spatial fold (J)</button>
        <button data-sv="challenge">Challenge rival (L)</button>
        <p>Circle means allied, cross means rival. Gold tabs mark an anchor. Move within 3 units to strike it or stand inside a rival territory to capture it.</p>
        <details><summary>Channels and targeting</summary><pre data-sv="rules"></pre></details>
        <h3>Territory experiment</h3>
        <div class="sv-grid"><label>Seed<input data-sv="seed" type="number" required min="0" max="4294967295" value="1"></label>
          <button data-sv="reset">Reset domains</button></div>
        <label>Setup<select data-sv="scenario"></select></label>
        <button data-sv="run">Reset and place setup</button>
        <p>Pause and replay affect territories only. Close with Arena to move, aim and cast.</p>
      </section>
      <section data-panel="inspect" hidden>
        <canvas width="336" height="126" data-sv="map" role="img" aria-label="Ground slice, solid player side and striped opponents"></canvas>
        <p data-sv="legend"></p>
        <label>Territory<select data-sv="instance"></select></label>
        <pre data-sv="info"></pre>
        <p>Developer controls simulate a rival challenge at the origin. Player challenges require the caster inside the territory.</p>
        <div class="sv-grid">
          <button data-sv="capture">Challenge</button><button data-sv="transfer">Transfer</button>
          <button data-sv="damageAnchor">Strike anchor</button><button data-sv="damage">Damage</button>
          <button data-sv="suppress">Suppress</button><button data-sv="cancel">Collapse</button>
        </div>
        <h3>Live observations</h3><label>Inspect<select data-sv="view"></select></label>
        <pre data-sv="live" tabindex="0"></pre>
      </section>
      <section data-panel="matrix" hidden>
        <h3>Ordered interaction matrix</h3>
        <p>Pick a row and column. The probe forms both signatures at the same origin in an isolated domain simulation.</p>
        <label>A · row<select data-sv="first"></select></label>
        <label>B · column<select data-sv="second"></select></label>
        <div class="sv-grid"><label>Allegiance<select data-sv="allied"><option>Hostile</option><option>Allied</option></select></label>
          <button data-sv="swap">Swap A and B</button></div>
        <details data-sv="row"><summary>Compare all 23 columns</summary>
          <p>Each cell reports the first shared sample after formation. Select a column to inspect both subjects.</p>
          <div class="sv-grid" data-sv="cells"></div>
        </details>
        <pre data-sv="outcome"></pre>
        <details><summary>Rule sources and transitions</summary><pre data-sv="trace"></pre></details>
      </section>
    </div>`,document.body.append(r);let i=e=>r.querySelector(`[data-sv="`+e+`"]`),a=e=>i(`status`).textContent=e,o=(e,t)=>t.forEach(([t,n])=>i(e).add(new Option(t,n)));for(let e of[`domain`,`first`,`second`])o(e,N.map((e,t)=>[it(e),t]));i(`second`).selectedIndex=1,o(`kind`,oe.map(e=>[e,e])),o(`motion`,st.map(e=>[e,e])),o(`scenario`,N.flatMap((e,t)=>[[`Expression · `+e.name,t*2],[`Conflict · `+e.name,t*2+1]])),o(`view`,[`Effective rules`,`Suppressed rules`,`Affected entities`,`Anchors and lineage`,`Transitions`,`Genesis`,`Catalyst`,`Metamorphosis`,`Metrics`,`Last result`].map(e=>[e,e]));let s=()=>{if(!i(`seed`).checkValidity())throw Error(`Choose an integer seed between 0 and 4294967295.`);return i(`seed`).valueAsNumber},c=[...N],l=e=>e===`domain`?c[i(e).selectedIndex]:N[i(e).selectedIndex];function u(){let e=l(`domain`),t=e.boundary;i(`purpose`).textContent=[e.family,e.conflict,`Cost `+e.cost,e.duration+` ticks`].join(` · `)+`
`+e.counterplay,i(`kind`).value=t.kind,i(`motion`).value=t.motion??`static`;for(let[n]of ct)i(n).value=t[n]??e[n]??0;i(`rules`).textContent=e.rules.map(e=>[e.channel+` · `+e.target,$(e.value)+` / `+(e.policy??ie[e.channel].policy),e.element].filter(Boolean).join(`
`)).join(`

`),i(`domain`).selectedIndex<N.length&&(i(`first`).selectedIndex=i(`domain`).selectedIndex,i(`scenario`).selectedIndex=i(`domain`).selectedIndex*2),de()}function d(){let e=structuredClone(l(`domain`)),t=i(`kind`).value,n=i(`motion`).value;for(let[e,t]of ct)if(!i(e).checkValidity())throw Error(`Check `+t);let r=i(`r`).valueAsNumber;t!==e.boundary.kind&&(e.boundary={kind:t,r},t===`polygon`&&(e.boundary.points=[[-r,-r],[r,-r],[r*.7,r],[-r*.7,r]]),t===`composite`&&(e.boundary.parts=[-1,1].map(e=>({kind:`sphere`,r:r*.42,offset:[r*e*.55,0,0]})))),r!==e.boundary.r&&(e.boundary=te(e.boundary,r/e.boundary.r)),Object.assign(e.boundary,{r,motion:n,rate:i(`rate`).valueAsNumber});for(let[t]of ct.slice(2))e[t]=i(t).valueAsNumber;return ee(e),e}let f;function p(){let e=l(`first`),t=i(`allied`).selectedIndex===1,n=JSON.stringify([e.id,t,s()]);if(!i(`row`).open||n===f)return;let r=N.map((n,r)=>{let a=document.createElement(`button`),{category:o}=lt(e,n,t,s());return a.textContent=g[n.element]+` · `+o,a.onclick=()=>w(()=>{i(`second`).selectedIndex=r,i(`row`).open=!1,m(),i(`second`).focus()}),a});i(`cells`).replaceChildren(...r),f=n}i(`row`).ontoggle=()=>w(p);function m(){p();let{lines:e,actors:t,history:n}=lt(l(`first`),l(`second`),i(`allied`).selectedIndex===1,s());i(`outcome`).textContent=e.join(`

`),i(`trace`).textContent=at({actors:t,history:n})}function _(e,t){let n=i(`map`).getContext(`2d`);n.fillStyle=`#070e1b`,n.fillRect(0,0,336,126);let r=[0,t[1],0],a=e.length>8?6:3;for(let i=0;i<126;i+=a)for(let o=0;o<336;o+=a){r[0]=t[0]+(o-168)/6,r[2]=t[2]+(i-63)/6;let s=!1,c=!1;for(let t of e)M(t,r)&&(t.teamId===`player`?s=!0:c=!0);!s&&!c||(n.fillStyle=s&&c?`#fee3ad`:s?`#28a898`:`#e28b62`,n.fillRect(o,i,a,c&&(o+i)%(a*3)==0?1:a))}n.fillStyle=`white`,n.fillRect(165,62,7,1),n.fillRect(168,59,1,7)}let v=`author`,y,b=-1/0,x=()=>t.engine.instances.find(e=>e.id===i(`instance`).value);function S(){let e=t.engine;if(i(`tick`).textContent=`Tick `+e.tick+` · `+e.instances.length+` live`,i(`pause`).textContent=t.paused?`Resume`:`Pause`,v!==`inspect`)return;let n=e.instances,a=i(`instance`),o=a.value;(a.length!==n.length||n.some((e,t)=>a.options[t].value!==e.id))&&(a.replaceChildren(...n.map(e=>new Option(e.definition.name+` · `+e.id,e.id))),n.some(e=>e.id===o)&&(a.value=o));let s=x(),c=t.inspect();performance.now()-b>450&&(_(n,s?.origin??[0,0,0]),b=performance.now()),i(`legend`).textContent=`Selected origin + · player solid · rival striped · overlap ivory. Geometry only.`,i(`info`).textContent=s?[s.state+` · `+s.ownerId+` / `+s.teamId,`Integrity `+$(s.integrity)+` · reserve `+$(s.budget),`Capture `+(s.capture?.progress??0)+` · expires `+s.expirationTick,s.definition.conflict+` · anchor `+(s.anchor?.integrity??`none`)].join(`
`):`No live territory. Start in Create.`;for(let e of r.querySelectorAll(`[data-panel="inspect"] button`))e.disabled=!s;let l=i(`view`).selectedIndex,u;u=l<3?c.entities.map(t=>{let n=e.facts(t.position,t);return{id:t.id,...[{values:n.values,active:n.active},{suppressed:n.suppressed},{position:t.position,domains:n.domainIds}][l]}}):[s,[...e.history].slice(-40).reverse(),c.genesis,c.catalyst,c.metamorphosis,c.metrics,c.lastResult][l-3],i(`live`).textContent=at(u)}function C(e){v=e;for(let e of r.querySelectorAll(`[data-panel]`))e.hidden=e.dataset.panel!==v;for(let e of r.querySelectorAll(`[data-tab]`))e.setAttribute(`aria-pressed`,String(e.dataset.tab===v));r.querySelector(`.sv-scroll`).scrollTop=0,v===`matrix`&&m(),S()}function w(e){try{let t=e();t?.hash?a((t.ok?`Replay matched`:`Replay diverged`)+` · `+t.hash+` · `+t.commands+` inputs`):t?.ok===!1?a(`Refused · `+t.reason):t?.ok&&t.type===`damageAnchor`?a(`Anchor integrity · `+t.remaining):t?.ok&&t.type===`capture`?a(`Capture · `+t.progress+`%`):t?.ok&&a(`Accepted · `+(t.id??`territory updated`)),S()}catch(e){a(e.message)}}function T(e){let n=x();switch(e){case`close`:r.close();return;case`pause`:t.paused=!t.paused,a(t.paused?`Suspended · arena effects off. Step previews territory state only.`:`Territories resumed.`);return;case`fold`:return t.fold();case`challenge`:return t.playerChallenge();case`step`:t.paused=!0,t.step(),a(`Preview step · arena effects suspended.`);return;case`reset`:t.reset(s()),a(`Territories reset.`);return;case`replay`:return a(`Replaying domain inputs.`),t.replay();case`arm`:{if(t.paused)throw Error(`Resume territories before binding a cast.`);let e=t.arm(d());return e?.ok!==!1&&r.close(),e}case`place`:case`rival`:return t.place(d(),e===`rival`);case`run`:{let e=i(`scenario`).selectedIndex,n=Math.floor(e/2);if(t.paused)throw Error(`Resume territories before placing a setup.`);t.reset(s());let r=t.place(N[n],!1);if(!r.ok||e%2==0)return r;let a=t.place(N[(n+1)%N.length],!0);return a.ok?a:{ok:!1,reason:`First placed, second refused · `+a.reason}}case`swap`:{let e=i(`first`),t=i(`second`);[e.selectedIndex,t.selectedIndex]=[t.selectedIndex,e.selectedIndex],m();return}case`cancel`:return t.cancel(n.id);default:{let r=n.teamId===`player`?{actorId:`rival`,teamId:`opponents`}:{actorId:`caster`,teamId:`player`},i=r.actorId===`rival`?n.origin:t.inspect().entities.find(e=>e.id===`caster`)?.position,a={capture:{...r,position:i,amount:25},transfer:{actorId:n.ownerId,ownerId:r.actorId,teamId:r.teamId},damageAnchor:{actorId:r.actorId,amount:25},damage:{actorId:r.actorId,amount:25},suppress:{actorId:r.actorId,ticks:120}}[e];return t.action(n.id,{type:e,...a})}}}r.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.tab||t.dataset.sv)&&w(()=>t.dataset.tab?C(t.dataset.tab):T(t.dataset.sv))}),r.addEventListener(`change`,e=>w(()=>{let t=e.target.dataset.sv;t===`domain`&&u(),t===`motion`&&[`expand`,`contract`,`rotate`].includes(i(t).value)&&!i(`rate`).valueAsNumber&&(i(`rate`).value=.5),v===`matrix`&&m()}));for(let e of[`keydown`,`pointerdown`,`pointermove`,`wheel`])r.addEventListener(e,e=>e.stopPropagation());function O(){r.open||(r.showModal(),w(()=>C(v)),clearInterval(y),y=setInterval(()=>w(()=>{}),250))}r.addEventListener(`close`,()=>clearInterval(y)),i(`seed`).value=t.seed??1;let A=rt(d,e=>{let n=t.place(e,!1);if(!n.ok)throw Error(n.reason);return a(`Compiled and placed · `+n.id),n});r.querySelector(`[data-panel="author"] details`).after(A);let j=e=>r.querySelector(`[data-c="`+e+`"]`);h.forEach(e=>j(`element`).add(new Option(g[e],e))),le.forEach(e=>j(`family`).add(new Option(e.replace(/-/g,` `),e)));let ne=null,P=0;function ue(){let e=d(),t=j(`name`).value.trim();return{...e,id:`domain/my-draft`,name:t||e.name}}function de(){let e;try{e=k(ue())}catch(t){e={score:0,pass:!1,notes:[t.message]}}return j(`quality`).textContent=`Quality `+e.score.toFixed(1)+` / 10 · `+(e.pass?`meets the bar`:`below `+E),j(`quality`).dataset.pass=String(e.pass),j(`notes`).replaceChildren(...e.notes.slice(0,4).map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),e}function fe(e,t){let n=c.findIndex(t=>t.id===e.id);n<0?(c.push(e),i(`domain`).add(new Option(t,c.length-1)),n=c.length-1):(c[n]=e,i(`domain`).options[n].textContent=t),i(`domain`).selectedIndex=n,j(`name`).value=e.name,u()}j(`new`).onclick=()=>w(()=>{ne=`domain-`+Date.now().toString(36),P+=1;let e=ae({element:j(`element`).value,family:j(`family`).value,seed:P,name:j(`name`).value.trim()||null});fe(re(e,{seed:P}).definition,`★ Draft · `+e.name),a(`New domain · `+c[i(`domain`).selectedIndex].name)}),j(`polish`).onclick=()=>w(()=>{let e=re(ue(),{seed:P||1});fe(e.definition,`★ Draft · `+e.definition.name),a(e.changes.length?`Polished · `+e.changes.join(` · `):`Already at its best`)}),j(`save`).onclick=()=>w(()=>{let{record:t,card:n}=se(ue(),{project:ne});fe(t.definition,`★ `+t.name),window.dispatchEvent(new CustomEvent(`matrix:creations`,{detail:{uid:t.uid}})),e.hud?.showToast?.(`Added to spellbook · `+t.name),a(`Added to spellbook · `+t.name+` · `+n.score.toFixed(1)+`/10`)}),j(`name`).oninput=()=>w(de),r.querySelector(`[data-panel="author"]`).addEventListener(`input`,e=>{e.target.dataset.c||w(de)});function pe(e){let t=c.find(t=>t.id===e)??ce(e)?.definition??null;if(!t)throw Error(`Unknown domain: `+e);fe(t,t.id.startsWith(`domain/my-`)?`★ `+t.name:it(t)),C(`author`)}return n.onclick=O,u(),{open:O,close:()=>r.close(),load:pe,newDomain:()=>j(`new`).click(),save:()=>j(`save`).click(),score:()=>de(),dispose(){clearInterval(y),r.close(),r.remove(),n.remove()}}}function dt(e){let t=new je(e.combat.manager,e.worldState.engine);matchMedia(`(max-width:900px) and (max-height:480px)`).matches&&e.editor.gui.close();let n=new Be(e.scene,{ground:e.ground}),r=ve(e.scene),i=fe();t.fold=()=>we(e,t),t.playerChallenge=()=>e.paused||!e.combat.enabled||!e.character.root.visible||e._summonOut()||e.locomotion.dashing||e.abilities.active.length?t.lastResult={ok:!1,reason:`challenge unavailable`}:t.challenge();let a=n=>{if(![`KeyJ`,`KeyL`].includes(n.code)||n.repeat||n.altKey||n.ctrlKey||n.metaKey||document.querySelector(`dialog[open]`)||n.target.closest?.(`input,textarea,select,[contenteditable]`))return;if(n.code===`KeyL`){let n=t.playerChallenge();e.hud.showToast(n.ok?n.type===`damageAnchor`?`Anchor integrity · `+n.remaining:n.progress===100?`Territory secured`:`Capture · `+n.progress+`%`:n.reason);return}let r=t.fold();e.hud.showToast(r.ok?`Crossed Twin Horizons`:r.reason)};window.addEventListener(`keydown`,a);let o=ut(e,t);e.domainLab=o,t.deploy=n=>{if(!e.combat.enabled)return{ok:!1,reason:`Enable combat in the practice arena first`};let r=t.place(structuredClone(n),!1);return r?.ok&&e.hud?.showToast(`Deployed · `+n.name),r?.ok?{ok:!0}:{ok:!1,reason:r?.reason??`Domain refused`}};let s=matchMedia(`(prefers-reduced-motion: reduce)`);t.allowed=n=>!e.combat.enabled||t.values(`caster`,m(n)).abilityEligibility!==!1;let c;t.render=()=>{t.attachMutation(e.metamorphosis.engine);let{engine:a,manager:o}=t,l=o.entities.get(`caster`),u=l?.alive&&!l.pendingKill?{id:l.id,teamId:l.teamId,position:l.position,element:m(e.slot?.uid)}:null,d=e.combat.enabled&&(!t.paused||document.querySelector(`dialog.sv-lab[open]`))?a.instances:[];(c?.instances!==d||c?.team!==u?.teamId||c?.element!==u?.element)&&(c={instances:d,team:u?.teamId,element:u?.element,edges:pe(a,u??{},d)});let f=u&&d.length&&!t.paused?a.facts(l.position,u):null;i.update(f),r.update(e.metamorphosis.engine,s.matches||t.paused||!d.length),n.update(d,a.tick,a.history,s.matches||t.paused,f,u,c.edges)};let l=t.dispose.bind(t);return t.dispose=()=>{window.removeEventListener(`keydown`,a),o?.dispose(),c=null,r.dispose(),i.dispose(),n.dispose(),l()},t}export{dt as installArena};