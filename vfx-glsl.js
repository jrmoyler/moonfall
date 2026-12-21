// Shader source for the instanced spell layers (vfx-spells.js). Each layer is
// a single draw call: an instance carries a `kind` and the shader picks the
// matching drawing. Fragments write premultiplied colour, so glow (alpha 0)
// and soot or smoke (alpha > 0) share one pass and one program.
//
// House rules, after the League of Legends VFX style guide and Xbox
// Accessibility Guideline 118: mid-range value for bodies, the highest value
// only at contact, one hue per effect, eased (never linear) envelopes, and no
// whole-shape pulse faster than 2.5 Hz.
const noise = `
const vec3 LIT=vec3(.93,.95,.98);
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){return .54*vn(p)+.29*vn(p*2.07+7.3)+.17*vn(p*4.3+3.1);}
float dn(float a,float b,float x){return 1.-smoothstep(a,b,x);}
float wire(float d,float w){return dn(w,w+clamp(fwidth(d)*1.4,.004,.12),abs(d));}
float bell(float d,float w){return exp(-d*d/(w*w));}
float fold(float a,float n){float s=6.2831853/n;return abs(mod(a+.5*s,s)-.5*s);}
// Snowflake arms: side branches leave the spine at 60 degrees, each its own length.
float dendrite(vec2 p,float n,float sd,float w){
 float r=length(p),a=atan(p.y,p.x+.00001)+sd,s=6.2831853/n;
 float arm=floor(a/s+.5),b=a-arm*s;vec2 u=r*vec2(cos(b),abs(sin(b)));
 u.y+=(vn(vec2(u.x*7.,arm+sd))-.5)*.03*u.x;
 float len=.78+.2*h1(arm+sd*3.);
 float v=wire(u.y,w*1.6*(1.15-u.x))*dn(len-.1,len,u.x);
 for(int i=0;i<3;i++){
  float c=floor(u.x/.13)-float(i),x0=c*.13+.05*h1(c+arm*5.+sd),l=(.05+.2*h1(c*3.+arm+sd))*(1.1-x0);
  vec2 d=u-vec2(x0,0.);float t=dot(d,vec2(.5,.866));
  if(c>=1.&&x0<len-.08)v=max(v,wire(dot(d,vec2(-.866,.5)),w*.75)*dn(l*.7,l,t)*step(0.,t));
 }
 return v;}
// Worley edge distance: cracked ice and stone.
float cells(vec2 p,out float id){
 vec2 g=floor(p),f=fract(p);float a=9.,b=9.;id=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 o=vec2(float(i),float(j)),c=g+o;
  float d=length(o+vec2(h2(c),h2(c+19.7))-f);
  if(d<a){b=a;a=d;id=h2(c+3.3);}else if(d<b)b=d;}
 return b-a;}
`;
const finish = `
uniform float deck;
void emit(vec4 o){
 o=clamp(o,vec4(0.),vec4(1.6,1.6,1.6,1.));
 float m=clamp(max(o.a,max(o.r,max(o.g,o.b))),.0001,1.);
 if(m<.004)discard;
 // Straight to screen (Deck) there is no linear buffer: encode here and lift
 // faint glows so both presets read alike.
 vec3 c=linearToOutputTexel(vec4(o.rgb/m,1.)).rgb;
 gl_FragColor=vec4(c*mix(m,pow(m,.78),deck),o.a);
}`;
const head = `
varying vec2 st;varying vec4 tone,prm;varying vec2 meta;uniform float time;
`;
const instance = `
attribute vec4 iA,iB,iC,iD;
varying vec2 st;varying vec4 tone,prm;varying vec2 meta;
`;
export const groundVertex =
  instance +
  `void main(){
 st=vec2(position.x,-position.y)*2.;
 tone=iC;prm=iD;meta=iB.zw;
 float c=cos(iA.w),s=sin(iA.w);
 vec2 q=position.xy*iB.xy;
 vec3 p=iA.xyz+vec3(c*q.x+s*q.y,0.,c*q.y-s*q.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
// Billboards face the fixed arena lens. A vertex that would dip under the
// floor slides along the view axis, which an orthographic lens cannot see.
export const airVertex =
  instance +
  `void main(){
 st=position.xy*2.;
 tone=iC;prm=iD;meta=iB.zw;
 float c=cos(iA.w),s=sin(iA.w);
 vec2 q=position.xy*iB.xy;q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);
 vec3 p=iA.xyz+vec3(q.x,q.y*.7446,-q.y*.6675);
 vec3 view=vec3(0.,.6675,.7446);
 p+=view*max(0.,(.06-p.y)/view.y);
 if(meta.x>12.5&&meta.x<15.5)p+=view*iB.x*.5;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
// ---- ground --------------------------------------------------------------
export const groundFragment =
  head +
  noise +
  finish +
  `
const vec3 threat=vec3(1.,.07,.055);
// Red alone sits near 2:1 on the pale floors. A warm-white hairline and a dark
// keyline outside it carry warnings past the 3:1 of Xbox guideline 102.
const vec3 EDGE=vec3(.5,.56,.42);
float key(float r){return smoothstep(.955,.968,r)*dn(.985,1.,r);}
void main(){
 int kind=int(meta.x+.5);
 float seed=meta.y,p=prm.x,q=prm.y,k=prm.z,w=prm.w;
 vec3 ink=tone.rgb;
 float A=tone.a,r=length(st),a=atan(st.y,st.x+.00001);
 vec4 o=vec4(0.);
 if(r>1.&&kind!=14&&kind!=22&&kind!=24)discard;
 if(kind==0){ // pool of light
  float g=exp(-r*r*4.)*dn(.8,1.,r);
  o=vec4(ink*g,g*k)*A;
 }else if(kind==1){ // frost bloom: dendrites creep outward, then thaw
  float grow=1.-pow(1.-min(1.,p*6.),2.),thaw=dn(.5,1.,p);
  float jag=.1*vn(vec2(cos(a),sin(a))*3.+seed);
  float reach=dn(grow-.16,grow+.02,r+jag-.05);
  float id;float e=cells(st*4.2+seed,id);
  float plate=(.1+.14*id)*dn(.55,.95,r);
  float line=dendrite(st,6.,seed,.009*(k>0.?k:1.))*.95+.35*dn(0.,.05,e)*dn(.45,.85,r);
  float v=reach*thaw*A;
  o=vec4((mix(ink,LIT,.35)*line*.8+ink*plate*.8+vec3(.4,.6,.7)*plate*.3)*v,min(1.,plate*1.3+line*.35)*v);
  o.rgb+=ink*bell(r+jag-grow*.92,.05)*dn(0.,.2,p)*1.2*A;
 }else if(kind==2||kind==7){ // scorch / crater: soot with cooling cracks
  float n=fbm(st*3.4+seed),edge=r+.42*(n-.5);
  float soot=dn(.35,.9,edge)*dn(.6,1.,p)*A;
  float id;float e=cells(st*(kind==7?5.5:4.)+seed+n*.5,id);
  float heat=exp(-p*(kind==7?3.6:7.));
  float crack=dn(0.,.075,e)*dn(.3,.86,edge);
  float core=kind==7?bell(r,.34)*heat*1.1:bell(r,.3)*heat*.7;
  vec3 hot=mix(ink,vec3(1.,.78,.36),heat*.7);
  o=vec4(vec3(.012,.008,.01)*soot,soot*.8);
  o.rgb+=(hot*crack*(.25+heat*1.8)*(.85+.15*sin(time*3.+id*40.))+hot*core)*heat*A*1.4;
  if(kind==7)o.rgb+=ink*bell(edge-.72,.05)*heat*A;
 }else if(kind==3){ // lightning scar: a Lichtenberg figure that keeps twitching
  float dark=0.,lit=0.;
  for(int i=0;i<3;i++){
   float n=5.+float(i)*4.,ph=seed*(2.+float(i));
   float turn=(a+ph)/6.2831853*n;
   float sec=mod(floor(turn),n);
   float j=(vn(vec2(r*9.+sec*7.,seed*5.+float(i)*9.))-.5)*.62+(vn(vec2(r*25.,sec+seed))-.5)*.18;
   float d=(fract(turn)-.5+j)*6.2831853/n*r;
   float len=(.52+.45*h1(sec+seed*13.+float(i)*3.))*(i==0?1.:.72);
   float m=step(float(i)*.17,r)*dn(len*.7,len,r);
   dark+=m*bell(d,.03);lit+=m*wire(d,i==0?.011:.006);
  }
  float front=p*12.;
  float grow=dn(front-.05,front+.12,r),fade=dn(.4,1.,p);
  float twitch=smoothstep(.72,1.,vn(vec2(time*2.4,seed*9.)));
  float zap=exp(-p*13.)*1.15+twitch*fade*.6+.2*fade;
  dark=min(1.,dark);lit=min(1.,lit);
  o=vec4(vec3(.012,.008,.03)*dark,dark*.62)*fade*A*grow;
  o.rgb+=(mix(ink,LIT,min(.8,zap*.35))*lit*zap+ink*bell(r,.25)*exp(-p*18.))*A*grow;
 }else if(kind==4){ // shockwave: pressure front, split colour, dark trough behind
  vec2 u=vec2(cos(a),sin(a));
  // q: 0 ice splinters, 1 rolling heat, 2 stuttering charge.
  float wob;
  if(q<.5){float s=a*4.3+seed;wob=.075*(abs(fract(s+.4*vn(u*3.))-.5)-.25)*(.3+1.2*vn(u*5.+seed))+.03*(vn(u*3.)-.5);}
  else if(q<1.5)wob=.12*(fbm(u*3.4+seed-p*1.6)-.5);
  else wob=.07*(vn(u*17.+floor(time*14.))-.5)+.03*(vn(u*5.+seed)-.5);
  float gap=.35+.65*smoothstep(.2,.6,vn(u*2.7+seed*3.));
  float R=.9+wob,fade=(1.-p)*(1.-p);
  float wd=(q>1.5?.014:.022)+.05*p;
  vec3 split=vec3(bell(r-R+.028,wd),bell(r-R,wd),bell(r-R-.024,wd));
  float trough=bell(r-R+.11,.075)*fade;
  float streak=pow(vn(u*13.+seed-r),3.)*smoothstep(R-.5,R,r)*step(r,R);
  o=vec4(vec3(.004,.008,.02)*trough,trough*.62)*A;
  o.rgb+=(mix(split,ink*dot(split,vec3(.4)),.78)*1.15*gap+ink*streak*.8)*fade*A;
  o.rgb+=ink*bell(r-R*.86,.03)*fade*.35*gap*A;
 }else if(kind==5){ // hostile landing zone. q fills 0-1; hatching carries it without hue
  float n=fbm(st*4.+seed),n2=vn(vec2(cos(a),sin(a))*6.+seed);
  float band=wire(r-.955,.018)+bell(r-.93+.03*n2,.02)*.55;
  float hatch=smoothstep(.16,.34,abs(fract((st.x+st.y)*4.2-time*.35+.25*n)-.5));
  float full=dn(q-.03,q+.004,r+.05*(n-.5));
  float lead=bell(r-q+.05*(n-.5),.03);
  float id;float e=cells(st*4.4+seed,id);
  float crack=dn(0.,.03+.05*q,e)*full;
  float s8=fold(a,8.)*r,arrow=r-.7-s8*.9; // barbed marks pointing at the centre
  float tri=(dn(.018,.03,abs(arrow-.02))+dn(.012,.022,abs(arrow-.1)))*dn(.1,.13,s8);
  float alarm=q>.6?.82+.18*sin(time*14.):1.;
  float shade=max((.26+.12*n+.14*smoothstep(.55,.95,r))*dn(.93,.96,r),.62*key(r));
  o=vec4(vec3(.05,.002,.002)*shade,shade)*A;
  vec3 hot=mix(ink,vec3(1.,.62,.3),.2+.5*q);
  o.rgb+=(ink*band*1.4+EDGE*wire(r-.955,.009)+hot*lead*1.1+ink*full*(.04+.13*hatch)+hot*crack*(.22+.4*q)+vec3(1.,.5,.34)*tri*(.45+.45*alarm))*A;
  o.rgb+=hot*bell(r,.1+.14*q)*q*q*.6*alarm*A;
  o.a=min(1.,o.a+(band*.5+tri*.4)*A);
 }else if(kind==6){ // starfall: silver dotted ring, gold eight-point star, soft and calm
  float s8=fold(a+.3927,8.),s4=fold(a,4.);
  float star=r-.24/(.3+s4*1.15),star2=r-.17/(.3+s8*1.8);
  float dots=wire(length(vec2(r-.93,fold(a+time*.12,24.)*r)),.018);
  float fill=dn(q-.03,q+.001,r);
  float glint=.85+.15*sin(time*3.+r*9.);
  vec3 silver=vec3(.62,.78,.92);
  o.rgb=(silver*(wire(r-.86,.008)+dots*1.1)+ink*wire(star,.014)*1.15+silver*wire(star2,.008)*.6)*A;
  o.rgb+=ink*fill*dn(0.,.02,star)*.3*glint*A+ink*bell(r-q*.86,.02)*.8*A;
  o.rgb+=ink*exp(-r*r*7.)*(.1+.14*q)*A;
 }else if(kind==8){ // seal. q claim progress, w 1 = somebody stands on it
  float t=mod(1.5707963-a,6.2831853)/6.2831853;
  float ringw=smoothstep(.79,.81,r)*dn(.93,.95,r);
  float tick=step(.2,fract(t*36.));
  float idle=ringw*tick*(.1+.18*pow(.5+.5*sin(a*2.-time*1.4),6.));
  float done=step(t,q)*ringw;
  float tip=bell((t-q)*18.,1.)*ringw*step(.001,q);
  float rays=pow(max(0.,cos(a*4.+time*.5)),18.)*dn(.2,.78,r)*smoothstep(.08,.3,r);
  float inward=w*pow(fract(r*2.2+time*1.4),5.)*dn(.7,.78,r)*smoothstep(.05,.3,r);
  o.rgb=(ink*(idle+wire(r-.965,.007)*.5+rays*.14)+mix(ink,LIT,.25)*(done*.95+tip*1.2)+ink*inward*.5)*A;
  o.a=min(1.,done*.45+w*ringw*.35)*A;
 }else if(kind==9){ // frozen pool: depth under glass, a few long fractures, a passing sheen
  vec2 u=st*2.3;float id,id2,n=fbm(st*3.+time*.08);
  float e=cells(u+.5*n+3.,id),e2=cells(st*7.+.4*n,id2);
  float edge=r+.09*(fbm(st*5.)-.5),in1=dn(.88,.97,edge);
  float deep=.5+.5*fbm(st*2.2+vec2(time*.11,-time*.07));
  float caustic=pow(dn(0.,.5,abs(fbm(st*4.+vec2(time*.16,time*.1))-.5)*3.),3.);
  float sheen=bell(fract((st.x*.8+st.y*.5)*.5-time*.09)-.5,.07);
  float hoar=bell(edge-.92,.035)*(.4+.9*vn(st*22.));
  float crack=dn(0.,.03,e)*smoothstep(.35,.7,id)+.4*dn(0.,.04,e2)*smoothstep(.6,.9,r);
  o.rgb=ink*(deep*.1+caustic*.13+crack*.3+sheen*(.1+.12*id2))*in1*A+mix(ink,LIT,.35)*hoar*.5*A;
  o.a=(.16*in1+.25*hoar)*A;
 }else if(kind>=10&&kind<=12){ // crown fields. p age, q 1 = hostile, k fade
  float grow=min(1.,p*3.6);grow=1.-(1.-grow)*(1.-grow);
  float in1=dn(.93,.96,r),body=in1*dn(grow-.05,grow+.02,r);
  if(kind==10){
   float id,id2;float e=cells(st*4.6+seed,id),e2=cells(st*11.+seed,id2);
   float plate=.18+.24*id+.08*id2;
   float crack=dn(0.,.05,e)+.3*dn(0.,.05,e2);
   float spine=dendrite(st,6.,seed,.006);
   float glint=pow(max(0.,sin(id*44.+time*2.1)),18.);
   o=vec4((vec3(.05,.2,.3)*plate*1.4+ink*crack*.4+mix(ink,LIT,.4)*(spine*.55+glint*.26))*body,(plate*1.1+.12)*body);
   o.rgb+=(mix(ink,LIT,.25)*wire(r-.94-.05*(vn(vec2(cos(a),sin(a))*7.+seed)-.5),.01)+ink*bell(r-.93,.03)*(.2+.5*vn(st*13.)))*grow;
  }else if(kind==11){
   vec2 u=st*3.1;vec2 sw=vec2(fbm(u+time*.35),fbm(u+9.-time*.3));
   float n=fbm(u*1.2+sw*2.3-vec2(0.,time*.45));
   float vein=dn(0.,.06,abs(n-.5)/(.6+sw.x));
   float crust=.56*(1.-vein);
   float roll=bell(fract(r*1.6-time*.55)-.5,.12)*.5;
   o=vec4(vec3(.035,.007,.004)*crust,crust)*body;
   o.rgb+=(mix(ink*vec3(1.,.62,.45),vec3(1.,.62,.16),vein*vein*.55)*vein*(.6+roll)+ink*roll*.2)*body;
   float lick=.93-.06*fbm(vec2(cos(a),sin(a))*4.+time*1.6);
   o.rgb+=mix(ink,vec3(1.,.74,.32),.35)*bell(r-lick,.022)*1.3*grow;
  }else{
   float tick=floor(time*9.);
   float dark=.42*dn(.2,.95,r)+.16;
   o=vec4(vec3(.012,.008,.045)*dark,dark)*body;
   for(int i=0;i<4;i++){
    float g=float(i);
    float base=g*1.5708+h1(tick*.5+g)*1.1+time*.5+seed;
    float j=(vn(vec2(r*6.,tick+g*11.))-.5)*1.1+(vn(vec2(r*19.,tick*3.+g*7.))-.5)*.55;
    float d=sin((a-base-j*.62)*.5)*2.*r;
    float on=.55+.45*vn(vec2(time*2.2+g*3.1,seed));
    o.rgb+=(mix(ink,LIT,.45)*wire(d,.012)*.85+ink*bell(d,.055)*.38)*on*body;
   }
   float notch=step(.35,fract((a+time*.5)*1.9099));
   o.rgb+=mix(ink,LIT,.25)*(wire(r-.945,.014)*1.1*notch+wire(r-.88,.005)*.7)*grow;
   o.rgb+=ink*bell(r-fract(time*.8)*.95,.03)*.26*body;
  }
  if(q>.5){ // a rival's ground: broken crimson rim outside the school colour
   float dash=step(.3,fract(a*4.4563-time*.6)),b=bell(r-.975,.014)*dash;
   o.rgb+=threat*b*1.6;o.a=min(1.,o.a+b*.5);
  }
  o*=k*A;
 }else if(kind==13){ // warden volley. q winds 0-1, k = number of lanes
  float lane=fold(a+1.5707963,k)*r;
  float bar=dn(.03,.05,lane)*smoothstep(.15,.22,r)*step(r,.97);
  float run=bell(fract(r*2.6-time*1.8)-.5,.17);
  float R=mix(.98,.2,q*q);
  float close=wire(r-R,.012)+bell(r-R,.03)*.6;
  float shade=.36*dn(.1,.5,r);
  float alarm=q>.6?.82+.18*sin(time*14.):1.;
  o=vec4(vec3(.03,.0,.004)*shade,min(1.,shade+bar*.45))*A;
  o.rgb+=(threat*bar*(.35+.8*q)*(.55+run)+vec3(1.,.42,.2)*close*1.3+threat*wire(r-.98,.006)+vec3(1.,.5,.3)*bell(r,.16)*q*1.1)*alarm*A;
 }else if(kind==14){ // lane under a bolt: st.y runs forward
  float u=st.y*.5+.5,x=abs(st.x);
  float body=dn(.15,1.,length(vec2(x,u>.68?(u-.68)/.32:(.68-u)/.68)));body*=body*1.3;
  float chev=q*dn(.12,.24,abs(fract(u*3.+x*.42-time*2.)-.5))*dn(.6,.8,x);
  o=vec4(ink*body*(.45+.8*chev),body*k)*A;
 }else if(kind==15){ // stress cracks round a damaged pillar. q damage 0-1
  float id;float e=cells(st*3.6+seed,id);
  float reach=.45+.5*q;
  float crack=dn(0.,.03+.05*q,e)*smoothstep(.36,.45,r)*dn(reach-.12,reach,r+.12*id);
  o=vec4(vec3(.005,.006,.012)*crack,crack*.8)*A;
  o.rgb+=ink*crack*(.2+.6*q)*(.75+.25*sin(time*2.5+id*30.))*A;
 }else if(kind==16){ // thermal shock: ice and fire tearing past each other
  float R=1.-pow(1.-min(1.,p*3.),3.),f=(1.-p)*(1.-p*.4);
  float s=sin(a+3.*r-p*5.+seed);
  float n=fbm(st*3.2+seed-p*2.);
  float id;float e=cells(st*6.+seed,id);
  vec3 ice=vec3(.13,.82,1.),fire=vec3(1.,.29,.05);
  vec3 c=mix(ice,fire,smoothstep(-.12,.12,s+.5*(n-.5)));
  float seam=bell(s+.5*(n-.5),.16);
  float in1=dn(R*.92,R*.96+.001,r);
  o.rgb=(c*bell(r-R*.92+.13*(n-.5),.03)*(.5+1.5*n)*1.3+c*in1*(.2+.6*dn(0.,.1,e))*f+LIT*seam*in1*.7*f)*f*A;
  o.a=in1*.35*f*A;
 }else if(kind==17){ // conductive ice: a fractured floe, current racing its cracks
  float R=1.-pow(1.-min(1.,p*5.),3.),f=dn(.5,1.,p);
  float id,id2;float e=cells(st*3.3+seed,id),e2=cells(st*8.+seed*2.,id2);
  float edge=r+.24*(id-.5)+.05*(id2-.5);
  float plate=dn(.8*R,.82*R+.001,edge);
  float rim=bell(edge-.8*R,.03);
  float crack=dn(0.,.05,e),hair=dn(0.,.05,e2);
  float cur=pow(vn(vec2(r*5.-time*7.,id*9.+floor(time*9.))),2.);
  vec3 cold=vec3(.13,.82,1.),bolt=vec3(.62,.42,1.);
  o.rgb=(cold*(rim*.7+plate*(.06+.16*id)+hair*plate*.16)+mix(bolt,LIT,.35)*crack*plate*(.12+2.4*cur)+bolt*bell(e,.2)*cur*plate*.6)*f*A;
  o.a=plate*(.22+.22*id)*f*A;
 }else if(kind==18){ // plasma flare: a hot corona with whipping prominences
  float R=1.-pow(1.-min(1.,p*3.4),3.),f=(1.-p)*(1.-p*.4);
  float n=fbm(vec2(cos(a),sin(a))*2.6+seed+p*2.);
  float cor=R*(.5+.5*n);
  float spike=pow(max(0.,cos(a*5.+seed+n*3.)),6.);
  float d=r-cor*(.72+.3*spike);
  o.rgb=(vec3(1.,.16,.55)*bell(d,.05)*1.7+vec3(1.,.5,.2)*bell(d+.05,.07)+vec3(.7,.25,1.)*dn(-.4,0.,d)*.45*f+LIT*bell(r,.2*R+.001)*1.2*f)*f*A;
  // The splash reaches 3.6 m: keep that edge legible while the corona whips.
  o.rgb+=vec3(1.,.3,.6)*wire(r-.985*R,.007)*step(.45,fract(a*1.9099+seed))*f*.8*A;
 }else if(kind==19){ // elite sigils under the mage. q 0 gilded, 1 frenzied, 2 warded
  if(q<.5){
   float s=fold(a+time*.25,12.);
   float tooth=1.-min(1.,s*3.8197),tall=mod(floor((a+time*.25)*1.9099+.5),2.);
   float crown=wire(r-.72-(.1+.13*tall)*tooth*tooth,.014)+bell(length(vec2(r-.93,s*r)),.03)*tall;
   o.rgb=ink*(crown*1.1+wire(r-.66,.012)+.2*bell(r-.8,.1))*A;
  }else if(q<1.5){
   float claw=0.;for(int i=0;i<3;i++){float d=sin(a+time*2.6+float(i)*.22-r*1.8);claw+=bell(d,.09)*(1.-.22*float(i));}
   o.rgb=ink*(claw*smoothstep(.45,.7,r)*dn(.86,1.,r)*1.3+.15*bell(r-.75,.13))*A;
  }else{
   float b=fold(a-time*.3,6.),hx=r*cos(b);
   o.rgb=ink*(wire(hx-.8,.02)*1.1+wire(hx-.66,.008)*.8+wire(r*sin(b),.01)*step(.66,hx)*step(hx,.8))*A;
  }
 }else if(kind==20){ // moonstep: a silver crescent of light, worn like the moon's face
  float R=.62+.33*(1.-exp(-p*9.)),f=dn(.3,1.,p);
  float cut=length(st-vec2(.27,.2)*(1.+.5*p))-R*.92;
  float moon=dn(-.03,0.,r-R)*smoothstep(-.01,.07,cut);
  float mare=.45+.75*fbm(st*4.+seed);
  float limb=bell(r-R,.035)*smoothstep(-.1,.12,cut);
  float haze=exp(-r*r*3.)*.16;
  float dust=pow(vn(st*15.+vec2(0.,p*3.)),6.)*dn(.4,1.,r)*2.;
  o.rgb=(ink*moon*mare*.62+mix(ink,LIT,.6)*limb*.8+ink*(haze+dust*.5))*f*A;o.a=moon*.3*f*A;
 }else if(kind==21){ // loot pad: k sides echo the shard's own shape
  float b=fold(a+time*.6,k),d=r*cos(b)-.62*cos(3.14159/k);
  // Only the corners are cut into the floor, so it reads as a setting, not a polygon.
  float corner=smoothstep(.3,.75,b*k/3.14159),breath=.8+.2*sin(time*2.1+seed);
  float dust=smoothstep(.55,.95,vn(st*7.+vec2(seed,-time*.5)))*bell(r-.5,.28);
  o=vec4(ink*((wire(d,.017)+bell(d,.05)*.45)*corner+bell(r,.4)*.5*breath+dust*.35),bell(r,.5)*.22)*A;
 }else if(kind==22){ // swift wake: chevrons sliding off the heels
  float u=st.y*.5+.5,x=abs(st.x);
  float c=dn(.05,.17,abs(fract(u*2.5+x*.5+time*2.)-.5));
  o.rgb=ink*c*dn(.4,.9,x)*smoothstep(0.,.8,u)*dn(.85,1.,u)*A;
 }else if(kind==23){ // crimson rim for a rival's inscribed field
  float b=bell(r-.975,.014)*step(.3,fract(a*4.4563-time*.6));
  o=vec4(threat*b*1.6,b*.5)*A;
 }else if(kind==24){ // gale: a gust combing low over the floor, head forward. p life
  float u=st.y*.5+.5,n=vn(vec2(seed*9.,u*3.-time*.9));
  float bend=(n-.5)*.9*(1.1-u),env=smoothstep(0.,.65,u)*dn(.86,1.,u)*smoothstep(0.,.2,p)*dn(.7,1.,p);
  float v=bell(st.x-bend,.05+.07*(1.-u))+.55*bell(st.x-bend*.5-.42*(1.-u)-.08,.045)*smoothstep(.25,.6,u)
   +.4*bell(st.x-bend*1.3+.5*(1.-u)+.06,.04)*smoothstep(.4,.75,u);
  o.rgb=ink*v*env*(.55+.45*vn(vec2(u*9.-time*3.,seed)))*A;
 }else if(kind==25){ // rival nova foretold. q winds 0-1, k school: power drawn in, a front creeping out
  vec2 u=vec2(cos(a),sin(a));
  float wob=k<.5?.11*(abs(fract(a*3.9789+.5*vn(u*3.+seed))-.5)-.25):k<1.5?.11*(fbm(u*3.4+seed-time)-.5):.08*(vn(u*15.+floor(time*14.))-.5);
  float R=.955*(.16+.84*q*(1.6-.6*q)),full=dn(R-.05,R+.01,r+wob*.6);
  float rim=wire(r-.955,.012)+bell(r-.945,.025)*.4;
  float pull=pow(vn(vec2(vn(u*4.+seed)*3.+seed,0.)+u*9.),2.5)*(.4+.6*bell(fract(r*1.6+time*2.2+3.*h1(floor(a*6.)))-.5,.22));
  float lead=bell(r-R+wob,.028+.02*(1.-q))*dn(.955,.99,r);
  float n=fbm(st*3.4+seed),shade=max((.24+.14*n+.14*smoothstep(.55,.95,r))*dn(.93,.96,r),.62*key(r));
  o=vec4(vec3(.05,.002,.004)*shade,shade)*A;
  vec3 hot=mix(ink,vec3(1.,.6,.34),.15+.45*q);
  o.rgb+=(ink*rim*1.3+EDGE*wire(r-.955,.007)+hot*lead*(.7+.7*q)+ink*full*(.03+.17*n)*(.5+.5*q)+ink*pull*smoothstep(.12,.4,r)*.75*(1.-.45*q)+hot*bell(r,.1+.1*q)*q*.7)*A;
  o.a=min(1.,o.a+rim*.5*A);
 }
 emit(o);
}`;
// ---- air -----------------------------------------------------------------
export const airFragment =
  head +
  noise +
  finish +
  `
const vec3 threat=vec3(1.,.06,.055);
// A splinter of ice from tail (-1) to tip (+1), widest at x=s. Returns distance; f is its facet value.
float blade(vec2 u,vec2 at,float ang,float len,float w,float s,inout float best,inout float f){
 u-=at;float c=cos(ang),n=sin(ang);u=vec2(c*u.x+n*u.y,c*u.y-n*u.x);float x=u.x/len;
 float t=x>s?(1.-x)/(1.-s):(x+1.)/(1.+s);
 float d=max(abs(u.y-.12*w*sin(x*9.))-w*t,-t*.3);
 if(d<best){best=d;f=(u.y>.16*w?.85:u.y>-.3*w?.45:.16)+step(s+.1,x+abs(u.y)/w*.2)*.3;}
 return d;}
float hexagon(vec2 u,out vec2 id){
 vec2 s=vec2(1.,1.7320508);vec4 c=floor(vec4(u,u-vec2(.5,1.))/s.xyxy)+.5;
 vec4 h=vec4(u-c.xy*s,u-(c.zw+.5)*s);
 bool z=dot(h.xy,h.xy)<dot(h.zw,h.zw);vec2 g=z?h.xy:h.zw;id=z?c.xy:c.zw+.5;
 g=abs(g);return .5-max(dot(g,s*.5),g.x);}
void main(){
 int kind=int(meta.x+.5);
 float seed=meta.y,p=prm.x,q=prm.y,k=prm.z,w=prm.w;
 vec3 ink=tone.rgb,hot=mix(ink,LIT,.62);
 float A=tone.a,r=length(st),a=atan(st.y,st.x+.00001);
 vec4 o=vec4(0.);
 if(kind==0){float g=exp(-r*r*4.5)*dn(.75,1.,r);o=vec4(ink*g,g*k)*A;}
 else if(kind==1){ // frost lance: one long splinter, broken barbs swept off its shoulders
  float m=9.,fc=0.;
  blade(st,vec2(.14,.0),0.,.86,.25,.42,m,fc);
  blade(st,vec2(-.2,.33),-.3,.44,.13,.2,m,fc);
  blade(st,vec2(-.34,-.34),.36,.38,.14,.1,m,fc);
  blade(st,vec2(-.66,.1),-.1,.24,.1,.3,m,fc);
  blade(st,vec2(-.76,-.24),.2,.17,.08,.2,m,fc);
  float aa=fwidth(st.y)*1.2+.0001,in1=dn(-aa,aa,m);
  float halo=exp(-max(0.,m)*(q>.5?9.:6.))*dn(.45,.95,abs(st.x))*dn(.3,.9,abs(st.y));
  if(q>.5){float rim=dn(.075,.12,m)*(1.-in1);o=vec4(threat*rim*1.3,dn(.05,.24,m)*.88);}
  o.rgb+=ink*halo*(q>.5?.12:.3);
  vec3 body=mix(ink*vec3(.5,.62,.8),mix(ink,LIT,.62),fc);
  body=mix(body,LIT,.55*smoothstep(.45,.95,st.x));
  o.rgb=mix(o.rgb,body,in1);o.a=max(o.a,in1*.95);
  o*=A*dn(.88,1.,abs(st.y))*dn(.96,1.,abs(st.x));
 }else if(kind==2){ // solar lash: a rolling coal ahead of torn flame
  vec2 u=vec2((st.x-.38)*1.75,st.y*1.25);
  float n=fbm(vec2(st.x*2.6+time*7.5,st.y*3.4+seed)),n2=fbm(vec2(st.x*5.+time*12.,st.y*6.-seed));
  float core=length(u)+(n2-.5)*.24;
  float tail=abs(st.y+(n-.5)*.42*(1.-st.x))-(.52*smoothstep(-1.05,.45,st.x))*(.35+n*.95);
  tail=max(tail,st.x-.5);
  float body=min(core-.56,tail);
  float flame=dn(-.17,.03,body);
  if(q>.5){float rim=dn(.08,.17,body)*smoothstep(-.02,.06,body);o=vec4(threat*rim*1.4,dn(.02,.3,body)*.85);}
  else o.rgb=ink*exp(-max(0.,body)*7.)*.32;
  float heat=clamp(1.05-core*1.15+.3*n2,0.,1.);
  vec3 c=mix(ink*vec3(.75,.42,.4),ink*1.2,flame);c=mix(c,vec3(1.,.66,.2),smoothstep(.36,.68,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.76,1.,heat));
  float plate=smoothstep(.56,.64,fbm(u*2.6+vec2(time*4.,seed)))*step(length(u),.56); // coal rolls over the core
  c=mix(c,ink*vec3(.42,.14,.08),.8*plate);
  o.rgb=mix(o.rgb,c,flame);o.a=max(o.a,flame*.72);
  o*=A*dn(.86,1.,max(abs(st.x),abs(st.y)));
 }else if(kind==3){ // storm javelin: a jagged stroke through a small dark-violet nucleus
  float tick=floor(time*14.)+seed*31.;
  vec2 n=st-vec2(.3,0.);n.y*=.66;float rn=length(n);
  float z=(abs(fract(st.x*2.3+h1(tick))*2.-1.)-.5)*.5*(.35+h1(floor(st.x*2.3+h1(tick))+tick))+(vn(vec2(st.x*11.,tick))-.5)*.16;
  float taper=dn(.6,.98,st.x)*smoothstep(-1.,-.4,st.x);
  float main=abs(st.y-z*dn(.35,.95,st.x))/(.25+.75*taper);
  float m=9.;
  for(int i=0;i<4;i++){ // forks whip backwards off the stroke
   float g=float(i),sg=mod(g,2.)*2.-1.,x0=.45-.32*g+.2*h1(tick+g);
   vec2 u=st-vec2(x0,0.);float s=dot(u,vec2(.62,sg*.78)),l=dot(u,vec2(-.78,sg*.62));
   s+=(vn(vec2(l*9.,tick+g*5.))-.5)*.3;
   m=min(m,abs(s)+step(l,0.)*9.+smoothstep(.2,.55+.25*h1(tick+g*9.),l)*.25);
  }
  float line=wire(main,.045)*dn(.9,1.,abs(st.x)),fork=wire(m,.028);
  float orb=dn(.2,.3,rn),shell=bell(rn-.27,.045)*(.55+.45*sin(atan(n.y,n.x)*3.+tick*2.));
  if(q>.5){vec2 c=n;c.x*=c.x<0.?.52:1.15;c.y*=1.+.35*max(0.,-c.x);float g=atan(c.y,c.x),rr=length(c)-.47-.2*(abs(fract(g*1.75+h1(tick))*2.-1.)-.5)*(.35+vn(vec2(g*3.,tick)));o=vec4(threat*bell(rr,.04)*1.45,dn(.0,.2,rr)*.82);}
  o.rgb+=ink*exp(-rn*rn*7.)*(q>.5?.2:.32);
  o.rgb=mix(o.rgb,ink*vec3(.3,.22,.5),orb*.8);o.a=max(o.a,orb*.8);
  o.rgb+=ink*shell*.9+ink*bell(main,.16)*.3*dn(.8,1.,abs(st.x))+mix(ink,LIT,.75)*line+mix(ink,LIT,.3)*fork*.8;
  o.a=max(o.a,line*.8);
  o*=A*dn(.9,1.,abs(st.y));
 }else if(kind==5){ // flame: torn upward, hollowing as it dies
  float y=st.y*.5+.5;
  vec2 u=vec2(st.x+(fbm(vec2(st.y*1.4-time*3.4,seed*5.))-.5)*.9*y,y);
  float n=fbm(vec2(u.x*2.2+seed*3.,y*2.3-time*3.1-seed));
  float shape=abs(u.x)-1.26*sqrt(max(0.,y))*pow(max(0.,1.-y),.75);
  float d=shape+(n-.42)*.95*(.35+y)+p*p*.95;
  float f=dn(-.13,.05,d);
  float heat=clamp((-d)*1.9+.25-.35*y,0.,1.);
  vec3 c=mix(ink*vec3(.8,.4,.3),ink*1.25,smoothstep(0.,.4,heat));c=mix(c,vec3(1.,.72,.26),smoothstep(.4,.9,heat));
  o=vec4(c*f,f*.42)*A*smoothstep(0.,.07,y)*dn(.85,1.,abs(st.x));
 }else if(kind==6){ // flash: k points, thin and quick
  float ray=pow(max(0.,cos(a*k*.5)),70.*(.25+r))+.5*pow(max(0.,cos(a*k*.5+1.5708)),90.*(.25+r))*step(r,.55);
  float g=ray*(1.-smoothstep(0.,1.,r))*1.4+exp(-r*r*20.)*1.4;
  o.rgb=mix(ink,vec3(1.),clamp(g*.5,0.,.85))*g*A;
 }else if(kind==7){ // pillar of light, base at the bottom edge
  float y=st.y*.5+.5,wd=mix(.5,.22,y)*(1.-.75*p);
  float side=bell(st.x,wd),core=bell(st.x,wd*.28);
  float rise=dn(.35,1.,y);
  float str=.6+.4*vn(vec2(st.x*13.+seed*9.,y*2.5-time*2.4));
  vec2 g=vec2(floor(st.x*9.),floor(y*22.-time*6.));
  float mote=step(.93,h2(g+seed))*bell(fract(st.x*9.)-.5,.2)*bell(fract(y*22.-time*6.)-.5,.3);
  o.rgb=(ink*side*str*.62+hot*core*.55+hot*mote*side*1.2)*rise*smoothstep(0.,.03,y)*A;
  o.a=side*rise*.2*A;
 }else if(kind==8){ // a bolt from above, landing at the bottom edge
  float y=st.y*.5+.5,tick=floor(p*4.)+seed*17.;
  float x=st.x-((vn(vec2(y*6.,tick))-.5)*1.1+(vn(vec2(y*19.,tick+5.))-.5)*.34)*smoothstep(0.,.18,y);
  float br=st.x-((vn(vec2(y*9.,tick+9.))-.5)*2.)*(.5-y)*1.8-(vn(vec2(3.,tick))-.5)*.6;
  float f=(1.-p)*(1.-p);
  o.rgb=(hot*wire(x,.045)*1.4+ink*bell(x,.17)*.7+hot*wire(br,.02)*step(y,.5)*step(.08,y)*.8)*f*dn(.9,1.,y)*A;
 }else if(kind==9){ // contact crescent
  float arc=bell(r-.66,.11*(.35+max(0.,cos(a))))*smoothstep(-.15,.75,cos(a));
  o.rgb=mix(ink,LIT,arc*.6)*arc*(1.-p)*(1.-p)*1.5*A;
 }else if(kind==10){ // ripple ring
  float R=.2+.72*(1.-(1.-p)*(1.-p));
  o.rgb=ink*(bell(r-R,.05+.05*p)+.35*bell(r-R*.72,.03))*(1.-p)*1.4*A;
 }else if(kind==11){ // falling-star body, head low
  float y=st.y*.5+.5;
  float n=fbm(vec2(st.x*3.,st.y*2.+time*9.));
  float wd=.42*(1.-y)*(.7+.6*n)+.001;
  float t2=dn(wd*.3,wd,abs(st.x));
  vec2 c=st-vec2(0.,-.72);
  o.rgb=(ink*t2*(1.-y)*1.1+LIT*exp(-dot(c,c)*30.)*1.4+hot*bell(st.x,.05)*(1.-y)*.8)*A*dn(.85,1.,abs(st.y));
 }else if(kind==12){ // threat collar round an inscribed rival bolt
  float t=bell(r-.72,.045),sh=smoothstep(.45,.7,r)*dn(.72,.98,r);
  float gap=step(.18,abs(fract(a*.63662+.5)-.5)*2.);
  o=vec4(threat*t*gap*1.4,sh*.7)*A;
 }else if(kind>=13&&kind<=15){ // shells: a sphere seen by the fixed lens
  if(r>1.)discard;
  float z=sqrt(max(0.,1.-r*r));
  vec3 n=vec3(st.x,st.y*.7446+z*.6675,-st.y*.6675+z*.7446);
  float fres=pow(1.-z,2.2);
  if(kind==13){ // nova dome
   if(n.y<0.)discard;
   float e=vn(n.xz*4.+seed+vec2(0.,n.y*5.-p*6.));
   float lat=bell(fract(n.y*2.-p*2.4)-.5,.08);
   o.rgb=(ink*fres*1.5+ink*lat*.28+mix(ink,LIT,.3)*bell(n.y,.07)*.8+ink*e*.1)*(1.-p)*(1.-p)*A;
  }else{ // ward: hex plates. q plates left, k hit flash, w flash angle
   vec2 id;float hx=hexagon(st/max(r,.001)*acos(z)*2.6+vec2(.5,3.4),id);
   float have=step(h2(id+seed),q);
   float line=dn(.02,.07,hx);
   float wave=k*bell(acos(clamp(dot(n,normalize(vec3(sin(w),.35,cos(w)))),-1.,1.))-(1.-k)*2.7,.34);
   float sweep=pow(max(0.,sin(n.y*3.+n.x-time*1.6)),24.);
   float back=n.y<-.75?.3:1.;
   float g=have*(line*.42+.05+sweep*.2)*(.35+fres)+fres*.5*(.35+.65*q)+wave*(line*1.3+.4);
   o.rgb=mix(ink,LIT,clamp(wave+line*.25,0.,.7))*g*back*A;o.a=have*.05*A;
  }
 }else if(kind==16){ // light held in a pillar's crown crystal. q damage
  float g=exp(-r*r*7.),ray=pow(max(0.,cos(a*2.)),40.)*exp(-r*3.2);
  float fl=q>.02?1.-q*.6*smoothstep(.45,.6,vn(vec2(time*3.5,seed*9.))):1.;
  float brk=q*wire(sin(a*3.+seed*5.)*r+.12*(vn(st*6.+seed)-.5),.02)*step(r,.5);
  o.rgb=(ink*g*.62+hot*ray*.45+hot*bell(r,.1)*.6)*fl*A*dn(.8,1.,r)+hot*brk*A*.6;
 }else if(kind==17){ // stun: broken orbit over the head
  vec2 u=vec2(st.x,st.y*2.6);float R=length(u),t=atan(u.y,u.x+.00001);
  float ringv=bell(R-.72+.05*sin(t*9.+floor(time*8.)*2.),.05)*step(.25,fract(t*.4775+time*.9));
  o.rgb=mix(ink,LIT,.4)*ringv*1.3*A;
 }
 emit(o);
}`;
// ---- GPU particles -------------------------------------------------------
// Launch state only; the vertex shader integrates drag and gravity.
export const sparkVertex = `
attribute vec4 iP,iV,iS,iC,iE;
uniform float time;
varying vec2 st;varying vec4 tone;varying vec3 meta;
void main(){
 st=vec2(0.);tone=vec4(0.);meta=vec3(0.);
 float t=time-iP.w,life=iV.w;
 if(t<0.||t>=life){gl_Position=vec4(2.,2.,2.,1.);return;}
 float u=t/life,k=max(.001,iS.w),e=exp(-k*t),shape=iC.w,sd=iE.w;
 vec3 at=iP.xyz+iV.xyz*(1.-e)/k+vec3(0.,.5*iS.z*t*t,0.);
 vec3 v=iV.xyz*e+vec3(0.,iS.z*t,0.);
 if(shape<.5||(shape>2.5&&shape<3.5)){at.x+=sin(t*3.1+sd*40.)*.16*u;at.z+=cos(t*2.6+sd*61.)*.16*u;}
 float rest=step(at.y,.07);
 at.y=max(at.y,.07);
 float size=mix(iS.x,iS.y,u)*min(1.,t*30.+.3);
 vec2 dir=vec2(v.x,v.y*.7446-v.z*.6675);
 float sp=length(dir);
 vec2 q=position.xy*size;
 if(shape>1.5&&shape<2.5){dir=sp>.01?dir/sp:vec2(1.,0.);q*=vec2(1.+min(4.,sp*.32),.32);q=dir*q.x+vec2(-dir.y,dir.x)*q.y;}
 else{
  float spin=(sd-.5)*(shape>3.5&&shape<4.5?1.:rest>.5?0.:16.),s=sd*6.28+t*spin;
  q=vec2(cos(s)*q.x-sin(s)*q.y,sin(s)*q.x+cos(s)*q.y);}
 vec3 p=at+vec3(q.x,q.y*.7446,-q.y*.6675);
 p+=vec3(0.,.6675,.7446)*max(0.,(.07-p.y)/.6675);
 st=position.xy*2.;
 meta=vec3(shape,u,sd);
 tone=vec4(mix(iC.rgb,iE.rgb,u),1.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
export const sparkFragment =
  `varying vec2 st;varying vec4 tone;varying vec3 meta;uniform float time;` +
  noise +
  finish +
  `
void main(){
 int k=int(meta.x+.5);float u=meta.y,sd=meta.z,r=length(st);
 vec3 c=tone.rgb;vec4 o=vec4(0.);float f=1.-u;
 if(k==0){float tw=.75+.25*sin(time*9.+sd*50.);o.rgb=(c*exp(-r*r*5.)+LIT*exp(-r*r*32.)*.6)*f*tw*dn(.8,1.,r);}
 else if(k==1){ // ice sliver: two facets and a glint
  float d=abs(st.x)*2.7+abs(st.y);float in1=dn(.82,.95,d);
  float g=pow(max(0.,sin(time*7.+sd*40.)),10.);
  o=vec4(mix(c*(st.x>0.?1.1:.45),LIT,.12+.6*g)*in1,in1*.75)*min(1.,f*2.5);
 }else if(k==2){float d=abs(st.y),x=st.x*.5+.5;o.rgb=(c*exp(-d*d*7.)*1.1+LIT*exp(-d*d*50.)*.8)*x*dn(.85,1.,x)*min(1.,f*1.8);}
 else if(k==3){float cr=max(exp(-abs(st.x)*13.),exp(-abs(st.y)*13.))*dn(.3,1.,r);o.rgb=(c*cr*1.2+LIT*exp(-r*r*50.)*.8)*f*(.75+.25*sin(time*7.+sd*30.));}
 else if(k==4){ // dust and smoke: billows erode from the outside in
  float n=fbm(st*1.7+sd*11.+u*.7),d=r+(n-.5)*.95;
  float al=dn(.2,.8,d+u*.35)*f*min(1.,u*8.)*dn(.8,1.,r);
  o=vec4(c*(.5+.5*clamp(st.y+.4+n,0.,1.4))*al,al*.6);
 }else if(k==5){ // stone chip
  vec2 q=abs(st);float d=max(q.x*.9+q.y*.35,q.y*.8+q.x*.25);float in1=dn(.6,.68,d);
  o=vec4(c*(.45+.8*step(st.x*.6,st.y))*in1,in1)*min(1.,f*3.);
 }else if(k==6){ // hex plate off a broken ward
  vec2 q=abs(st);float d=max(q.x*.5+q.y*.866,q.x);float line=wire(d-.78,.07);
  o=vec4(mix(c,LIT,.3)*(line+.22*dn(.76,.8,d)),line*.5)*min(1.,f*2.);
 }
 emit(o);
}`;
// ---- solids --------------------------------------------------------------
// Crystal, stone and shard bodies: flat shaded from screen derivatives with a
// fixed key light, so one program serves every silhouette and school.
export const solidVertex = `
attribute vec4 iA,iB,iC,iD;
varying vec3 vp,lp;varying vec4 tone,prm;
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
 vec3 p=position*vec3(iD.x,iA.w,iD.x);
 lp=position;tone=iC;prm=iD;
 vec4 mv=modelViewMatrix*vec4(iA.xyz+turn(iB,p),1.);
 vp=mv.xyz;gl_Position=projectionMatrix*mv;
}`;
export const solidFragment =
  `varying vec3 vp,lp;varying vec4 tone,prm;` +
  noise +
  `
void main(){ // prm: width, glow, material (0 crystal, 1 stone, 2 magma, 3 metal), flash
 vec3 n=normalize(cross(dFdx(vp),dFdy(vp))+vec3(0.,0.,1e-9));
 float key=max(0.,dot(n,normalize(vec3(-.5,.75,.5)))),fill=max(0.,dot(n,normalize(vec3(.7,.1,.4))));
 float rim=pow(1.-abs(n.z),2.);
 vec3 c;
 if(prm.z<.5){c=tone.rgb*(.16+.5*key+.2*fill)+mix(tone.rgb,LIT,.6)*(pow(key,7.)*.8+rim*.3)+tone.rgb*prm.y*(.35+.65*clamp(lp.y,0.,1.));}
 else if(prm.z<1.5){c=tone.rgb*(.12+.8*key+.25*fill+prm.y);}
 else if(prm.z<2.5){float v=fbm(lp.xy*1.7+lp.z*1.3+tone.a+prm.x);float crack=dn(0.,.035,abs(v-.5));
  c=vec3(.05,.025,.03)*(.4+key*1.6)+tone.rgb*crack*(1.1+prm.y)+tone.rgb*rim*prm.y*.7;}
 else{c=tone.rgb*(.22+.7*key+.25*fill)+mix(tone.rgb,LIT,.5)*pow(key,10.)+tone.rgb*prm.y+LIT*rim*.2;}
 c+=LIT*prm.w;
 gl_FragColor=linearToOutputTexel(vec4(min(c,vec3(1.3)),1.));
}`;
