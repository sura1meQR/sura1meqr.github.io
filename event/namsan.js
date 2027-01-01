/* 남산타워 야경: 남산과 N서울타워, 팔각정, 케이블카, 도시 불빛, 고깃집 두 채, 포장마차, 숯불 식탁, 불꽃놀이 */
(function () {
  if (!window.KR || !KR.on('namsan')) return; const C = KR.C, TAU = KR.TAU;
  const GR = 0xc9c1ae, GR2 = 0xb3ab98, GR3 = 0xddd6c6;
  const W = KR.world({ leaf: 'green', kinds: { [GR]: 2, [GR2]: 2, [GR3]: 2 }, w: {
    hill: [0x3f5a3a, 0x6f7a5c, 0x5a7a44], orbTall: 300,
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, roof, body, col, door, into, rnd } = X, { pick, ball, pipe, disc, jar, pocha, bbq } = K, { KX, KR: KRX, KZ } = X;
      /* ───── 남산으로 오르는 계단 광장 ───── */
      at(0, 0, 0); box(0, 0, 0, 44, .3, 22, GR2); for (let i = 0; i < 14; i++) box(0, 0, 8 - i * .9, 9 - i * .1, .3 + i * .35, .92, i % 2 ? GR : GR3); box(0, 5, -9, 44, .25, 6, GR3);
      for (const e of [-1, 1]) { for (let i = 0; i < 14; i++) { box(e * 4.9, .3 + i * .35, 8 - i * .9, .3, 1, .3, GR3); } band([[e * 4.9, 1.3, 8], [e * 4.9, 6.2, -4.6]], .14, .08, C.STEEL); for (let x = 6; x < 22; x += 2.4) { box(e * x, .3, 4, 1.8, .6, 1.8, GR3); ball(e * x, 1.3, 4, .9, .75, 10, 7, pick([0x3f7a2e, 0x4d8a36])); } }
      /* 성곽길 */
      for (const e of [-1, 1]) { box(e * 15, 5.2, -11, 14, 2, 1.2, GR2); for (let i = 0; i < 6; i++) box(e * (9 + i * 2.3), 7.2, -11, 1.5, .8, 1.2, GR); }
      /* 팔각정 */
      at(-16, 0, -28); cyl(0, 0, 0, 4.6, 9, GR2, 4.2, 8); box(0, 9, 0, 0, 0, 0, GR); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + TAU / 16, x = Math.sin(a) * 3.2, z = Math.cos(a) * 3.2; cyl(x, 9, z, .2, 3, 0x8a3a2a, .18, 8); const b = (i + 1) / 8 * TAU + TAU / 16; band([[x, 12.1, z], [Math.sin(b) * 3.2, 12.1, Math.cos(b) * 3.2]], .3, .28, 0x3a7565); }
      const Rr = 4.8, y0 = 12.6, H = 3.2; for (let i = 0; i < 8; i++) { const a0 = i / 8 * TAU + TAU / 16, a1 = a0 + TAU / 8, P = (u, t) => { const c = Math.abs(u * 2 - 1), a = a0 + (a1 - a0) * u, rr = Rr * (1 + .08 * c * c) / Math.cos((a1 - a0) / 2 * (u * 2 - 1)) * Math.cos(TAU / 16), r = rr * (1 - t) + .15 * t; return [Math.sin(a) * r, y0 + H * Math.pow(t, 1.45) + .7 * Math.pow(c, 3) * Math.pow(1 - t, 2), Math.cos(a) * r]; }; grid(P, 12, 7, 0x4a555c); for (let k = 1; k < 12; k++) band(Array.from({ length: 6 }, (_, j) => { const p = P(k / 12, j / 5 * .95); return [p[0], p[1] + .03, p[2]]; }), .14, .08, 0x2f393f); grid((u, t) => { const p = P(u, 0); return [p[0] * (1 - t * .3), p[1] - .22 - t * .1, p[2] * (1 - t * .3)]; }, 12, 1, 0x26544a); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + TAU / 16, P2 = []; for (let j = 0; j <= 8; j++) { const t = j / 8, r = Rr * 1.08 * (1 - t) + .15 * t; P2.push([Math.sin(a) * r, y0 + H * Math.pow(t, 1.45) + .7 * Math.pow(1 - t, 2) + .06, Math.cos(a) * r]); } band(P2, .24, .2, 0xe8e2d2); } ball(0, y0 + H + .3, 0, .26, .32, 8, 6, 0x596063);
      /* ───── 양옆 고깃집 ───── */
      K.shop({ roof: 'giwa', deco: ({ side, ball, disc }) => {
        box(0, .8, -2, 9, 1, 1.3, 0x3a2a20); box(0, 1.8, -2, 9.2, .1, 1.4, C.STEEL); for (let k = 0; k < 6; k++) { const x = -3.6 + k * 1.45; box(x, 1.9, -2, 1.1, .05, .8, 0xf4f0e6); for (let j = 0; j < 5; j++) box(x - .4 + j * .2, 1.96, -2, .16, .05, .6, side ? 0xa8281c : 0xe8a0a0); }
      } });
      at(0, 0, 0); for (const HX of [KX, KRX]) for (let k = 0; k < 3; k++) bbq(HX + (-3.6 + k * 3.6) * 1.2, KZ + 1.9, 1.05);
      /* ───── 길 ───── */
      K.path(25, 50, [GR, GR2, GR3, GR]); for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, GR3);
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) K.post(e * 4.05, zz, .9, 0x2a2a2a);
      K.stoneBridge(GR3, GR2); K.brook();
      /* ───── 왼쪽 앞: 포장마차 둘 ───── */
      pocha(-10, 45.2, .12, 0xe8742a, 4.6, 3.2); pocha(-15.6, 46.6, .25, 0xd8281c, 4.2, 3);
      /* ───── 오른쪽 앞: 숯불 식탁 ───── */
      at(13.6, 0, 46.4); box(0, 0, 0, 8, .2, 4, GR3); at(0, 0, 0); bbq(11.4, 46.3, 1.1); bbq(15.8, 46.5, 1.1); bbq(25.4, 43.6, 1.15);
      for (const e of [-1, 1]) K.giwaWall([e * 28.8, 27.6], [e * 50.6, 24.6], 2.2, GR2, GR3);
      K.front([GR, GR2, GR3], [0xf48fb0, 0xffd0de, 0xe85f8c, 0xffffff], 'bush', 0x2a2a2a);
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => P.paving(g, N, 148));
      P.mountains([[-640, 150, [0x3a4a56, 0x4a5a66, 0x5a6a78]]], 34);
      P.city([-420, -200], [-560, 560], 240, [14, 85], (x, z) => Math.abs(x) < 120 && z > -330);
      /* 남산: 둥근 산과 나무 */
      { const p = [], c = [], ix = [], q = new T.Color(), A = P.lin(0x3f6a34), B2 = P.lin(0x2f5228), Cc = P.lin(0x5a7a40), nu = 64, nv = 24, CX = 0, CZ = -150, R = 170, Hh = 34; this.peak = [CX, Hh, CZ];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv, r = R * t, n = 1 + .08 * Math.sin(a * 5) + .05 * Math.sin(a * 11 + t * 6); const y = Hh * Math.pow(Math.max(0, 1 - Math.pow(t, 1.6)), 1.4) * n - 1; p.push(CX + Math.cos(a) * r * 1.2, y, CZ + Math.sin(a) * r * .8); q.copy(B2).lerp(A, .5 + .5 * Math.sin(a * 17 + t * 13)).lerp(Cc, Math.max(0, Math.sin(a * 7 - t * 9)) * .4); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } }
        const mm = P.mesh(p, c, ix, 80, -10); mm.material.side = T.FrontSide;
        const tg = new T.SphereGeometry(1, 8, 6), tm = new T.MeshStandardMaterial({ color: P.lin(0x3a6a30), roughness: 1 }), im = new T.InstancedMesh(tg, tm, 420), d = new T.Object3D(); let k = 0; for (let i = 0; i < 1200 && k < 420; i++) { const a = Math.random() * TAU, t = Math.sqrt(Math.random()) * .95, r = R * t; const x = CX + Math.cos(a) * r * 1.2, z = CZ + Math.sin(a) * r * .8; if (z > -40) continue; const y = Hh * Math.pow(Math.max(0, 1 - Math.pow(t, 1.6)), 1.4) - 1; d.position.set(x, y + 1.5, z); d.scale.set(3 + Math.random() * 3, 2.5 + Math.random() * 2, 3 + Math.random() * 3); d.updateMatrix(); im.setMatrixAt(k, d.matrix); im.setColorAt(k, new T.Color().setHSL(.28 + Math.random() * .05, .45, .22 + Math.random() * .12)); k++; } im.count = k; S.add(im); }
      /* N서울타워 */
      { const [x, y, z] = this.peak, G = new T.Group(); G.position.set(x, y - 2, z); S.add(G); const wm = new T.MeshStandardMaterial({ color: P.lin(0xe8e6e0), roughness: .6 }), gm = new T.MeshStandardMaterial({ color: P.lin(0x9aa6b4), roughness: .3, metalness: .4, emissive: 0xffe0a0, emissiveIntensity: 0 }), lm = new T.MeshStandardMaterial({ color: P.lin(0xf0f0f0), emissive: 0xffffff, emissiveIntensity: 0, roughness: .5 }); this.towerM = [gm, lm];
        const add = (g, m, py) => { const o = new T.Mesh(g, m); o.position.y = py; o.castShadow = true; G.add(o); return o; };
        add(new T.CylinderGeometry(4, 5, 4, 24), wm, 2); add(new T.CylinderGeometry(1.5, 2.3, 30, 20), wm, 19); for (const py of [12, 20, 28]) add(new T.CylinderGeometry(2.1, 2.1, .4, 20), lm, py);
        add(new T.CylinderGeometry(5.4, 4.2, 2.6, 28), wm, 35); add(new T.CylinderGeometry(5.6, 5.6, 2.2, 28), gm, 37.4); add(new T.CylinderGeometry(5.8, 5.4, .8, 28), wm, 38.9); add(new T.CylinderGeometry(5, 5, 1.8, 28), gm, 40.2); add(new T.CylinderGeometry(4.2, 5.2, 1.2, 28), wm, 41.7);
        add(new T.CylinderGeometry(1.1, 1.4, 4, 16), wm, 44.3); for (let i = 0; i < 6; i++) add(new T.CylinderGeometry(.55 - i * .05, .6 - i * .05, 1.6, 10), i % 2 ? wm : P.solid(0, true, { vertexColors: false, color: P.lin(0xd8281c) }), 47.1 + i * 1.6); add(new T.CylinderGeometry(.12, .2, 5, 8), wm, 58.2);
        this.beam = add(new T.SphereGeometry(.5, 10, 8), new T.MeshBasicMaterial({ color: 0xff4040 }), 60.9); this.tower = G; }
      /* 케이블카 */
      { const a = new T.Vector3(-70, 7, -30), b = new T.Vector3(-16, 30, -118); S.add(new T.Mesh(new T.TubeGeometry(new T.LineCurve3(a, b), 8, .06, 4), new T.MeshBasicMaterial({ color: 0x2a2a2a }))); S.add(new T.Mesh(new T.TubeGeometry(new T.LineCurve3(a.clone().add(new T.Vector3(1.4, 0, 0)), b.clone().add(new T.Vector3(1.4, 0, 0))), 8, .06, 4), new T.MeshBasicMaterial({ color: 0x2a2a2a })));
        for (const p of [a, b]) { const o = new T.Mesh(new T.BoxGeometry(6, 5, 5), new T.MeshStandardMaterial({ color: 0xd8d4cc })); o.position.copy(p).add(new T.Vector3(.7, -3.5, 0)); S.add(o); }
        const mk = (c) => { const G = new T.Group(), body = new T.Mesh(new T.BoxGeometry(2.4, 2, 2.2), new T.MeshStandardMaterial({ color: c, roughness: .4, emissive: 0xffe0a0, emissiveIntensity: 0 })); body.position.y = -1.6; G.add(body); const arm = new T.Mesh(new T.CylinderGeometry(.06, .06, 1, 6), new T.MeshStandardMaterial({ color: 0x2a2a2a })); arm.position.y = -.5; G.add(arm); S.add(G); return [G, body.material]; };
        this.cab = [mk(0xd8281c), mk(0xf0c040)]; this.cabLine = [a, b]; }
      P.grove('round', 28);
      P.cloths([['삼', '겹', '살'], ['갈', '비', '집']], { bg: ['#1c1a18', '#1c1a18'], fg: ['#ffcf4a', '#ffcf4a'], solid: 1, border: '#ffcf4a' });
      const red = P.lamps('red'), chung = P.lamps('chung'); P.hang(chung, this.posts, .62); P.shopLamps(red, .6);
      const bl = []; for (const e of [-1, 1]) { bl.push(...P.strand([e * 9.8, 7.3, 36.8], [e * 20.4, 7.3, 36.8], .8, 12)); bl.push(...P.strand([e * 4.05, 3.7, 28.5], [e * 4.05, 3.7, 40.3], 1, 14)); } for (const zz of [28.5, 34.5, 40.3]) bl.push(...P.strand([-4.05, 3.7, zz], [4.05, 3.7, zz], .8, 8)); P.bulbs(bl);
      P.steam([...(this.grills || []).map((g) => [g[0], g[1] + .2, g[2], .35]), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 30);
      for (const g of this.grills || []) P.halo(g[0], g[1] + .1, g[2], 1.6);
      P.fireworks(52, 200);
      this.extraTick.push((t, H, i) => { const k = [0, .6, 1.2][i]; this.towerM[0].emissiveIntensity = k * .8; this.towerM[1].emissiveIntensity = k * 1.4; const hue = (t * .05) % 1; if (i) this.towerM[1].emissive.setHSL(hue, .7, .6); this.beam.visible = i > 0 && Math.sin(t * 3) > 0;
        const [a, b] = this.cabLine; this.cab.forEach(([G, m], j) => { const u = (Math.sin(t * .12 + j * Math.PI) + 1) / 2; G.position.lerpVectors(a, b, u); G.position.x += j * 1.4; G.position.y -= 1; m.emissiveIntensity = k * .6; }); });
    },
    tick(t, H) { KR.tick(this, t, H, { fw: [0, .6, 1] }); }
  } });
  KR.theme('namsan', W, { '낮': { sky: '#80b8e6', fog: '#eef0ee', gnd: '#c8c2b2', ink: '#35523c', far: '#8aa0b0', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.55, hi: .55, dim: .42, dp: [-318, 172, -700] }, '밤': { sky: '#070f28', fog: '#26324e', ink: '#0a1424', far: '#2c4264', si: .75, dp: [-318, 172, -700] } });
})();
