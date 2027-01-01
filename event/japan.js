/* 일식 테마: 천수각, 요리집 두 채, 도리이, 시시오도시, 벚나무, 대숲, 후지산. scene.js 의 도구를 받아 짓는다 */
(function () {
  var q = new URLSearchParams(location.search); if (q.get('theme') !== 'japan' && window.THEME_ID !== 'japan') return;
  const PLA = 0xf3eee2, PLA2 = 0xe6dfd0, CED = 0x3a2a21, CED2 = 0x57402f, HIN = 0xc79a63, HIN2 = 0xb08050, VER = 0xcf3a1e, VER2 = 0xa82a16, INK = 0x1d1b1c, ST = 0x958f84, ST2 = 0x7f7a71, ST3 = 0xa8a195, ST4 = 0x6d6962, STD = 0x47433d, GOLD = 0xd8b25a, BAM = 0x86a046, BAM2 = 0x5f7f38, BAMY = 0xc2b060, MOSS = 0x5f7a3a, MOSS2 = 0x4c6832, SLATE = 0x596063, STRAW = 0xc9b071;
  const TAU = Math.PI * 2;
  const W = {
    hill: [0x4f6f4c, 0x8a937f, 0x86965f],
    kinds: { [PLA]: 3, [PLA2]: 3, [CED]: 5, [CED2]: 5, [HIN]: 5, [HIN2]: 5, [VER]: 1, [VER2]: 1, [INK]: 10, [ST]: 2, [ST2]: 2, [ST3]: 2, [ST4]: 2, [STD]: 2, [BAM]: 7, [BAM2]: 7, [BAMY]: 7, [MOSS]: 2, [MOSS2]: 2, [STRAW]: 6, [0x43494f]: 4, [0x2c3136]: 4 },
    keep: (x, z) => Math.hypot(x + 36, z + 52) < 16,
    /* 벚꽃 뭉치 */
    blossom({ p, k, R, fine, ball, v, col, tri, len }) {
      const a = (1.25 + R() * .7) * k, h = a * .66, C = [0xffe3ea, 0xfbcbd9, 0xfff1f4, 0xf4b0c6];
      ball(p[0], p[1] + .1, p[2], a * .8, h * .74, fine ? 9 : 6, fine ? 6 : 4, 0xf0a9bf);
      const n = fine ? 190 : 20, s0 = fine ? .19 : .6;
      for (let i = 0; i < n; i++) {
        const t = R() * TAU, y = R() * 1.9 - .9, r = Math.sqrt(Math.max(0, 1 - y * y)), nx = Math.cos(t) * r, nz = Math.sin(t) * r, c = col(C[Math.min(3, R() * 4 | 0)]), s = s0 * (.7 + R() * .6);
        const x0 = p[0] + nx * a * .9, y0 = p[1] + .1 + y * h * .92, z0 = p[2] + nz * a * .9, rx = -Math.sin(t), rz = Math.cos(t), ux = -nx * y + (R() - .5) * .7, uy = r + .25, uz = -nz * y + (R() - .5) * .7, b = len();
        const w = fine ? 5 : 4; v(x0 + nx * s * .3, y0 + y * s * .3, z0 + nz * s * .3, c);
        for (let j = 0; j < w; j++) { const e = j / w * TAU + t, ca = Math.cos(e) * s, sa = Math.sin(e) * s; v(x0 + rx * ca + ux * sa, y0 + uy * sa, z0 + rz * ca + uz * sa, c); }
        for (let j = 0; j < w; j++) tri(b, b + 1 + j, b + 1 + (j + 1) % w);
      }
    },
    farTree({ ball, band }) { band([[0, 0, 0], [.2, 4, 0]], .5, .2, 0x57443e); ball(0, 5.4, 0, 3, 2.1, 8, 5, 0xf4bccd); ball(1.5, 4.7, .6, 2, 1.4, 7, 4, 0xf9d2dd); ball(-1.4, 4.9, -.5, 2.1, 1.5, 7, 4, 0xefadc2); },
    solid(X) {
      const { at, v, quad, grid, box, cyl, band, roof, rnd, door, into, tri, big, curves, pal, col, KX, KR, KZ } = X;
      const pick = (a) => a[rnd() * a.length | 0];
      const ball = (x, y, z, w, h, n, m, c, d) => grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI; return [x + Math.cos(b) * Math.cos(a) * w, y + Math.sin(b) * h, z - Math.cos(b) * Math.sin(a) * (d || w)]; }, n, m, c);
      const rock = (x, y, z, w, h, d, c) => { const j = [rnd() * 6, rnd() * 6, rnd() * 6]; grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI, k = 1 + .17 * Math.sin(a * 2 + j[0]) * Math.cos(b) + .1 * Math.sin(a * 3 + j[1] + b * 2) * Math.cos(b) + .07 * Math.sin(a * 5 + b * 4 + j[2]) * Math.cos(b); return [x + Math.cos(b) * Math.cos(a) * w * k, y + Math.sin(b) * h * k, z - Math.cos(b) * Math.sin(a) * d * k]; }, 18, 10, c || pick([ST, ST2, ST4])); };
      const pipe = (P, Rr, c, n = 10) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, d = [0, 1, 2].map((k) => (b[k] - a[k]) / l), u = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let x = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const m = Math.hypot(...x); x = x.map((t) => t / m); const y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]; grid((p, t) => { const k = p * TAU, e = t ? b : a, z = t ? Rr[i + 1] : Rr[i]; return [0, 1, 2].map((j) => e[j] + (x[j] * Math.cos(k) + y[j] * Math.sin(k)) * z); }, n, 1, c); } };
      this.tools = { rock, pipe, ball };
      const TILE = 0x43494f, RIB = 0x2c3136;
      curves({ eave: [[.66, 0], [.88, .36]], slope: [[.4, .2], [.7, .54]] });

      /* ───── 석축: 돌을 하나씩 쌓는다. 위로 갈수록 가팔라지는 부채꼴 곡선 ───── */
      at(0, 0, -6); const BH = 7, W0 = 22, D0 = 19, IN = 4.4, inset = (h) => IN * (1 - Math.pow(1 - h, 1.9));
      const sides = [[W0, D0, 0], [W0, D0, 2], [D0, W0, 1], [D0, W0, 3]];
      for (const [L, off, k] of sides) {
        const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k], P = (u, h, out) => { const i = inset(h), a = u * (L - i), o = off - i + out; return [a * c + o * s, h * BH, -a * s + o * c]; };
        grid((u, t) => P(u * 2 - 1, t, -.12), 2, 10, STD);
        let h0 = 0; const rows = 8; for (let r = 0; r < rows; r++) {
          const h1 = r === rows - 1 ? 1 : (r + 1) / rows + (rnd() - .5) * .02; let u0 = -1;
          while (u0 < 1) {
            const edge = u0 === -1 || u0 > .86, w = (edge ? (r % 2 ? 2.9 : 1.7) : 1.2 + rnd() * 1.5) / L; let u1 = u0 + w; if (u1 > .95) u1 = 1;
            const g = .035 / L * 2, gh = .012, j = () => (rnd() - .5) * .012, a = P(u0 + g, h0 + gh + j(), 0), b = P(u1 - g, h0 + gh + j(), 0), d = P(u1 - g, h1 - gh, 0), e = P(u0 + g, h1 - gh, 0), q = .15 + rnd() * .14, i1 = Math.min(.16 / L * 1.6, (u1 - u0) * .25), i2 = .022;
            const A = P(u0 + i1, h0 + i2, q), B2 = P(u1 - i1, h0 + i2, q), D = P(u1 - i1, h1 - i2, q), E2 = P(u0 + i1, h1 - i2, q), cc = col(pick([ST, ST2, ST3, ST4, ST, ST3]));
            quad(A, B2, D, E2, cc); quad(a, b, B2, A, cc); quad(b, d, D, B2, cc); quad(d, e, E2, D, cc); quad(e, a, A, E2, cc); u0 = u1;
          } h0 = h1;
        }
      }
      box(0, BH - .1, 0, (W0 - IN) * 2 + .5, .3, (D0 - IN) * 2 + .5, ST3);
      /* 흙담과 돌계단 */
      const top = BH + .2;
      { const n = 18, z0 = 20.6, dz = .62; for (let i = 0; i < n; i++) box(0, 0, z0 + 4.4 - (i + .5) * dz, 8.2, top * (i + 1) / n, dz + .02, i % 2 ? ST3 : ST); for (const e of [-1, 1]) { band([[e * 4.5, .7, z0 + 4.7], [e * 4.5, top + .7, z0 + 4.4 - n * dz]], .8, .5, ST3); for (let i = 0; i < 9; i++) { const t = i / 9; box(e * 4.5, 0, z0 + 4.4 - (i + .5) * n * dz / 9, .78, top * (t + .11) + .55, n * dz / 9, pick([ST, ST2, ST3])); } } }
      const parapet = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), r = Math.atan2(-(z1 - z0), x1 - x0); at((x0 + x1) / 2, top, -6 + (z0 + z1) / 2, r); box(0, 0, 0, l, 1.5, .5, PLA); box(0, 0, 0, l + .02, .5, .56, CED); for (let i = 0; i < l / 2.2 - 1; i++) box(-l / 2 + 1.5 + i * 2.2, .75, .26, .34, .42, .06, INK); for (const e of [1, -1]) quad([-l / 2, 2, 0], [l / 2, 2, 0], [l / 2, 1.42, e * .75], [-l / 2, 1.42, e * .75], col(TILE)); band([[-l / 2, 1.95, 0], [l / 2, 1.95, 0]], .3, .24, RIB); for (let i = 0; i <= l / .5; i++) for (const e of [1, -1]) band([[-l / 2 + i * .5, 1.98, 0], [-l / 2 + i * .5, 1.42, e * .75]], .14, .1, RIB); at(0, 0, -6); };
      const pw = W0 - IN - .3, pd = D0 - IN - .3; parapet(-pw, pd, -4.9, pd); parapet(4.9, pd, pw, pd); parapet(pw, pd, pw, -pd); parapet(-pw, -pd, -pw, pd);

      /* ───── 천수각 ───── */
      const win = (x, y, z, w, h, r) => { const c = Math.cos(r), s = Math.sin(r), pt = (a, o) => [x + a * c, z - a * s, o]; const put = (a, yy, ww, hh, dd, o, k) => { const px = x + a * c + o * s, pz = z - a * s + o * c; if (Math.abs(c) > .5) box(px, yy, pz, ww, hh, dd, k); else box(px, yy, pz, dd, hh, ww, k); };
        put(0, y - .14, w + .34, h + .28, .1, .04, CED); into(door, () => { const g = .1, A = (a, b) => [x + a * c + g * s, b, z - a * s + g * c]; quad(A(-w / 2, y), A(w / 2, y), A(w / 2, y + h), A(-w / 2, y + h), col(0x54483a)); }); const n = Math.max(3, Math.round(w / .3)); for (let i = 0; i <= n; i++) put(-w / 2 + w * i / n, y, .12, h, .12, .15, PLA2); };
      const tier = (hw, hd, y, h, nx, nz, skirt) => {
        box(0, y, 0, hw * 2, h, hd * 2, PLA);
        if (skirt) { box(0, y, 0, hw * 2 + .16, skirt, hd * 2 + .16, CED); for (const e of [1, -1]) { for (let x = -hw; x <= hw + .01; x += .72) box(x, y, e * (hd + .1), .1, skirt, .08, CED2); for (let z = -hd; z <= hd + .01; z += .72) box(e * (hw + .1), y, z, .08, skirt, .1, CED2); box(0, y + skirt, e * (hd + .1), hw * 2 + .4, .12, .16, CED2); box(e * (hw + .1), y + skirt, 0, .16, .12, hd * 2 + .4, CED2); } }
        const wy = y + (skirt || 0) + (h - (skirt || 0)) * .24, wh = (h - (skirt || 0)) * .5;
        for (const e of [0, 2]) for (let i = 0; i < nx; i++) win(-hw + (i + .5) * 2 * hw / nx, wy, e ? -hd : hd, 1.5, wh, e * Math.PI / 2);
        for (const e of [1, 3]) for (let i = 0; i < nz; i++) win(e === 1 ? hw : -hw, wy, -hd + (i + .5) * 2 * hd / nz, 1.5, wh, e * Math.PI / 2);
        for (const e of [1, -1]) { box(0, y + h - .22, e * hd, hw * 2 + .3, .22, .3, PLA2); box(e * hw, y + h - .22, 0, .3, .22, hd * 2 + .3, PLA2); }
      };
      /* 박공: chi 치도리하후(세모), kara 가라하후(물결) */
      const gable = (x, y, zf, zb, hw, h, kara) => {
        const f = (u) => kara ? h * (.5 + .5 * Math.cos(Math.PI * Math.min(1, u))) - .0 : h * Math.pow(1 - u, 1.22), n = 14, d = Math.sign(zf - zb);
        for (const s of [1, -1]) {
          grid((t, k) => [x + s * k * hw, y + f(k), zf + (zb - zf) * t], 1, n, TILE);
          grid((t, k) => [x + s * k * hw, y + f(k) - .34, zf + (zb - zf) * t], 1, n, PLA2);
          for (let j = 0; j <= Math.abs(zf - zb) / .5; j++) band(Array.from({ length: 9 }, (_, i) => [x + s * i / 8 * hw, y + f(i / 8) + .02, zf - d * (.2 + j * .5)]), .2, .14, RIB);
          band(Array.from({ length: 13 }, (_, i) => [x + s * i / 12 * hw, y + f(i / 12) + .06, zf]), .5, .24, PLA);           /* 흰 마루 */
          grid((t, k) => [x + s * k * hw, y + f(k) - .06 - t * (.62 - .2 * k), zf + d * .06], 1, 14, PLA);                      /* 박공널 */
          grid((t, k) => [x + s * k * hw, y + f(k) - .68 + .2 * k - t * .09, zf + d * .07], 1, 14, INK);
        }
        grid((u, t) => { const a = (u * 2 - 1); return [x + a * hw * .94, y - .3 + (f(Math.abs(a)) - .1) * t + .1, zf - d * .5]; }, 24, 3, PLA);
        if (!kara) { for (let i = -3; i <= 3; i++) { const a = i / 5; if (f(Math.abs(a)) > 1.1) box(x + a * hw, y - .1, zf - d * .42, .12, f(Math.abs(a)) - 1, .1, CED2); } box(x, y + h * .28, zf - d * .4, hw * .95, .16, .12, CED2); }
        const g = zf + d * .16; ball(x, y + h - .78, g, .3, .3, 12, 8, GOLD, .1); ball(x - .26, y + h - 1.02, g, .2, .2, 10, 6, GOLD, .08); ball(x + .26, y + h - 1.02, g, .2, .2, 10, 6, GOLD, .08); ball(x, y + h - 1.26, g, .16, .22, 10, 6, GOLD, .08);
        band([[x, y + h + .1, zf + d * .15], [x, y + h + .1, zb]], .55, .5, PLA); ball(x, y + h + .42, zf + d * .12, .36, .42, 10, 7, SLATE, .22);
      };
      pal({ TILE, RIB, LIME: PLA, GRN: PLA2, DGRN: PLA });
      const y1 = top; box(0, y1, 0, 27.6, .5, 21, ST2);
      tier(13, 9.8, y1 + .5, 3.9, 6, 4, 1.5); roof({ y: 11.6, A: 16.3, B: 13.1, A1: 10.6, B1: 7.6, H: 2.8, lift: 1, bow: .5, wall: [13, 9.8], wy: 11.5, plain: 1 });
      tier(10.6, 7.6, 14.1, 3, 5, 3, 1.05); roof({ y: 16.9, A: 13.6, B: 10.6, A1: 8, B1: 5.2, H: 2.6, lift: .95, bow: .45, wall: [10.6, 7.6], wy: 16.9, plain: 1 });
      tier(8, 5.2, 19.2, 2.7, 4, 3, .9); roof({ y: 21.7, A: 10.7, B: 7.9, A1: 5.9, B1: 3.5, H: 2.2, lift: .9, bow: .4, wall: [8, 5.2], wy: 21.7, plain: 1 });
      tier(5.9, 3.5, 23.6, 2.9, 3, 2, 0);
      { const y = 23.75, a = 6.9, b = 4.5; box(0, y - .1, 0, a * 2, .2, b * 2, CED2); for (const e of [1, -1]) { band([[-a - .3, y + .95, e * b], [a + .3, y + .95, e * b]], .16, .12, VER); band([[-a, y + .55, e * b], [a, y + .55, e * b]], .1, .08, VER); band([[e * a, y + .95, -b - .3], [e * a, y + .95, b + .3]], .16, .12, VER); for (let x = -a; x <= a + .1; x += a / 5) { box(x, y, e * b, .15, 1.05, .15, VER); ball(x, y + 1.15, e * b, .1, .13, 7, 5, GOLD); } } }
      roof({ y: 26.4, A: 8.9, B: 6.5, A1: 5.3, H: 4.5, g: .5, lift: 1, bow: .45, wall: [5.9, 3.5], wy: 26.4, plain: 1 });
      for (const e of [1, -1]) { gable(-7, 12.2, e * 12.5, e * 7.5, 3.9, 2.9); gable(7, 12.2, e * 12.5, e * 7.5, 3.9, 2.9); gable(0, 17.4, e * 10.1, e * 5, 5, 3.6); gable(0, 22.2, e * 7.5, e * 3.4, 3.1, 1.5, true); }
      /* 용마루 금 샤치호코 */
      for (const s of [1, -1]) { const x = s * 5, y = 31.9; const P = [], Rr = []; for (let i = 0; i <= 12; i++) { const t = i / 12; P.push([x + s * (-.35 + .75 * Math.sin(t * 2.6) - t * .7), y + t * 2.5, 0]); Rr.push(.52 * Math.pow(Math.sin(Math.PI * (.22 + t * .7)), 1.1) + .05); } pipe(P, Rr, GOLD, 12); const e = P[12]; for (const a of [-.7, 0, .7]) ball(e[0] + a * .5, e[1] + .32 - Math.abs(a) * .12, 0, .2, .5, 8, 6, GOLD, .1); for (const b of [1, -1]) ball(x - s * .1, y + 1, b * .5, .34, .2, 8, 5, GOLD, .22); }
      /* 성문 */
      { const z = 9.8; box(0, y1 + .5, z + .1, 6, 3.6, .6, CED); for (const e of [-1, 1]) { box(e * 1.28, y1 + .5, z + .42, 2.4, 3, .2, CED2); for (let i = 0; i < 4; i++) { box(e * 1.28, y1 + .8 + i * .72, z + .55, 2.4, .13, .06, INK); for (let j = -2; j <= 2; j++) ball(e * 1.28 + j * .48, y1 + .86 + i * .72, z + .6, .08, .08, 7, 5, GOLD); } box(e * 3, y1 + .5, z + 1.9, .5, 3.5, .5, CED2); }
        gable(0, y1 + 4.05, z + 3.1, z, 4.3, 1.9, true); }

      /* ───── 오층탑 ───── */
      { at(-36, 0, -52, .3); box(0, 0, 0, 15, 1.4, 15, ST); box(0, 1.4, 0, 14, .3, 14, ST3); let y = 1.7; pal({ LIME: SLATE, GRN: VER, DGRN: VER2 });
        for (let i = 0; i < 5; i++) { const w = 4.7 - i * .5, h = i ? 2.5 : 3.6, A = w + 3.6; box(0, y, 0, w * 2, h, w * 2, PLA); for (const a of [-1, -.34, .34, 1]) for (const e of [1, -1]) { box(a * w, y, e * w, .42, h, .42, VER); box(e * w, y, a * w, .42, h, .42, VER); } for (const e of [1, -1]) { box(0, y + h - .5, e * w, w * 2 + .8, .5, .5, VER); box(e * w, y + h - .5, 0, .5, .5, w * 2 + .8, VER); box(0, y + .1, e * (w + .1), w * .6, h * .72, .2, CED2); if (i) { band([[-w - .9, y + .8, e * (w + .9)], [w + .9, y + .8, e * (w + .9)]], .16, .12, VER); band([[e * (w + .9), y + .8, -w - .9], [e * (w + .9), y + .8, w + .9]], .16, .12, VER); } }
          const up = i < 4 ? 4.7 - (i + 1) * .5 : .4; roof({ y: y + h + .5, A, B: A, A1: up, B1: up, H: i < 4 ? 1.7 : 3.1, lift: 1.1, wall: [w, w], wy: y + h + .3, plain: 1, det: 0 }); y += h + 2.1; }
        y += 1.3; cyl(0, y, 0, .18, 8.4, GOLD, .08, 8); cyl(0, y, 0, .8, .5, SLATE, .5, 12); for (let i = 0; i < 8; i++) cyl(0, y + 1.4 + i * .62, 0, .78 - i * .055, .12, GOLD, .78 - i * .055, 14); ball(0, y + 7.6, 0, .34, .4, 10, 7, GOLD); }

      /* ───── 요리집 두 채 ───── */
      pal({ TILE, RIB, LIME: SLATE, GRN: CED2, DGRN: CED });
      for (const HX of [KX, KR]) {
        at(HX, 0, KZ); big(true, HX); box(0, 0, 0, 18.6, .5, 9.6, ST2); box(0, .48, 0, 18.9, .12, 9.9, ST3);
        for (let i = 0; i < 22; i++) box(0, .6, -4.2 + i * .4, 17.4, .22, .37, i % 3 ? HIN2 : HIN);
        const PX = [-8, -4.8, -1.6, 1.6, 4.8, 8]; for (const x of PX) { box(x, .8, 3.5, .5, 3.9, .5, CED); box(x, .6, 3.5, .7, .24, .7, ST3); box(x, .8, -3.5, .5, 3.9, .5, CED); } for (const e of [-1, 1]) box(e * 8, .8, 0, .5, 3.9, .5, CED);
        box(0, 4.35, 3.5, 17, .42, .5, CED2); box(0, 4.35, -3.5, 17, .42, .5, CED2); for (const e of [-1, 1]) box(e * 8, 4.35, 0, .5, .42, 7.4, CED2); box(0, 3.72, 3.45, 16.4, .14, .3, CED2);
        /* 뒷벽: 불 켜진 장지문 */
        const shoji = (x, y, z, w, h, n, m) => { into(door, () => quad([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col(0xf6e6c4))); for (let i = 0; i <= n; i++) box(x - w / 2 + w * i / n, y, z + .05, i % n ? .05 : .16, h, .08, CED2); for (let j = 0; j <= m; j++) box(x, y + (h - .06) * j / m, z + .05, w, j % m ? .035 : .1, .08, CED2); };
        box(0, .8, -3.4, 16, 3.6, .2, PLA2); for (let i = 0; i < 5; i++) shoji((PX[i] + PX[i + 1]) / 2, 1.7, -3.2, 2.6, 2.5, 4, 5);
        for (const e of [-1, 1]) { box(e * 7.9, .8, 0, .2, 3.6, 7, PLA2); box(e * 7.95, .8, 0, .24, 1.2, 7, CED); }
        /* 양 끝 칸: 세로 살창 */
        for (const e of [-1, 1]) { const x = e * 6.4; box(x, .8, 3.4, 2.7, .75, .3, CED2); shoji(x, 1.55, 3.3, 2.7, 2.2, 1, 1); for (let i = 0; i < 12; i++) box(x - 1.27 + i * .231, 1.5, 3.55, .1, 2.25, .12, CED); box(x, 2.6, 3.58, 2.7, .1, .1, CED); }
        /* 초밥 카운터와 의자, 술병 선반 */
        box(0, .8, .7, 9.2, 1.05, 1, CED2); for (let i = 0; i < 24; i++) box(-4.5 + i * .39, .85, 1.22, .3, .95, .05, i % 2 ? HIN2 : HIN); box(0, 1.85, .85, 9.6, .14, 1.5, HIN); box(0, 1.99, .45, 8.6, .05, .6, INK);
        for (let i = 0; i < 18; i++) { const x = -4 + i * .47, c = [0xf2814e, 0xc22b2b, 0xf6c64a, 0xf5ebe0, 0xf09a78][i % 5]; ball(x, 2.09, .45, .16, .07, 8, 5, 0xfaf7ee, .26); ball(x, 2.16, .45, .18, .06, 8, 5, c, .3); }
        for (let i = 0; i < 5; i++) { const x = -3.8 + i * 1.9; cyl(x, .8, 2.25, .36, .08, CED, .36, 14); cyl(x, .88, 2.25, .09, .6, CED, .09, 8); cyl(x, 1.44, 2.25, .4, .13, VER2, .4, 16); }
        for (const y of [2.5, 3.3]) { box(0, y, -2.85, 9, .08, .5, HIN2); for (let i = 0; i < 17; i++) { const x = -4.1 + i * .51, c = pick([0x24452f, 0x3b2a20, 0xe8e6dc, 0x1f3550, 0x5b2a1c]); cyl(x, y + .08, -2.85, .13, .34, c, .13, 9); cyl(x, y + .42, -2.85, .13, .12, c, .05, 9); cyl(x, y + .54, -2.85, .05, .1, c, .05, 7); } }
        roof({ y: 4.8, A: 9.9, B: 5.5, A1: 7.2, H: 3.5, g: .5, lift: .55, bow: .3, wall: [8, 3.5], wy: 4.9, plain: 1 });
        for (const e of [-1, 1]) { ball(e * 7.35, 8.95, 0, .3, .42, 14, 9, SLATE, .5); ball(e * 7.6, 9, 0, .16, .3, 10, 7, SLATE, .34); ball(e * 7.35, 9.32, 0, .16, .13, 8, 6, SLATE, .16); }
        big(false);
        /* 술통 더미 받침 */
        const s = Math.sign(HX); at(s * 30.6, 0, 33); box(0, 0, 0, 5.6, .4, 5.4, CED2); for (let i = 0; i < 6; i++) box(0, .4, -2.3 + i * .92, 5.6, .12, .8, HIN2);
      }

      /* ───── 길, 도리이, 석등, 다리 ───── */
      at(0, 0, 0); let z = 25; while (z < 51.5) { const d = 1.1 + rnd() * .5; let x = -2.5; while (x < 2.45) { let w = 1 + rnd() * 1.1; if (x + w > 2.1) w = 2.5 - x; box(x + w / 2, .02, z + d / 2, w - .09, .15 + rnd() * .05, d - .09, pick([ST, ST2, ST3, ST3])); x += w; } z += d; }
      for (const e of [-1, 1]) for (let zz = 25; zz < 51; zz += 1.05) rock(e * (2.95 + rnd() * .12), .1, zz, .42 + rnd() * .12, .26, .5, pick([ST, ST2, ST4]));
      const torii = (x, z, s) => { at(x, 0, z); const K = (a) => a * s, H = K(8.6), g = K(4.3);
        for (const e of [-1, 1]) { pipe([[e * (g + K(.32)), 0, 0], [e * g, H, 0]], [K(.52), K(.46)], VER, 20); cyl(e * (g + K(.32)), 0, 0, K(.66), K(1.1), INK, K(.6), 20); cyl(e * (g + K(.34)), 0, 0, K(.95), K(.32), ST3, K(.85), 20); cyl(e * g, H - K(.18), 0, K(.62), K(.2), INK, K(.62), 20); for (const f of [-1, 1]) { pipe([[e * (g + K(.3)), 0, f * K(1.5)], [e * (g + K(.24)), K(3.1), f * K(1.36)]], [K(.3), K(.27)], VER, 14); cyl(e * (g + K(.3)), 0, f * K(1.5), K(.4), K(.7), INK, K(.36), 14); box(e * (g + K(.24)), K(3.1), f * K(1.36), K(.8), K(.16), K(.8), INK); } box(e * (g + K(.24)), K(2.3), 0, K(.26), K(.4), K(3.6), VER); box(e * (g + K(.28)), K(1.2), 0, K(.26), K(.4), K(3.6), VER); }
        box(0, H - K(2.1), 0, (g + K(1.3)) * 2, K(.62), K(.44), VER); for (const e of [-1, 1]) box(e * (g + K(.62)), H - K(2.05), K(.05), K(.2), K(.72), K(.6), INK);
        const cur = (y, L, up) => Array.from({ length: 17 }, (_, i) => { const t = i / 8 - 1; return [t * L, y + up * Math.pow(Math.abs(t), 2.6), 0]; });
        band(cur(H + K(.1), g + K(1.75), K(.5)), K(.86), K(.55), VER); band(cur(H + K(.68), g + K(2.1), K(.62)), K(1.1), K(.4), VER); band(cur(H + K(1.1), g + K(2.25), K(.66)), K(1.4), K(.2), INK);
        box(0, H - K(1.5), 0, K(1.5), K(1.7), K(.3), INK);
        /* 금줄 */
        const R0 = Array.from({ length: 25 }, (_, i) => { const t = i / 12 - 1; return [t * (g - K(.3)), H - K(2.5) - K(.85) * (1 - t * t), K(.42)]; }); for (let w = 0; w < 3; w++) pipe(R0.map((p, i) => { const a = i * 1.15 + w * 2.094; return [p[0], p[1] + Math.cos(a) * K(.13), p[2] + Math.sin(a) * K(.13)]; }), R0.map((_, i) => K(.17) * (1 - .45 * Math.abs(i / 12 - 1))), STRAW, 7);
        for (const t of [-.62, -.21, .21, .62]) { const px = t * (g - K(.3)), py = H - K(2.65) - K(.85) * (1 - t * t), n = col(0xfdfbf4); for (let i = 0; i < 4; i++) { const o = (i % 2 ? .2 : -.06) + i * .07, w = K(.34), h = K(.36); quad([px + K(o) - w / 2, py - (i + 1) * h, K(.5)], [px + K(o) + w / 2, py - (i + 1) * h, K(.5)], [px + K(o) + w / 2, py - i * h, K(.5)], [px + K(o) - w / 2, py - i * h, K(.5)], n); } }
      }; torii(0, 44.8, .92);
      const lantern = (x, z, s) => { at(x, 0, z); const p = (r1, y, h, r2, c, n = 6) => cyl(0, y * s, 0, r1 * s, h * s, c, r2 * s, n); p(.95, 0, .3, .9, ST2); p(.72, .3, .22, .5, ST3); p(.3, .5, 1.75, .27, ST, 14); p(.38, 1.3, .14, .38, ST3, 14); p(.36, 2.2, .3, .78, ST3); p(.8, 2.5, .16, .8, ST); p(.46, 2.66, .72, .46, ST2); into(door, () => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + TAU / 12, r = .42 * s, c = Math.cos(a), k = Math.sin(a), w = .17 * s, y = 2.76 * s, h = .5 * s; quad([c * r - k * w, y, k * r + c * w], [c * r + k * w, y, k * r - c * w], [c * r + k * w, y + h, k * r - c * w], [c * r - k * w, y + h, k * r + c * w], col(0xffe2a8)); } });
        grid((u, t) => { const a = u * TAU, c = Math.pow(Math.abs(Math.cos(a * 3)), 3), r = (1.18 + .12 * c) * (1 - t) + .12; return [Math.cos(a) * r * s, (3.36 + .5 * Math.pow(t, 1.4) + .2 * c * Math.pow(1 - t, 3)) * s, -Math.sin(a) * r * s]; }, 36, 6, ST2); p(1.25, 3.3, .1, 1.3, ST2, 36); p(.14, 3.82, .16, .24, ST3, 10); ball(0, 4.2 * s, 0, .22 * s, .28 * s, 10, 7, ST); ball(0, .35 * s, .3 * s, .7 * s, .16 * s, 10, 5, MOSS); };
      this.lanternAt = []; for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) { lantern(e * 4.05, zz, .82); this.lanternAt.push([e * 4.05, 2.4, zz]); } lantern(-20.4, 46.6, 1.15); lantern(25.6, 48.6, 1.15);
      { at(0, 0, 0); const Z0 = 51.4, Z1 = 62.4, HW = 2.9, tp = (t) => .25 + Math.sin(t * Math.PI) * 1.9, n = 34;
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, zz = Z0 + (Z1 - Z0) * t, a = Math.atan2(tp(t + .02) - tp(t - .02), .04 * (Z1 - Z0)), h = (Z1 - Z0) / n * .5 / Math.cos(a) * .96, c = col(i % 3 ? HIN2 : HIN), dy = Math.sin(a) * h, dz = Math.cos(a) * h, y = tp(t); quad([-HW, y - dy, zz - dz], [-HW, y + dy, zz + dz], [HW, y + dy, zz + dz], [HW, y - dy, zz - dz], c); quad([-HW, y + dy - .14, zz + dz], [HW, y + dy - .14, zz + dz], [HW, y + dy, zz + dz], [-HW, y + dy, zz + dz], c); }
        for (const e of [-1, 1]) { const cv = (h) => Array.from({ length: 25 }, (_, i) => [e * HW, tp(i / 24) + h, Z0 + (Z1 - Z0) * i / 24]); band(cv(-.45), .4, .5, VER); band(cv(1.3), .3, .2, VER); band(cv(.85), .16, .14, VER); band(cv(.45), .16, .14, VER); for (let i = 0; i <= 8; i++) { const t = i / 8, y = tp(t), zz = Z0 + (Z1 - Z0) * t, m = i % 4 === 0; box(e * HW, y - .3, zz, m ? .42 : .24, m ? 2.1 : 1.6, m ? .42 : .24, VER); if (m) { cyl(e * HW, y + 1.8, zz, .28, .12, INK, .28, 12); ball(e * HW, y + 2.08, zz, .23, .22, 12, 7, GOLD); ball(e * HW, y + 2.34, zz, .07, .14, 8, 5, GOLD); } } }
        for (const zz of [54, 59.6]) for (const e of [-1, 1]) cyl(e * 2.3, -.6, zz, .3, 1.7, VER2, .28, 12); }

      /* 다리 앞: 디딤돌 길, 석등, 둥근 철쭉 */
      { at(0, 0, 0); let zz = 63; while (zz < 150) { const d = 1.5 + rnd() * .5; let x = -2.6; while (x < 2.5) { let w = 1.3 + rnd() * 1.2; if (x + w > 2.1) w = 2.6 - x; box(x + w / 2, -.12, zz + d / 2, w - .12, .2 + rnd() * .05, d - .12, pick([ST, ST2, ST3, ST3])); x += w; } zz += d; }
        for (const e of [-1, 1]) { for (const q of [84, 104]) lantern(e * 5.6, q, .9); at(0, 0, 0); for (const [x, q, w] of [[9.6, 67.6, 1.5], [12.4, 68.6, 1.1], [16.5, 72, 1.7], [9.4, 80, 1.6], [13.2, 82, 2.1], [17.5, 86, 1.5], [9.2, 96, 1.8], [14, 100, 2.3], [10, 114, 2], [16, 119, 2.4]]) { const X = e * (x + rnd() * .8), Z = q + rnd() * 1.5; ball(X, w * .3, Z, w, w * .72, 18, 10, pick([0x55793f, 0x4c6832])); const cs = [0xf48fb0, 0xffd0de, 0xe85f8c, 0xffffff]; for (let i = 0; i < 230; i++) { const a = rnd() * TAU, y = rnd() * .98, k = Math.sqrt(1 - y * y), cx = X + Math.cos(a) * k * w, cy = w * .3 + y * w * .72, cz = Z + Math.sin(a) * k * w, c = col(rnd() < .18 ? 0x7fae4a : cs[rnd() * 4 | 0]), u = .055 + rnd() * .045; quad([cx - u, cy, cz + u], [cx + u, cy - u * .3, cz + u], [cx + u, cy + u, cz - u], [cx - u, cy + u * 1.2, cz - u * .4], c); } } } }

      /* ───── 시시오도시 정원 (왼쪽 앞) ───── */
      const SX = -12.2, SZ = 45.8; this.shishi = [SX, SZ]; at(SX, 0, SZ);
      for (let i = 0; i < 21; i++) { const a = i / 21 * TAU + rnd() * .1, w = .62 + rnd() * .42; rock(Math.cos(a) * 5.1, .22, Math.sin(a) * 2.75, w, .42 + rnd() * .3, w * .85); }
      ball(-4.6, .0, -2.6, 2.5, 1.0, 18, 8, MOSS); ball(4.4, 0, -2.7, 2.2, .8, 18, 8, MOSS2); ball(5.7, 0, .6, 1.5, .55, 14, 7, MOSS); ball(-6, 0, .3, 1.4, .5, 14, 7, MOSS2);
      rock(-4.9, 1, -2.5, 1.15, 1.6, .95, ST2); rock(4.6, .8, -2.9, 1.4, 1.2, 1.1, ST); rock(6, .5, -2, .8, .8, .7, ST4);
      /* 돌 물확 */
      grid((u, t) => { const a = u * TAU, r = [1.05, 1.32, 1.4, 1.36, 1.02, .9][Math.round(t * 5)], y = [.0, .3, .9, 1.35, 1.42, 1.08][Math.round(t * 5)], w = 1 + .05 * Math.sin(a * 3 + 1) + .03 * Math.sin(a * 5); return [-1.15 + Math.cos(a) * r * w, y, .2 - Math.sin(a) * r * w]; }, 30, 5, ST2);
      /* 때림돌 */ rock(3.25, .45, .15, .95, .82, .85, ST4);
      const cane = (P, r, c, step) => { pipe(P, P.map(() => r), c, 18); const a = P[0], b = P[P.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.floor(l / step); for (let i = 0; i <= n; i++) { const t = (i + .35) / (n + .7), q = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t), d = [0, 1, 2].map((k) => (b[k] - a[k]) / l * .05); pipe([q.map((x, k) => x - d[k]), q.map((x, k) => x + d[k])], [r * 1.13, r * 1.13], BAMY, 18); } };
      this.cane = cane;
      cane([[-3.5, 0, -.5], [-3.5, 6, -.5]], .33, BAM, 1.35); cyl(-3.5, 6, -.5, .3, .01, 0xe8dcae, 0, 16); cane([[-4.1, 5.35, -.6], [-1.12, 4.72, .15]], .21, BAM, 1.1);
      for (const e of [-1, 1]) cane([[1.05, 0, .15 + e * .62], [1.05, 3.5, .15 + e * .62]], .2, BAM2, 1.1); pipe([[1.05, 2.62, -.75], [1.05, 2.62, 1.05]], [.09, .09], CED, 10);
      pipe([[-3.85, 5.05, -.8], [-3.15, 5.35, -.2]], [.05, .05], 0x2b2622, 6); for (let i = 0; i < 4; i++) { grid((u, t) => { const a = u * TAU; return [-3.5 + Math.cos(a) * .39, 5.06 + i * .09 + t * .08, -.5 - Math.sin(a) * .39]; }, 14, 1, 0x2b2622); }
      /* 대나무 국자 */ pipe([[-2.2, 1.55, 1], [.55, 1.6, .85]], [.05, .05], BAMY, 7); cyl(.6, 1.42, .84, .24, .34, BAMY, .27, 14);

      /* ───── 오른쪽 앞: 초밥 배 ───── */
      const BX = 13.6, BZ = 46.4; this.boat = [BX, BZ]; at(BX, 0, BZ, -.06);
      for (const e of [-1, 1]) { box(e * 3.9, 0, 0, .5, 1, 3.2, CED); box(e * 3.9, .2, 0, .5, .3, 3.6, CED2); } box(0, 1, 0, 11.4, .28, 3.9, CED2); box(0, 1.28, 0, 11.6, .1, 4.1, HIN);
      const hull = (u, w, o) => { const t = u * 2 - 1, half = 1.6 * Math.pow(1 - Math.pow(Math.abs(t), 2.6), .6) + .05, y0 = 1.45 + .55 * Math.pow(Math.abs(t), 3), y1b = 2.65 + (t > 0 ? 1.5 : .8) * Math.pow(Math.abs(t), 2.6); return [t * (5 + .45 * w), y0 + (y1b - y0) * w, o * half * (.62 + .38 * Math.pow(w, .7))]; };
      for (const e of [-1, 1]) { grid((u, w) => hull(u, w, e), 40, 6, HIN); grid((u, w) => { const p = hull(u, w, e * .93); return [p[0] * .985, p[1] + .02, p[2]]; }, 40, 6, HIN2); band(Array.from({ length: 41 }, (_, i) => hull(i / 40, 1, e)), .22, .1, CED2); band(Array.from({ length: 41 }, (_, i) => { const p = hull(i / 40, .55, e * 1.02); return p; }), .06, .07, VER2); }
      grid((u, w) => { const a = hull(u, 0, 1), b = hull(u, 0, -1); return [a[0], a[1], a[2] + (b[2] - a[2]) * w]; }, 40, 2, HIN2); { const D = (u) => { const p = hull(u, .86, 1); return p; }; for (let i = 0; i < 26; i++) { const u = .09 + i * .0325, p = D(u); box(p[0], 2.62, 0, .3, .12, p[2] * 1.78, i % 3 ? HIN : HIN2); } }
      box(5.15, 3.7, 0, .16, 1.1, .22, CED2); box(-4.95, 2.8, 0, .16, 1, .22, CED2);
      const superE = (cx, cy, cz, a, h, b, r, c, bend = 0, tone) => { const cr = Math.cos(r), sr = Math.sin(r), pw = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e); grid((u, t) => { const A = u * TAU, B = (t - .5) * Math.PI, x = pw(Math.cos(B), .55) * pw(Math.cos(A), .6) * a, zz = pw(Math.cos(B), .55) * pw(Math.sin(A), .6) * b, y = pw(Math.sin(B), .75) * h - bend * zz * zz; return [cx + x * cr + zz * sr, cy + y, cz - x * sr + zz * cr]; }, 22, 12, c); };
      const nigiri = (x, z, y, r, c, stripe, nori) => { superE(x, y + .26, z, .3, .26, .66, r, 0xfbf8ef); superE(x, y + .56, z, .37, .13, .84, r, c, .2); const cr = Math.cos(r), sr = Math.sin(r); if (stripe) for (let i = -2; i <= 2; i++) { const zz = i * .28; pipe(Array.from({ length: 7 }, (_, j) => { const a = (j / 6 - .5) * 1.9, px = Math.sin(a) * .35, pz = zz + (j / 6 - .5) * .22; return [x + px * cr + pz * sr, y + .56 + .125 * Math.cos(a) * 1.02 - .2 * pz * pz + .012, z - px * sr + pz * cr]; }), Array(7).fill(.026), stripe, 5); } if (nori) pipe(Array.from({ length: 13 }, (_, j) => { const a = j / 12 * TAU; return [x + Math.sin(a) * .4 * cr, y + .36 + Math.cos(a) * .36, z - Math.sin(a) * .4 * sr]; }), Array(13).fill(.085), 0x1c2a20, 6); };
      const y0 = 2.74, kinds = [[0xf47a3c, 0xffd9bd], [0xbf2230, 0xd9606a], [0xf7c23c, 0, 1], [0xf58f6c, 0xfff0e6], [0xf6efe6, 0xf0c4c4], [0xf47a3c, 0xffd9bd], [0xbf2230, 0xd9606a]];
      for (let i = 0; i < 7; i++) nigiri(-3.1 + i * .98, .52, y0, .25, ...kinds[i]);
      const maki = (x, y, z, c) => { cyl(x, y, z, .42, .5, 0x1c2a20, .42, 22); cyl(x, y + .5, z, .4, .012, 0xfbf8ef, .4, 22); cyl(x, y + .512, z, .19, .012, c, .19, 14); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .23 + rnd() * .13; ball(x + Math.cos(a) * r, y + .51, z + Math.sin(a) * r, .045, .03, 5, 4, 0xffffff); } };
      for (let i = 0; i < 6; i++) maki(-3.05 + i * .93, y0, -.72, [0xf47a3c, 0x7fae4a, 0xbf2230][i % 3]); for (let i = 0; i < 5; i++) maki(-2.6 + i * .93, y0 + .5, -.76, [0x7fae4a, 0xf7c23c, 0xf47a3c][i % 3]);
      /* 연어알 군함, 와사비, 생강, 조릿대 잎 */
      const gunkan = (x, z) => { grid((u, t) => { const a = u * TAU; return [x + Math.cos(a) * .36, y0 + t * .62, z - Math.sin(a) * .58]; }, 22, 1, 0x1c2a20); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = Math.sqrt(i / 34); ball(x + Math.cos(a) * r * .32, y0 + .62 + (1 - r) * .14, z + Math.sin(a) * r * .5, .1, .1, 7, 5, 0xf2561e); } }; gunkan(3.75, .35); gunkan(3.55, -.75);
      ball(-3.95, y0 + .16, .1, .3, .26, 12, 8, 0x9cc05a); for (let i = 0; i < 6; i++) ball(-3.9 + rnd() * .3, y0 + .1 + rnd() * .15, -.55 + rnd() * .3, .22, .06, 9, 5, 0xf7b9b4);
      for (const [x, z, r] of [[4.4, .1, .5], [4.3, -.3, -.3], [-4.3, .3, 2.7]]) grid((u, t) => { const l = 1.5, w = .24 * Math.sin(Math.PI * Math.min(1, t * .9 + .08)), a = (u - .5) * 2 * w, k = t * l; return [x + Math.cos(r) * k * .4 - Math.sin(r) * a, y0 + .1 + k * .75, z + Math.sin(r) * k * .4 + Math.cos(r) * a]; }, 4, 8, 0x3f8a3a);

      /* 붉은 양산과 평상 */
      at(25.4, 0, 43.6, -.2); box(0, .9, 0, 5.6, .2, 2.3, 0xb5202a); for (const e of [-1, 1]) { quad([-2.8, .3, e * 1.16], [2.8, .3, e * 1.16], [2.8, 1.1, e * 1.16], [-2.8, 1.1, e * 1.16], col(0xb5202a)); for (const f of [-1, 1]) box(f * 2.4, 0, e * .9, .24, .9, .24, CED); }
      cyl(1.9, 0, -1.6, .55, .5, ST2, .5, 14); pipe([[1.9, 0, -1.6], [1.9, 5.6, -1.6]], [.1, .09], BAMY, 9); { const n = 32; grid((u, t) => { const a = u * TAU, r = 3.3 * t; return [1.9 + Math.cos(a) * r, 5.6 - 1.05 * t - .16 * t * t + .05 * Math.abs(Math.sin(a * n / 2)) * t, -1.6 - Math.sin(a) * r]; }, 96, 6, 0xc4222a); for (let i = 0; i < n; i++) { const a = i / n * TAU; pipe([[1.9, 5.5, -1.6], [1.9 + Math.cos(a) * 3.3, 4.36, -1.6 - Math.sin(a) * 3.3]], [.025, .025], CED2, 4); } grid((u, t) => { const a = u * TAU, r = 1.9 + t * .16; return [1.9 + Math.cos(a) * r, 5.03 - t * .05 + .03, -1.6 - Math.sin(a) * r]; }, 60, 1, 0xf6efe0); cyl(1.9, 5.55, -1.6, .2, .3, INK, .08, 10); }
      box(-1.2, 1.1, .1, 1.5, .08, .9, INK); for (const e of [-.35, .3]) cyl(-1.2 + e, 1.18, .1, .15, .22, 0x5f7a5a, .19, 14);
      /* 마른 정원의 돌 (오른쪽, 왼쪽 끝) */
      at(0, 0, 0); for (let x = -52; x < 52; x += .82) if (Math.abs(x) > 3.4) rock(x, .06, 50.1 + Math.sin(x * .3) * .12, .46 + rnd() * .14, .2 + rnd() * .1, .3 + rnd() * .1, pick([ST, ST2, ST3, ST4]));
      this.zen = [[31.5, 45.4, 2.4], [-26.5, 45.2, 2.5], [35.5, 41.5, 1.6]]; at(0, 0, 0); for (const [x, z, s] of this.zen) { ball(x, -.05, z, s * .85, .34, 18, 6, MOSS, s * .62); rock(x - s * .15, s * .42, z, s * .42, s * .72, s * .36, ST2); rock(x + s * .45, s * .2, z + s * .12, s * .32, s * .34, s * .28, ST); rock(x - s * .55, s * .14, z + s * .16, s * .24, s * .24, s * .22, ST4); }
      /* 대울타리: 요리집 바깥쪽 */
      for (const e of [-1, 1]) { at(0, 0, 0); for (let i = 0; i < 64; i++) { const x = e * (29 + i * .34), zz = 27.4 - Math.min(1, i / 60) * 3; pipe([[x, 0, zz], [x, 3 + (i % 2) * .1, zz]], [.15, .14], i % 3 ? BAMY : BAM, 7); } for (const y of [.7, 1.7, 2.6]) band([[e * 28.8, y, 27.6], [e * 50.6, y, 24.6]], .14, .16, BAM2); }
    },

    props({ T, S, W: H, geo, scatter, skin, grid, box, cyl, band, ball, rnd, v, col, KX, KR, KZ, tri: TRI }) {
      const lin = (h) => new T.Color(h).convertSRGBToLinear(), tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
      const SER = "'Noto Serif JP','Noto Serif CJK JP','Hiragino Mincho ProN','Nanum Myeongjo','Gowun Batang','Noto Serif KR',serif", self = this;
      /* 마당: 갈퀴로 물결을 낸 흰 모래 */
      { const N = 2048, WX = 104, WZ = 92, cx = 0, cz = 4, h = new Float32Array(N * N), rocks = this.zen.map((a) => [a[0], a[1], a[2]]).concat([[this.shishi[0], this.shishi[1], 5.6], [this.boat[0], this.boat[1], 6]]);
        const img = document.createElement('canvas'); img.width = img.height = N; const g = img.getContext('2d'), d = g.createImageData(N, N), D = d.data;
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const wx = cx + (x / N - .5) * WX, wz = cz + (y / N - .5) * WZ; let ph = wz + Math.sin(wx * .16) * .35, k = 1; for (let i = 0; i < 3; i++) { const r = rocks[i], dd = Math.hypot((wx - r[0]) * .8, wz - r[1]); if (dd < r[2] * 2.3) { ph = dd; k = 1; break; } }
          const s = Math.sin(ph * 7.2) * .5 + .5, n = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1, n2 = ((Math.sin((x >> 2) * 39.3 + (y >> 2) * 11.1) * 9543.1) % 1 + 1) % 1, l = 176 + s * 36 * k + (n - .5) * 26 + (n2 - .5) * 10, o = (y * N + x) * 4; D[o] = l + 9; D[o + 1] = l + 4; D[o + 2] = l - 8; D[o + 3] = 255; }
        g.putImageData(d, 0, 0); const t = new T.CanvasTexture(img); t.encoding = T.sRGBEncoding; t.anisotropy = 16; const o = new T.Mesh(new T.PlaneGeometry(WX, WZ), new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: .035, roughness: 1 })); o.rotation.x = -Math.PI / 2; o.position.set(cx, .02, cz); o.receiveShadow = true; S.add(o); }
      /* 이끼 언덕: 마당 가장자리 */
      /* 후지산 */
      { const R = 400, HH = 180, nu = 220, nv = 70, p = [], c = [], ix = [], J = (a, k) => Math.sin(a * 9 + k) * .4 + Math.sin(a * 17 + k * 2.3) * .3 + Math.sin(a * 31 + k * 1.7) * .18 + Math.sin(a * 57 + k) * .12, A = lin(0x5a6f8c), B = lin(0x46607a), Wt = lin(0xffffff), q = new T.Color();
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv, r = 17 + (R - 17) * Math.pow(t, 1.25), f = (r - 17) / (R - 17); let y = HH * Math.pow(1 - f, 2.35); const rid = J(a, 1 + f * 1.5); y += rid * 6.5 * Math.sin(Math.PI * Math.min(1, f * 2.2)) * (1 - f) + (j === 0 ? Math.sin(a * 5) * 2.2 : 0); p.push(Math.cos(a) * r, y, Math.sin(a) * r); const sn = Math.max(0, Math.min(1, (y - (HH * .56 + rid * 34)) / 16)); q.copy(B).lerp(A, Math.max(0, Math.min(1, .5 + rid * .7))).lerp(Wt, sn); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
        const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide, envMapIntensity: .6 }); m.onBeforeCompile = (h) => { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHy = position.y;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <fog_fragment>', 'gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, clamp(.16 + .84 * exp(-max(0., vHy - 6.) / 42.), 0., 1.));'); };
        const o = new T.Mesh(g, m); o.position.set(225, 0, -560); o.frustumCulled = false; S.add(o); this.fuji = o; }
      const solid = (id, still, o) => skin(new T.MeshStandardMaterial(Object.assign({ vertexColors: true, side: T.DoubleSide }, o || {})), id, still, 0);
      /* 대숲 */
      { const cul = geo(() => { const n = 15; for (let i = 0; i < n; i++) { const y = i * 1.35, r = .2 * (1 - i / n * .62), b = (t) => .055 * Math.pow(t / n, 2.2) * 34; const x0 = b(i), x1 = b(i + 1); grid((u, t) => { const a = u * TAU, x = x0 + (x1 - x0) * t; return [x + Math.cos(a) * r, y + t * 1.35, -Math.sin(a) * r]; }, 9, 1, i % 2 ? 0x8fb052 : 0x84a64a); grid((u, t) => { const a = u * TAU; return [x1 + Math.cos(a) * r * 1.16, y + 1.31 + t * .07, -Math.sin(a) * r * 1.16]; }, 9, 1, 0xd8d49a); } }),
          lv = geo(() => { for (let i = 0; i < 150; i++) { const t = .34 + rnd() * .7, y = t * 20, x = .055 * Math.pow(Math.min(1, t), 2.2) * 34, a = rnd() * TAU, r = .5 + rnd() * 2.1 * (1.15 - t * .5), bx = x + Math.cos(a) * r, bz = Math.sin(a) * r, by = y - r * .22 + rnd() * .4, c = col([0x5f8f3a, 0x79a848, 0x4d7a32, 0x93bd58][rnd() * 4 | 0]); for (let j = 0; j < 4; j++) { const e = a + (j - 1.5) * .55 + (rnd() - .5) * .4, l = .75 + rnd() * .5, dx = Math.cos(e), dz = Math.sin(e), w = .085, b0 = v(bx, by, bz, c); v(bx + dx * l * .4 - dz * w, by - l * .12, bz + dz * l * .4 + dx * w, c); v(bx + dx * l, by - l * .5, bz + dz * l, c); v(bx + dx * l * .4 + dz * w, by - l * .12, bz + dz * l * .4 - dx * w, c); TRI(b0, b0 + 1, b0 + 2); TRI(b0, b0 + 2, b0 + 3); } } }), L = [];
        for (const e of [-1, 1]) for (let i = 0, k = 0; i < 74 && k < 900; k++) { const x = e * ((e < 0 ? 31 : 25) + rnd() * 27), z = -6 + rnd() * 29; if (Math.abs(x) < 31 && z > 18 || Math.hypot(Math.abs(x) - 40, z - 25) < 4) continue; if (L.some((q) => Math.hypot(q[0] - x, q[2] - z) < 1.15)) continue; const g = 205 + rnd() * 50 | 0; L.push([x, -.1, z, rnd() * TAU, .72 + rnd() * .42, `rgb(${g},${g},${g - 20})`, .9 + rnd() * .25]); i++; }
        scatter(cul, solid(7, true, { roughness: .45 }), L, true); scatter(lv, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .8 }), L, true); }
      /* 술통: 짚으로 싼 통에 붓글씨 */
      { const words = ['寿', '鶴', '桜', '富士', '酒', '松'], side = words.map((w, i) => tex(1024, 256, (k, W2, H2) => { k.fillStyle = '#efe6cf'; k.fillRect(0, 0, W2, H2); for (let y = 0; y < H2; y += 5) { k.fillStyle = `rgba(150,120,70,${.1 + (y % 10 ? .08 : 0)})`; k.fillRect(0, y, W2, 2); } k.fillStyle = ['#b5202a', '#1f3f6b', '#d3577c', '#1f3f6b', '#b5202a', '#2f6b3a'][i]; k.fillRect(0, 0, W2, 26); k.fillRect(0, H2 - 26, W2, 26); for (const x of [256, 768]) { k.beginPath(); k.arc(x, 128, 86, 0, 7); k.globalAlpha = .16; k.fill(); k.globalAlpha = 1; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = `900 ${w.length > 1 ? 92 : 150}px ${SER}`; k.fillStyle = i % 2 ? '#1a1718' : '#b5202a'; k.fillText(w, x, 134); } }));
        const cy = new T.CylinderGeometry(.84, .8, 1.35, 28, 1), top = new T.MeshStandardMaterial({ color: lin(0xd9c49a), roughness: .9 }), rope = new T.MeshStandardMaterial({ color: lin(0xb89a5c), roughness: 1 });
        for (const e of [-1, 1]) { let n = 0; for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) for (let i = 0; i < 3 - (j === 2 ? 1 : 0); i++) { if (j === 2 && k === 2) continue; const o = new T.Mesh(cy, [new T.MeshStandardMaterial({ map: side[(n++ * 5 + (e > 0 ? 2 : 0)) % 6], roughness: .85 }), top, top]); o.position.set(e * 30.6 + (i - 1 + (j === 2 ? .5 : 0)) * 1.76, 1.22 + j * 1.42, 33 + (1 - k) * 1.72); o.rotation.y = -Math.PI / 2 + .08 * Math.sin(n * 3) - e * .28; o.castShadow = o.receiveShadow = true; S.add(o); for (const y of [-.36, .36]) { const r = new T.Mesh(new T.TorusGeometry(.85, .045, 6, 26), rope); r.rotation.x = Math.PI / 2; r.position.copy(o.position); r.position.y += y; S.add(r); } } } }
      /* 노렌과 붉은 초롱 */
      const cloths = this.cloths = []; [[KX, ['す', 'し', '処'], '#1d2f55'], [KR, ['和', '食', '処'], '#7d1f24']].forEach(([X, ws, bg]) => { [-3.84, 0, 3.84].forEach((dx, i) => { const t = tex(512, 320, (k) => { k.fillStyle = bg; k.fillRect(0, 0, 512, 320); for (let y = 0; y < 320; y += 3) { k.fillStyle = 'rgba(255,255,255,.035)'; k.fillRect(0, y, 512, 1); } for (let x = 0; x < 512; x += 3) { k.fillStyle = 'rgba(0,0,0,.06)'; k.fillRect(x, 0, 1, 320); } k.fillStyle = '#f7f1e2'; k.font = `900 210px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(ws[i], 256, 172); k.fillRect(0, 300, 512, 5); k.globalCompositeOperation = 'destination-out'; for (const x of [128, 256, 384]) k.fillRect(x - 2.5, 56, 5, 264); });
          const g = new T.PlaneGeometry(3.3, 2, 32, 8), o = new T.Mesh(g, new T.MeshStandardMaterial({ map: t, alphaTest: .4, side: T.DoubleSide, roughness: .95, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .1 })); o.position.set(X + dx, 4.12, KZ + 4.5); o.castShadow = o.receiveShadow = true; S.add(o); cloths.push([o, g.attributes.position.array.slice(), i + (X > 0 ? 5 : 0)]); }); });
      { const face = (w) => tex(1024, 512, (k) => { const g = k.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#8f1410'); g.addColorStop(.5, '#e8351f'); g.addColorStop(1, '#8f1410'); k.fillStyle = g; k.fillRect(0, 0, 1024, 512); k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#1a0c0a'; k.font = `900 200px ${SER}`; for (const x of [256, 768]) [...w].forEach((q, i) => k.fillText(q, x, 256 + (i - (w.length - 1) / 2) * 205)); for (let i = 0; i < 18; i++) { k.fillStyle = 'rgba(60,0,0,.3)'; k.fillRect(0, i * 28.4, 1024, 3); } });
        const pr = []; for (let i = 0; i <= 72; i++) { const t = i / 72, y = (t - .5) * 1.9, r = .66 * Math.pow(Math.sin(Math.PI * (.12 + .76 * t)), .55) + .022 * Math.cos(t * 18 * TAU); pr.push(new T.Vector2(r, y)); } const g = new T.LatheGeometry(pr, 36), cap = new T.CylinderGeometry(.42, .42, .16, 20), blk = new T.MeshStandardMaterial({ color: 0x120f10, roughness: .4 }), M = [face('寿司'), face('酒'), face('旬味')].map((t) => new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .55, roughness: .7, side: T.DoubleSide })); this.lampM = M; this.swing = [];
        for (const X of [KX, KR]) [-9.6, -5.76, -1.92, 1.92, 5.76, 9.6].forEach((dx, i) => { const G = new T.Group(), o = new T.Mesh(g, M[[0, 1, 2, 2, 1, 0][i]]); o.rotation.y = -Math.PI / 2; o.position.y = -1.35; o.castShadow = true; G.add(o); for (const y of [-.38, -2.32]) { const c = new T.Mesh(cap, blk); c.position.y = y; G.add(c); } const s = new T.Mesh(new T.CylinderGeometry(.02, .02, .4, 5), blk); s.position.y = -.15; G.add(s); G.scale.setScalar(.8); G.position.set(X + dx, 6.15, KZ + 5.6); S.add(G); this.swing.push([G, i + X]); });
        this.pts = [KX, KR].flatMap((X) => [-6, 6].map((d) => { const l = new T.PointLight(0xff6a38, 0, 13, 1.6); l.position.set(X + d, 4.6, KZ + 6.6); S.add(l); return l; })); }
      /* 도리이 현판 */
      { const t = tex(256, 300, (k) => { k.fillStyle = '#14202c'; k.fillRect(0, 0, 256, 300); k.strokeStyle = '#d8b25a'; k.lineWidth = 14; k.strokeRect(9, 9, 238, 282); k.fillStyle = '#e9c66c'; k.font = `900 116px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('美', 128, 88); k.fillText('食', 128, 214); }), o = new T.Mesh(new T.PlaneGeometry(1.34, 1.56), new T.MeshStandardMaterial({ map: t, roughness: .5, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .25 })); o.scale.setScalar(.92); o.position.set(0, 7.31, 44.96); S.add(o); }
      /* 시시오도시: 물이 차면 기울어 쏟고, 돌아오며 돌을 친다 */
      { const [sx, sz] = this.shishi, wm = new T.MeshStandardMaterial({ color: lin(0x2c4f4c), roughness: .06, metalness: .1, transparent: true, opacity: .93 }), G = new T.Group(); G.position.set(sx, 0, sz); S.add(G);
        const pd = new T.Mesh(new T.CircleGeometry(1, 48), wm); pd.scale.set(4.9, 2.6, 1); pd.rotation.x = -Math.PI / 2; pd.position.y = .16; pd.receiveShadow = true; G.add(pd); const ps = new T.Mesh(new T.CircleGeometry(1, 30), wm); ps.rotation.x = -Math.PI / 2; ps.position.set(-1.15, 1.3, .2); G.add(ps);
        const tube = geo(() => { const c1 = 0x9ab452, L0 = -2.3, L1 = 2.25, r = .34; grid((u, t) => { const a = u * TAU, x = L0 + (L1 - L0) * t, cut = Math.sin(a) * .42 * (1 - t); return [x - cut + .0, Math.sin(a) * r, Math.cos(a) * r]; }, 26, 1, c1); grid((u, t) => { const a = u * TAU, x = L0 + (1.2) * t, cut = Math.sin(a) * .42 * (1 - t); return [x - cut, Math.sin(a) * r * .8, Math.cos(a) * r * .8]; }, 22, 1, 0xe4d7a4); grid((u, t) => { const a = u * TAU, q = 1 - .2 * t; return [L0 - Math.sin(a) * .42, Math.sin(a) * r * q, Math.cos(a) * r * q]; }, 26, 1, 0xf0e4b4); grid((u, t) => { const a = u * TAU; return [L1, Math.sin(a) * r * t, Math.cos(a) * r * t]; }, 20, 1, 0xe8dcae); for (const x of [-1.05, .35, 1.6]) grid((u, t) => { const a = u * TAU; return [x + (t - .5) * .13, Math.sin(a) * r * 1.1, Math.cos(a) * r * 1.1]; }, 24, 1, 0xd8d49a); });
        const tm = new T.Mesh(tube, solid(7, true, { roughness: .4 })); tm.castShadow = tm.receiveShadow = true; const pv = this.pivot = new T.Group(); pv.position.set(1.05, 2.62, .15); pv.add(tm); G.add(pv);
        const wt = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uT: { value: 0 }, uA: { value: 1 } }, vertexShader: 'varying vec2 vU; varying vec3 vN2; void main(){ vU = uv; vN2 = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float uT, uA; varying vec2 vU; varying vec3 vN2; void main(){ float s = sin(vU.x * 25. + sin(vU.y * 9. + uT * 11.) * 1.2) * .5 + .5, r = 1. - abs(normalize(vN2).z), f = fract(vU.y * 2.6 + uT * 2.4 + s * .25); float a = .42 + .4 * r + .3 * smoothstep(.55, 1., s) * smoothstep(.2, .6, f); gl_FragColor = vec4(mix(vec3(.72, .87, .93), vec3(1.), .55 + .45 * s), min(1., a) * uA); }' }); this.wt = wt;
        const fall = (r0, r1, h) => { const g = new T.CylinderGeometry(r0, r1, h, 14, 10, true); return new T.Mesh(g, wt); }; const s1 = this.s1 = fall(.1, .075, 1); s1.position.set(-1.1, 4.1, .16); G.add(s1);
        const pour = this.pour = new T.Mesh(new T.CylinderGeometry(.2, .3, 1, 14, 8, true), wt.clone()); G.add(pour);
        const rg = new T.RingGeometry(.86, 1, 40), rm = () => new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false }); this.rings = [0, 1, 2, 3, 4, 5].map((i) => { const o = new T.Mesh(rg, rm()); o.rotation.x = -Math.PI / 2; o.position.set(i < 3 ? -1.15 : -2.2, i < 3 ? 1.32 : .18, i < 3 ? .2 : 1.3); G.add(o); return o; });
        const dn = 36, dp = new Float32Array(dn * 3), dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3)); this.drops = new T.Points(dg, new T.PointsMaterial({ color: 0xf2fbff, size: .11, transparent: true, opacity: .85, depthWrite: false })); this.drops.frustumCulled = false; G.add(this.drops); }
      /* 흩날리는 꽃잎 */
      { const N = 900, p = new Float32Array(N * 3), a = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) { p[i] = Math.random(); a[i] = Math.random(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aR', new T.BufferAttribute(a, 3)); this.pet = { uT: { value: 0 }, uC: { value: new T.Color(1, 1, 1) }, uP: { value: 1 } };
        const m = new T.ShaderMaterial({ uniforms: this.pet, transparent: true, depthWrite: false, vertexShader: 'attribute vec3 aR; uniform float uT, uP; varying vec4 vR; void main(){ vec3 q = vec3((position.x - .5) * 110., position.y * 34., position.z * 96. - 12.); q.y = mod(q.y - uT * (1.1 + aR.x), 34.); q.x = mod(q.x + 55. + uT * (1.6 + aR.y) + sin(uT * (.8 + aR.z) + aR.x * 30.) * 1.4, 110.) - 55.; q.z += cos(uT * .7 + aR.y * 40.) * 1.2; float t = uT * (1.5 + aR.z * 2.) + aR.x * 40.; vR = vec4(cos(t), sin(t), .35 + .65 * abs(sin(t * .7 + 2.)), aR.z); vec4 v = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(26., (300. + 170. * aR.y) * uP / -v.z); }', fragmentShader: 'uniform vec3 uC; varying vec4 vR; void main(){ vec2 c = (gl_PointCoord - .5) * 2.; c = vec2(c.x * vR.x - c.y * vR.y, c.x * vR.y + c.y * vR.x); c.y /= vR.z; float w = .62 * (1. - .35 * c.x); float d = length(vec2(c.x / .95, c.y / max(.1, w))); float n = step(.72, c.x) * step(abs(c.y), (c.x - .72) * .9); if (d > 1. || n > .5) discard; gl_FragColor = vec4(mix(vec3(1., .74, .82), vec3(1., .92, .95), vR.w) * uC, .95 * smoothstep(1., .85, d)); }' });
        const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 6; S.add(o); H.noCover = (H.noCover || []).concat(o); this.petO = o; }
      /* 떨어진 꽃잎 */
      { const g = geo(() => { const c = col(0xffffff), b = v(0, 0, -.13, c); v(.08, .01, -.02, c); v(.05, .02, .1, c); v(0, .01, .07, c); v(-.05, .02, .1, c); v(-.08, .01, -.02, c); for (let i = 1; i < 5; i++) TRI(b, b + i, b + i + 1); }), L = []; for (let i = 0; i < 2600; i++) { const e = rnd() < .5 ? -1 : 1, near = rnd() < .62, x = near ? e * 40 + (rnd() + rnd() - 1) * 17 : (rnd() - .5) * 96, z = near ? 25 + (rnd() + rnd() - 1) * 24 : 38 + rnd() * 12.5; if (z > 50 || Math.abs(Math.abs(x) - 17) < 12 && z < 38) continue; L.push([x, .05 + rnd() * .02, z, rnd() * TAU, .9 + rnd() * .7, ['#ffd9e3', '#f9bfd0', '#fff0f4'][i % 3], 1]); } for (let i = 0; i < 1100; i++) L.push([(rnd() - .5) * 66, -.1 + rnd() * .02, 64 + rnd() * 66, rnd() * TAU, 1 + rnd() * .8, ['#ffd9e3', '#f9bfd0', '#fff0f4'][i % 3], 1]); scatter(g, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .8 }), L, false); }
    },
    tick(t, H) {
      const tall = H.C.aspect < .9; if (this.tall !== tall) { this.tall = tall; this.fuji.position.set(tall ? 70 : 225, tall ? -26 : -4, -560); this.fuji.scale.setScalar(tall ? 1.6 : 1); H.paint(); }
      const i = ['낮', '노을', '밤'].indexOf(H.state.time); this.pet.uT.value = t; this.pet.uP.value = H.R.getPixelRatio(); const day = [[1, 1, 1], [1, .84, .76], [.5, .55, .75]][i]; this.pet.uC.value.setRGB(...day);
      if (this.was !== i) { this.was = i; this.lampM.forEach((m) => { m.emissiveIntensity = [.42, .95, 1.35][i]; }); this.pts.forEach((l) => { l.intensity = [0, .7, 1.7][i]; }); this.cloths.forEach(([o]) => { o.material.emissiveIntensity = [.06, .14, .22][i]; }); }
      this.cloths.forEach(([o, b, k]) => { const a = o.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const x = b[j * 3], y = b[j * 3 + 1], w = (1 - y) / 2; a.array[j * 3 + 2] = Math.sin(x * 3.8 + t * 1.3 + k) * .09 * w + Math.sin(t * .9 + k * 1.7) * .16 * w * w; } a.needsUpdate = true; });
      this.swing.forEach(([g, k]) => { g.rotation.z = Math.sin(t * 1.1 + k) * .035; g.rotation.x = Math.sin(t * .8 + k * 2) * .03; });
      /* 6초 주기: 0~4.6 물 받기, 4.6~5.1 기울기, 5.1~5.6 쏟기, 5.6~5.75 되돌아와 딱 */
      const c = t % 6, up = -.33, dn = .5, e = (x) => x * x * (3 - 2 * x); let a; if (c < 4.6) a = up + .02 * Math.max(0, c - 3.8); else if (c < 5.05) a = up + (dn - up) * e((c - 4.6) / .45); else if (c < 5.6) a = dn; else if (c < 5.78) a = dn + (up - dn) * Math.pow((c - 5.6) / .18, 2); else a = up + .05 * Math.exp(-(c - 5.78) * 18) * Math.abs(Math.sin((c - 5.78) * 40));
      this.pivot.rotation.z = a; this.wt.uniforms.uT.value = t; const mx = 1.05 - 2.2 * Math.cos(a), my = 2.62 - 2.2 * Math.sin(a), hit = c > 4.75 && c < 5.7 ? 1.32 : my + .06, L = 4.62 - hit; this.s1.scale.y = L; this.s1.position.y = hit + L / 2;
      const po = c > 4.78 && c < 5.62; this.pour.visible = po; if (po) { const y0 = my - .1, y1 = 1.32; this.pour.scale.y = Math.max(.05, y0 - y1); this.pour.position.set(mx - .12, (y0 + y1) / 2, .15); this.pour.material.uniforms.uT.value = t; }
      this.rings.forEach((o, j) => { const u = (t * .7 + j / 3) % 1; o.scale.setScalar((j < 3 ? .12 + u * .78 : .2 + u * 1.3)); o.material.opacity = (1 - u) * (j < 3 ? .5 : .28); });
      const P = this.drops.geometry.attributes.position, n = P.count; for (let j = 0; j < n; j++) { const u = (t * 1.9 + j * .618) % 1, an = j * 2.4, r = u * (.25 + (j % 5) * .07) * (po ? 2 : 1); P.array[j * 3] = -1.12 + Math.cos(an) * r; P.array[j * 3 + 1] = hit + (po ? 2.2 : 1.3) * u * (1 - u) * (1 + j % 3 * .4); P.array[j * 3 + 2] = .16 + Math.sin(an) * r; } P.needsUpdate = true;
    }
  };
  window.THEME = {
    id: 'japan', snow: false, world: W, time: q.get('time') ? ({ day: '낮', dusk: '노을', night: '밤' })[q.get('time')] : '낮', hold: !!q.get('time'),
    tm: {
      '낮': { sky: '#6fb0e0', fog: '#f1e9ea', gnd: '#d8cdb4', ink: '#35523c', far: '#7fa0ae', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.55, hi: .55, dim: .42, dp: [-318, 172, -700] },
      '노을': { sky: '#7d78b4', fog: '#ffc4a6', gnd: '#9a6a5a', ink: '#3d2f48', far: '#a8708a', lamp: .5, dp: [-318, 150, -700] },
      '밤': { sky: '#0d1a38', fog: '#3d5078', ink: '#0a1424', far: '#2c4264', si: .85, dp: [-318, 172, -700] }
    }
  };
})();
