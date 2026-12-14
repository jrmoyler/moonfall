// Evaluate in bind space so the shot silk and damask bend with skinning.
// Derivative filtering dissolves the woven pattern at gameplay distances.
export function brocade(s) {
  s.vertexShader =
    "varying vec3 bolt;\n" +
    s.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nbolt=position;",
    );
  s.fragmentShader =
    "varying vec3 bolt;\n" +
    s.fragmentShader
      .replace(
        "#include <color_fragment>",
        `
 #include <color_fragment>
 vec2 loom=vec2(bolt.x+.46*bolt.z,bolt.y)*vec2(48.,33.);
 float fade=1.-smoothstep(.48,1.8,length(fwidth(loom)));
 float stitch=sin(loom.y+1.25*cos(loom.x))*cos(loom.x);
 float edge=1.-smoothstep(.035,.17,abs(stitch-.37));
 float seed=pow(abs(sin(loom.x)*sin(loom.y)),8.);
 float moire=sin(loom.x*2.+loom.y*.4+sin(loom.y*.6));
 diffuseColor.rgb*=.8+fade*(.13*moire+.23*stitch);
 diffuseColor.rgb+=fade*(edge*.24+seed*.38)*(diffuseColor.rgb+vec3(.105,.073,.042));
 `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor-fade*(.25*edge+.28*seed),.31,1.);
 `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
 float nap=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 outgoingLight+=nap*(diffuseColor.rgb+.045)*.42;
 #include <opaque_fragment>`,
      );
}
