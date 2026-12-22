import * as T from "three";

// Keeps one level of detail. LODs are primitives over the same vertex buffer,
// tagged by loom.mjs, so this only drops index buffers.
export function detail(root, tier) {
  const out = [];
  root.traverse((o) => {
    const lod = o.geometry?.userData.lod;
    if (lod !== undefined && lod !== Math.min(2, tier)) out.push(o);
  });
  for (const o of out) o.removeFromParent();
  return root;
}
// Robes, hats, mantles and Warden plate share one material and one texture
// set, carried by raiment.glb. Fibre sheen on cloth, a cool rim on metal.
export function wardrobe(rigs, deck) {
  const raiment = rigs[21].scene;
  let loom;
  raiment.traverse((o) => {
    if (o.isMesh) loom ??= o.material;
  });
  for (const map of [loom.map, loom.normalMap, loom.roughnessMap])
    map.anisotropy = 4;
  loom.emissiveIntensity = 0.65;
  loom.onBeforeCompile = (s) => {
    // Relief finer than a pixel turns into gloss loss, not white sparks.
    s.fragmentShader = s.fragmentShader.replace(
      "#include <lights_physical_fragment>",
      `
      #include <lights_physical_fragment>
      material.roughness = min(1.,material.roughness+min(.5,length(fwidth(normal))*.6));
      `,
    );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      // Lit surfaces stay under the bloom knee, so only gems and spells glow.
      outgoingLight = min(outgoingLight-totalEmissiveRadiance,vec3(.92))+totalEmissiveRadiance;
      float grazing = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
      outgoingLight += grazing*mix(diffuseColor.rgb*.85+.012,vec3(.10,.14,.19),metalnessFactor);
      #include <opaque_fragment>
      `,
    );
  };
  for (const [i, source] of rigs.entries()) {
    source.deck = deck;
    source.loom = loom;
    source.scene.traverse((o) => {
      if (!o.isMesh) return;
      if (o.material.name === "Moonloom") o.material = loom;
      // Hair ribbons and Warden wings or robes recede steeply at the game
      // camera angle. Keep their mipmaps and filter along the slanted axis.
      else if (i === 1 || (i >= 15 && i < 18)) {
        const m = o.material;
        for (const map of [m.map, m.normalMap, m.roughnessMap, m.emissiveMap])
          if (map) map.anisotropy = 4;
      }
    });
  }
  return loom;
}

// Velvet face, metallic hem and luminous inlay all share the deformed mantle.
export function embroideredMantle() {
  const material = new T.MeshStandardMaterial({
    roughness: 0.82,
    side: T.DoubleSide,
  });
  const school = { value: 0 },
    pulse = { value: 0 };
  material.onBeforeCompile = (s) => {
    s.uniforms.house = school;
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
      } else {
        // Lightning cut through a crescent
        float bolt = satin(q.x-.062-.42*q.y+.036*sign(q.y),.026*(1.-abs(q.y)/.17))*step(abs(q.y),.16);
        crest = max(bolt, smoothstep(.158,.17,length(q-vec2(.075,.02)))*(1.-smoothstep(.192,.205,r)));
      }
      crest *= 1.-smoothstep(.21,.225,r);
      float thread = max(max(braid,filigree),satin(r-.264,.01));
      vec3 enamel = diffuseColor.rgb;
      diffuseColor.rgb *= .35+.65*loom.y;
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.95,.57,.18),thread);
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
        )
        .replace(
          "#include <opaque_fragment>",
          `
      outgoingLight = min(outgoingLight-totalEmissiveRadiance,vec3(.92))+totalEmissiveRadiance;
      #include <opaque_fragment>
    `,
        );
  };
  return {
    material,
    animate(type, power) {
      school.value = type;
      pulse.value = power;
      material.color.set(["#115982", "#932138", "#482888"][type]);
    },
  };
}
