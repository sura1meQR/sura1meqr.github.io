/* 수원화성 통닭거리: 장안문과 옹성, 여장 성벽과 오방색 깃발, 통닭집 두 채, 가마솥 통닭, 치맥 식탁, 산 위 성곽, 불꽃놀이 */
(function () {
  if (!window.KR || !KR.on('hwaseong')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xcfc6b0, GR2 = 0xb8ae96, GR3 = 0xe0d8c6, BRK = 0x8a8478, BRK2 = 0x6f6a60;
  const W = KR.world({ leaf: 'autumn', fruit: 0, kinds: { [GR]: 2, [GR2]: 2, [GR3]: 2, [BRK]: 2, [BRK2]: 2 }, w: {
    hill: [0x55653f, 0x8e8a62, 0x7f8a4a],
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, col, door, into, rnd } = X, { pick, ball, pipe, disc, jar, pocha } = K;
      /* 여장: 성벽 위 총안 난 담 */
      const parapet = (x0, x1, y, z, c = BRK) => { const n = Math.floor((x1 - x0) / 2.1); for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n; box(x, y, z, (x1 - x0) / n - .28, 1.3, .55, c); box(x, y + 1.3, z, (x1 - x0) / n - .2, .16, .65, GR3); box(x, y + .5, z + .29, .22, .3, .03, 0x2a2a2a); } };
      /* ───── 장안문 ───── */
      const TZ = -6; at(0, 0, TZ);
      box(0, 0, 0, 28, 7, 11, GR2); for (let r = 0; r < 9; r++) { box(0, r * .78, 5.52, 28, .05, .04, 0x8a8474); let x = -14 + (r % 2) * .7; while (x < 14) { if (Math.abs(x) > 3.2 || r > 6) box(x, r * .78 + .05, 5.53, .05, .73, .04, 0x8a8474); x += 1.2 + rnd() * .8; } }
      into(door, () => { quad([-2.5, 0, 5.56], [2.5, 0, 5.56], [2.5, 3, 5.56], [-2.5, 3, 5.56], col(0x9a7048)); grid((u, t) => [Math.cos(Math.PI * u) * 2.5 * t, 3 + Math.sin(Math.PI * u) * 2.5 * t, 5.56], 14, 1, 0x9a7048); }); pipe(Array.from({ length: 15 }, (_, i) => { const a = Math.PI * i / 14; return [Math.cos(a) * 2.85, 3 + Math.sin(a) * 2.85, 5.6]; }), Array(15).fill(.3), GR3, 6);
      box(0, 7, 0, 28.4, .3, 11.4, GR3); parapet(-14, -5.2, 7.3, 5.3); parapet(5.2, 14, 7.3, 5.3);
      /* 옹성: 반달 모양 벽 */
      { const R = 11, a0 = .25, a1 = Math.PI - .25, n = 40; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + .5) / n, aa = a0 + (a1 - a0) * i / n, ab = a0 + (a1 - a0) * (i + 1) / n; if (Math.abs(Math.cos(a)) < .14) continue; const P = (aa2, r, y) => [Math.cos(aa2) * r, y, 5.5 + Math.sin(aa2) * r * .75]; quad(P(aa, R, 0), P(ab, R, 0), P(ab, R, 5.6), P(aa, R, 5.6), col(GR2)); quad(P(ab, R - 1.8, 5.6), P(aa, R - 1.8, 5.6), P(aa, R, 5.6), P(ab, R, 5.6), col(GR3)); quad(P(ab, R - 1.8, 0), P(aa, R - 1.8, 0), P(aa, R - 1.8, 5.6), P(ab, R - 1.8, 5.6), col(GR)); if (i % 2 === 0) { const p = P(a, R - .3, 5.6); box(p[0], 5.6, p[2], 1.2, 1.2, .5, BRK); box(p[0], 6.8, p[2], 1.3, .14, .6, GR3); } for (let r = 1; r < 7; r++) { const p1 = P(aa, R + .01, r * .8), p2 = P(ab, R + .01, r * .8); band([p1, p2], .04, .02, 0x8a8474); } }
        for (const e of [-1, 1]) { const a = Math.PI / 2 - e * .14; at(0, 0, TZ); } into(door, () => { quad([-2.2, 0, 5.5 + R * .75 + .02], [2.2, 0, 5.5 + R * .75 + .02], [2.2, 3.6, 5.5 + R * .75 + .02], [-2.2, 3.6, 5.5 + R * .75 + .02], col(0x7a5a3a)); }); }
      /* 문루 */
      box(0, 7.3, 0, 23.5, .45, 9.4, GR3); body(10, 3.6, 7.75, 3.4, 5, 2, 1.1, 0); roof({ y: 12.6, A: 14, B: 7.4, A1: 8.8, B1: 2.2, H: 2, lift: 1.7, wall: [10, 3.6], wy: 12.6 });
      body(8.6, 2.3, 13.6, 2.7, 5, 1, 1, 0); roof({ y: 17.7, A: 12.6, B: 6.3, A1: 7.6, H: 5.6, g: .5, lift: 2.1, wall: [8.6, 2.3], wy: 17.7 });
      this.plaque = [0, 15.2, TZ + 2.46];
      /* 양쪽 성벽과 치, 포루 */
      for (const e of [-1, 1]) { box(e * 22, 0, -1, 16, 6.2, 7, GR2); box(e * 22, 6.2, -1, 16.2, .25, 7.2, GR3); parapet(e > 0 ? 14 : -30, e > 0 ? 30 : -14, 6.45, 2.3); for (let r = 0; r < 8; r++) box(e * 22, r * .78, 2.52, 16, .04, .03, 0x8a8474);
        at(e * 26, 0, TZ + 1); box(0, 0, 4.5, 5, 6.2, 4, GR2); box(0, 6.2, 4.5, 5.2, .25, 4.2, GR3); body(2.1, 1.5, 6.45, 2.4, 2, 1, 0, 1); roof({ y: 9.2, A: 3.9, B: 3.2, A1: 2, H: 1.8, g: .5, lift: .9, wall: [2.1, 1.5], wy: 9.1, plain: 1 }); at(0, 0, TZ);
        this.flagPos = (this.flagPos || []).concat([[e * 9.4, 9.2, TZ + 5.4], [e * 14.5, 8.6, TZ + 2.4], [e * 19.5, 8.6, TZ + 2.4], [e * 29.5, 8.6, TZ + 2.4]]); }
      for (const [x, y, z] of this.flagPos) { at(0, 0, 0); cyl(x, y - 1.8, z, .06, 4.8, C.WOOD3, .05, 6); ball(x, y + 3.05, z, .1, .14, 6, 4, 0xd8b25a); }
      /* ───── 양옆 통닭집 ───── */
      K.shop({ roof: 'giwa', deco: ({ side, ball, disc, pipe }) => {
        box(0, .8, .7, 9.2, 1.05, 1, 0x5a3520); box(0, 1.85, .78, 9.6, .12, 1.3, C.STEEL);
        for (let p = 0; p < 4; p++) { const x = -3.4 + p * 2.3; cyl(x, 1.97, .75, .7, .28, 0xd8a040, .8, 16); for (let k = 0; k < 14; k++) { const a = k * 2.4, r = (k % 4) * .16; ball(x + Math.cos(a) * r, 2.3 + (k > 8 ? .16 : 0) + (k % 3) * .05, .75 + Math.sin(a) * r * .8, .17, .13, 8, 5, pick([0xc8781e, 0xb8661a, 0xd88a2a, 0x9a4a14]), .14); } }
        for (let k = 0; k < 3; k++) { const x = -3.4 + k * 2.4; box(x, .8, -1.9, 1.9, 1.2, 1.3, C.STEEL2); box(x, 2, -1.9, 2, .1, 1.4, C.STEEL); box(x, 2.0, -1.9, 1.6, .02, 1, 0xd8a040); pipe([[x, 2.1, -2.5], [x, 2.9, -2.5], [x, 2.9, -1.9]], [.03, .03, .03], C.STEEL2, 5); }
        for (let k = 0; k < 6; k++) { const x = 2.3 + (k % 3) * .6, zz = -2.3 + (k / 3 | 0) * .6; cyl(x, 1.85, zz, .17, .42, 0xf4e090, .17, 10); cyl(x, 2.27, zz, .17, .08, 0xfffef4, .17, 10); }
      } });
      /* ───── 길: 깃대와 판석 ───── */
      K.path(25, 50, [GR, GR2, GR3, GR]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3);
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) K.post(e * 4.05, zz, .9);
      for (const e of [-1, 1]) { at(e * 4.3, 0, 45); box(0, 0, 0, 1.4, .8, 1.4, GR3); cyl(0, .8, 0, .1, 8, C.WOOD3, .07, 8); ball(0, 8.9, 0, .2, .3, 8, 6, 0xd8b25a); this.flagPos.push([e * 4.3, 8.6, 45]); at(0, 0, 0); }
      K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 가마솥 통닭 ───── */
      at(-12.2, 0, 45.8); box(0, 0, 0, 7, .4, 3.6, GR3); at(0, 0, 0); for (const dx of [-1.6, 1.6]) { K.stove(-12.2 + dx, 45.6, 1.05); const x = -12.2 + dx; disc(x, 1.9, 45.6, .82, 0xd8a040, 18); for (let k = 0; k < 7; k++) { const a = k * 2.4, r = (k % 3) * .25; ball(x + Math.cos(a) * r, 1.98, 45.6 + Math.sin(a) * r, .2, .12, 8, 5, pick([0xc8781e, 0xd88a2a]), .15); } }
      at(-12.2, 0, 45.8); box(-3.2, .4, 1, .8, .9, .8, 0x6a4a30); for (let i = 0; i < 6; i++) cyl(-3.2 + (i % 3 - 1) * .2, 1.3 + (i / 3 | 0) * .18, 1, .07, .9, C.WOOD2, .07, 6); at(0, 0, 0);
      /* ───── 오른쪽 앞: 치맥 식탁 ───── */
      const table = (x, z, r) => { at(x, 0, z, r); cyl(0, 0, 0, .3, .72, C.STEEL2, .2, 10); box(0, .72, 0, 2.2, .06, 1.2, 0x2a6ab0); for (const e of [-1, 1]) for (let k = 0; k < 2; k++) cyl((k - .5) * 1.1, 0, e * 1.05, .2, .45, pick([0xd8281c, 0x2a5ab0]), .22, 8); cyl(-.3, .78, 0, .4, .22, 0xd8a040, .46, 14); for (let k = 0; k < 8; k++) { const a = k * 2.4, r = (k % 3) * .12; ball(-.3 + Math.cos(a) * r, 1.02 + (k % 2) * .05, Math.sin(a) * r, .13, .1, 7, 5, pick([0xc8781e, 0xd88a2a, 0x9a4a14])); } for (const e of [-1, 1]) { cyl(.5, .78, e * .3, .13, .34, 0xf4e090, .13, 10); cyl(.5, 1.12, e * .3, .13, .07, 0xfffef4, .13, 10); } at(0, 0, 0); };
      at(13.6, 0, 46.4); box(0, 0, 0, 7.6, .25, 3.8, GR3); at(0, 0, 0); table(11.6, 46.4, .1); table(15.6, 46.2, -.1);
      pocha(25.4, 43.6, -.3, 0xd8281c, 4.6, 3.2);
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6], 2.2, GR2, GR3);
      K.front([GR, GR2, GR3], [0xf4d03a, 0xf0a030, 0xffffff, 0xe8603a]);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 152, [8, 3, -8]));
      P.mountains([[-330, 80, [0x9a6a3a, 0x7a7a4a, 0x6a7a4a]], [-460, 130, [0x6a7058, 0x6a7a70, 0x6f7e88]], [-620, 180, [0x5f6e78, 0x6a7a86, 0x7a8894]]], 26);
      /* 산등성이를 따라 굽이치는 성곽 */
      { const p = [], c = [], ix = [], q = new T.Color(), A = P.lin(0x8a8478), B2 = P.lin(0x5f5a52); let base = 0; const ridge = (x) => 80 * (.42 + .3 * Math.sin(x * .006) + .16 * Math.sin(x * .017) + .08 * Math.sin(x * .041) + .04 * Math.sin(x * .11)) - 6;
        const seg = (x0, x1, y0, y1, z0, z1, h) => { const a = [[x0, y0, z0], [x1, y1, z1], [x1, y1 + h, z1], [x0, y0 + h, z0]]; a.forEach((v, i) => { p.push(...v); q.copy(i > 1 ? A : B2); c.push(q.r, q.g, q.b); }); ix.push(base, base + 1, base + 2, base, base + 2, base + 3); base += 4; };
        for (let x = -420; x < 420; x += 4) { const y0 = ridge(x), y1 = ridge(x + 4), z0 = -326 + Math.sin(x * .01) * 30, z1 = -326 + Math.sin((x + 4) * .01) * 30; seg(x, x + 4, y0 - 1, y1 - 1, z0 + 2, z1 + 2, 3); if ((x / 4) % 2 === 0) seg(x, x + 2.2, y0 + 2, y0 + 2.1, z0 + 2, z0 + 2, 1.2); }
        P.mesh(p, c, ix, 40, 3); }
      P.grove('pine', 30);
      P.cloths([['통', '닭', '집'], ['치', '맥', '집']], { bg: ['#f0c040', '#f0c040'], fg: ['#5a1a0a', '#5a1a0a'], solid: 1, border: '#5a1a0a' });
      const chung = P.lamps('chung'), red = P.lamps('red'); P.hang(chung, this.posts, .62); P.shopLamps(red, .6);
      { const t = P.tex(560, 180, (k) => { k.fillStyle = '#1c1a18'; k.fillRect(0, 0, 560, 180); k.strokeStyle = '#d8b25a'; k.lineWidth = 10; k.strokeRect(8, 8, 544, 164); k.fillStyle = '#f2e6c8'; k.font = `700 120px ${P.SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; ['門', '安', '長'].forEach((c2, i) => k.fillText(c2, 100 + i * 180, 96)); }), o = new T.Mesh(new T.PlaneGeometry(2.6, .84), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .25, roughness: .6 })); o.position.set(...this.plaque); S.add(o); }
      const FC = ['#c3261c', '#1f3f8a', '#f0c040', '#2a7a3a', '#f4f0e6'];
      this.flagPos.forEach(([x, y, z], i) => P.flag([x + .05, y + 2.9, z], 3, 2, (k) => { k.fillStyle = FC[i % 5]; k.fillRect(0, 0, 256, 175); k.fillStyle = FC[(i + 2) % 5]; for (let j = 0; j < 6; j++) { k.beginPath(); k.moveTo(j * 43, 175); k.lineTo(j * 43 + 21, 150); k.lineTo(j * 43 + 43, 175); k.fill(); } k.fillStyle = i % 5 === 2 ? '#1a1614' : '#fff3d0'; k.font = `700 100px ${P.SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(['帥', '令', '華', '城', '雞'][i % 5], 128, 80); }, 0));
      const bl = []; for (const e of [-1, 1]) { bl.push(...P.strand([e * 4.05, 3.7, 28.5], [e * 4.05, 3.7, 40.3], 1, 14)); bl.push(...P.strand([e * 9.8, 7.3, 36.8], [e * 20.4, 7.3, 36.8], .8, 12)); bl.push(...P.strand([e * 8.6, 3.4, 44.8], [e * 18.6, 3.4, 47.8], .6, 10)); } for (const zz of [28.5, 34.5, 40.3]) bl.push(...P.strand([-4.05, 3.7, zz], [4.05, 3.7, zz], .8, 8)); P.bulbs(bl);
      P.steam([...(this.steamAt || []), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 26); P.fire(this.fires || []);
      P.petals([0xd8481e, 0xf08a24, 0xf4c23a], 'leaf', 500); P.fireworks(50, 170);
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('hwaseong', W);
})();
