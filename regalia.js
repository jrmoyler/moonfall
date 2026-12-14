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
      // The border follows the actual bias cut, including scalloped hems.
      float column = abs(q.x);
      float bead = length(vec2(column-.427, mod(loom.y*1.7,.081)-.0405));
      float welts = max(satin(seam-.013,.005),satin(seam-.062,.004));
      float chain = satin(bead-.012,.005);
      float point = column + abs(loom.y-.091)*1.55;
      float hemwork = satin(mod(point+.06,.12)-.06,.009)
                    * (1.-smoothstep(.121,.137,loom.y));
      float edging = max(max(welts,chain),max(filigree,hemwork));
      float petal = cos(angle * (house < 3.5 ? 6. : 8.));
      float nimbus = satin(r-.287-.018*petal,.005);
      float setting = max(satin(r-.252,.012),nimbus);
      float pendant = max(satin(column-.045+.34*abs(abs(q.y)-.376),.009)
                       * step(.264,abs(q.y)),satin(column,.006)*step(.38,abs(q.y)));
      float thread = max(max(braid,edging),max(setting,pendant));
      vec3 enamel = diffuseColor.rgb;
      // Low-relief damask and a darker facing behind the braid.
      vec2 grain = loom*vec2(82.,121.);
      float fine = 1.-smoothstep(.55,2.,max(fwidth(grain.x),fwidth(grain.y)));
      float silk = cos(grain.x+grain.y)*cos(grain.x-grain.y);
      float field = .5+.5*cos(48.*column+2.*sin(42.*loom.y))*cos(53.*loom.y);
      diffuseColor.rgb *= (.39+.61*loom.y)*(.84+.16*field+.095*fine*silk);
      diffuseColor.rgb *= .46+.54*smoothstep(.083,.095,seam);
      diffuseColor.rgb *= .60+.40*smoothstep(.224,.242,r);
      diffuseColor.rgb = mix(diffuseColor.rgb,braidTint*.42,.46*braid);
      diffuseColor.rgb = mix(diffuseColor.rgb,braidTint,thread);
      diffuseColor.rgb = mix(diffuseColor.rgb,mix(braidTint,vec3(1.),.47),crest);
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
        thread*braidTint*(.095+.22*pulse);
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
