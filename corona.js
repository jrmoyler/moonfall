// One instanced draw for school impacts, nova fronts and active echo footprints.
// Each strip runs from root to tip. The vertex shader bends its spine in polar
// space and folds the two faces along a high-luminance ridge.
import * as T from "three";
const capacity = 48;
export function corona(scene) {
  const g = new T.InstancedBufferGeometry();
  const verts = [],
    indices = [];
  const steps = 20;
  for (let blade = 0; blade < 12; blade++) {
    for (let j = 0; j <= steps; j++) {
      const a = verts.length / 3;
      for (let side = -1; side <= 1; side++) verts.push(j / steps, side, blade);
      if (j)
        for (let i = a; i < a + 2; i++)
          indices.push(i - 3, i, i + 1, i - 3, i + 1, i - 2);
    }
  }
  g.setIndex(indices);
  g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  const attr = (name) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4);
    g.setAttribute(name, a.setUsage(T.DynamicDrawUsage));
    return a;
  };
  const origin = attr("origin"),
    style = attr("styleData");
  const mesh = new T.Mesh(
    g,
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      forceSinglePass: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
    attribute vec4 origin, styleData;
    varying vec4 ink;
    const float PI=3.14159265;
    void main(){
      float u=position.x, s=position.y, i=position.z;
      float t=origin.w, school=styleData.x, id=styleData.y;
      bool echo=styleData.z>0.5;
      bool tri=school>2.5;
      if(tri) school=mod(i,3.);
      float h=fract(sin(i*3.13+id)*1435.8);
      float travel=1.-pow(1.-t,4.);
      float spin=styleData.w;
      float angle=i*PI/6.+id;
      float r=origin.z, d, y, w;
      vec3 c;
      float power=1.-smoothstep(.32,1.,t);
      if(echo){
        angle+=.42*u+.38*t*spin;
        d=r*(.96+.025*sin(PI*u));
        y=.09+.10*sin(u*PI);
        w=.018+.038*(1.-u);
        power=.35+.45*t;
        c=vec3(.45,.94,.82);
      }else if(school<.5){
        // Split, outward-leaning ice lances.
        d=r*(.36+.42*travel+u*.21);
        y=.06+r*(.12+.36*h)*u*power*travel;
        w=r*(.026+.045*h)*(1.-u*u);
        c=mix(vec3(.035,.34,.77),vec3(.58,1.,1.),u);
      }else if(school<1.5){
        // Ember curls peel upward from the moving rim.
        angle+=spin*(t*.85+u*.91);
        d=r*(.2+.8*travel)*(1.-.42*u*u);
        y=.07+r*(.11+.39*h)*u*u;
        w=r*.052*sin(PI*u);
        c=mix(vec3(1.,.62,.09),vec3(.95,.048,.006),u);
      }else{
        // Jagged leaders with a stable seed, so pausing never flickers.
        float jump=fract(sin(i*39.+floor(u*20.+.5)*7.2+id)*831.5)-.5;
        angle+=jump*.31*sin(PI*u);
        d=r*(.1+.9*u)*travel;
        y=.1+r*(.18+jump*.25)*(1.-u);
        w=r*(.008+.014*(1.-u));
        c=vec3(.54,.24,1.);
      }
      vec2 axis=vec2(cos(angle),sin(angle));
      vec2 p=origin.xy+axis*d+vec2(-axis.y,axis.x)*s*w;
      float ridge=1.-abs(s);
      y+=ridge*w*.9;
      ink=vec4(c*(.45+ridge*.95+s*.32)+ridge*.16,power*(.14+.71*ridge));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,y,p.y,1.);
    }`,
      fragmentShader: `varying vec4 ink; void main(){gl_FragColor=ink;}`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 24;
  scene.add(mesh);
  return (M, compact, reduced) => {
    let n = 0;
    const limit = compact ? 18 : capacity;
    function put(e, r, t, type, id, echo = 0) {
      origin.setXYZW(n, e.x, e.z, r, t);
      style.setXYZW(n++, type, id % 37, echo, reduced ? 0 : 1);
    }
    const m = M.me;
    if (m?.hp && m.echo?.until > M.time && m.nova < m.echo.until - M.time)
      put(m.echo, 3.5, Math.max(0, 1 - (m.echo.until - M.time) / 2.1), 0, 0, 1);
    for (const major of [true, false])
      for (const e of M.fx) {
        if (n >= limit) break;
        const impact = e.kind === "impact";
        if (e.sigil) continue; // The inscription supplies its own elemental crown.
        if (
          major
            ? !["nova", "echoNova", "reaction", "convergence"].includes(e.kind)
            : !impact
        )
          continue;
        if (impact && (e.age > 0.32 || e.element || reduced)) continue;
        if (e.id == null || !(e.type >= 0 && e.type <= 2)) continue;
        put(
          e,
          impact ? 1.25 : e.size,
          Math.min(1, e.age / (impact ? 0.32 : e.life)),
          e.kind === "convergence" ? 3 : e.type,
          e.id,
        );
      }
    mesh.visible = !!n;
    g.instanceCount = n;
    if (n) origin.needsUpdate = style.needsUpdate = true;
  };
}
