var e={alloy:`p.y*84. + p.z*5. + 1.3*sin(9.*p.x + p.z*4.)`,stone:`p.y*28. + 2.4*sin(p.x*5.+p.z*3.) + .7*sin(13.*p.z-p.x*8.)`,gem:`dot(p,vec3(19.,31.,-13.)) + 4.*abs(sin(p.x*6.+p.z*4.))`};function t(t,n){t.customProgramCacheKey=()=>`surface-cut-v2-`+n,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vCutPos;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCutPos = position;`),t.fragmentShader=`varying vec3 vCutPos;
`+t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      {
        vec3 p = vCutPos;
        float phase = ${e[n]};
        float resolveCut = 1. - smoothstep(.65, 3., fwidth(phase));
        float seam = smoothstep(.52,.98,cos(phase))*resolveCut;
        float lip = smoothstep(.65,.99,cos(phase-.98))*resolveCut;
        // Broad planes remain readable after the engraved lines minify.
        float plane = .5 + .5*sin(phase*.16 + p.x*1.7);
        float relief = plane * (1. - smoothstep(.8, 3., fwidth(phase*.16)));
        diffuseColor.rgb *= .91 + .18*relief - seam*.34 + lip*.19;
        roughnessFactor = clamp(roughnessFactor + seam*.23 - lip*.14,.09,1.);
        totalEmissiveRadiance *= 1. - seam*.38 + lip*.15;
      }`)}}export{t};