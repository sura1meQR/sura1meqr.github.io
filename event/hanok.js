/* 한옥마을 장터: 비탈을 따라 층층이 오른 기와 한옥, 언덕 위 오목대, 돌담 골목, 장터 가게와 차양, 좌판, 순대국 솥, 하늘의 연 */
(function () {
  if (!window.KR || !KR.on('hanok')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xd4ccb8, GR2 = 0xbfb6a0, GR3 = 0xe2dbc9, WW = 0xf2ece0, WD = 0x7a5638;
  const W = KR.world({ leaf: 'green', kinds: { [GR]: 2, [GR2]: 2, [GR3]: 2, [WW]: 3, [WD]: 5 }, w: {
    hill: [0x4f6a40, 0x8a8a62, 0x7a9050],
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, pal, col, door, into, rnd } = X, { pick, ball, pipe, disc, rock, jar } = K, { KX, KR: KRX } = X;
      /* 한옥 한 채: 흰 벽, 나무 기둥, 회색 기와 */
      const hanok = (x, y, z, hw, hd, r = 0, big2) => { at(x, y, z, r); box(0, 0, 0, hw * 2 + 1.6, .7, hd * 2 + 1.4, GR2); for (let s = -hw - .7; s < hw + .7; s += .8) rock(s, .35, hd + .7, .38, .3, .2, pick([C.ST, C.ST2, C.ST3]), 8, 5);
        const h = big2 ? 3.2 : 2.7, n = Math.max(2, Math.round(hw / 1.6)); for (const e of [-1, 1]) { for (let i = 0; i <= n; i++) cyl(-hw + 2 * hw * i / n, .7, e * hd, .18, h, WD, .16, 8); cyl(e * hw, .7, 0, .18, h, WD, .16, 8); }
        box(0, .7, -hd + .05, hw * 2, h, .18, WW); for (const e of [-1, 1]) box(e * (hw - .05), .7, 0, .18, h, hd * 2, WW); box(0, .7 + h - .3, hd, hw * 2 + .3, .3, .3, WD); box(0, .7 + h * .35, hd - .1, hw * 2, .06, .06, WD);
        for (let i = 0; i < n; i++) { const xx = -hw + 2 * hw * (i + .5) / n; if (i % 2 === 0 || n === 2) K.lattice(xx, 1, hd - .06, 2 * hw / n - .5, h - .6); else { box(xx, .7, hd - .08, 2 * hw / n - .3, h - .3, .16, WW); for (let k = 0; k < 2; k++) box(xx - .3 + k * .6, 1.6, hd + .02, .04, 1.2, .03, WD); } }
        box(0, .7, hd + .7, hw * 2, .3, 1.2, C.WOOD2);
        pal({ RED: WD, GRN: WD, DGRN: 0x5a4030 }); roof({ y: .7 + h + .35, A: hw + 1.9, B: hd + 1.5, A1: hw * .62, H: big2 ? 3 : 2.5, g: .5, lift: big2 ? 1.1 : .9, wall: [hw, hd], wy: .7 + h + .3, plain: 1 }); at(0, 0, 0); };
      /* ───── 비탈 한옥마을 ───── */
      at(0, 0, 0); const terr = (z, y0, y1, w) => { box(0, y0, z, w, y1 - y0, 1.2, GR2); for (let s = -w / 2; s < w / 2; s += .8) for (let yy = y0 + .3; yy < y1; yy += .55) rock(s + rnd() * .2, yy, z + .62, .4, .28, .2, pick([C.ST, C.ST2, C.ST3, C.ST4]), 8, 5); };
      box(0, 0, -6, 60, 3, 16, GR2); terr(2, 0, 3, 48); box(0, 3, -18, 60, 4, 14, GR2); terr(-10.5, 3, 7, 44); box(0, 7, -30, 60, 5, 14, GR2); terr(-22.5, 7, 12, 40); box(0, 12, -42, 50, 5, 14, GR2); terr(-34.5, 12, 17, 30);
      for (let i = 0; i < 10; i++) box(0, i * .3, 2.6 - i * .5, 4, .3, .5, pick([GR, GR3])); for (let i = 0; i < 13; i++) box(0, 3 + i * .3, -9.6 - i * .5, 3.4, .32, .5, pick([GR, GR3])); for (let i = 0; i < 16; i++) box(0, 7 + i * .31, -21.6 - i * .5, 3, .32, .5, pick([GR, GR3]));
      hanok(-9, 3, -3, 4.4, 2.4, 0, 1); hanok(9.5, 3, -3.6, 4, 2.3, 0); hanok(-19, 3, -4.5, 3.2, 2.2, .15);
      hanok(-7, 7, -15.6, 3.6, 2.2, 0);       /* 전동성당: 붉은 벽돌과 회색 띠, 초록 둥근 지붕 세 개 */
      { at(10.5, 7, -18.6); const BR = 0xa8543a, BR2 = 0x8e4430, GY = 0xb8b4aa, DM = 0x4a8a6a; box(0, 0, -4, 7, 7.2, 12, BR); for (let y = 1; y < 7; y += 1.2) { box(0, y, 2.02, 7, .22, .04, GY); for (const e of [-1, 1]) box(e * 3.52, y, -4, .04, .22, 12, GY); }
        for (const e of [-1, 1]) { quad([e * 3.6, 7.2, 2.1], [e * 3.6, 7.2, -10.1], [0, 10, -10.1], [0, 10, 2.1], col(0x5a5a58)); } quad([-3.5, 7.2, 2.05], [3.5, 7.2, 2.05], [0, 9.8, 2.05], [0, 9.8, 2.05], col(BR));
        const tower = (x, w, h, dr) => { box(x, 0, 2.6, w, h, w, BR2); for (let y = 1.2; y < h; y += 1.6) box(x, y, 2.6 + w / 2 + .01, w, .2, .04, GY); box(x, h, 2.6, w + .3, .3, w + .3, GY); cyl(x, h + .3, 2.6, w * .42, w * .5, BR, w * .42, 8); into(door, () => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; quad([x + Math.cos(a) * w * .43 - Math.sin(a) * .12, h + .45, 2.6 + Math.sin(a) * w * .43 + Math.cos(a) * .12], [x + Math.cos(a) * w * .43 + Math.sin(a) * .12, h + .45, 2.6 + Math.sin(a) * w * .43 - Math.cos(a) * .12], [x + Math.cos(a) * w * .43 + Math.sin(a) * .12, h + .45 + w * .3, 2.6 + Math.sin(a) * w * .43 - Math.cos(a) * .12], [x + Math.cos(a) * w * .43 - Math.sin(a) * .12, h + .45 + w * .3, 2.6 + Math.sin(a) * w * .43 + Math.cos(a) * .12], col(0x3a3028)); } });
          grid((u, t) => { const a = u * TAU, b = t * Math.PI / 2, r = w * .48 * Math.cos(b) * (1 + .12 * Math.sin(b * 2)); return [x + Math.cos(a) * r, h + .3 + w * .5 + Math.sin(b) * w * dr, 2.6 - Math.sin(a) * r]; }, 16, 8, DM); cyl(x, h + .3 + w * .5 + w * dr, 2.6, .06, 1, GY, .06, 6); box(x - .3, h + .3 + w * .5 + w * dr + .6, 2.6, .6, .08, .08, GY); };
        tower(0, 3, 13.5, .85); tower(-3.3, 1.8, 10, .8); tower(3.3, 1.8, 10, .8);
        for (const x of [-1.6, 1.6]) { into(door, () => { quad([x - .45, 1, 2.08], [x + .45, 1, 2.08], [x + .45, 3.6, 2.08], [x - .45, 3.6, 2.08], col(0x3a3028)); grid((u, t) => [x + Math.cos(Math.PI * u) * .45 * t, 3.6 + Math.sin(Math.PI * u) * .45 * t, 2.08], 8, 1, 0x3a3028); }); } into(door, () => { quad([-.7, 0, 3.92], [.7, 0, 3.92], [.7, 2.4, 3.92], [-.7, 2.4, 3.92], col(0x5a3a28)); grid((u, t) => [Math.cos(Math.PI * u) * .7 * t, 2.4 + Math.sin(Math.PI * u) * .7 * t, 3.92], 8, 1, 0x5a3a28); }); grid((u, t) => [Math.cos(u * TAU) * .8 * t, 7.6 + Math.sin(u * TAU) * .8 * t, 3.92], 16, 1, 0x3a5a8a); at(0, 0, 0); } hanok(-17.5, 7, -16.8, 3, 2, .1);
      hanok(-9.5, 12, -27.6, 3.8, 2.2, 0, 1); hanok(8, 12, -27.4, 3.4, 2.1, 0); hanok(-20, 12, -29, 3, 2, .12); hanok(19, 12, -29, 3.2, 2.1, -.1);
      /* 돌담 골목 */
      for (const [z, y, w] of [[1.6, 3, 46], [-10.9, 7, 42], [-22.9, 12, 38]]) for (const e of [-1, 1]) K.giwaWall([e * 2.2, z], [e * w / 2, z], 1.7);
      /* 오목대: 언덕 위 정자 */
      at(0, 17, -40); box(0, 0, 0, 12, .8, 9, GR3); body(4.4, 3, .8, 3.2, 3, 2, 1, 1); pal({ RED: 0x8a3a2a, GRN: 0x3a7565, DGRN: 0x26544a }); roof({ y: 5.4, A: 7.2, B: 5.6, A1: 4, H: 4, g: .5, lift: 1.8, wall: [4.4, 3], wy: 5.3 });
      at(0, 0, 0); for (let i = 0; i < 24; i++) { const x = (rnd() - .5) * 46, z = -44 + rnd() * 8; if (Math.abs(x) < 8) continue; ball(x, 17 + 1.5, z, 2 + rnd(), 1.4 + rnd() * .6, 10, 6, pick([0x3f6a30, 0x4a7a36, 0x557f3a])); }
      /* ───── 양옆 장터 가게 ───── */
      K.shop({ roof: 'giwa', post: WD, beam: 0x5a4030, wall: WW, deco: ({ side, ball, disc, jar }) => {
        box(0, .8, .7, 9.2, 1.05, 1, 0x6a4a30); box(0, 1.85, .78, 9.6, .12, 1.3, 0x4a3220);
        if (side === 0) { for (let k = 0; k < 3; k++) { const x = -3 + k * 3; for (let j = 0; j < 3; j++) { cyl(x, 1.97 + j * .34, .7, .6, .3, j % 2 ? 0xb89356 : 0xcfae6e, .6, 16); } cyl(x, 2.99, .7, .6, .12, 0xcfae6e, .25, 16); } for (let k = 0; k < 10; k++) pipe([[-4 + k * .3, 2.02, 1.2], [-3.8 + k * .3, 2.02, 1.25]], [.1, .1], 0x3a2418, 6); }
        else { for (let k = 0; k < 4; k++) { const x = -3.4 + k * 2.2; cyl(x, 1.97, .7, .5, .3, 0x2a2a2a, .45, 16); cyl(x, 2.26, .7, .46, .02, 0xc8381c, .46, 16); } }
        for (let k = 0; k < 4; k++) jar(2.2 + k * 1.2, .8, -2.4, .5);
      } });
      /* 장터 차양 */
      at(0, 0, 0); for (const HX of [KX, KRX]) for (let i = 0; i < 3; i++) { const x = HX + (-6.4 + i * 6.4); for (const e of [-1, 1]) cyl(x + e * 2.6, 0, 39.6, .06, 2.9, C.WOOD3, .06, 6); grid((u, t) => [x + (u - .5) * 5.8, 4.2 - t * 1.3 + Math.sin(u * Math.PI) * .15, 36.8 + t * 2.9], 8, 3, 0xf4ecd8); box(x, .02, 38.4, 5, .3, 2.4, 0xa88a58); }
      for (const HX of [KX, KRX]) { const s = HX < 0; for (let i = 0; i < 3; i++) { const x = HX + (-6.4 + i * 6.4); for (let k = 0; k < 4; k++) { const bx = x - 1.8 + k * 1.2; cyl(bx, .32, 38.4, .45, .3, 0xb89356, .5, 12); for (let j = 0; j < 5; j++) ball(bx - .2 + (j % 3) * .2, .72 + (j > 2 ? .14 : 0), 38.3 + (j % 2) * .2, s ? .16 : .13, s ? .22 : .13, 8, 5, s ? pick([0xf4f0e6, 0x8ac84a]) : pick([0xd8281c, 0x3f8a2a, 0xf4a020, 0x8a3a6a])); } } }
      /* ───── 길 ───── */
      K.path(25, 50, [GR, GR2, GR3, GR]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3);
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) K.post(e * 4.05, zz, .9);
      K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 짚 좌판과 광주리 ───── */
      at(-12.2, 0, 45.8, .06); for (const [dx, dz] of [[-2.2, -.6], [2.2, -.6], [0, 1.4]]) { grid((u, t) => [dx + (u - .5) * 3.6, .04, dz + (t - .5) * 2], 6, 4, 0xc9a867); for (let i = 0; i < 4; i++) { const bx = dx - 1.2 + i * .8; cyl(bx, .05, dz, .35, .26, 0xb89356, .42, 12); for (let j = 0; j < 4; j++) ball(bx - .12 + (j % 2) * .24, .38, dz - .1 + (j >> 1) * .2, .14, .14, 7, 5, pick([0xd8281c, 0xf4f0e6, 0x8ac84a, 0xf4a020, 0x6a3a8a, 0xe8d0a0])); } }
      for (let i = 0; i < 3; i++) { ball(-4.4 + i * .6, .5, 1.5, .45, .55, 10, 7, 0xdcefc8); ball(-4.4 + i * .6, .95, 1.5, .5, .3, 10, 5, 0x5a9a3a); } for (let i = 0; i < 5; i++) pipe([[3.5 + i * .3, .1, 1.6], [3.6 + i * .3, .9, 1.5]], [.12, .05], 0xf4f4ec, 6);
      at(0, 0, 0); K.stove(14.4, 46.2, 1.1);
      at(13.6 - 3, 0, 46.4); box(0, 0, 0, 2.4, .8, 1.3, C.WOOD2); for (let k = 0; k < 4; k++) cyl(-.75 + k * .5, .8, 0, .18, .12, 0xf4f0e6, .22, 10);
      /* 평상 */
      at(25.4, 0, 43.6, -.2); box(0, 0, 0, 5, .05, 3, 0x9a8a6a); for (const e of [-1, 1]) for (const f of [-1, 1]) box(e * 2.2, 0, f * 1.2, .22, .75, .22, C.WOOD3); box(0, .75, 0, 4.8, .14, 2.8, C.WOOD2); box(-.5, .89, 0, 1.6, .4, 1, C.WOOD); box(-.5, 1.29, 0, 1.8, .06, 1.2, 0x5a3a24); grid((u, t) => { const a = u * TAU, r = .26 * Math.sin(Math.PI * (.15 + t * .7)) + .1; return [-.8 + Math.cos(a) * r, 1.35 + t * .45, -Math.sin(a) * r]; }, 14, 5, C.BRASS); for (const [x, zz] of [[-.1, .3], [.1, -.3]]) cyl(x, 1.35, zz, .2, .14, 0xf4f0e6, .26, 12);
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6]);
      K.front([GR, GR2, GR3], [0xf48fb0, 0xffd0de, 0xe85f8c, 0xffffff]);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 156, [8, 4, -8]));
      P.mountains([[-330, 95, [0x4a6a44, 0x5a7a4a, 0x6a8a5a], 2], [-480, 150, [0x5a6e70, 0x6a7a80, 0x7a8894], 4]], 28);
      P.grove('pine', 28);
      P.cloths([['순', '대', '국'], ['찌', '개', '집']], { bg: ['#efe6d0', '#efe6d0'], fg: ['#1a1614', '#8a1a10'] });
      const chung = P.lamps('chung'); P.hang(chung, this.posts, .62); P.shopLamps(chung, .6);
      P.kites([[-24, 38, -20, 'shield', '#c3261c'], [-9, 44, -40, 'ray', '#f0c040'], [12, 41, -30, 'shield', '#2a7a3a'], [28, 35, -14, 'ray', '#3a6ad8'], [3, 48, -60, 'ray', '#e84a8a']]);
      const bl = []; for (const e of [-1, 1]) bl.push(...P.strand([e * 9.8, 7.3, 36.8], [e * 20.4, 7.3, 36.8], .8, 12)); P.bulbs(bl);
      P.steam([...(this.steamAt || []), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 22); P.fire(this.fires || []);
      P.fireflies(110);
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('hanok', W);
})();
