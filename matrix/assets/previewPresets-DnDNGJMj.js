import{E as e,Tr as t,_ as n,ai as r,cn as i,ft as a,q as o,u as s}from"./three.core-DmEIKn_3.js";var c={"copper-tap":[16741928,5553407],"switchyard-rain":[9529343,9760767],"lenticular-fault":[13529855,9300735],"proof-mark":[12219647,16767649],"sunken-clock":[3528908,16763761],"vector-slip":[2289595,13500397],"spindle-rush":[4512511,8847294]},l=Math.PI*2,u=new r(0,1,0);function d(o,s){let d=s.split(`/`)[1];if(s!==`foundry/`+d||!Object.hasOwn(c,d))return null;let f=c[d].map(e=>new n(e)),p=d===`lenticular-fault`,m=new e(p?.025:.82,1,1,6),h=new t({transparent:!0,depthWrite:!1,uniforms:{age:{value:0},gain:{value:1}},vertexShader:`
      varying vec3 pigment;
      varying float edge;
      varying vec2 st;
      void main(){
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);
        edge=1.-abs(dot(n,normalize(-p.xyz)));
        pigment=instanceColor;
        st=uv;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 pigment;
      varying float edge;
      varying vec2 st;
      uniform float age,gain;
      void main(){
        float sweep=pow(.5+.5*cos(6.283*(st.y-age)),6.);
        vec3 c=pigment*(.48+.65*st.y)+mix(pigment,vec3(.78,.94,1.),.38)*(.46*edge*edge+.29*sweep);
        gl_FragColor=vec4(c,gain*(.74+.23*edge));
        #include <colorspace_fragment>
      }`}),g=new a(m,h,256);g.frustumCulled=!1,g.visible=!1,o.add(g);let _=new i,v=new r;function y(e,t,n,r=0){v.subVectors(t,e);let i=v.length();i<.001||(_.position.lerpVectors(e,t,.5),_.scale.set(n,i,n),_.quaternion.setFromUnitVectors(u,v.normalize()),_.updateMatrix(),g.setMatrixAt(g.count,_.matrix),g.setColorAt(g.count++,f[r]))}let b=(e,t,n=0)=>new r(e,t,n),x=(e,t,n)=>b(Math.cos(e)*t,n,Math.sin(e)*t);function S(e,t,n,r){let i=t(0);for(let a=1;a<=e;a++){let o=t(a/e);y(i,o,n,r),i=o}}return function({position:e,caster:t,age:n,still:r,opacity:i,camera:a}){if(g.count=0,g.visible=n>=0&&n<16&&i>0,!g.visible)return;g.position.fromArray(e),g.rotation.y=Math.atan2(e[0]-t[0],e[2]-t[2]);let o=Math.max(.01,Math.hypot(e[0]-t[0],e[2]-t[2])),s=a?Math.atan2(a.x-e[0],a.z-e[2]):g.rotation.y+Math.PI,c=r?.32:n/16,u=Math.min(1,.48+c*2.6);if(h.uniforms.age.value=c*2,h.uniforms.gain.value=i*(r?.78:Math.min(1,(1-c)*2)),d===`copper-tap`||d===`switchyard-rain`){let n=d===`switchyard-rain`;for(let r=0;r<(n?5:2);r++){let i=n?r*2.4:r*Math.PI,a=n?u*(.56+r*.19):.34;if(n&&r>1&&c<(r-1)*.07)continue;let o=x(i,a,n?.065:.94),s=n?x(i,a+.26,2.38-r*.14):b(0,1,-Math.min(3,Math.hypot(e[0]-t[0],e[2]-t[2])));S(16,e=>s.clone().lerp(o,e).addScaledVector(b(Math.sin(73*e+r+c*7),Math.cos(45*e+r),Math.cos(91*e+r+c*6)),.14*Math.sin(e*Math.PI)),n?.032:.045,r%2);for(let e=-1;e<=1;e++){let t=x(i+e*.55,a+.48*u,.045);S(6,e=>o.clone().lerp(t,e).addScaledVector(x(31*e,.09,.08),Math.sin(e*Math.PI)),.019,1)}}}else if(p)for(let e=0;e<11;e++){let t=e*2.4,n=.48+e%3*.15,r=x(t,n,.025),i=Math.cos(t+s-g.rotation.y-Math.PI/2),a=x(t,n+.36,u*(.18+1.87*Math.max(0,-i)));i>.42||(y(r,a,.17,e%2),y(r,a.clone().multiplyScalar(1.08),.052,1-e%2),y(r,x(t+.24,n+.56,.04),.046,1))}else if(d===`proof-mark`){g.rotation.y=s+Math.PI;let e=(e,t)=>b(Math.cos(e)*t,1.72+Math.sin(e)*t,-.47);for(let t=0;t<4;t++){let n=t*l/4;S(12,t=>e(n+.1+t*1.37,.64*u),.024,0),y(e(n,.62*u),e(n,.87*u),.035,1),S(2,t=>e(n+t*l/4,(t===.5?.3:.59)*u),.032,1),y(x(n,.54,.05),x(n+.79,.89,.05),.024)}}else if(d===`sunken-clock`){g.rotation.y=s+Math.PI;let e=1.83*Math.max(.79,u);S(64,t=>x(t*l,e,.065),.039,0);for(let t=0;t<36;t++){let n=t*l/36;y(x(n,e,.07),x(n,e*(t%3?.93:.8),.07),t%3?.024:.044,1)}for(let t of[1,4])y(b(0,.09),x(-.28-c*t*.36-.39*t,e*(t===1?.74:.96),.15),.062,1);for(let e=0;e<2;e++)S(28,t=>x(e*Math.PI+t*2.5-c*3,.62,.1+(1-c)*t),.022,0)}else if(d===`vector-slip`){let e=Math.max(.05,o-.62);for(let t of[-1,1]){y(b(t*.33,.07,-e),b(t*.33,.07,0),.022);for(let n=0;n<5;n++){let r=(-n+c*.6)*e/5;y(b(t*.39,.11,r-e*.16),b(0,.11,r),.051,n%2),y(b(t*.38,.94,r-e*.19),b(t*.38,.94,r-e*.06),.024,1)}}}else{for(let e=0;e<3;e++)S(48,t=>{let n=e*l/3+t*l*1.6-c*5,r=(.31+.48*Math.sin(Math.PI*t))*u;return b(r*Math.cos(n),1.08+r*Math.sin(n),(t-1)*o*.85)},.056,e%2);for(let e of[-1,1])S(22,t=>b(e*.65*Math.sin(Math.PI*t),.05,(t-1)*o*.85),.024,1)}g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0}}var f=Object.freeze(Object.fromEntries(Object.entries({fire:[`tongue`,11,1.52,.28,1.34,5,-2.1,1.4],frost:[`thorn`,12,1.22,.22,.06,6,.36,.08],storm:[`fork`,7,1.34,.16,1.6,4,-.9,2],water:[`wave`,5,.96,.36,2.59,3,3.4,1.1],earth:[`plate`,8,1.05,.34,0,5,.13,.03],crystal:[`prism`,5,1.58,.3,.23,3,1.25,.29],wind:[`wave`,4,1.38,.18,-3.9,4,-4.36,2.23],sound:[`orbit`,6,1.22,.15,4.83,5,.36,1.55],nature:[`leaf`,9,1.05,.36,1.58,5,2.7,.37],poison:[`drop`,14,1.32,.2,-.63,7,-1.6,.52],light:[`ray`,15,1.52,.14,0,9,.31,.15],holy:[`wing`,8,1.32,.24,-.74,4,-1.29,.31],cosmic:[`orbit`,3,1.55,.18,5.94,4,4.8,.72],gravity:[`plate`,13,1.08,.22,1.6,8,3.11,-.63],shadow:[`tongue`,6,1.42,.3,-2.96,6,-3.9,-.65],void:[`orbit`,4,1.14,.22,-5.15,3,-4.7,-1.14],blood:[`drop`,8,1.02,.26,1.54,5,.36,.68],arcane:[`prism`,9,1.12,.2,2.42,6,2.98,.74],illusion:[`wing`,5,1.36,.32,2.17,3,-2.91,.53],time:[`ray`,12,1.16,.16,.49,6,1.83,-.51],motion:[`fork`,4,1.22,.18,.71,3,.26,2.61],tech:[`plate`,6,1.18,.22,.27,4,.49,.88],force:[`thorn`,7,1.12,.26,-.37,5,-.87,.56]}).flatMap(([e,[t,n,r,i,a,o,s,c]])=>[`crest`,`wake`].map(l=>{let u=l===`wake`,d=e+`-`+l;return[d,Object.freeze({id:d,element:e,section:t,wake:u,height:r,width:i,count:u?o:n,curl:u?s:a,spin:u?-c:c})]})))),{sin:p,cos:m,PI:h}=Math;function g(e,t=!0){let{section:n,count:r,height:i,width:a,curl:c,wake:l}=e,u=[],d=[],f=[],g=t?24:12,_=[`plate`,`prism`,`thorn`,`ray`,`fork`].includes(n)?4:t?8:5;for(let t=0;t<r;t++){let o=t*2*h/r,s=i*(.85+.15*m(3*o)+t%2*.12),v=u.length/3;for(let i=0;i<=g;i++){let y=i/g,b=p(h*y),x=o+c*y,S=.18+.62*y,C=s*y,w=a*(1-.95*y),T=.55;switch(n){case`tongue`:x+=.31*p(7*y+o)*b,S+=.25*b-.6*y*y,w*=.7+b;break;case`thorn`:S=.12+y,C*=.36+t%2*.6,T=.94;break;case`fork`:S+=.11*p(Math.floor(y*9)*3.1+t),T=.84;break;case`wave`:S=.4+.5*b,C*=.7+.35*p(y*4+o),w=a*b,T=.16;break;case`plate`:w=a*(.78+.22*b),T=.81,S=.71+t%2*.14;break;case`prism`:w=a*Math.min(1,4*y,(1-y)*3),T=.91;break;case`orbit`:S=.86+.21*m(o),C=s*(.53+.46*p(6*y+o)),w=a*b;break;case`leaf`:w=a*b,C=s*(.4*y+.63*b),S=y,T=.19;break;case`drop`:S=.55+.22*m(3*o)+.15*b,w=a*b*b*y*2,T=1;break;case`ray`:S=.24+.72*y,C*=t%2?1:.44;break;case`wing`:S=.13+b*.98,w=a*b*(.78+.24*m(21*y)),T=.24;break}if(!l&&e.delivery)if(e.element===`sound`){let t=e.delivery===`pulse`,n=e.delivery===`tether`;x=o+(n?.18:.94)*(y-.5),S=n?.64+.14*b:.37+.64*y,C=s*(n?y:t?.18+.11*m(13*y):.34+.45*b),w=a*(n?.38:.48+.32*m(13*y))*b}else e.element===`gravity`?(S=1.05-.75*y*y,C=s*(1-y)*(.32+.52*b),x=o+y*y*2.35,w*=.68):e.delivery===`pulse`?(S*=1.18,C*=.58):e.delivery===`tether`?(S*=.76,C*=1.1,w*=.72):e.delivery===`beam`&&(w*=.68,C*=1.18);if(!l)switch(e.uid){case`foundry/blue-caliper`:S=.52+.68*y,C=s*y*(t%3?.53:1.52),w=a*(1-y*y)*1.26;break;case`foundry/brine-stitch`:S=.54+.44*y,C=s*b*(t%2?.8:1.34),x=o+1.65*y,w=a*b*.74;break;case`foundry/cinder-tack`:S=.54+.44*b-.11*y,C*=t%2?.54:1.38,w*=.72;break;case`foundry/collapsed-exchange`:case`foundry/counterweight-court`:if(e.uid===`foundry/counterweight-court`){x=o+.94*y,S=.52+.61*y,C=s*b*(t%2?.79:1.22),w=a*(.52+.24*b);break}C*=.68+t%3*.22,w*=.7,S+=.14*b;break;case`foundry/crown-nursery`:case`foundry/triage-moss`:w*=.71,S+=.21*b,C*=.8+t%3*.17;break;case`foundry/feint-loom`:C*=t%2?.85:1.59,x=o+.62*(t%2?y:-y),w*=.8;break;case`foundry/foundry-semaphore`:S=.82+.062*Math.floor(3*y),C*=t%2?1.02:.66,w*=.82+.24*m(8*h*y);break;case`foundry/mantle-of-kilns`:case`foundry/twelvefold-blight`:C*=.68+t%3*.22,S+=.23*b,w*=.61;break;case`foundry/marrow-meter`:S+=.16,C*=t%2?1.32:.68;break;case`foundry/marsh-binding`:x=o+.86*y,C=s*(1.21*b+.53*y),S+=.34*b;break;case`foundry/mercy-seat`:case`foundry/pilgrim-loom`:w*=.67,C*=t%2?.86:1.16,x=o-.53*y;break;case`foundry/orchard-kiln`:C*=t%2?.87:1.31,S+=.23*b;break;case`foundry/pressure-door`:x=o+.14*y,C=s*y*(t%2?.68:1.34),S=.72+.32*b,w=a*(.71-.51*y);break;case`foundry/prism-compass`:case`foundry/lens-suture`:S=.45+.42*y,C*=t%3?.8:1.14,w*=1.58;break;case`foundry/rattle-moraine`:S+=.22*y,w*=.69,C*=t%2?.83:1.15;break;case`foundry/sluice-return`:S=.47+.66*b,C=s*(1.1*b+.68*y),x=o+1.5*y,w*=.69;break;case`foundry/vapor-tithe`:w*=.77,C*=.78+t%3*.36,S+=.5*b;break;case`foundry/buried-assembly`:w*=.76-.13*y,C*=.84+t%2*.16,S+=.19*y+.048*Math.floor(4*y);break;case`foundry/censer-convocation`:S*=.72,w*=.34,x=o+.88*y,C*=.76+t%2*.2;break;case`foundry/second-lien`:x=o+.38*y,S=.62+.26*y,w=a*(.24+.51*b),C=.12+s*y*(t%3?.42:1.23);break;case`foundry/impact-key`:S=.5+.57*y,C=s*y*(t%2?.86:.32),w*=1.3;break;case`foundry/service-swarm`:w*=.67,x=o+.46*y,S=.68+.17*b,C*=t%2?.61:.92;break;case`foundry/donor-knot`:C=.14+.72*s*b,x=o+(t%2?-1:1)*1.18*y,w*=.72;break;case`foundry/null-pupil`:x=o+h*y,C=.12+1.27*s*b,S=.62+.3*p(h*y),w*=1.32;break;case`foundry/dusk-transit`:x=o+h*y,S=.94-.22*b,C=s*(.14+.96*b),w=a*b*(1.4-y);break;case`foundry/borrowed-angle`:x=o+.56*(1-Math.abs(2*y-1)),C=s*(.1+.86*(1-Math.abs(2*y-1))),S=.44+.74*y,w=a*.52*b;break;case`foundry/red-survey`:S=.58+.43*y,C=s*y*(t%2?1.35:.56),w=a*(.58-.38*y);break;case`foundry/switchback-bus`:x=o+.72*(1-Math.abs(2*y-1)),S=.54+.46*y,w*=.56;break;case`foundry/relay-of-arches`:x=o+1.48*y,S=.78,C=s*b,w=a*(.24+.33*b);break;case`foundry/leap-calendar`:x=o,S=.71+.35*y,C=s*y*(t%3?.28:.69),w=a*(.55+.24*y);break;case`foundry/quarter-rest`:C=s*(.47+.34*m(13*y)),w*=1.52;break;case`foundry/bellwether-seam`:C=s*(.59+.37*p(h*3*y)),w=a*(.36+.53*b);break;case`foundry/vane-ladder`:C*=.65+.22*t,w*=.9;break;case`foundry/bitter-needle`:case`foundry/glass-wedge`:C*=1.38,S*=1.12;break;case`foundry/shade-staple`:S=.56+.23*b,x=o-1.03*y,C*=1.1;break;case`foundry/lee-notch`:w=a*b*1.45,S=.79+.62*b,C=s*(1.27*y+.24*b);break;case`foundry/noon-orrery`:C*=t%3?.54:1,S+=.16;break;case`foundry/mass-pin`:x=o+.36*y,C=s*(1-y)*(t%2?1.16:.45);break}for(let e=0;e<_;e++){let n=2*h*e/_,a=m(n)*w,o=p(n)*w*T,c=(S+o)*m(x)-a*p(x),b=(S+o)*p(x)+a*m(x);if(l?u.push(c*(1-.38*y),.78+b*.72*(1-.22*y),-2.25*y*s):u.push(c,C+o*.35,b),d.push(y,t/r),i<g){let t=v+i*_+e,n=v+i*_+(e+1)%_;f.push(t,n,t+_,n,n+_,t+_)}}}}let v=new s;return v.setAttribute(`position`,new o(u,3)),v.setAttribute(`uv`,new o(d,2)),v.setIndex(f),v}function _(e,i){return new t({uniforms:{tint:{value:new n(e.color)},secondary:{value:i},age:{value:0},strength:{value:e.glow},style:{value:[`veins`,`facets`,`bands`].indexOf(e.texture)},finish:{value:[`glass`,`ember`,`metal`].indexOf(e.material)},opening:{value:0},aperture:{value:0},coverage:{value:1},receiver:{value:new r},protect:{value:0}},side:2,transparent:!0,depthWrite:!0,vertexShader:`
      uniform float age, opening;
      varying vec2 st;
      varying vec3 world;
      varying float radial;
      void main(){
        st=uv;
        vec3 p=position;
        p.xz*=mix(.42,1.,opening);
        p.y+=.05*uv.x*sin(age*3.+uv.y*11.+p.y*3.);
        radial=length(p.xz);
        world=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform vec3 tint,secondary,receiver;
      uniform float protect;
      uniform mat4 modelMatrix;
      uniform float age,strength,style,finish,aperture,coverage;
      varying vec2 st;
      varying vec3 world;
      varying float radial;
      void main(){
        vec3 v=normalize(cameraPosition-world);
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        if(dot(n,v)<0.)n=-n;
        float rim=pow(1.-clamp(dot(n,v),0.,1.),2.2);
        vec3 transmitted=refract(-v,n,.72);
        vec3 q=world*3.2+transmitted;
        float flow=age*1.5+st.y*7.;
        float vein=sin(q.x*2.4+sin(q.z*3.1+flow))+cos(q.y*2.2-flow);
        float mask=1.-smoothstep(.04,.22,abs(vein));
        if(style>.5) mask=step(.62,fract(dot(floor(q*2.4),vec3(.173,.389,.715))));
        if(style>1.5) mask=pow(.5+.5*cos(st.x*28.-flow*1.3),4.);
        vec3 pigment=mix(tint,secondary,smoothstep(.15,.88,st.x)*.85+.18*mask);
        float light=clamp(dot(n,normalize(vec3(.37,.84,.31))),0.,1.);
        float highlight=pow(max(0.,reflect(-v,n).y),28.);
        vec3 body=pigment*(.22+.78*light);
        vec3 shine=mix(pigment,vec3(1.),.32);
        if(finish<.5){
          vec3 film=.5+.5*cos(transmitted*7.+vec3(0.,2.09,4.18)+vein);
          body=mix(pigment*.42,pigment*film,.62);
          body+=shine*highlight*.4;
        }else if(finish<1.5){
          float heat=smoothstep(.12,.92,1.-st.x);
          body=mix(pigment*.16,pigment,heat);
          body+=tint*(.32+.22*vein)*heat;
        }else{
          body=mix(pigment*.26,pigment,.55+.45*highlight);
          body+=shine*highlight*.5;
        }
        float edge=clamp(rim*.62+mask*.2,0.,1.);
        vec3 color=mix(body,shine,edge*clamp(strength,.15,.8)*.55);
        // Travel along the authored strand, preserving the primary hue
        // at its tip even when the secondary is a contrasting element.
        float pulse=pow(.5+.5*cos(6.28318*(st.x-age*1.35)),8.);
        color=mix(color,tint,.28*smoothstep(.55,1.,st.x));
        color+=shine*(.09*rim+.14*pulse)*smoothstep(.12,.65,st.x);
        float hole=mix(1.,smoothstep(.22,.7,radial),aperture);
        color*=mix(.38,1.,hole);
        float peak=max(color.r,max(color.g,color.b));
        if(peak>0.9) color*=0.9/peak;
        // Reserve the near side of a hollow field for the receiver silhouette.
        vec3 offset=world-modelMatrix[3].xyz;
        float facing=dot(v.xz,offset.xz)/max(length(offset.xz),.001);
        float cutaway=1.-aperture*.85*smoothstep(.06,.68,facing);
        // Distance from the sight line through the torso, in world metres.
        // Only cut through the near wall. The far wall keeps its silhouette.
        if(protect > 0.){
          vec3 delta=world-receiver;
          float front=dot(delta,v);
          vec3 lateral=delta-front*v;
          float radius=length(vec3(lateral.x,lateral.y*.52,lateral.z));
          float windowMask=(1.-smoothstep(.34,.72,radius))*smoothstep(-.15,.12,front);
          cutaway*=1.-windowMask;
        }
        gl_FragColor=vec4(color,mix(.16,1.,hole)*cutaway*coverage);
        #include <colorspace_fragment>
      }`})}export{d as i,g as n,_ as r,f as t};