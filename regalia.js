import { dyes, metals } from "./vesture.js";
import * as T from "three";

// Velvet face, metallic hem and luminous inlay all share the deformed mantle.
export function embroideredMantle() {
  const material = new T.MeshStandardMaterial({
    roughness: 0.82,
    side: T.DoubleSide,
  });
  const school = { value: 0 },
    pulse = { value: 0 },
    trim = { value: new T.Color() };
  material.onBeforeCompile = (s) => {
    s.uniforms.house = school;
    s.uniforms.braidTint = trim;
    s.uniforms.pulse = pulse;
    s.vertexShader =
      "varying vec2 loom;\n" +
      s.vertexShader.replace(
        "#include <uv_vertex>",
        "#include <uv_vertex>\nloom = uv;",
      );
    s.fragmentShader =
      `
      varying vec2 loom;
      uniform float house, pulse;
      uniform vec3 braidTint;
      float satin(float d, float width) {
        float aa = max(.001,.5*fwidth(d));
        return 1.-smoothstep(width-aa,width+aa,abs(d));
      }
    ` +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      vec2 q = (loom - vec2(.5,.45)) * vec2(1.,1.32);
      float r = length(q);
      float angle = atan(q.y, q.x+.00001);
      float seam = min(.5-abs(q.x),loom.y);
      float braid = satin(seam-.036,.018);
      float filigree = satin(seam-.093-.018*cos(loom.y*44.),.006);
      float crest;
      if(house < .5) {
        // Six barbed ice needles
        float a = mod(angle,1.047198) - .523599;
        vec2 b = vec2(cos(a),abs(sin(a)))*r;
        crest = max(satin(b.y,.012),satin(b.x-b.y-.11,.012)*step(b.y,.072));
      } else if(house < 1.5) {
        // Sun disc and swept rays
        crest = max(1.-smoothstep(.089,.105,r),
          satin(r-.16-.055*cos(9.*angle-8.*r),.016));
      } else if(house < 2.5) {
        // Lightning cut through a crescent
        crest = max(satin(q.x+.45*q.y-.055*sign(q.y),.027),
          smoothstep(.14,.158,length(q-vec2(.06,.04)))*(1.-smoothstep(.18,.2,r)));
      } else if(house < 3.5) {
        float sea = q.y-.033*sin(q.x*23.);
        crest = max(satin(abs(sea)-.088,.016),satin(sea,.014));
      } else if(house < 4.5) {
        float stone = abs(q.x)+abs(q.y);
        crest = max(satin(stone-.19,.019),satin(stone-.09,.018));
      } else if(house < 5.5) {
        float leaf = length(vec2(q.x*1.58,q.y));
        crest = max(satin(leaf-.18,.016), max(satin(q.x,.012),
           satin(abs(q.x)-q.y-.063,.014)*step(leaf,.16)));
      } else if(house < 6.5) {
        crest = max(satin(r-.088,.012),satin(sin(angle*8.),.21)*step(.125,r));
      } else {
        crest = max(satin(r-.14,.015),satin(length(vec2(q.x,q.y*3.4))-.20,.019));
      }
      crest *= 1.-smoothstep(.21,.225,r);
      float thread = max(max(braid,filigree),satin(r-.264,.01));
      vec3 enamel = diffuseColor.rgb;
      diffuseColor.rgb *= .35+.65*loom.y;
      diffuseColor.rgb = mix(diffuseColor.rgb,braidTint,thread);
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.,.88,.61),crest);
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor,.32,thread);
    `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `
      #include <metalnessmap_fragment>
      metalnessFactor = thread*.68;
    `,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += crest*(.24+pulse*2.)*(enamel+vec3(.4))+
        thread*vec3(.19,.095,.024);
    `,
        );
  };
  return {
    material,
    animate(type, power) {
      school.value = type;
      pulse.value = power;
      material.color.set(dyes[type]);
      trim.value.set(metals[type]);
    },
  };
}
