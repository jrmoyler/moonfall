import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Each moving part is a single vertex-painted mesh. Local coordinates follow
// the neutral pose in frame 01 of the wildlife and familiar turnarounds.
const V = T.Vector3,
  sides = [-1, 1],
  ink = 0x181429,
  gold = 0xffbc46,
  ivory = 0xffedbf,
  ice = 0xbafcff,
  mint = 0x5bdab2;
const rigs = new Map();
function sculpt(id) {
  const root = new T.Group(),
    material = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.58,
      metalness: 0.12,
      flatShading: true,
      side: T.DoubleSide,
    });
  const pieces = new Map();
  function joint(name, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(new T.BufferGeometry(), material);
    mesh.name = name;
    mesh.position.set(x, y, z);
    root.add(mesh);
    pieces.set(mesh, []);
    return mesh;
  }
  const body = joint("body");
  let part = body;
  function add(geo, c) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (geo !== g) geo.dispose();
    g.deleteAttribute("uv");
    const p = g.attributes.position,
      color = new T.Color(c);
    const rgb = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) color.toArray(rgb, i * 3);
    g.setAttribute("color", new T.BufferAttribute(rgb, 3));
    const { x, y, z } = part.position;
    pieces.get(part).push(g.translate(-x, -y, -z));
  }
  function bead(c, x, y, z, w, h = w, d = w, r = 0, detail = 1) {
    add(
      new T.IcosahedronGeometry(1, detail)
        .scale(w, h, d)
        .rotateX(r)
        .translate(x, y, z),
      c,
    );
  }
  function rod(c, a, b, r, end = 0, n = 6) {
    const v = new V(...b).sub(new V(...a)),
      len = v.length();
    const q = new T.Quaternion().setFromUnitVectors(
      new V(0, 1, 0),
      v.normalize(),
    );
    const mid = new V(...b).lerp(new V(...a), 0.5);
    add(
      new T.CylinderGeometry(end, r, len, n)
        .applyQuaternion(q)
        .translate(...mid),
      c,
    );
  }
  function leaf(c, a, b, r) {
    const m = new V(...a).lerp(new V(...b), 0.38);
    rod(c, a, [...m], r * 0.12, r, 5);
    rod(c, [...m], b, r, 0, 5);
  }
  function circle(c, x, y, z, r, w, rx = 0, ry = 0) {
    add(
      new T.TorusGeometry(r, w, 5, 18)
        .rotateX(rx)
        .rotateY(ry)
        .translate(x, y, z),
      c,
    );
  }
  function eyes(x, y, z, c, r = 0.06) {
    for (const s of sides) {
      bead(ink, x * s, y, z, r * 1.21, r * 1.17, r * 0.49);
      bead(c, x * s, y, z + r * 0.21, r, r * 1.06, r * 0.38);
      bead(0xffffff, x * s - 0.014, y + r * 0.37, z + r * 0.55, r * 0.28);
    }
  }
  function legs(width, height, depth, color, paw, size = 0.07, back = 0) {
    for (const z of depth ? [depth, -depth] : [0])
      for (const s of sides) {
        const x = width * s,
          k = z + (z < 0 ? -0.085 : 0.05);
        part = joint("step" + (z < 0 ? -s : s), x, height, z);
        rod(color, [x, height, z], [x, knee(), k], size * 1.4, size);
        function knee() {
          return height * 0.49;
        }
        bead(color, x, knee(), k, size);
        rod(color, [x, knee(), k], [x, 0.06, z], size, size * 0.66);
        bead(paw, x, 0.055, z + 0.035, size * 1.05, 0.055, size * 1.55);
        for (let i = -1; i <= 1; i++)
          rod(
            paw,
            [x + i * 0.035, 0.075, z + 0.055],
            [x + i * 0.065, 0.017, z + size * 2],
            size * 0.34,
          );
        if (back && z < 0) bead(color, x, height, z, back, back * 1.3, back);
      }
    part = body;
  }
  function wings(kind, c, edge, y, z, length) {
    for (const s of sides) {
      part = joint("wing" + s, s * 0.14, y, z);
      const p = (x, h, d) => [
        s * (0.14 + x * length),
        y + h * length,
        z + d * length,
      ];
      const a = p(0, 0, 0),
        b = p(0.47, 0.38, 0.04),
        tip = p(1, 0.12, -0.07);
      if (kind === "bat") {
        rod(edge, a, b, 0.049, 0.033);
        rod(edge, b, tip, 0.036);
        const rim = [
          tip,
          p(0.72, 0.08, -0.29),
          p(0.64, -0.07, -0.46),
          p(0.42, 0.025, -0.36),
          p(0.29, -0.15, -0.53),
          p(0.17, -0.06, -0.31),
          p(0, -0.14, -0.27),
          a,
        ];
        for (let i = 1; i < rim.length; i++) {
          const g = new T.BufferGeometry().setFromPoints(
            [b, rim[i - 1], rim[i]].map((v) => new V(...v)),
          );
          g.computeVertexNormals();
          add(g, c);
          if (i % 2 === 1) rod(edge, b, rim[i - 1], 0.028);
        }
      } else if (kind === "fairy") {
        for (let i = 0; i < 3; i++) {
          const end = p(1 - i * 0.17, 0.82 - i * 0.57, -0.2);
          leaf(c, a, end, 0.102);
          rod(edge, a, [end[0], end[1], end[2] + 0.045], 0.031);
        }
      } else {
        rod(c, a, b, 0.118, 0.076);
        for (let i = 0; i < 10; i++) {
          const base = p(0.38 - i * 0.034, 0.29 - i * 0.03, 0.01 - i * 0.011);
          leaf(
            i < 3 ? edge : c,
            base,
            p(1 - i * 0.081, 0.4 - i * 0.053, -0.23 - i * 0.042),
            0.081,
          );
          leaf(
            edge,
            base,
            p(0.64 - i * 0.051, 0.26 - i * 0.025, -0.11 - i * 0.033),
            0.057,
          );
        }
      }
    }
    part = body;
  }
  switch (id) {
    case "B04_01": {
      const rock = 0x84634c;
      bead(gold, 0, 0.41, -0.12, 0.368, 0.313, 0.452);
      for (const s of sides) {
        bead(rock, s * 0.158, 0.44, -0.15, 0.227, 0.319, 0.441, 0, 0);
        for (let i = -1; i <= 1; i++) {
          const z = i * 0.3,
            k = s * (0.57 - 0.06 * Math.abs(i));
          part = joint("step" + (i ? s : -s), s * 0.2, 0.35, z);
          rod(ink, [s * 0.2, 0.35, z], [k, 0.27, z * 1.4], 0.055, 0.063);
          rod(
            rock,
            [k, 0.27, z * 1.4],
            [k * 1.18, 0.055, z * 1.8],
            0.073,
            0.041,
          );
          rod(ink, [k * 1.18, 0.065, z * 1.8], [k * 1.35, 0, z * 2], 0.048);
          part = body;
        }
      }
      bead(0xb49268, 0, 0.45, 0.29, 0.35, 0.29, 0.256);
      bead(rock, 0, 0.37, 0.52, 0.245, 0.183, 0.2);
      rod(gold, [0, 0.4, 0.6], [0, 0.6, 0.86], 0.134, 0.065);
      rod(ivory, [0, 0.6, 0.86], [0, 0.85, 0.95], 0.065);
      eyes(0.144, 0.381, 0.665, gold, 0.045);
      break;
    }
    case "B04_02":
    case "B04_07": {
      const bog = id === "B04_07",
        wood = bog ? 0x71623a : 0x814528,
        leafGreen = bog ? 0x6c8033 : 0x8eb945;
      legs(bog ? 0.198 : 0.092, 0.37, 0, wood, wood, bog ? 0.102 : 0.057);
      bead(wood, 0, 0.5, 0, bog ? 0.346 : 0.147, 0.28, bog ? 0.239 : 0.118);
      for (const s of sides) {
        const x = s * (bog ? 0.393 : 0.268),
          y = bog ? 0.69 : 0.54;
        part = joint("arm" + s, x * 0.54, y, 0);
        rod(
          wood,
          [x * 0.54, y, 0],
          [x, 0.438, 0.04],
          bog ? 0.161 : 0.061,
          0.061,
        );
        bead(
          wood,
          x,
          0.36,
          0.076,
          bog ? 0.118 : 0.055,
          0.16,
          bog ? 0.12 : 0.067,
        );
        for (let i = -1; i <= 1; i++)
          rod(
            wood,
            [x + i * 0.043, 0.285, 0.084],
            [x + i * 0.068, 0.155, 0.152],
            0.031,
          );
        part = body;
        if (bog)
          for (let i = 0; i < 5; i++)
            leaf(
              leafGreen,
              [x * 0.52, 0.67, 0],
              [x * (0.52 + 0.08 * i), 0.928 - i * 0.035, -0.08],
              0.046,
            );
      }
      const h = bog ? 0.716 : 0.755,
        z = bog ? 0.206 : 0.033;
      part = joint("head", 0, h, z);
      bead(wood, 0, h, z, 0.203, 0.208, 0.189);
      eyes(0.082, h, z + 0.171, bog ? 0xe1ff33 : 0x68ff85, 0.049);
      for (let i = 0; i < 13; i++) {
        const a = i * 2.4;
        if (!bog)
          leaf(
            i % 2 ? leafGreen : 0x457422,
            [0, 0.943, 0],
            [Math.sin(a) * 0.327, 0.784 + i * 0.018, Math.cos(a) * 0.328],
            0.092,
          );
        else
          rod(
            i % 2 ? leafGreen : wood,
            [0.104 * Math.sin(a), 0.657, 0.34],
            [0.118 * Math.sin(a), 0.38 + 0.069 * Math.cos(a), 0.38],
            0.041,
          );
      }
      break;
    }
    case "B04_03":
      legs(0.194, 0.28, 0.221, 0x709ec1, 0x375479, 0.055);
      bead(0x79bedc, 0, 0.354, -0.041, 0.307, 0.311, 0.437);
      for (let i = -3; i <= 3; i++)
        for (let j = -2; j <= 2; j++) {
          const x = i * 0.072,
            y = 0.514 - i * i * 0.017,
            z = j * 0.145;
          leaf(
            (i + j) % 2 ? ice : 0x4daadc,
            [x, y, z],
            [x * 1.75, y + 0.368 - j * j * 0.024, z - 0.253],
            0.105,
          );
        }
      bead(0xe2faff, 0, 0.32, 0.398, 0.218, 0.19, 0.275);
      rod(ice, [0, 0.31, 0.494], [0, 0.197, 0.819], 0.153, 0.042);
      bead(ink, 0, 0.2, 0.809, 0.043);
      eyes(0.114, 0.351, 0.589, 0x2b476f, 0.033);
      for (const s of sides)
        bead(0x729dbf, s * 0.168, 0.466, 0.38, 0.072, 0.086, 0.037);
      break;
    case "B04_04":
      for (let i = 0; i < 9; i++) {
        const a = (i * Math.PI * 2) / 9;
        bead(
          0xff5c14,
          0.37 * Math.cos(a),
          0.08,
          0.37 * Math.sin(a),
          0.205,
          0.085,
          0.205,
        );
        part = joint(
          "bubble",
          0.346 * Math.cos(a),
          0.78 + 0.202 * Math.sin(3 * a),
          0.346 * Math.sin(a),
        );
        bead(
          i % 2 ? gold : 0xff5c14,
          ...part.position,
          0.022 + 0.019 * (i % 3),
        );
        part = body;
      }
      bead(0xed4408, 0, 0.301, 0, 0.487, 0.416, 0.502);
      bead(0xff8023, -0.16, 0.557, 0.194, 0.194, 0.135, 0.181);
      eyes(0.181, 0.391, 0.441, 0xffde3a, 0.087);
      break;
    case "B04_05":
    case "B05_04": {
      const arc = id === "B04_05",
        hide = arc ? 0x7643ae : 0x5488d0,
        crest = arc ? 0xe585ff : ice;
      legs(0.144, 0.394, 0.248, hide, hide, 0.042);
      for (let i = 0; i < 16; i++) {
        const z = 0.48 - i * 0.096,
          y = 0.528 + 0.145 * Math.cos(0.49 * i),
          r = 0.145 - 0.0061 * i;
        if (i === 9) part = joint("tail", 0, y, z);
        bead(hide, 0, y, z, r * 1.05, r, 0.149);
        bead(crest, 0, y - r * 0.73, z, r * 0.71, r * 0.39, 0.101);
        if (i % 2 === 0)
          leaf(crest, [0, y, z], [0, y + 0.237, z - 0.172], 0.062);
      }
      leaf(crest, [0, 0.56, -0.88], [0, 0.87, -1.17], 0.083);
      if (arc) wings("bat", 0x854290, 0x483164, 0.515, -0.045, 0.601);
      part = joint("head", 0, 0.67, 0.481);
      bead(hide, 0, 0.682, 0.546, 0.176, 0.167, 0.236);
      bead(hide, 0, 0.643, 0.717, 0.124, 0.09, 0.162);
      eyes(0.108, 0.714, 0.709, crest, 0.038);
      for (const s of sides) {
        rod(crest, [s * 0.089, 0.751, 0.472], [s * 0.164, 0.971, 0.278], 0.062);
        leaf(crest, [s * 0.065, 0.68, 0.46], [s * 0.312, 0.793, 0.262], 0.071);
      }
      break;
    }
    case "B04_06":
      bead(0x332347, 0, 0.421, 0, 0.161, 0.145, 0.32, 0.38);
      for (const s of sides)
        rod(ink, [s * 0.079, 0.389, -0.141], [s * 0.118, 0.173, -0.312], 0.052);
      wings("bat", 0x552f66, 0x211b34, 0.438, 0, 1.03);
      part = joint("head", 0, 0.505, 0.238);
      bead(0x3b2755, 0, 0.505, 0.238, 0.185, 0.164, 0.162);
      for (const s of sides) {
        rod(ink, [s * 0.103, 0.589, 0.224], [s * 0.219, 0.899, 0.147], 0.098);
        leaf(
          0xb278ab,
          [s * 0.1, 0.56, 0.301],
          [s * 0.207, 0.844, 0.209],
          0.051,
        );
        rod(ivory, [s * 0.039, 0.461, 0.383], [s * 0.049, 0.392, 0.375], 0.018);
      }
      eyes(0.082, 0.528, 0.372, 0xff61f9, 0.041);
      break;
    case "B04_08":
      legs(0.093, 0.34, 0, 0x845538, gold, 0.045);
      bead(0x405577, 0, 0.426, 0, 0.187, 0.173, 0.407, 0.232);
      bead(ivory, 0, 0.394, 0.167, 0.146, 0.13, 0.276, 0.28);
      for (let i = -2; i <= 2; i++)
        leaf(0x577aa1, [0, 0.391, -0.239], [i * 0.083, 0.295, -0.742], 0.069);
      wings("feather", 0x5a86b6, 0xe6cb8b, 0.479, 0.12, 1.124);
      part = joint("head", 0, 0.536, 0.303);
      bead(0x719bc9, 0, 0.536, 0.339, 0.141, 0.149, 0.213);
      eyes(0.091, 0.543, 0.478, ice, 0.039);
      rod(gold, [0, 0.495, 0.475], [0, 0.433, 0.704], 0.077);
      for (const s of sides) {
        leaf(ice, [s * 0.04, 0.571, 0.494], [s * 0.132, 0.806, 0.118], 0.05);
        rod(ice, [s * 0.132, 0.806, 0.118], [s * 0.062, 0.821, -0.018], 0.017);
      }
      break;
    case "B04_09":
      legs(0.235, 0.451, 0.329, 0x6a5041, ink, 0.091, 0.162);
      bead(0x70594b, 0, 0.511, -0.034, 0.338, 0.342, 0.576);
      for (let i = -2; i <= 2; i++)
        rod(
          0xb9c2cb,
          [0, 0.762, i * 0.119],
          [0, 1.034, i * 0.119 - 0.182],
          0.101,
        );
      for (const s of sides) {
        bead(0x8993a1, s * 0.294, 0.581, 0.219, 0.115, 0.19, 0.204, 0, 0);
        rod(
          0x624334,
          [s * 0.126, 0.697, 0.439],
          [s * 0.342, 0.879, 0.335],
          0.095,
        );
        rod(
          ivory,
          [s * 0.132, 0.375, 0.707],
          [s * 0.304, 0.452, 0.824],
          0.061,
          0.043,
        );
        rod(ivory, [s * 0.304, 0.452, 0.824], [s * 0.318, 0.657, 0.857], 0.043);
        bead(ink, s * 0.056, 0.423, 0.959, 0.023, 0.035, 0.013);
      }
      bead(0x584436, 0, 0.541, 0.512, 0.254, 0.276, 0.305);
      bead(0x9fa5ad, 0, 0.692, 0.606, 0.214, 0.158, 0.233, 0, 0);
      bead(0x765448, 0, 0.415, 0.735, 0.177, 0.144, 0.21);
      bead(0xcb8371, 0, 0.423, 0.913, 0.131, 0.089, 0.056);
      eyes(0.144, 0.553, 0.736, gold, 0.04);
      part = joint("tail", 0, 0.571, -0.492);
      rod(0x725444, [0, 0.571, -0.492], [0, 0.363, -0.817], 0.035, 0.027);
      bead(ink, 0, 0.354, -0.817, 0.052);
      break;
    case "B05_01":
    case "B05_02":
    case "B05_09": {
      const owl = id === "B05_02",
        brass = id === "B05_09";
      const plumage = owl ? 0x4e5293 : brass ? 0xb87329 : 0xeb4322;
      legs(0.111, 0.31, 0, 0x834c23, gold, 0.042);
      bead(plumage, 0, 0.392, 0, 0.249, 0.249, 0.216);
      bead(owl ? 0xc5bde4 : gold, 0, 0.396, 0.1, 0.193, 0.196, 0.147);
      for (let i = -2; i <= 2; i++)
        leaf(
          i % 2 ? gold : plumage,
          [0, 0.321, -0.131],
          [i * 0.082, 0.379 + 0.03 * i, owl ? -0.38 : -0.61],
          0.071,
        );
      for (const s of sides) {
        part = joint("wing" + s, s * 0.161, 0.5, 0);
        bead(plumage, s * 0.21, 0.396, 0, 0.094, 0.153, 0.167, 0.733);
        for (let i = 0; i < 4; i++)
          leaf(
            i % 2 ? gold : plumage,
            [s * 0.22, 0.439, 0.051],
            [s * (0.21 + i * 0.026), 0.192 + i * 0.032, -0.226],
            0.051,
          );
        if (brass) {
          circle(gold, s * 0.304, 0.4, 0, 0.087, 0.016, 0, 1.571);
          for (let i = 0; i < 8; i++)
            bead(
              gold,
              s * 0.304,
              0.4 + 0.093 * Math.cos(i * 0.785),
              0.093 * Math.sin(i * 0.785),
              0.021,
            );
        }
      }
      part = joint("head", 0, 0.607, 0);
      bead(plumage, 0, 0.678, 0.048, 0.247, 0.221, 0.218);
      for (const s of sides) {
        if (owl) bead(ivory, s * 0.095, 0.669, 0.2, 0.124, 0.124, 0.047);
        if (owl || brass)
          rod(gold, [s * 0.014, 0.72, 0.239], [s * 0.265, 0.934, 0.061], 0.043);
        if (brass) circle(gold, s * 0.106, 0.687, 0.24, 0.086, 0.016);
      }
      eyes(0.106, 0.687, 0.24, owl || brass ? gold : ink, 0.057);
      rod(brass ? 0x995734 : gold, [0, 0.612, 0.243], [0, 0.562, 0.376], 0.068);
      if (owl) circle(gold, 0, 0.992, 0.04, 0.198, 0.012, 1.571);
      else if (brass) {
        part = body;
        rod(gold, [0, 0.412, -0.094], [0, 0.715, -0.384], 0.026, 0.026);
        for (const s of sides)
          circle(gold, s * 0.068, 0.715, -0.384, 0.061, 0.021);
      } else
        for (let i = -1; i <= 1; i++)
          leaf(
            i ? gold : 0xff7621,
            [i * 0.072, 0.81, 0.046],
            [i * 0.116, 1.095 - 0.101 * Math.abs(i), -0.158],
            0.074,
          );
      break;
    }
    case "B05_03":
    case "B05_08": {
      const fox = id === "B05_08",
        fur = fox ? 0x93c8ec : 0x372955,
        tip = fox ? 0xf8fbff : 0x8650b9;
      legs(0.127, 0.286, 0.186, fur, fur, 0.049, 0.103);
      bead(fur, 0, 0.346, 0, 0.173, 0.165, 0.344, 0.197);
      bead(tip, 0, 0.393, 0.223, 0.157, 0.196, 0.134);
      if (!fox) wings("bat", 0x683483, 0x321b4d, 0.464, 0, 0.386);
      part = joint("tail", 0, 0.297, -0.233);
      let prev = [0, 0.297, -0.233],
        prevR = 0.036;
      for (let i = 0; i <= 10; i++) {
        const r =
          i === 10 ? 0 : fox ? 0.061 + 0.091 * Math.sin(i * 0.33) : 0.041;
        const next = [
          Math.sin(0.49 * i) * 0.103,
          0.291 + 0.051 * i - 0.113 * Math.sin(i * 0.44),
          -0.263 - i * 0.065,
        ];
        rod(i >= 7 ? tip : fur, prev, next, prevR, r);
        if (r > 0) bead(i >= 7 ? tip : fur, ...next, r, r, r, 0, 0);
        prev = next;
        prevR = r;
      }
      part = joint("head", 0, 0.566, 0.269);
      bead(fur, 0, 0.592, 0.31, 0.216, 0.191, 0.188);
      for (const s of sides) {
        rod(fur, [s * 0.119, 0.669, 0.265], [s * 0.208, 0.959, 0.227], 0.111);
        leaf(tip, [s * 0.109, 0.663, 0.36], [s * 0.19, 0.889, 0.285], 0.051);
      }
      eyes(0.095, 0.608, 0.463, fox ? ice : 0xdc62ff, 0.045);
      bead(tip, 0, 0.529, 0.478, 0.089, 0.061, fox ? 0.12 : 0.061);
      bead(ink, 0, 0.541, fox ? 0.587 : 0.539, 0.03, 0.021, 0.024);
      break;
    }
    case "B05_05":
      legs(0.235, 0.273, 0.252, 0xc49a58, 0x86623b, 0.119);
      bead(0x876030, 0, 0.323, 0, 0.429, 0.172, 0.51);
      bead(gold, 0, 0.397, 0, 0.449, 0.118, 0.513);
      bead(0x437e53, 0, 0.405, 0, 0.398, 0.339, 0.459);
      for (let i = 0; i < 10; i++) {
        const a = i * 0.6283;
        bead(
          i % 2 ? 0x89dfab : mint,
          0.276 * Math.sin(a),
          0.544,
          0.328 * Math.cos(a),
          0.148,
          0.164,
          0.156,
          0,
          0,
        );
      }
      bead(0xa3ffbe, 0, 0.688, 0, 0.235, 0.151, 0.239, 0, 0);
      part = joint("head", 0, 0.328, 0.338);
      bead(0xdcb475, 0, 0.356, 0.506, 0.18, 0.163, 0.208);
      eyes(0.119, 0.392, 0.638, ink, 0.034);
      break;
    case "B05_06":
    case "B05_07": {
      const fairy = id === "B05_07",
        base = fairy ? 0x76af4e : 0x66cee8,
        trim = fairy ? 0xf8ba81 : gold;
      wings("fairy", base, fairy ? 0xc6ed85 : gold, 0.582, 0, 0.57);
      for (const s of sides) {
        part = joint("step" + s, s * 0.046, 0.411, 0);
        leaf(trim, [s * 0.046, 0.411, 0], [s * 0.075, 0.088, 0.048], 0.049);
        part = joint("arm" + s, s * 0.071, 0.567, 0);
        leaf(trim, [s * 0.071, 0.567, 0], [s * 0.266, 0.326, 0.063], 0.042);
        part = body;
        leaf(base, [0, 0.493, 0], [s * 0.145, 0.247, 0.041], 0.078);
        leaf(base, [0, 0.762, 0], [s * 0.209, 0.992, 0], 0.061);
      }
      bead(base, 0, 0.484, 0, 0.109, 0.166, 0.092);
      bead(base, 0, 0.745, 0, 0.191);
      bead(trim, 0, 0.721, 0.064, 0.156);
      eyes(0.073, 0.721, 0.191, fairy ? mint : ice, 0.045);
      if (!fairy)
        for (const side of sides) {
          const bolt = [
            [side * 0.11, 0.81, 0],
            [side * 0.18, 1.05, 0],
            [side * 0.136, 1.01, 0],
            [side * 0.21, 1.15, 0],
          ];
          for (let j = 1; j < bolt.length; j++)
            rod(gold, bolt[j - 1], bolt[j], 0.028, j === 3 ? 0 : 0.016);
        }
      else
        for (let i = -2; i <= 2; i++)
          bead(
            i % 2 ? ivory : 0xff8981,
            i * 0.066,
            0.898 - 0.016 * i * i,
            0.117,
            0.046,
          );
      break;
    }
    default:
      throw new RangeError("Unknown creature " + id);
  }
  // Add moving appendages and spell meshes after the neutral sculpture.
  // They use the same vertex paint and material as the model.
  part = joint("release");
  const rays = (t, y, r, z, n = 9) => {
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      leaf(
        t,
        [0, y, z],
        [Math.sin(a) * r, y + Math.cos(a) * r, z + 0.1 * (i % 2)],
        0.048,
      );
    }
  };
  switch (id) {
    case "B04_01":
    case "B04_09":
      rays(gold, 0.29, 0.52, id === "B04_01" ? 0.93 : 1.1, 11);
      for (let s of sides)
        leaf(ivory, [s * 0.19, 0.23, 0.45], [s * 0.36, 0.27, 0.999], 0.048);
      break;
    case "B04_02":
      for (let i = 0; i < 12; i++) {
        let x = 0.22 * Math.sin(i * 0.54);
        rod(
          mint,
          [x, 0.43, 0.165 * i],
          [0.22 * Math.sin((i + 1) * 0.54), 0.43, 0.165 * (i + 1)],
          0.039,
          0.035,
        );
        leaf(
          0xb2db62,
          [x, 0.43, 0.165 * i],
          [x + 0.101, 0.53, 0.165 * i + 0.166],
          0.036,
        );
      }
      break;
    case "B04_03":
      bead(0x5794bb, 0, 0.42, 0, 0.394);
      for (let i = 0; i < 16; i++)
        for (const s of sides) {
          const y = Math.sin((i * Math.PI) / 8),
            z = Math.cos((i * Math.PI) / 8);
          leaf(
            i % 2 ? ice : 0x79c4ef,
            [s * 0.145, 0.42 + y * 0.26, z * 0.26],
            [s * 0.252, 0.42 + y * 0.435 - z * 0.211, z * 0.435 + y * 0.211],
            0.111,
          );
        }
      break;
    case "B04_04":
    case "B04_07":
    case "B05_08": {
      const c = id === "B04_04" ? 0xff7d14 : id === "B04_07" ? 0x95c748 : ice;
      for (let i = 0; i < 13; i++) {
        let x = Math.cos(i * 0.483),
          z = Math.sin(i * 0.483);
        leaf(
          c,
          [0.356 * x, 0.01, 0.356 * z],
          [0.89 * x, 0.32 + 0.173 * (i % 3), 0.89 * z],
          0.089,
        );
        bead(
          c,
          0.879 * x,
          0.51 + 0.173 * (i % 3),
          0.879 * z,
          0.045,
          0.072,
          0.045,
          0,
          0,
        );
      }
      break;
    }
    case "B04_05":
      bead(0xe183ff, 0, 0.563, 1.207, 0.19);
      rays(0xf1cfff, 0.563, 0.482, 1.216);
      break;
    case "B04_06":
      for (let i = 0; i < 4; i++)
        circle(0xc479fa, 0, 0.471, 0.56 + 0.337 * i, 0.137 + 0.092 * i, 0.016);
      break;
    case "B04_08":
    case "B05_06":
      for (const s of sides)
        for (let i = 0; i < 5; i++) {
          rod(ice, [0, 0.59, 0], [s * 0.32, 0.52, 0.153 * i], 0.034, 0.028);
          rod(
            ice,
            [s * 0.32, 0.52, 0.153 * i],
            [s * 0.279, 0.429, 0.183 * i],
            0.028,
            0.021,
          );
          rod(
            ice,
            [s * 0.279, 0.429, 0.183 * i],
            [s * 0.814, 0.06, 0.211 * i],
            0.021,
          );
        }
      break;
    case "B05_01":
    case "B05_02":
      rays(id === "B05_01" ? 0xff8629 : ivory, 0.562, 0.78, -0.161, 13);
      circle(gold, 0, 0.444, 0, 0.533, 0.013, Math.PI / 2);
      break;
    case "B05_03":
    case "B05_04":
      for (let i = 0; i < 3; i++)
        circle(
          id === "B05_03" ? 0xda6eff : ice,
          0,
          0.17 + 0.26 * i,
          0,
          0.677 - 0.095 * i,
          0.017,
          Math.PI / 2 + 0.24 * i,
        );
      break;
    case "B05_05":
      for (let i = 0; i < 6; i++)
        circle(0x98ffc1, 0, 0.326, 0, 0.773, 0.017, 0, (i * Math.PI) / 6);
      circle(gold, 0, 0.33, 0, 0.773, 0.018, Math.PI / 2);
      break;
    case "B05_07":
      circle(mint, 0, 0.124, 0, 0.741, 0.024, Math.PI / 2);
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 5; j++) {
          const x = 0.722 * Math.cos(i * 0.698),
            z = 0.722 * Math.sin(i * 0.698);
          leaf(
            j % 2 ? 0xffabcc : ivory,
            [x, 0.151, z],
            [
              x + 0.103 * Math.sin(j * 1.257),
              0.224,
              z + 0.103 * Math.cos(j * 1.257),
            ],
            0.043,
          );
        }
      break;
    case "B05_09":
      for (let i = 0; i < 3; i++) {
        let x = 0.49 * Math.cos(i * 2.094),
          z = 0.49 * Math.sin(i * 2.094);
        circle(gold, x, 0.074, z, 0.316, 0.031, Math.PI / 2);
        for (let j = 0; j < 10; j++)
          rod(
            gold,
            [
              x + 0.24 * Math.cos(j * 0.628),
              0.074,
              z + 0.24 * Math.sin(j * 0.628),
            ],
            [
              x + 0.387 * Math.cos(j * 0.628),
              0.074,
              z + 0.387 * Math.sin(j * 0.628),
            ],
            0.033,
            0.038,
          );
      }
  }
  if (id.startsWith("B04")) {
    // The last wildlife poses leave a cracked carapace, crystals, ash
    // or loose plumes on the ground after the body has collapsed.
    const kind = Number(id.slice(-1));
    const tint = [
      0x8e7256,
      0x6aa238,
      ice,
      0xff7331,
      0xb173dc,
      0x844eb3,
      0x7a7936,
      0x81caff,
      0x756355,
    ][kind - 1];
    part = joint("remains");
    for (let i = 0; i < 14; i++) {
      const a = i * 2.39996,
        r = 0.13 + 0.038 * i;
      const x = r * Math.cos(a),
        z = r * Math.sin(a);
      if ([2, 3, 7, 8].includes(kind)) {
        leaf(
          i % 3 ? tint : ivory,
          [x, 0.018, z],
          [x * 1.48, 0.08 + 0.057 * (i % 3), z * 1.48],
          0.073,
        );
      } else if ([4, 5, 6].includes(kind)) {
        bead(
          i % 3 ? tint : ink,
          x,
          0.091 + 0.103 * (i % 4),
          z,
          0.051,
          0.088,
          0.051,
          0,
          0,
        );
        bead(ink, x, 0.023, z, 0.117, 0.026, 0.084, 0, 0);
      } else
        bead(
          i % 3 ? tint : ink,
          x,
          0.036,
          z,
          0.119,
          0.063 + 0.016 * (i % 4),
          0.087,
          0,
          0,
        );
    }
  }
  for (const [mesh, parts] of pieces) {
    mesh.geometry.dispose();
    mesh.geometry = mergeGeometries(parts);
    for (const g of parts) g.dispose();
  }
  return root;
}

export function creatureModel(id) {
  if (!rigs.has(id)) rigs.set(id, sculpt(id));
  const root = new T.Group(),
    pose = rigs.get(id).clone();
  // Separate ownership permits per-actor hit flashes and disposal.
  const material = pose.children[0].material.clone();
  for (const mesh of pose.children) {
    mesh.geometry = mesh.geometry.clone();
    mesh.material = material;
  }
  root.add(pose);
  root.name = id;
  const flying = [
    "B04_05",
    "B04_06",
    "B04_08",
    "B05_04",
    "B05_06",
    "B05_07",
  ].includes(id);
  const slime = id === "B04_04";
  const fx = pose.getObjectByName("release");
  pose.remove(fx);
  const remains = pose.getObjectByName("remains");
  if (remains) {
    pose.remove(remains);
    root.add(remains);
  }
  const scale = 1 / new T.Box3().setFromObject(pose).max.y;
  pose.scale.setScalar(scale);
  root.add(fx);
  const wild = id.startsWith("B04"),
    kind = Number(id.slice(-1));
  const roll = id === "B04_03",
    wyrm = id === "B05_04",
    turtle = id === "B05_05";
  const bird = !wild && [1, 2, 9].includes(kind);
  root.userData.tick = (t, moving = 0, attack = 0, frame) => {
    const f = Number.isFinite(frame) ? frame : 0,
      keyed = Number.isFinite(frame);
    const ramp = (start, end) => T.MathUtils.smoothstep(f, start, end);
    const wind = keyed ? ramp(1, 4) * (1 - ramp(4, 6)) : attack;
    const hit = keyed ? ramp(4, 7) * (1 - ramp(7, 10)) : attack;
    const fall = wild ? ramp(10, 13) : 0,
      dissolve = wild ? ramp(13, 15) : 0;
    const wave = Math.sin(t * 11),
      breath = Math.sin(t * 3);
    const dive = id === "B04_06" || id === "B04_08";
    const jump = slime ? ramp(3, 5) * (1 - ramp(5, 7)) : 0;
    const swipe = id === "B04_02" || id === "B04_07";
    const leap = id === "B05_03" || id === "B05_08";
    const dash = wild && [1, 3, 9].includes(kind);
    const curl = roll ? (keyed ? ramp(2, 4) * (1 - ramp(8, 9)) : attack) : 0;
    const blink = wyrm ? ramp(8, 9) * (1 - ramp(9, 10)) : 0;
    const turn =
      keyed && !wild && [2, 4, 6, 7, 9].includes(kind) ? ramp(9, 12) : 0;
    pose.position.y =
      (flying ? 0.145 + 0.085 * breath : 0.037 * moving * Math.abs(wave)) *
        (1 - fall) +
      0.614 * jump +
      (dive ? 0.31 * wind - 0.12 * hit : 0) +
      (bird ? 0.217 * hit : 0) +
      (leap ? 0.231 * hit : 0) +
      0.23 * fall;
    pose.position.z =
      (dash ? 0.46 : swipe ? 0.19 : leap ? 0.39 : 0.081) * hit - 0.109 * wind;
    pose.rotation.x =
      (dive ? 0.46 : swipe ? 0.33 : dash ? -0.22 : leap ? -0.31 : 0.12) * hit +
      (dash ? 0.21 : -0.177) * wind;
    pose.rotation.y =
      (id === "B04_05" ? ramp(1, 5) : turn) * Math.PI * 2 +
      (swipe ? 0.49 * (wind - hit) : 0);
    pose.rotation.z =
      (kind % 2 ? 1 : -1) * fall * (kind === 1 ? Math.PI : 1.49);
    const height =
      1 +
      (slime ? 0.108 : 0.017) * breath +
      (slime
        ? 0.468 * jump - 0.29 * wind - 0.421 * hit
        : leap
          ? -0.27 * wind
          : 0);
    const size =
      scale * Math.max(0.001, (1 - dissolve) * (1 - blink) * (1 - curl));
    pose.scale.set(
      size / Math.sqrt(height),
      size * height,
      size / Math.sqrt(height),
    );
    if (remains) {
      const scatter = ramp(12, 15);
      remains.visible = scatter > 0;
      remains.rotation.y = 0.64 * scatter;
      remains.scale.setScalar(scale * Math.max(0.001, scatter));
    }
    const intensity = roll ? curl : hit;
    fx.visible = intensity > 0.01;
    const extent = scale * Math.max(0.001, intensity);
    fx.scale.setScalar(extent);
    fx.position.set(0, 0, pose.position.z);
    fx.rotation.set(0, 0, 0);
    if (roll) {
      fx.rotation.x = keyed ? Math.PI * 2 * ramp(3, 8) : t * 9;
      fx.position.y =
        0.42 * extent * (1 - Math.cos(fx.rotation.x)) + 0.175 * curl;
      fx.position.z -= 0.42 * extent * Math.sin(fx.rotation.x);
    } else if (wild && [2, 5, 6].includes(kind)) {
      fx.scale.y = scale;
      fx.scale.x = scale * Math.sqrt(hit);
    } else if (!wild && [3, 4, 7, 9].includes(kind)) fx.rotation.y = t * 3;
    for (const [i, bone] of pose.children.entries()) {
      const side = bone.name.endsWith("-1") ? -1 : 1;
      if (bone.name.startsWith("step"))
        bone.rotation.x =
          side *
          wave *
          (moving * 0.59 + (flying ? 0.13 : 0) + (dash ? 0.45 * hit : 0));
      if (bone.name.startsWith("arm"))
        bone.rotation.x =
          -side * wave * moving * 0.43 -
          (swipe ? 2.13 * wind + 0.43 * hit : 1.2 * hit);
      if (bone.name.startsWith("wing")) {
        bone.rotation.z =
          side *
          (wave * (flying ? 0.57 : 0.14 + moving * 0.29) +
            (bird ? 1.83 * hit : dive ? 0.62 * wind - 0.49 * hit : 0.48 * hit));
        bone.rotation.y = side * (dive ? 0.91 * hit : bird ? -0.52 * hit : 0);
      }
      if (bone.name === "tail")
        bone.rotation.y =
          Math.sin(t * 5) * (0.29 + moving * 0.21) +
          (wyrm ? 2.17 * wind : leap ? 0.84 * hit : 0);
      if (bone.name === "head") {
        bone.rotation.y = 0.136 * breath;
        bone.rotation.x = 0.32 * hit + 0.06 * wave - 0.478 * wind;
        if (turtle) bone.position.z = 0.338 - 0.39 * wind;
      }
      if (bone.name === "bubble") {
        const age = (t * 0.69 + i * 0.39) % 1;
        bone.position.y = 0.45 + age * 0.614;
        bone.scale.setScalar(Math.sin(age * Math.PI));
      }
    }
  };
  root.userData.frame = (f) =>
    root.userData.tick(f / 8, 0, 0, T.MathUtils.clamp(f, 0, 15));
  root.userData.tick(0);
  return root;
}
