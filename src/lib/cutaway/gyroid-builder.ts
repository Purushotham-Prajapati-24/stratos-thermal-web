export interface GyroidParams {
  h: number;
  L: number;
  t: number;
  Xo: number;
  Yo: number;
  Xi: number;
  Yi: number;
  c: number;
  Rp: number;
  portY: number;
  flip: boolean;
}

export interface GyroidMeshStats {
  verts: number;
  tris: number;
  grid: [number, number, number];
  solidFrac: number;
  msField: number;
  ms: number;
}

export interface GyroidBuildResult {
  position: Float32Array;
  normal: Float32Array;
  color: Uint8Array;
  index: Uint32Array;
  stats: GyroidMeshStats;
}

const TRI_ENC =
  ",083,019,183981,12a,08312a,92a029,2832a8a98,3b2,0b28b0,19023b,1b219b98b,3a1ba3,0a108a8ba,3903b9ba9,98aa8b,478,430734,019847,419471731,12a847,34730412a,92a902847,2a9297273794,8473b2,b47b24204,90184723b,47b94b9b2921,3a13ba784,1ba14b1047b4,47890b9bab03,47b4b99ba,954,954083,054150,854835315,12a954,30812a495,52a542402,2a5325354348,95423b,0b208b495,05401523b,21525828b485,a3ba13954,4950818a18ba,54050b5bab03,54858aa8b,978579,930953573,078017157,153357,978957a12,a12950530573,802825857a52,2a5253357,7957893b2,95797292027b,23b018178157,b21b17715,958857a13a3b,5705097b010aba0,ba0b03a50807570,ba57b5,a65,0835a6,9015a6,1831985a6,165261,165126308,965906026,598582526328,23ba65,b08b20a65,01923b5a6,5a61929b298b,63b653513,08b0b50515b6,3b6036065059,65969bb98,5a6478,43047365a,1905a6847,a65197173794,612651478,125526304347,847905065026,739794329596269,3b2784a65,5a647242027b,01947823b5a6,9219b294b7b45a6,8473b53515b6,51b5b610b7b404b,059065036b63847,65969b4797b9,a4964a,4a649a083,a01a60640,83181686461a,149124264,308129249264,024426,832824426,a49a64b23,08228b49a4a6,3b201606461a,64161a48121b8b1,964936913b63,8b1810b61914641,3b6360064,648b68,7a678a89a,0730a709a67a,a671a7178180,a67a71173,126168189867,269291679093739,780706602,732672,23ba68a89867,20727b09767a9a7,1801781a767a23b,b21b17a61671,896867916b63136,091b67,7807063b0b60,7b6,76b,308b76,019b76,819831b76,a126b7,12a3086b7,2902a96b7,6b72a3a83a98,723627,708760620,276237019,162186198876,a76a17137,a7617a187108,03707a0a96a7,76a7a88a9,684b86,36b306046,86b846901,946963931b36,6846b82a1,12a30b06b046,4b846b0292a9,a93a32943b36463,823842462,042462,190234246438,194142246,8138618466a1,a10a06604,4634386a3039a93,a946a4,49576b,083495b76,50154076b,b76834354315,954a1276b,6b712a083495,76b54a42a402,348354325a52b76,723762549,954086062687,362376150540,628687218485158,954a16176137,16a176107870954,40a4a503a6a737a,76a7a854a48a,6956b9b89,36b063056095,0b805b01556b,6b3635531,12a95b9b8b56,0b306b09656912a,b85b56805a52025,6b36352a3a53,589528562382,956960062,158180568382628,156216,13616a386569896,a10a06950560,03856a,a56,b5a75b,b5ab75830,5b75ab190,a75ab7981831,b12b71751,08312717572b,9759279022b7,75272b592328982,25a235375,820852875a25,9015a35373a2,982921872a25752,135375,087071175,903935537,987597,5845a8ab8,5045b05abb30,01984a8aba45,ab4a45b34941314,2512852b8458,04b0b345b2b151b,0250592b5458b85,9452b3,25a352345384,5a2524420,3a235a385458019,5a2524192942,845853351,045105,845853905035,945,4b749b9ab,0834979b79ab,1ab1b414074b,3143481a474bab4,4b79b492b912,9749b791b2b1083,b74b42240,b74b42834324,29a279237749,9a7974a27870207,37a3a274a1a040a,1a2874,491417713,491417081871,403743,487,9a8ab8,30939bb9a,01a0a88ab,31ab3a,12b1b99b8,30939b1292b9,02b80b,32b,23828aa89,9a2092,23828a0181a8,1a2,138918,091,038,";

/**
 * Generates an indexed TPMS sheet gyroid BufferGeometry dataset using Marching Cubes,
 * analytic normals, stepped quarter-cutaway clipping, and per-vertex ambient occlusion.
 */
export function buildGyroid(params: GyroidParams): GyroidBuildResult {
  const t0 = Date.now();
  const rows = TRI_ENC.split(",");
  const tri = new Int8Array(256 * 16).fill(-1);
  const edgeMask = new Uint16Array(256);

  for (let r = 0; r < 256; r++) {
    const s = rows[r] ?? "";
    for (let q = 0; q < s.length; q++) {
      const e = parseInt(s.charAt(q), 16);
      tri[r * 16 + q] = e;
      edgeMask[r] = (edgeMask[r] ?? 0) | (1 << e);
    }
  }

  const h = params.h;
  const period = params.L;
  const halfThickness = params.t;
  const k = (2 * Math.PI) / period;
  const Xo = params.Xo;
  const Yo = params.Yo;
  const Xi = params.Xi;
  const Yi = params.Yi;
  const C = params.c;
  const Rp = params.Rp;
  const portY = params.portY;
  const flip = params.flip;

  const pad = 1.5 * h;
  const off = 0.371 * h;
  const x0 = -Xo - pad + off;
  const y0 = -Yo - pad + off;
  const nx = Math.ceil((2 * (Xo + pad)) / h) + 1;
  const ny = Math.ceil((2 * (Yo + pad)) / h) + 1;
  const nz = nx;

  const sxArr = new Float64Array(nx);
  const cxArr = new Float64Array(nx);
  const syArr = new Float64Array(ny);
  const cyArr = new Float64Array(ny);
  for (let i = 0; i < nx; i++) {
    const x = x0 + i * h;
    sxArr[i] = Math.sin(k * x);
    cxArr[i] = Math.cos(k * x);
  }
  for (let j = 0; j < ny; j++) {
    const y = y0 + j * h;
    syArr[j] = Math.sin(k * y);
    cyArr[j] = Math.cos(k * y);
  }

  const szArr = sxArr;
  const czArr = cxArr;
  const nxz = nx * nz;
  const field = new Float32Array(nxz * ny);
  let shellPts = 0;
  let solidPts = 0;
  const gmin = 0.25 * k;

  const sbox = (x: number, y: number, z: number): number => {
    const ax = x < 0 ? -x : x;
    const ay = y < 0 ? -y : y;
    const az = z < 0 ? -z : z;
    const so = Math.min(Xo - ax, Yo - ay, Xo - az);
    const si = Math.max(ax - Xi, ay - Yi, az - Xi);
    const sn = Math.max(C - x, C - z);
    const sp = Math.max(Math.sqrt(x * x + z * z) - Rp, y - portY);
    return Math.min(so, si, sn, sp);
  };

  for (let j = 0; j < ny; j++) {
    const sy = syArr[j] ?? 0;
    const cy = cyArr[j] ?? 0;
    for (let kz = 0; kz < nz; kz++) {
      const sz = szArr[kz] ?? 0;
      const cz = czArr[kz] ?? 0;
      const z = x0 + kz * h;
      const y = y0 + j * h;
      const base = j * nxz + kz * nx;

      for (let i = 0; i < nx; i++) {
        const x = x0 + i * h;
        const sb = sbox(x, y, z);
        let v: number;
        if (sb < -2 * h) {
          v = sb;
        } else {
          const sx = sxArr[i] ?? 0;
          const cx = cxArr[i] ?? 0;
          const f = sx * cy + sy * cz + sz * cx;
          const gx = cx * cy - sz * sx;
          const gy = cy * cz - sx * sy;
          const gz = cz * cx - sy * sz;
          let gl = k * Math.sqrt(gx * gx + gy * gy + gz * gz);
          if (gl < gmin) gl = gmin;
          const sg = (halfThickness - (f < 0 ? -f : f)) / gl;
          v = sg < sb ? sg : sb;
          if (sb > 0) {
            shellPts++;
            if (sg > 0) solidPts++;
          }
        }
        field[base + i] = v;
      }
    }
  }

  const tField = Date.now() - t0;

  let vcap = 1 << 18;
  let icap = 1 << 19;
  let pos = new Float32Array(vcap * 3);
  let nor = new Float32Array(vcap * 3);
  let col = new Uint8Array(vcap * 3);
  let idx = new Uint32Array(icap);
  let nv = 0;
  let ni = 0;

  const growV = () => {
    vcap *= 2;
    const nextPos = new Float32Array(vcap * 3);
    nextPos.set(pos);
    pos = nextPos;
    const nextNor = new Float32Array(vcap * 3);
    nextNor.set(nor);
    nor = nextNor;
    const nextCol = new Uint8Array(vcap * 3);
    nextCol.set(col);
    col = nextCol;
  };

  const growI = () => {
    icap *= 2;
    const nextIdx = new Uint32Array(icap);
    nextIdx.set(idx);
    idx = nextIdx;
  };

  const xePair: [Int32Array, Int32Array] = [
    new Int32Array(nxz).fill(-1),
    new Int32Array(nxz).fill(-1),
  ];
  const zePair: [Int32Array, Int32Array] = [
    new Int32Array(nxz).fill(-1),
    new Int32Array(nxz).fill(-1),
  ];
  const yeRow = new Int32Array(nxz).fill(-1);

  const addVert = (
    xa: number,
    ya: number,
    za: number,
    va: number,
    xb: number,
    yb: number,
    zb: number,
    vb: number,
  ): number => {
    let t = va / (va - vb);
    if (!(t >= 0)) t = 0;
    if (t > 1) t = 1;
    const x = xa + (xb - xa) * t;
    const y = ya + (yb - ya) * t;
    const z = za + (zb - za) * t;
    if (nv >= vcap) growV();
    const o = nv * 3;
    pos[o] = x;
    pos[o + 1] = y;
    pos[o + 2] = z;

    const sx = Math.sin(k * x);
    const cx = Math.cos(k * x);
    const sy = Math.sin(k * y);
    const cy = Math.cos(k * y);
    const sz = Math.sin(k * z);
    const cz = Math.cos(k * z);
    const f = sx * cy + sy * cz + sz * cx;
    const gx = cx * cy - sz * sx;
    const gy = cy * cz - sx * sy;
    const gz = cz * cx - sy * sz;
    let gl = k * Math.sqrt(gx * gx + gy * gy + gz * gz);
    if (gl < gmin) gl = gmin;
    const sg = (halfThickness - Math.abs(f)) / gl;

    const ax = Math.abs(x);
    const ay = Math.abs(y);
    const az = Math.abs(z);
    const c0 = Xo - ax;
    const c1 = Yo - ay;
    const c2 = Xo - az;
    const c3 = Math.max(ax - Xi, ay - Yi, az - Xi);
    const c4 = Math.max(C - x, C - z);
    const c5 = Math.max(Math.sqrt(x * x + z * z) - Rp, y - portY);
    const cand: [number, number, number, number, number, number] = [
      c0,
      c1,
      c2,
      c3,
      c4,
      c5,
    ];
    let bi = 0;
    let sb = cand[0];
    for (let q = 1; q < 6; q++) {
      const val = cand[q] ?? sb;
      if (val < sb) {
        sb = val;
        bi = q;
      }
    }

    let n0 = 0;
    let n1 = 0;
    let n2 = 0;
    if (sg <= sb) {
      const sgn = f >= 0 ? 1 : -1;
      n0 = sgn * gx;
      n1 = sgn * gy;
      n2 = sgn * gz;
    } else if (bi === 0) {
      n0 = x >= 0 ? 1 : -1;
    } else if (bi === 1) {
      n1 = y >= 0 ? 1 : -1;
    } else if (bi === 2) {
      n2 = z >= 0 ? 1 : -1;
    } else if (bi === 3) {
      const dx = ax - Xi;
      const dy = ay - Yi;
      const dz = az - Xi;
      if (dx >= dy && dx >= dz) n0 = x >= 0 ? -1 : 1;
      else if (dy >= dz) n1 = y >= 0 ? -1 : 1;
      else n2 = z >= 0 ? -1 : 1;
    } else if (bi === 4) {
      if (C - x > C - z) {
        n0 = 1;
      } else {
        n2 = 1;
      }
    } else {
      const rr = Math.sqrt(x * x + z * z) || 1;
      n0 = -x / rr;
      n2 = -z / rr;
    }

    const nl = Math.sqrt(n0 * n0 + n1 * n1 + n2 * n2) || 1;
    nor[o] = n0 / nl;
    nor[o + 1] = n1 / nl;
    nor[o + 2] = n2 / nl;
    const d = Math.max(0, sb);
    const ao = 0.42 + 0.58 * Math.exp(-d / 3.2);
    const c = Math.round(255 * ao);
    col[o] = c;
    col[o + 1] = c;
    col[o + 2] = c;
    return nv++;
  };

  const ev = new Int32Array(12);

  for (let j = 0; j < ny - 1; j++) {
    const p0 = j & 1;
    const p1 = p0 ^ 1;
    const xe0 = xePair[p0 as 0 | 1];
    const xe1 = xePair[p1 as 0 | 1];
    const ze0 = zePair[p0 as 0 | 1];
    const ze1 = zePair[p1 as 0 | 1];
    xe1.fill(-1);
    ze1.fill(-1);
    yeRow.fill(-1);

    const ya = y0 + j * h;
    const yb = ya + h;
    const b0 = j * nxz;
    const b1 = b0 + nxz;

    for (let kz = 0; kz < nz - 1; kz++) {
      const za = x0 + kz * h;
      const zb = za + h;
      const r0 = kz * nx;
      const r1 = r0 + nx;

      for (let i = 0; i < nx - 1; i++) {
        const v0 = field[b0 + r0 + i] ?? 0;
        const v1 = field[b0 + r0 + i + 1] ?? 0;
        const v2 = field[b1 + r0 + i + 1] ?? 0;
        const v3 = field[b1 + r0 + i] ?? 0;
        const v4 = field[b0 + r1 + i] ?? 0;
        const v5 = field[b0 + r1 + i + 1] ?? 0;
        const v6 = field[b1 + r1 + i + 1] ?? 0;
        const v7 = field[b1 + r1 + i] ?? 0;

        let ci = 0;
        if (v0 < 0) ci |= 1;
        if (v1 < 0) ci |= 2;
        if (v2 < 0) ci |= 4;
        if (v3 < 0) ci |= 8;
        if (v4 < 0) ci |= 16;
        if (v5 < 0) ci |= 32;
        if (v6 < 0) ci |= 64;
        if (v7 < 0) ci |= 128;
        if (ci === 0 || ci === 255) continue;

        const eb = edgeMask[ci] ?? 0;
        const xa = x0 + i * h;
        const xb = xa + h;
        let a = 0;

        if (eb & 1) {
          a = r0 + i;
          if ((xe0[a] ?? -1) < 0) xe0[a] = addVert(xa, ya, za, v0, xb, ya, za, v1);
          ev[0] = xe0[a] ?? 0;
        }
        if (eb & 2) {
          a = r0 + i + 1;
          if ((yeRow[a] ?? -1) < 0) yeRow[a] = addVert(xb, ya, za, v1, xb, yb, za, v2);
          ev[1] = yeRow[a] ?? 0;
        }
        if (eb & 4) {
          a = r0 + i;
          if ((xe1[a] ?? -1) < 0) xe1[a] = addVert(xa, yb, za, v3, xb, yb, za, v2);
          ev[2] = xe1[a] ?? 0;
        }
        if (eb & 8) {
          a = r0 + i;
          if ((yeRow[a] ?? -1) < 0) yeRow[a] = addVert(xa, ya, za, v0, xa, yb, za, v3);
          ev[3] = yeRow[a] ?? 0;
        }
        if (eb & 16) {
          a = r1 + i;
          if ((xe0[a] ?? -1) < 0) xe0[a] = addVert(xa, ya, zb, v4, xb, ya, zb, v5);
          ev[4] = xe0[a] ?? 0;
        }
        if (eb & 32) {
          a = r1 + i + 1;
          if ((yeRow[a] ?? -1) < 0) yeRow[a] = addVert(xb, ya, zb, v5, xb, yb, zb, v6);
          ev[5] = yeRow[a] ?? 0;
        }
        if (eb & 64) {
          a = r1 + i;
          if ((xe1[a] ?? -1) < 0) xe1[a] = addVert(xa, yb, zb, v7, xb, yb, zb, v6);
          ev[6] = xe1[a] ?? 0;
        }
        if (eb & 128) {
          a = r1 + i;
          if ((yeRow[a] ?? -1) < 0) yeRow[a] = addVert(xa, ya, zb, v4, xa, yb, zb, v7);
          ev[7] = yeRow[a] ?? 0;
        }
        if (eb & 256) {
          a = r0 + i;
          if ((ze0[a] ?? -1) < 0) ze0[a] = addVert(xa, ya, za, v0, xa, ya, zb, v4);
          ev[8] = ze0[a] ?? 0;
        }
        if (eb & 512) {
          a = r0 + i + 1;
          if ((ze0[a] ?? -1) < 0) ze0[a] = addVert(xb, ya, za, v1, xb, ya, zb, v5);
          ev[9] = ze0[a] ?? 0;
        }
        if (eb & 1024) {
          a = r0 + i + 1;
          if ((ze1[a] ?? -1) < 0) ze1[a] = addVert(xb, yb, za, v2, xb, yb, zb, v6);
          ev[10] = ze1[a] ?? 0;
        }
        if (eb & 2048) {
          a = r0 + i;
          if ((ze1[a] ?? -1) < 0) ze1[a] = addVert(xa, yb, za, v3, xa, yb, zb, v7);
          ev[11] = ze1[a] ?? 0;
        }

        const tb = ci * 16;
        for (let q = 0; (tri[tb + q] ?? -1) >= 0; q += 3) {
          if (ni + 3 > icap) growI();
          const eA = tri[tb + q] ?? 0;
          const eB = tri[tb + q + 1] ?? 0;
          const eC = tri[tb + q + 2] ?? 0;
          const va = ev[eA] ?? 0;
          const vb = ev[eB] ?? 0;
          const vc = ev[eC] ?? 0;
          if (va === vb || vb === vc || va === vc) continue;
          if (flip) {
            idx[ni++] = va;
            idx[ni++] = vc;
            idx[ni++] = vb;
          } else {
            idx[ni++] = va;
            idx[ni++] = vb;
            idx[ni++] = vc;
          }
        }
      }
    }
  }

  return {
    position: pos.slice(0, nv * 3),
    normal: nor.slice(0, nv * 3),
    color: col.slice(0, nv * 3),
    index: idx.slice(0, ni),
    stats: {
      verts: nv,
      tris: ni / 3,
      grid: [nx, ny, nz],
      solidFrac: solidPts / Math.max(1, shellPts),
      msField: tField,
      ms: Date.now() - t0,
    },
  };
}
