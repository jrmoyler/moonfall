var e={name:`GradeShader`,uniforms:{tDiffuse:{value:null},uTime:{value:0},uAberration:{value:.35},uVignette:{value:.4},uContrast:{value:1.05},uSaturation:{value:1.1},uTemperature:{value:.05},uLift:{value:0},uGain:{value:1},uGrain:{value:.03},uFlashColor:{value:null},uFlashStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAberration;
    uniform float uVignette;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uTemperature;
    uniform float uLift;
    uniform float uGain;
    uniform float uGrain;
    uniform vec3  uFlashColor;
    uniform float uFlashStrength;

    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float r2 = dot(centered, centered);

      // ---- chromatic aberration (radial, strongest at the corners) ------
      // Thin rims and telegraphs need pixel registration during camera motion.
      // Use the full RGB derivative so isoluminant elemental edges survive too.
      vec3 color = texture2D(tDiffuse, uv).rgb;
      vec3 delta = fwidth(color);
      float edge = smoothstep(0.055, 0.32, max(delta.r, max(delta.g, delta.b)));
      if (uAberration > 0.001) {
        vec2 offset = centered * r2 * uAberration * 0.008;
        // Bound displacement in physical pixels, even on ultrawide displays.
        vec2 size = vec2(textureSize(tDiffuse, 0));
        offset *= (1.0 - edge) / max(1.0, length(offset * size) / 0.72);
        color.r = texture2D(tDiffuse, uv + offset).r;
        color.b = texture2D(tDiffuse, uv - offset).b;

      }

      // ---- grading -------------------------------------------------------
      color = (color - 0.5) * uContrast + 0.5;          // contrast
      color = color * uGain + uLift;                     // lift / gain

      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(luma), color, uSaturation);       // saturation

      // Temperature: push warm into R/B, cool the other way.
      color.r += uTemperature * 0.12;
      color.b -= uTemperature * 0.12;

      // ---- vignette ------------------------------------------------------
      // Falls off from the centre and reaches (1 - uVignette) in the corners,
      // so the control maps directly onto "how much darker the corners are".
      color *= 1.0 - uVignette * smoothstep(0.15, 0.72, r2 * 1.9);

      // ---- impact flash --------------------------------------------------
      if (uFlashStrength > 0.001) {
        color = mix(color, uFlashColor, clamp(uFlashStrength, 0.0, 1.0) * (1.0 - 0.65 * edge) * (0.36 - 0.22 * smoothstep(0.35, 0.95, luma)));
      }

      // ---- grain ---------------------------------------------------------
      if (uGrain > 0.0005) {
        float grain = hash12(uv * vec2(1920.0, 1080.0) + fract(uTime) * 137.0) - 0.5;
        color += grain * uGrain * (1.0 - 0.8 * edge) * (0.28 + 0.52 * smoothstep(0.05, 0.38, luma));
      }

      gl_FragColor = vec4(max(color, 0.0), 1.0);
    }
  `},t={name:`DistortionShader`,uniforms:{tDiffuse:{value:null},tDistortion:{value:null},tWorldDepth:{value:null},uNear:{value:0},uScale:{value:.03},uRollOff:{value:!1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDistortion;
    uniform sampler2D tWorldDepth;
    uniform float uNear;
    uniform float uScale;
    uniform bool uRollOff;
    varying vec2 vUv;

    // This resample is also the last HDR write before bloom. A non-finite
    // texel spreads through all five blur levels and their additive composite.
    // 1024 preserves the scene's HDR range with headroom for that sum in FP16.
    float bloomChannel(float radiance) {
      if (isnan(radiance) || isinf(radiance)) return 0.0;
      return clamp(radiance, 0.0, 1024.0);
    }

    // RGBADepthPacking stores the most significant byte in red. Near the
    // action the inverse-depth jump is a better discriminator than luminance.
    float inverseDepth(vec2 at) {
      vec4 packedDepth = texture2D(tWorldDepth, at);
      float z = dot(packedDepth, vec4(255./256., 255./65536., 255./16777216., 1./16777216.));
      return (1.-z)/uNear;
    }

    void main() {
      vec2 uv = vUv;
      if (uScale != 0.0) {
        vec4 d = texture2D(tDistortion, vUv);
        vec2 offset = (d.rg - 0.5) * 2.0 * d.b * d.a * uScale;
        if (!any(isnan(offset)) && !any(isinf(offset))) {
          uv = clamp(vUv + offset, vec2(0.0), vec2(1.0));
        }
      }
      vec4 source = texture2D(tDiffuse, uv);
      vec3 hdr = vec3(bloomChannel(source.r), bloomChannel(source.g), bloomChannel(source.b));
      // Overlapping additive casts feed the bloom pyramid before ACES sees
      // them. Preserve ordinary light and roll only hot cores toward 5 HDR.
      // A single gain retains elemental hue, unlike a per-channel clamp.
      if (uRollOff) {
        float peak = max(hdr.r, max(hdr.g, hdr.b));
        float excess = max(0.0, peak - 2.0);
        float compressed = 2.0 + 3.0 * excess / (3.0 + excess);
        hdr *= compressed / max(2.0, peak);
        // Shield the visible edges of opaque bodies from additive washout.
        // A continuous floor or empty sky receives no contour.
        if (uNear > 0.) {
          float depth = inverseDepth(uv);
          float edge = smoothstep(.045,.24,fwidth(depth)/max(depth,.05));
          float glare = smoothstep(.52,1.9,compressed);
          hdr *= 1.-.52*edge*glare;
        }
      }
      gl_FragColor = vec4(hdr, 1.0);
    }
  `};export{e as n,t};