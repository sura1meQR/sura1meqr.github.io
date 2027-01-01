/* 불국사와 석가탑: 큰 돌 석축, 청운교·백운교, 자하문과 회랑, 대웅전, 석가탑·다보탑, 사찰음식 가게, 연등 물결, 범종각, 석등 연못, 단풍 토함산 */
(function () {
  if (!window.KR || !KR.on('bulguksa')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xd4ccb8, GR2 = 0xbfb6a0, GR3 = 0xe2dbc9, NAT = 0xa89c86, NAT2 = 0x928872;
  const W = KR.world({ leaf: 'autumn', fruit: 0, kinds: { [GR]: 2, [GR2]: 2, [GR3]: 2, [NAT]: 2, [NAT2]: 2 }, w: {
    hill: [0x6a5a38, 0x9a8050, 0x9a7a40],
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, col, door, into, rnd } = X, { pick, ball, pipe, disc, rock, jar } = K;
      /* ───── 석축: 아래는 자연석, 위는 다듬은 돌 틀 ───── */
      const TZ = -4; at(0, 0, TZ); box(0, 0, 0, 44, 5.2, 16, GR2);
      for (let i = 0; i < 90; i++) { const x = -21.5 + (i % 30) * 1.48 + rnd() * .3, y = (i / 30 | 0) * .9 + .4; if (Math.abs(x) < 5) continue; rock(x, y, 8, .75 + rnd() * .2, .5 + rnd() * .15, .3, pick([NAT, NAT2, GR2]), 10, 6); }
      for (let x = -21; x <= 21.01; x += 3) { if (Math.abs(x) < 5) continue; box(x, 2.6, 8.05, .5, 2.6, .25, GR3); } box(0, 2.6, 8.05, 44, .4, .3, GR3); box(0, 4.8, 8.05, 44, .4, .35, GR3);
      for (let x = -19.5; x <= 19.6; x += 3) { if (Math.abs(x) < 5) continue; box(x, 3, 8.02, 2.4, 1.8, .12, GR); }
      at(0, 0, TZ - 6); box(0, 5.2, 0, 38, 4, 10, GR2); for (let x = -18; x <= 18.01; x += 2.8) box(x, 5.2, 5.05, .45, 4, .25, GR3); box(0, 5.2, 5.05, 38, .35, .3, GR3); box(0, 8.9, 5.05, 38, .35, .35, GR3);
      /* 청운교·백운교: 두 단 돌계단 다리 */
      at(0, 0, TZ); { const n = 17, L = 9; for (let i = 0; i < n; i++) box(0, 0, 8 + L - (i + .5) * L / n, 7, 5.2 * (i + 1) / n, L / n + .02, i % 2 ? GR : GR3); for (const e of [-1, 1]) { band([[e * 3.6, 6, 8], [e * 3.6, .9, 8 + L]], .4, .5, GR3); for (let i = 0; i <= 5; i++) { const t = i / 5; box(e * 3.6, 5.2 * (1 - t), 8 + L * t, .4, 1, .4, GR3); } }
        into(door, () => { grid((u, t) => [Math.cos(Math.PI * u) * 1.5 * t, 1.6 + Math.sin(Math.PI * u) * 1.5 * t, 17.05], 12, 1, 0x3a3228); quad([-1.5, 0, 17.05], [1.5, 0, 17.05], [1.5, 1.6, 17.05], [-1.5, 1.6, 17.05], col(0x3a3228)); }); pipe(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [Math.cos(a) * 1.75, 1.6 + Math.sin(a) * 1.75, 17.1]; }), Array(13).fill(.22), GR3, 6);
        const m = 16, L2 = 6; for (let i = 0; i < m; i++) box(0, 5.2, 8 - (i + .5) * L2 / m + 0, 6, 3.8 * (i + 1) / m, L2 / m + .02, i % 2 ? GR : GR3); for (const e of [-1, 1]) band([[e * 3.1, 10, 2.2], [e * 3.1, 6.1, 8]], .36, .45, GR3); }
      /* 범영루(왼쪽)와 좌경루(오른쪽): 석축 앞에 솟은 돌기둥 받침 위 누각 */
      for (const e of [-1, 1]) { at(e * 8.6, 0, TZ + 8.6); if (e < 0) { for (let k = 0; k < 9; k++) { const y = k * .58, w = 1.5 + (k > 5 ? (k - 5) * .45 : 0) - (k < 2 ? 0 : 0); box(0, y, 0, w, .58, w, k % 2 ? GR3 : GR); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(a * w / 2, y, b * w / 2, .14, .58, .14, GR2); } box(0, 0, 0, 2.6, .5, 2.6, GR2); box(0, 5.2, 0, 3.6, .3, 3.6, GR3); }
        else { box(0, 0, 0, 2.2, 5.2, 2.2, GR); for (let k = 0; k < 4; k++) box(0, k * 1.3, 1.12, 2.2, .06, .04, GR2); box(0, 5.2, 0, 3.2, .3, 3.2, GR3); }
        for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) cyl(a * 1.2, 5.5, b * 1.2, .15, 2.6, 0x8a3a2a, .14, 8); for (const f of [-1, 1]) { band([[-1.3, 8.1, f * 1.2], [1.3, 8.1, f * 1.2]], .2, .2, 0x3a7565); band([[f * 1.2, 8.1, -1.3], [f * 1.2, 8.1, 1.3]], .2, .2, 0x3a7565); for (let x = -1.2; x <= 1.2; x += .3) box(x, 5.5, f * 1.3, .05, .6, .05, 0x8a3a2a); }
        X.pal({ RED: 0x8a3a2a, GRN: 0x3a7565, DGRN: 0x26544a }); roof({ y: 8.7, A: 2.6, B: 2.6, A1: 1.3, H: 2.1, g: .5, lift: 1.1, wall: [1.2, 1.2], wy: 8.4 }); }
      /* 안양문으로 오르는 연화교·칠보교 */
      at(-15, 0, TZ); { const n = 14, L = 6.5; for (let i = 0; i < n; i++) box(0, 0, 8 + L - (i + .5) * L / n, 3.6, 5.2 * (i + 1) / n, L / n + .02, i % 2 ? GR : GR3); for (const f of [-1, 1]) band([[f * 1.9, 5.9, 8], [f * 1.9, .8, 8 + L]], .3, .4, GR3); }
      at(-15, 5.2, TZ + 6); body(2, 1.5, 0, 2.6, 1, 1, .8, 0); X.pal({ RED: 0x8a3a2a, GRN: 0x3a7565, DGRN: 0x26544a }); roof({ y: 3.7, A: 3.4, B: 2.8, A1: 1.8, H: 2, g: .5, lift: 1, wall: [2, 1.5], wy: 3.5 });
      /* 자하문과 회랑 */
      at(0, 9.2, TZ - 2.2); body(5.6, 2.6, 0, 3.4, 3, 1, 1, 0); roof({ y: 4.85, A: 8.6, B: 5.6, A1: 5, H: 3.6, g: .5, lift: 1.5, wall: [5.6, 2.6], wy: 4.8 });
      for (const e of [-1, 1]) { at(e * 13, 9.2, TZ - 2.6); body(6.4, 1.8, 0, 2.9, 4, 1, 0, 1); box(0, 0, -1.9, 12.8, 2.6, .25, 0xe0d5bd); roof({ y: 3.2, A: 7.6, B: 3.2, A1: 6.4, H: 1.9, g: .5, lift: .7, wall: [6.4, 1.8], wy: 3.1, plain: 1 }); }
      /* 대웅전 */
      at(0, 9.2, TZ - 12); box(0, 0, 0, 20, .9, 11, GR3); body(8.4, 4, .9, 4.2, 5, 3, 1.2, 0); roof({ y: 7.3, A: 12.6, B: 8, A1: 7.4, H: 6.4, g: .5, lift: 2.2, wall: [8.4, 4], wy: 7.2 });
      /* 석가탑 */
      at(-9.5, 9.2, TZ - 5.6); box(0, 0, 0, 4.2, .6, 4.2, GR2); box(0, .6, 0, 3.8, 1.1, 3.8, GR); box(0, 1.7, 0, 4, .2, 4, GR3); box(0, 1.9, 0, 3.2, .9, 3.2, GR); box(0, 2.8, 0, 3.4, .2, 3.4, GR3);
      let y = 3; [[2, 1.6], [1.55, .8], [1.4, .72]].forEach(([w, h], i) => { box(0, y, 0, w, h, w, GR); for (const e of [-1, 1]) { box(e * w / 2, y, w / 2, .08, h, .06, GR2); } y += h; const r = w * 1.55; for (let k = 0; k < 4; k++) box(0, y + k * .07, 0, r - k * .05 - (3 - k) * .12, .09, r - k * .05 - (3 - k) * .12, GR3); grid((u, t) => [(u - .5) * r, y + .3 + t * .05, (t - .5) * r], 1, 1, GR3); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(a * r / 2, y + .32, b * r / 2, .16, .12, .16, GR3); y += .4; });
      cyl(0, y, 0, .3, .3, GR2, .26, 10); for (let k = 0; k < 4; k++) ball(0, y + .5 + k * .32, 0, .22 - k * .02, .14, 10, 6, 0x8a7a5a); cyl(0, y + .4, 0, .05, 1.6, 0x8a7a5a, .03, 6);
      /* 다보탑 */
      at(9.5, 9.2, TZ - 5.6); box(0, 0, 0, 4.4, .6, 4.4, GR2); for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (let s = 0; s < 4; s++) box(a * (2.35 + s * .2), .6 + s * .25, b * (2.35 + s * .2), a ? .2 : 1, .25, a ? 1 : .2, GR3);
      box(0, .6, 0, 3.6, .25, 3.6, GR3); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(a * 1.3, .85, b * 1.3, .4, 1.6, .4, GR); box(0, .85, 0, .6, 1.6, .6, GR); box(0, 2.45, 0, 3.8, .3, 3.8, GR3); box(0, 2.75, 0, 3.2, .15, 3.2, GR);
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cyl(Math.cos(a) * 1.35, 2.9, Math.sin(a) * 1.35, .06, .7, GR3, .06, 6); } band(Array.from({ length: 13 }, (_, i) => [Math.cos(i / 12 * TAU) * 1.35, 3.55, Math.sin(i / 12 * TAU) * 1.35]), .1, .06, GR3);
      cyl(0, 2.9, 0, .9, 1, GR, .85, 8); cyl(0, 3.9, 0, 1.3, .2, GR3, 1.3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; cyl(Math.cos(a) * .9, 4.1, Math.sin(a) * .9, .06, .6, GR3, .06, 6); } cyl(0, 4.1, 0, .6, .6, GR, .6, 8); cyl(0, 4.7, 0, 1.1, .15, GR3, .5, 16);
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; quad([Math.cos(a) * .4, 4.85, Math.sin(a) * .4], [Math.cos(a + .2) * .9, 5.2, Math.sin(a + .2) * .9], [Math.cos(a + .4) * .4, 4.85, Math.sin(a + .4) * .4], [Math.cos(a + .2) * .5, 5.1, Math.sin(a + .2) * .5], col(GR3)); } grid((u, t) => { const a = u * TAU, r = 1.2 * (1 - t) + .1; return [Math.cos(a) * r, 5.3 + t * .5, -Math.sin(a) * r]; }, 8, 2, GR3); cyl(0, 5.8, 0, .05, 1.6, 0x8a7a5a, .03, 6); for (let k = 0; k < 4; k++) ball(0, 6 + k * .32, 0, .2 - k * .02, .12, 10, 6, 0x8a7a5a);
      /* ───── 양옆 사찰음식 가게 ───── */
      K.shop({ roof: 'giwa', post: 0x7a4a34, beam: 0x3a6a5a, deco: ({ side, ball, disc }) => {
        for (let i = 0; i < 3; i++) { const x = -3 + i * 3; box(x, .8, .8, 2.2, .35, 1.4, 0x6a4a30); box(x, 1.15, .8, 2.4, .06, 1.6, 0x5a3a24); for (let k = 0; k < 4; k++) { const bx = x - .7 + (k % 2) * 1.4 * .5 + (k > 1 ? .7 : 0), bz = .5 + (k % 2) * .5; cyl(bx, 1.21, bz, .14, .16, 0x5a3418, .22, 12); ball(bx, 1.36, bz, .17, .05, 8, 4, pick([0xe8e0c8, 0x6f9e40, 0xc8a050, 0x8a6a3a])); } }
        box(0, .8, -2, 9, .9, 1.2, 0x5a3520); for (let k = 0; k < 6; k++) { const x = -3.6 + k * 1.45; cyl(x, 1.7, -2, .2, .32, 0x7a8a7a, .16, 10); cyl(x + .3, 1.7, -1.8, .09, .12, 0xe8e0d0, .11, 8); }
      } });
      /* ───── 길과 석등 ───── */
      K.path(25, 50, [GR, GR2, GR3, NAT]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3);
      const slamp = (x, z, s) => { at(x, 0, z); box(0, 0, 0, 1.2 * s, .35 * s, 1.2 * s, GR2); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; quad([Math.cos(a) * .3 * s, .35 * s, Math.sin(a) * .3 * s], [Math.cos(a + .39) * .62 * s, .62 * s, Math.sin(a + .39) * .62 * s], [Math.cos(a + .78) * .3 * s, .35 * s, Math.sin(a + .78) * .3 * s], [Math.cos(a + .39) * .3 * s, .55 * s, Math.sin(a + .39) * .3 * s], col(GR3)); } cyl(0, .55 * s, 0, .16 * s, 1.5 * s, GR, .14 * s, 8); cyl(0, 2.05 * s, 0, .2 * s, .25 * s, GR, .55 * s, 8); cyl(0, 2.3 * s, 0, .42 * s, .8 * s, GR3, .42 * s, 8);
        into(door, () => { for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .39, c = Math.cos(a), k2 = Math.sin(a); quad([c * .43 * s - k2 * .14 * s, 2.45 * s, k2 * .43 * s + c * .14 * s], [c * .43 * s + k2 * .14 * s, 2.45 * s, k2 * .43 * s - c * .14 * s], [c * .43 * s + k2 * .14 * s, 2.95 * s, k2 * .43 * s - c * .14 * s], [c * .43 * s - k2 * .14 * s, 2.95 * s, k2 * .43 * s + c * .14 * s], col(0xffe2a8)); } }); grid((u, t) => { const a = u * TAU, r = (1 - t) * .9 * s + .05; return [Math.cos(a) * r, (3.1 + .55 * Math.pow(t, 1.3)) * s, -Math.sin(a) * r]; }, 8, 4, GR); ball(0, 3.8 * s, 0, .16 * s, .22 * s, 8, 6, GR); at(0, 0, 0); this.slamps = (this.slamps || []).concat([[x, 2.7 * s, z]]); };
      for (const e of [-1, 1]) for (const zz of [28.5, 40.3]) slamp(e * 4.05, zz, .85);
      this.lanPole = []; for (const e of [-1, 1]) for (const zz of [26.5, 31.5, 36.5, 41.5]) { at(0, 0, 0); cyl(e * 3.5, 0, zz, .08, 4.6, C.WOOD3, .07, 6); this.lanPole.push([e * 3.5, 4.5, zz]); }
      K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 범종각 ───── */
      at(-13.6, 0, 45.6); box(0, 0, 0, 6.4, .5, 5.2, GR2); box(0, .5, 0, 6.6, .12, 5.4, GR3); for (const e of [-1, 1]) for (const f of [-1, 1]) cyl(e * 2.6, .6, f * 2, .22, 3.5, 0x8a3a2a, .2, 10); box(0, 4.1, 0, 5.8, .4, .4, 0x3a7565);
      X.pal({ RED: 0x8a3a2a }); roof({ y: 4.6, A: 4.4, B: 3.7, A1: 2.4, H: 2.2, g: .5, lift: 1.2, wall: [2.6, 2], wy: 4.4 });
      pipe([[0, 4.1, 0], [0, 3.6, 0]], [.06, .06], 0x2a2a2a, 5); grid((u, t) => { const a = u * TAU, r = .65 + .22 * Math.pow(t, 2) + (t > .9 ? .07 : 0); return [Math.cos(a) * r, 3.6 - t * 1.9, -Math.sin(a) * r]; }, 24, 8, 0x4a5a44); ball(0, 3.6, 0, .66, .32, 16, 6, 0x4a5a44); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .78; box(Math.cos(a) * .74, 2.7, Math.sin(a) * .74, .28, .45, .06, 0x5a6a50); } pipe([[-2.6, 2.4, .2], [-1.05, 2.4, .2]], [.16, .16], C.WOOD2, 8); for (const x of [-2.5, -1.4]) pipe([[x, 4.1, .2], [x, 2.45, .2]], [.02, .02], 0x2a2a2a, 4);
      /* ───── 오른쪽 앞: 연못과 석등 ───── */
      at(13.6, 0, 46.4); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, w = .5 + rnd() * .35; rock(Math.cos(a) * 4.4, .22, Math.sin(a) * 2.2, w, .36 + rnd() * .25, w * .85, pick([NAT, NAT2, GR2])); } this.pond = [13.6, 46.4]; for (let i = 0; i < 10; i++) { const a = i * 2.2, r = 1 + (i % 3) * .9, x = Math.cos(a) * r * 1.4, zz = Math.sin(a) * r * .5; grid((u, t) => { const b = .25 + u * (TAU - .5); return [x + Math.cos(b) * .5 * t, .22, zz - Math.sin(b) * .5 * t]; }, 12, 1, 0x4f8a3a); if (i % 3 === 0) for (let k = 0; k < 8; k++) { const b = k / 8 * TAU; quad([x, .26, zz], [x + Math.cos(b - .3) * .15, .44, zz + Math.sin(b - .3) * .15], [x + Math.cos(b) * .28, .52, zz + Math.sin(b) * .28], [x + Math.cos(b + .3) * .15, .44, zz + Math.sin(b + .3) * .15], col(k % 2 ? 0xffc2d6 : 0xf48fb0)); } }
      at(0, 0, 0); slamp(18.8, 45.2, 1.05);
      /* 평상과 찻상 */
      at(25.4, 0, 43.6, -.2); box(0, 0, 0, 5, .05, 3, 0x9a8a6a); for (const e of [-1, 1]) for (const f of [-1, 1]) box(e * 2.2, 0, f * 1.2, .22, .75, .22, C.WOOD3); box(0, .75, 0, 4.8, .14, 2.8, C.WOOD2); box(0, .89, 0, 1.6, .4, 1, C.WOOD); box(0, 1.29, 0, 1.8, .06, 1.2, 0x5a3a24); cyl(-.3, 1.35, 0, .2, .26, 0x6a7a6a, .16, 12); pipe([[-.1, 1.5, 0], [.12, 1.62, 0]], [.04, .03], 0x6a7a6a, 5); for (const [x, zz] of [[.3, .3], [.45, -.2], [.1, -.35]]) cyl(x, 1.35, zz, .08, .1, 0xe8e0d0, .1, 8);
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6]);
      K.front([GR, GR2, GR3], [0xd8481e, 0xf08a24, 0xf4c23a, 0xb8321a]);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 156, [10, 5, -10]));
      P.mountains([[-300, 100, [0xc8581e, 0xa0602a, 0x8a6a3a]], [-430, 150, [0x9a6a3a, 0x7a6a4a, 0x6a7058]], [-600, 200, [0x5f6e78, 0x6a7a86, 0x7a8894]]], 28);
      P.grove('pine', 30);
      for (const [x, z, rx, rz] of [[13.6, 46.4, 4.2, 2.1]]) { const o = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshStandardMaterial({ color: P.lin(0x2c4f4c), roughness: .05, metalness: .12, transparent: true, opacity: .9 })); o.scale.set(rx, rz, 1); o.rotation.x = -Math.PI / 2; o.position.set(x, .18, z); S.add(o); }
      P.cloths([['사', '찰', '밥'], ['연', '잎', '밥']], { bg: ['#efe6d0', '#efe6d0'], fg: ['#3a2a1a', '#2a4a2a'] });
      const lotus = P.lamps('lotus');
      /* 연등 물결: 길 위와 마당 위 줄마다 */
      for (const zz of [26.5, 31.5, 36.5, 41.5]) P.strand([-3.5, 4.5, zz], [3.5, 4.5, zz], .6, 7, lotus, .62);
      for (const e of [-1, 1]) { P.strand([e * 3.5, 4.5, 26.5], [e * 3.5, 4.5, 41.5], .9, 9, lotus, .55); P.strand([e * 9.6, 7.2, 36.8], [e * 20.2, 7.2, 36.8], .9, 9, lotus, .55); P.strand([e * 3.5, 4.5, 41.5], [e * 5.2, 11.4, 8.6], 1.4, 8, lotus, .62); P.strand([e * 6, 12.8, 5], [e * 18, 12.2, 3], 1, 9, lotus, .55); }
      P.strand([-6, 12.8, 5.2], [6, 12.8, 5.2], 1.2, 9, lotus, .6); P.strand([-18, 11.8, -2], [18, 11.8, -2], 2, 18, lotus, .55);
      P.shopLamps(lotus, .6);
      (this.slamps || []).forEach(([x, y, z]) => P.halo(x, y, z, 2.6));
      P.steam([...(this.steamAt || []), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 18);
      P.petals([0xd8481e, 0xf08a24, 0xf4c23a], 'leaf', 700); P.fireflies(80);
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('bulguksa', W);
})();
