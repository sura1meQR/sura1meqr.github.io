/* 경회루 연못: 돌기둥 위 큰 누각과 네모 연못, 돌다리, 한정식 가게, 향원정과 취향교, 한상 차림, 북악산, 학과 봄꽃 */
(function () {
  if (!window.KR || !KR.on('gyeonghoe')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xd8d0bd, GR2 = 0xc3b9a4, GR3 = 0xe2dbc9;
  const W = KR.world({ leaf: 'pink', w: {
    hill: [0x4f6f4c, 0x8a937f, 0x86965f],
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, pal, col, door, into, rnd } = X, { pick, ball, pipe, disc, rock, jar } = K;
      /* ───── 네모 연못과 경회루 ───── */
      at(0, 0, 0); const PX = 25, PZ0 = -24, PZ1 = 9; this.pond = [PX, PZ0, PZ1];
      for (const [x, z, w, d] of [[0, PZ1 + .5, PX * 2 + 2, 1], [0, PZ0 - .5, PX * 2 + 2, 1], [-PX - .5, (PZ0 + PZ1) / 2, 1, PZ1 - PZ0], [PX + .5, (PZ0 + PZ1) / 2, 1, PZ1 - PZ0]]) { box(x, -1, z, w, 1.6, d, GR2); box(x, .6, z, w + .1, .18, d + .1, GR3); }
      for (let x = -PX; x <= PX; x += 2.2) { if (Math.abs(x) < 3.5) continue; box(x, .78, PZ1 + .5, .3, 1, .3, GR3); if (x + 2.2 <= PX && Math.abs(x + 2.2) >= 3.5) band([[x, 1.5, PZ1 + .5], [x + 2.2, 1.5, PZ1 + .5]], .16, .1, GR3); }
      /* 섬 기단 */
      const IZ = -8; at(0, 0, IZ); box(0, -1, 0, 32, 2.6, 20, GR2); box(0, 1.6, 0, 32.4, .22, 20.4, GR3); for (let r = 0; r < 3; r++) box(0, -1 + r * .85, 10.02, 32, .04, .03, 0x8a8474);
      /* 돌기둥 48개: 바깥 네모, 안쪽 둥근 */
      for (let i = 0; i <= 6; i++) for (let j = 0; j <= 4; j++) { const x = -12 + i * 4, z = -6.4 + j * 3.2, edge = i === 0 || i === 6 || j === 0 || j === 4; if (edge) box(x, 1.8, z, .75, 4.6, .75, GR); else cyl(x, 1.8, z, .42, 4.6, GR, .4, 12); }
      for (const f of [-1, 1]) { for (let x = -15.6; x <= 15.61; x += 1.56) { box(x, 1.82, f * 9.8, .28, .95, .28, GR3); ball(x, 2.85, f * 9.8, .14, .16, 7, 5, GR3); } band([[-15.6, 2.55, f * 9.8], [15.6, 2.55, f * 9.8]], .16, .1, GR3); band([[-15.6, 2.05, f * 9.8], [15.6, 2.05, f * 9.8]], .12, .08, GR3); for (let z = -9.8; z <= 9.81; z += 1.63) { box(f * 15.6, 1.82, z, .28, .95, .28, GR3); ball(f * 15.6, 2.85, z, .14, .16, 7, 5, GR3); } band([[f * 15.6, 2.55, -9.8], [f * 15.6, 2.55, 9.8]], .16, .1, GR3); } box(0, 6.4, 0, 26, .55, 14.2, 0x7a4a30); box(0, 6.95, 0, 26.6, .12, 14.8, 0x5a3520);
      for (const e of [-1, 1]) { for (let x = -13; x <= 13.01; x += .65) box(x, 7.05, e * 7.3, .07, .8, .07, 0x8a3a2a); band([[-13.2, 7.8, e * 7.3], [13.2, 7.8, e * 7.3]], .14, .08, 0x8a3a2a); for (let z = -7.3; z <= 7.31; z += .65) box(e * 13.1, 7.05, z, .07, .8, .07, 0x8a3a2a); band([[e * 13.1, 7.8, -7.3], [e * 13.1, 7.8, 7.3]], .14, .08, 0x8a3a2a); }
      body(12.6, 6.8, 7.05, 4.1, 7, 5, 1.3, 1); body(8.4, 3.2, 7.05, 4.6, 5, 3, 0, 0);
      roof({ y: 13.1, A: 17.6, B: 11.6, A1: 10.6, B1: 4.4, H: 7.4, g: .52, lift: 2.5, wall: [12.6, 6.8], wy: 12.6 });
      /* 돌다리 셋 */
      for (const x of [-9, 0, 9]) { at(x, 0, 0); const z0 = IZ + 10, z1 = PZ1 + 1, w = x ? 1.6 : 2.4; box(0, -.4, (z0 + z1) / 2, w * 2, 1.9, z1 - z0, GR); box(0, 1.5, (z0 + z1) / 2, w * 2 + .1, .14, z1 - z0 + .1, GR3); for (const e of [-1, 1]) { for (let z = z0; z <= z1; z += 1.2) box(e * w, 1.6, z, .26, .85, .26, GR3); band([[e * w, 2.3, z0], [e * w, 2.3, z1]], .14, .08, GR3); } }
      at(0, 0, 0); box(0, -.1, (PZ1 + 25) / 2 + .5, 5.2, .25, 25 - PZ1, GR);
      /* 연잎 */
      for (let i = 0; i < 70; i++) { const x = (rnd() * 2 - 1) * (PX - 1.5), z = PZ0 + 1 + rnd() * (PZ1 - PZ0 - 2); if (Math.abs(x) < 17 && z > IZ - 11 && z < IZ + 11 || Math.abs(Math.abs(x) - 9) < 2.5 && z > IZ + 9) continue; const r = .5 + rnd() * .4; grid((u, t) => { const b = .25 + u * (TAU - .5); return [x + Math.cos(b) * r * t, .45 + .02 * t, z - Math.sin(b) * r * t]; }, 12, 1, rnd() < .5 ? 0x4f8a3a : 0x5f9a44); if (rnd() < .3) { for (let k = 0; k < 8; k++) { const b = k / 8 * TAU, c = col(k % 2 ? 0xffc2d6 : 0xf48fb0); quad([x, .5, z], [x + Math.cos(b - .3) * .18, .72, z + Math.sin(b - .3) * .18], [x + Math.cos(b) * .32, .82, z + Math.sin(b) * .32], [x + Math.cos(b + .3) * .18, .72, z + Math.sin(b + .3) * .18], c); } } }
      /* ───── 양옆 한정식집 ───── */
      K.shop({ roof: 'giwa', deco: ({ side, ball, disc }) => {
        for (let i = 0; i < 3; i++) { const x = -3 + i * 3; box(x, .8, .8, 2.2, .35, 1.4, 0x8a4a2a); box(x, 1.15, .8, 2.4, .06, 1.6, 0x6a3420); for (let k = 0; k < 9; k++) { const bx = x - .8 + (k % 3) * .8, bz = .35 + (k / 3 | 0) * .45; cyl(bx, 1.21, bz, .15, .1, pick([0xf4f0e6, 0x2a4a6a, 0x7a3a22]), .18, 10); ball(bx, 1.32, bz, .12, .05, 8, 4, pick([0xd8481e, 0x6f9e40, 0xf4d03a, 0xe8e0c8, 0x8a4a2a, 0xc8601e])); } }
        box(0, .8, -2, 9, .9, 1.2, 0x5a3520); for (let k = 0; k < 4; k++) { const x = -3 + k * 2; cyl(x, 1.7, -2, .35, .45, 0xc79a3a, .25, 14); cyl(x, 2.15, -2, .08, .35, 0xc79a3a, .14, 8); }
      } });
      /* ───── 길, 석등 ───── */
      K.path(25, 50, [GR, GR2, GR3, GR]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3);
      const slamp = (x, z, s) => { at(x, 0, z); box(0, 0, 0, 1.2 * s, .35 * s, 1.2 * s, GR2); cyl(0, .35 * s, 0, .45 * s, .3 * s, GR, .3 * s, 8); cyl(0, .65 * s, 0, .2 * s, 1.5 * s, GR, .18 * s, 8); cyl(0, 2.15 * s, 0, .3 * s, .25 * s, GR, .6 * s, 8); box(0, 2.4 * s, 0, .9 * s, .8 * s, .9 * s, GR3); into(door, () => { for (const f of [-1, 1]) { quad([-.22 * s, 2.5 * s, f * .46 * s], [.22 * s, 2.5 * s, f * .46 * s], [.22 * s, 3 * s, f * .46 * s], [-.22 * s, 3 * s, f * .46 * s], col(0xffe2a8)); quad([f * .46 * s, 2.5 * s, -.22 * s], [f * .46 * s, 2.5 * s, .22 * s], [f * .46 * s, 3 * s, .22 * s], [f * .46 * s, 3 * s, -.22 * s], col(0xffe2a8)); } }); grid((u, t) => { const a = u * TAU, r = (1 - t) * .95 * s + .05; return [Math.cos(a) * r, (3.2 + .6 * Math.pow(t, 1.3)) * s, -Math.sin(a) * r]; }, 8, 4, GR); ball(0, 3.95 * s, 0, .16 * s, .22 * s, 8, 6, GR); at(0, 0, 0); this.slamps = (this.slamps || []).concat([[x, 2.75 * s, z]]); };
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) slamp(e * 4.05, zz, .85);
      K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 향원정과 취향교 ───── */
      { const SX = -12.2, SZ = 45.8; at(SX, 0, SZ); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + rnd() * .1, w = .5 + rnd() * .35; rock(Math.cos(a) * 5, .22, Math.sin(a) * 2.8, w, .38 + rnd() * .25, w * .85); } this.pond2 = [SX, SZ];
        at(SX, 0, SZ - .3); cyl(0, -.3, 0, 1.9, .9, GR2, 1.9, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + TAU / 12, x = Math.sin(a) * 1.55, z = Math.cos(a) * 1.55; cyl(x, .6, z, .12, 2.5, 0x8a3a2a, .11, 8); const b = (i + 1) / 6 * TAU + TAU / 12, x2 = Math.sin(b) * 1.55, z2 = Math.cos(b) * 1.55; band([[x, 3.05, z], [x2, 3.05, z2]], .22, .2, 0x3a7565); band([[x, 1.1, z], [x2, 1.1, z2]], .12, .06, 0x8a3a2a); }
        const Rr = 2.6, y0 = 3.35, H = 2.2; for (let i = 0; i < 6; i++) { const a0 = i / 6 * TAU + TAU / 12, a1 = a0 + TAU / 6, P = (u, t) => { const c = Math.abs(u * 2 - 1), a = a0 + (a1 - a0) * u, rr = Rr * (1 + .1 * c * c) / Math.cos((a1 - a0) / 2 * (u * 2 - 1)) * Math.cos(TAU / 12), r = rr * (1 - t) + .1 * t; return [Math.sin(a) * r, y0 + H * Math.pow(t, 1.5) + .55 * Math.pow(c, 3) * Math.pow(1 - t, 2), Math.cos(a) * r]; }; grid(P, 14, 7, 0x4a555c); for (let k = 1; k < 10; k++) band(Array.from({ length: 6 }, (_, j) => { const p = P(k / 10, j / 5 * .95); return [p[0], p[1] + .03, p[2]]; }), .12, .07, 0x2f393f); grid((u, t) => { const p = P(u, 0); return [p[0] * (1 - t * .3), p[1] - .2 - t * .1, p[2] * (1 - t * .3)]; }, 14, 1, 0x26544a); }
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + TAU / 12, P2 = []; for (let j = 0; j <= 8; j++) { const t = j / 8, r = Rr * 1.1 * (1 - t) + .1 * t; P2.push([Math.sin(a) * r, y0 + H * Math.pow(t, 1.5) + .55 * Math.pow(1 - t, 2) + .06, Math.cos(a) * r]); } band(P2, .2, .18, 0xe8e2d2); } ball(0, y0 + H + .25, 0, .22, .28, 8, 6, 0x596063);
        at(0, 0, 0); { const a = [SX + .6, 1.2, SZ + 1.2], b = [SX + 3.2, .6, SZ + 3.4]; for (const e of [-1, 1]) band([[a[0] + e * .55, a[1] + .8, a[2]], [b[0] + e * .55, b[1] + .8, b[2]]], .1, .06, 0x8a3a2a); grid((u, t) => [a[0] + (b[0] - a[0]) * t + (u - .5) * 1.1, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .3, a[2] + (b[2] - a[2]) * t], 2, 8, 0x7a4a30); for (let i = 0; i <= 3; i++) { const t = i / 3; cyl(a[0] + (b[0] - a[0]) * t, -.3, a[2] + (b[2] - a[2]) * t, .1, a[1] + (b[1] - a[1]) * t + .3, 0x5a3520, .1, 6); } } }
      /* ───── 오른쪽 앞: 한상 차림과 차양 ───── */
      at(13.6, 0, 46.4, -.06); box(0, 0, 0, 7.6, .3, 3.8, GR3); for (const e of [-1, 1]) for (const f of [-1, 1]) cyl(e * 3.5, .3, f * 1.6, .06, 3, 0x6a4a30, .06, 6); grid((u, t) => [(u - .5) * 7.6, 3.3 + Math.sin(u * Math.PI) * .2 - Math.abs(t - .5) * .4, (t - .5) * 3.6], 10, 4, 0xf4efe2);
      box(0, .3, 0, 6, .55, 2.2, 0x8a3a22); box(0, .85, 0, 6.2, .08, 2.4, 0x6a2a18); for (let k = 0; k < 24; k++) { const x = -2.6 + (k % 8) * .74, z = -.7 + (k / 8 | 0) * .7; cyl(x, .93, z, .2, .12, pick([0xf4f0e6, 0x2a4a6a, 0x7a3a22, 0xc79a3a]), .24, 10); ball(x, 1.06, z, .16, .06, 8, 4, pick([0xd8481e, 0x6f9e40, 0xf4d03a, 0xe8e0c8, 0x8a4a2a, 0xc8601e, 0xf0a0a0])); }
      cyl(0, .93, 0, .45, .35, 0xc79a3a, .5, 16); cyl(0, 1.28, 0, .12, .45, 0xc79a3a, .2, 10); at(0, 0, 0); this.steamAt = [[13.6, 1.8, 46.4, .5]];
      slamp(25.4, 43.6, 1.15);
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6]);
      K.front([GR, GR2, GR3], [0xffc2d6, 0xffffff, 0xf48fb0, 0xf7c0c8]);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 158, [8, 4, -10]));
      P.mountains([[-360, 110, [0x4a6a44, 0x5a7a4a, 0x6a8a5a], 1], [-520, 170, [0x5a6e70, 0x6a7a80, 0x7a8894], 2]], 30);
      P.grove('pine', 34);
      { const [px, z0, z1] = this.pond, wm = new T.MeshStandardMaterial({ color: P.lin(0x3a5a5c), roughness: .04, metalness: .35, transparent: true, opacity: .92 }), o = new T.Mesh(new T.PlaneGeometry(px * 2, z1 - z0), wm); o.rotation.x = -Math.PI / 2; o.position.set(0, .35, (z0 + z1) / 2); o.receiveShadow = true; S.add(o);
        const [sx, sz] = this.pond2, o2 = new T.Mesh(new T.CircleGeometry(1, 48), wm); o2.scale.set(4.9, 2.6, 1); o2.rotation.x = -Math.PI / 2; o2.position.set(sx, .18, sz); S.add(o2); }
      P.cloths([['한', '정', '식'], ['반', '가', '상']], { bg: ['#f4efe2', '#f4efe2'], fg: ['#2a1a10', '#2a1a10'] });
      const chung = P.lamps('chung'); P.shopLamps(chung, .6);
      (this.slamps || []).forEach(([x, y, z]) => P.halo(x, y, z, 2.6));
      P.steam([...(this.steamAt || []), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 22);
      P.birds(9, 0xfafafa, 1.6, [[-100, 100], [34, 56], [-160, -60]]);
      P.petals([0xffd9e3, 0xf9bfd0, 0xfff0f4], 'petal', 800); P.fireflies(100);
      /* 학의 검은 날개 끝 */
      this.birds.forEach(([G]) => { const tip = new T.Mesh(new T.SphereGeometry(.2, 6, 4), new T.MeshStandardMaterial({ color: 0x1a1a1a })); tip.scale.set(.6, .4, 1.4); tip.position.z = .55; G.add(tip); const red = new T.Mesh(new T.SphereGeometry(.12, 6, 4), new T.MeshStandardMaterial({ color: 0xd8281c })); red.position.set(0, .12, .5); G.add(red); });
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('gyeonghoe', W, { '낮': { sky: '#8cc4ec', fog: '#f1ecea', gnd: '#d0c8b4', ink: '#35523c', far: '#7fa0ae', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.55, hi: .55, dim: .42, dp: [-318, 172, -700] } });
})();
