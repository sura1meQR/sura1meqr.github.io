/* 숭례문 야시장: 숭례문과 성곽, 포장마차 골목, 족발·보쌈 가게, 해치, 떡볶이 수레, 도시 불빛 */
(function () {
  if (!window.KR || !KR.on('sungnyemun')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xc9c1ae, GR2 = 0xb3ab98, GR3 = 0xddd6c6;
  const W = KR.world({ leaf: 'green', kinds: { [GR]: 2, [GR2]: 2, [GR3]: 2 }, w: {
    hill: [0x4a5e44, 0x7a806c, 0x6a7a50],
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, pal, col, door, into, rnd } = X, { pick, ball, rock, pipe, disc, arch, jar, pocha } = K;
      /* ───── 숭례문 ───── */
      const TZ = -4; at(0, 0, TZ);
      box(0, 0, 0, 30, 7.5, 11, GR2); for (let r = 0; r < 9; r++) { const y = r * .83; box(0, y, 5.52, 30, .05, .04, 0x8a8474); let x = -15 + (r % 2) * .8; while (x < 15) { const w = 1.3 + rnd() * .8; if (Math.abs(x) > 3.3 || y > 5.6) box(x, y + .05, 5.53, .05, .78, .04, 0x8a8474); x += w; } }
      for (let i = 0; i < 60; i++) { const x = -14.5 + rnd() * 29, y = rnd() * 7; if (Math.abs(x) < 3.4 && y < 5.8) continue; box(x, y, 5.52, .9 + rnd() * .6, .7, .06, pick([GR, GR3, GR2])); }
      into(door, () => { quad([-2.6, 0, 5.56], [2.6, 0, 5.56], [2.6, 3.1, 5.56], [-2.6, 3.1, 5.56], col(0x9a7048)); grid((u, t) => [Math.cos(Math.PI * u) * 2.6 * t, 3.1 + Math.sin(Math.PI * u) * 2.6 * t, 5.56], 14, 1, 0x9a7048); });
      for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; at(Math.cos(a) * 3.05, 0, TZ, 0); box(0, 3.1 + Math.sin(a) * 3.05 - .3, 5.6, .55, .6, .2, GR3); } at(0, 0, TZ); box(0, 7.5, 0, 30.4, .3, 11.4, GR3);
      for (const e of [-1, 1]) { box(e * 21, 0, -1, 12.5, 6, 6, GR2); box(e * 21, 6, -1, 12.7, .25, 6.2, GR3); for (let i = 0; i < 11; i++) { box(e * (15.5 + i * 1.1), 6.25, 1.8, .7, .9, .5, GR); } box(e * 21, 6.25, 1.8, 12.5, .35, .5, GR); for (let r = 0; r < 7; r++) box(e * 21, r * .85, 2.02, 12.5, .04, .03, 0x8a8474); }
      /* 문루 두 층 */
      box(0, 7.8, 0, 24.5, .5, 9.6, GR3); for (let i = 0; i < 24; i++) { const x = -11.5 + i; box(x, 8.3, 4.55, .2, 1, .2, 0x8a3a2a); } band([[-11.8, 9.2, 4.55], [11.8, 9.2, 4.55]], .22, .12, 0x8a3a2a);
      body(10.6, 3.8, 8.3, 3.5, 5, 2, 1.1, 0);
      roof({ y: 13.2, A: 14.6, B: 7.6, A1: 9.3, B1: 2.3, H: 2.1, lift: 1.7, wall: [10.6, 3.8], wy: 13.2 });
      body(9, 2.4, 14.4, 2.8, 5, 1, 1, 0);
      roof({ y: 18.6, A: 13.2, B: 6.6, A1: 6.4, H: 5.2, g: 1, lift: 2, wall: [9, 2.4], wy: 18.6 });
      this.plaque = [0, 16.35, TZ + 2.56];
      /* ───── 포장마차 골목 ───── */
      for (const e of [-1, 1]) [27.5, 33.2, 38.9].forEach((zz, i) => pocha(e * 7, zz, -e * Math.PI / 2, [0xe8742a, 0xd8281c, 0x2a6ab0, 0xe8a82a][(i + (e > 0 ? 1 : 0)) % 4], 4.4, 3));
      /* 양옆 족발·보쌈집 */
      K.shop({ roof: 'giwa', deco: ({ side, pipe, ball, disc, jar }) => {
        box(0, .8, .7, 9.2, 1.05, 1, 0x7a3a22); box(0, 1.85, .78, 9.6, .12, 1.3, 0x3a2216);
        for (let p = 0; p < 4; p++) { const x = -3.4 + p * 2.3; cyl(x, 1.97, .7, .7, .06, 0xf4f0e6, .75, 18); if (side === 0) for (let k = 0; k < 9; k++) { const a = k * 2.4, r = (k % 3) * .2; ball(x + Math.cos(a) * r, 2.15 + (k > 5 ? .12 : 0), .7 + Math.sin(a) * r * .6, .22, .13, 10, 6, pick([0x6a2a10, 0x7a3416, 0x5a220c]), .14); } else { for (let k = 0; k < 8; k++) box(x - .4 + k * .11, 2.03, .7, .09, .14, .5, k % 2 ? 0xf0c8b8 : 0xe8b0a0); ball(x, 2.1, .25, .22, .08, 10, 5, 0x6f9e40); } }
        box(-1.8, .8, -1.7, 4.4, 1.1, 1.4, 0x8a7a6a); for (let k = 0; k < 2; k++) { const x = -3 + k * 2.4; cyl(x, 1.9, -1.7, .72, .6, 0x2a2a2a, .68, 20); cyl(x, 2.45, -1.7, .66, .02, 0x5a2a10, .66, 20); } for (let k = 0; k < 3; k++) jar(3 + k * 1.25, .8, -2.4, .5);
      } });
      /* ───── 해치 한 쌍 ───── */
      for (const e of [-1, 1]) { at(e * 4.2, 0, 45); box(0, 0, 0, 1.6, 1.3, 2.3, GR3); box(0, 1.3, 0, 1.75, .14, 2.45, GR); const c = 0xb8b2a4, c2 = 0x9a948a, y = 1.44;
        ball(0, y + .55, -.35, .6, .5, 12, 8, c, .6); ball(0, y + 1.05, .15, .52, .66, 12, 8, c, .5); for (const f of [-1, 1]) { pipe([[f * .3, y + .85, .4], [f * .32, y + .1, .62]], [.18, .15], c, 8); ball(f * .45, y + .3, -.3, .32, .32, 10, 7, c); }
        ball(0, y + 1.85, .45, .55, .5, 14, 9, c, .5); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; ball(Math.cos(a) * .52, y + 1.85 + Math.sin(a) * .5, .3, .16, .16, 6, 4, c2); } pipe([[0, y + 2.3, .55], [0, y + 2.75, .5], [.05, y + 2.95, .35]], [.1, .07, .03], c2, 6);
        ball(0, y + 1.72, .92, .28, .2, 10, 7, c, .2); for (const f of [-1, 1]) ball(f * .19, y + 2.02, .9, .09, .09, 7, 5, 0x2a2a2a); ball(0, y + 1.55, .98, .15, .07, 8, 5, 0x5a2a22); at(0, 0, 0); }
      /* 길과 다리 */
      K.path(25, 50, [GR, GR2, GR3, GR]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3); K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 떡볶이·어묵 수레 ───── */
      at(-12.2, 0, 45.8, .08); box(0, 0, 0, 5.4, .9, 2.4, C.STEEL2); box(0, .9, 0, 5.6, .08, 2.6, C.STEEL); for (const e of [-1, 1]) for (const f of [-1, 1]) cyl(e * 2.6, .9, f * 1.2, .05, 2.2, C.STEEL2, .05, 6); grid((u, t) => [(u - .5) * 6, 3.1 + Math.sin(t * Math.PI) * .5, (t - .5) * 3], 6, 8, 0xd8281c); for (const e of [-1, 1]) for (let i = 0; i < 4; i++) cyl(e * 2.2 + (i - 1.5) * .4, 0, 1.6, .25, .6, pick([0xd8281c, 0x2a5ab0]), .28, 8);
      box(-1.2, .98, 0, 2.6, .12, 1.8, 0x2a2a2a); box(-1.2, 1.1, 0, 2.4, .04, 1.6, 0xd8381c); for (let i = 0; i < 24; i++) { const a = rnd() * TAU, r = rnd() * .7; pipe([[-1.2 + Math.cos(a) * r * 1.3 - .12, 1.18, Math.sin(a) * r], [-1.2 + Math.cos(a) * r * 1.3 + .12, 1.18, Math.sin(a) * r + .04]], [.06, .06], 0xf0a080, 6); }
      box(1.4, .98, 0, 2.2, .45, 1.6, C.STEEL2); box(1.4, 1.41, 0, 2.1, .02, 1.5, 0xc8a050); for (let i = 0; i < 10; i++) { const x = .6 + (i % 5) * .38, zz = -.4 + (i / 5 | 0) * .8; pipe([[x, 1.3, zz], [x + .05, 2.05, zz]], [.015, .015], 0xd8c8a0, 4); for (let k = 0; k < 3; k++) box(x, 1.45 + k * .14, zz, .16, .1, .04, 0xd8a870); }
      this.steamAt = [[-1.2, 1.3, 45.8, .5], [1.4, 1.5, 45.8, .5]];
      /* ───── 오른쪽 앞: 족발 솥과 보쌈 판 ───── */
      at(13.6, 0, 46.4, -.06); box(0, 0, 0, 7.4, .4, 3.4, GR3); box(-1.4, .4, 0, 3.6, .9, 2.2, 0x6a3a22); box(-1.4, 1.3, 0, 3.8, .08, 2.4, 0x3a2216); for (let k = 0; k < 10; k++) { const a = k * 2.4, r = (k % 4) * .3; ball(-1.4 + Math.cos(a) * r, 1.52 + (k > 6 ? .15 : 0), Math.sin(a) * r * .6, .26, .15, 10, 6, pick([0x6a2a10, 0x7a3416]), .16); } at(0, 0, 0); K.stove(13.6 + 2.3, 46.4, 1);
      at(25.4, 0, 43.6, -.2); pocha(25.4, 43.6, -.3, 0xe8742a, 4.6, 3.2);
      /* 바깥 성곽 담 */
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6]);
      K.front([GR, GR2, GR3], [0xf48fb0, 0xffd0de, 0xe85f8c, 0xffffff]);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 150));
      P.mountains([[-640, 170, [0x4a5a60, 0x5a6a72, 0x6a7a86]]], 30);
      P.city([-420, -230], [-520, 520], 190, [14, 80]);
      P.grove('round', 30);
      P.cloths([['족', '발', '집'], ['보', '쌈', '집']], { bg: ['#b5202a', '#b5202a'], fg: ['#fff3d0', '#fff3d0'], solid: 1, border: '#f0c868' });
      const red = P.lamps('red'), chung = P.lamps('chung'); P.hang(chung, this.posts, .62); P.shopLamps(red, .6);
      { const t = P.tex(200, 560, (k) => { k.fillStyle = '#1c1a18'; k.fillRect(0, 0, 200, 560); k.strokeStyle = '#d8b25a'; k.lineWidth = 10; k.strokeRect(8, 8, 184, 544); k.fillStyle = '#f2e6c8'; k.font = `700 150px ${P.SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; ['崇', '禮', '門'].forEach((c, i) => k.fillText(c, 100, 105 + i * 175)); }), o = new T.Mesh(new T.PlaneGeometry(.95, 2.65), new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .25, roughness: .6 })); o.position.set(...this.plaque); S.add(o); }
      const bl = []; for (const zz of [27.5, 33.2, 38.9]) bl.push(...P.strand([-5, 3.3, zz], [5, 3.3, zz + 2.8], .7, 10)); for (const e of [-1, 1]) { bl.push(...P.strand([e * 5, 3.3, 25.5], [e * 5, 3.3, 42], 1, 16)); bl.push(...P.strand([e * 5, 3.3, 42], [e * 1.8, 5.2, 9.2 - 4 + 2], 1.2, 12)); } P.bulbs(bl);
      for (const e of [-1, 1]) P.halo(e * 10, 2, 2.4, 9); P.halo(0, 3.4, 1.8, 7);
      P.steam([...this.steamAt, ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 26); P.fire(this.fires || []);
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('sungnyemun', W, { '밤': { sky: '#0a1430', fog: '#2e3a58', ink: '#0a1424', far: '#2c4264', si: .8, dp: [-318, 172, -700] } });
})();
