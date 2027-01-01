/* 제주 돌담 바닷가: 바다 위 성산일출봉, 한라산, 현무암 돌담과 그물 초가, 흑돼지·해물 가게, 돌하르방, 해녀 테왁, 귤나무, 유채꽃, 갈매기 */
(function () {
  if (!window.KR || !KR.on('jeju')) return; const C = KR.C, TAU = KR.TAU;
  const BA = 0x3a3638, BA2 = 0x4a4446, BA3 = 0x2a2728, SAND = 0xd8c8a0;
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const W = KR.world({ leaf: 'green', fruit: 0xf28a12, kinds: { [BA]: 2, [BA2]: 2, [BA3]: 2, [SAND]: 2 }, w: {
    hill: [0x56704a, 0x8a8a6a, 0x7a9a50],
    /* 뒤쪽은 바다로 낮춘다 */
    terrain(x, z, g) { const sea = sm(-70, -120, z) * (1 - sm(-160, -260, x) * 0); return g * (1 - sea) + (-6) * sea; },
    solid(X) {
      const K = KR.tools(X, this), { at, box, cyl, band, grid, quad, col, door, into, rnd } = X, { pick, ball, pipe, disc, rock, jar, bbq } = K, { KX, KR: KRX, KZ } = X;
      /* 현무암 돌담: 구멍 숭숭 검은 돌을 느슨히 쌓는다 */
      const bwall = (A, B, h = 1.5, t = .8) => { at(0, 0, 0); const L = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L; for (let y = .25; y < h; y += .42) for (let s = .2 + (y * 3 % 1) * .3; s < L; s += .55 + rnd() * .25) rock(A[0] + dx * s + (rnd() - .5) * .08, y, A[1] + dz * s, .3 + rnd() * .1, .22 + rnd() * .06, t * .45, pick([BA, BA2, BA3]), 8, 5); };
      /* ───── 가운데: 현무암 축대 위 제주 초가 ───── */
      const TZ = -4; at(0, 0, TZ); box(0, 0, 0, 36, 5, 20, BA3);
      for (let r = 0; r < 7; r++) for (let x = -17.7 + (r % 2) * .5; x < 18; x += .9 + rnd() * .3) rock(x, .35 + r * .72, 10 + rnd() * .1, .5, .38, .3, pick([BA, BA2, BA3]), 8, 5);
      { const n = 14, L = 8; for (let i = 0; i < n; i++) box(0, 0, 10 + (i + .5) * L / n, 5, 5 * (1 - i / n) + .05, L / n + .02, pick([BA, BA2])); }
      at(0, 5, TZ - 1); box(0, 0, 0, 22, .5, 8.5, BA2);
      const jhouse = (x, z, hw, hd) => { at(x, 5.5, z); for (let y = .2; y < 2.9; y += .42) for (let s = -hw; s < hw; s += .55 + rnd() * .2) { rock(s, y, -hd, .3, .22, .22, pick([BA, BA2, BA3]), 8, 5); } for (const e of [-1, 1]) for (let y = .2; y < 2.9; y += .42) for (let s = -hd; s < hd; s += .55 + rnd() * .2) rock(e * hw, y, s, .22, .22, .3, pick([BA, BA2, BA3]), 8, 5);
        box(0, 0, -hd + .2, hw * 2, 2.9, .3, 0x4a4446); for (const e of [-1, 1]) box(e * (hw - .2), 0, 0, .3, 2.9, hd * 2, 0x4a4446); for (let i = 0; i < 4; i++) { const xx = -hw + hw * 2 * (i + .5) / 4; cyl(xx - hw / 4, 0, hd, .18, 2.9, C.WOOD, .16, 8); K.lattice(xx, .4, hd - .05, hw / 2 - .5, 2.1, C.WOOD3); } cyl(hw - .1, 0, hd, .18, 2.9, C.WOOD, .16, 8); box(0, 2.9, hd, hw * 2 + .4, .3, .3, C.WOOD3);
        K.thatch(0, 3.1, 0, hw + 1.6, hd + 1.4, 2.2, [hw, hd], true); at(0, 0, 0); };
      jhouse(-5.5, TZ - 1, 6.5, 3); jhouse(8.5, TZ - 2.5, 4, 2.6);
      /* 팽나무 */
      at(-14, 5, TZ - 5); pipe([[0, 0, 0], [.6, 3, .2], [1.4, 6, -.2], [2.6, 8, 0]], [1.1, .85, .6, .35], 0x6a5a4a, 10); for (let i = 0; i < 22; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 6, y = 8 + rnd() * 5 - r * .3; ball(1.5 + Math.cos(a) * r, y, Math.sin(a) * r * .7, 1.8 + rnd(), 1.1 + rnd() * .5, 10, 6, pick([0x3f6a30, 0x4a7a36, 0x557f3a])); }
      /* 방사탑 */
      at(14, 5, TZ + 4); for (let y = 0; y < 6; y += .45) { const r = 1.9 - y * .22; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + y; rock(Math.cos(a) * r, y + .2, Math.sin(a) * r, .38, .24, .34, pick([BA, BA2, BA3]), 8, 5); } } rock(0, 6.4, 0, .5, .6, .4, BA2, 10, 6);
      /* ───── 양옆 흑돼지·해물집 ───── */
      K.shop({ roof: 'jeju', wall: 0x4a4446, base: BA2, base2: BA3, deco: ({ side, ball, disc, pipe }) => {
        box(0, .8, -2, 9, 1, 1.3, 0x3a2a20); box(0, 1.8, -2, 9.2, .1, 1.4, C.STEEL); if (side) { box(0, 1.9, -2, 8, .8, 1.1, 0x2a6a8a); for (let k = 0; k < 14; k++) ball(-3.6 + k * .55, 2.15 + (k % 3) * .15, -2 + (k % 2 - .5) * .4, .16, .12, 8, 5, pick([0x5a4a3a, 0xc8a070, 0x8a3a2a])); } else for (let k = 0; k < 6; k++) { const x = -3.6 + k * 1.45; box(x, 1.9, -2, 1.1, .05, .8, 0xf4f0e6); for (let j = 0; j < 5; j++) box(x - .4 + j * .2, 1.96, -2, .16, .06, .6, 0xe0a898); box(x, 2, -2, 1, .02, .04, 0x2a1a14); }
        box(0, 3.4, 1.4, 9.4, .06, .06, C.WOOD3); for (let i = 0; i < 8; i++) { const x = -3.9 + i * 1.1; pipe([[x, 3.4, 1.4], [x, 3.1, 1.4]], [.015, .015], 0x2a2a2a, 4); ball(x, 2.75, 1.4, .09, .35, 8, 6, 0xc8785a, .2); }
      } });
      at(0, 0, 0); for (const HX of [KX, KRX]) for (let k = 0; k < 2; k++) bbq(HX + (-2.2 + k * 4.4) * 1.2, KZ + 1.9, 1.05);
      /* ───── 길: 돌하르방과 밭담 ───── */
      at(0, 0, 0); let z = 25; while (z < 50) { const d = .9 + rnd() * .5; let x = -2.4; while (x < 2.35) { const w = .8 + rnd() * .8; rock(x + w / 2, .06, z + d / 2, w / 2 - .05, .12, d / 2 - .05, pick([BA, BA2, 0x5a5456]), 8, 5); x += w; } z += d; }
      for (const e of [-1, 1]) bwall([e * 3.3, 25], [e * 3.3, 43.2], 1.1, .7);
      const harubang = (x, zz) => { at(x, 0, zz); box(0, 0, 0, 1.6, .5, 1.6, BA3); const c = 0x4a4648; const pr = (y, r) => grid((u, t) => { const a = u * TAU, n = 1 + .04 * Math.sin(a * 9 + y * 7); return [Math.cos(a) * r(t) * n, .5 + y * t, -Math.sin(a) * r(t) * .85 * n]; }, 18, 8, c);
        pr(2.6, (t) => .62 + .06 * Math.sin(t * Math.PI)); grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI; return [Math.cos(b) * Math.cos(a) * .72, 3.55 + Math.sin(b) * .78, -Math.cos(b) * Math.sin(a) * .66]; }, 18, 10, c);
        grid((u, t) => { const a = u * TAU, r = .72 * (1 - t) + .45 * t; return [Math.cos(a) * r, 4.15 + t * .55, -Math.sin(a) * r * .9]; }, 16, 3, 0x3a3638); cyl(0, 4.08, 0, .8, .14, 0x3a3638, .8, 16); ball(0, 4.75, 0, .45, .14, 12, 5, 0x3a3638);
        for (const f of [-1, 1]) { ball(f * .28, 3.75, .55, .19, .17, 10, 7, 0x2a2728, .12); ball(f * .28, 3.75, .6, .09, .09, 8, 5, 0x5a5658, .05); pipe([[f * .58, 2.35, .35], [f * .3, 2.05, .6], [f * .05, 2.0, .65]], [.13, .12, .1], c, 7); } ball(0, 3.42, .68, .17, .22, 10, 7, c, .16); band([[-.22, 3.05, .62], [.22, 3.05, .62]], .06, .04, 0x2a2728);
        at(0, 0, 0); };
      harubang(-4.3, 45); harubang(4.3, 45);
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) K.post(e * 4.3, zz, .9);
      K.stoneBridge(0x5a5456, BA2); at(0, 0, 0); for (let x = -52; x < 52; x += .82) if (Math.abs(x) > 3.2) rock(x, .06, 50.1 + Math.sin(x * .3) * .12, .46 + rnd() * .14, .2 + rnd() * .1, .3 + rnd() * .1, pick([BA, BA2, BA3]), 10, 6);
      /* ───── 왼쪽 앞: 해녀의 집 바닷물 수조와 테왁 ───── */
      at(-12.2, 0, 45.8); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, w = .5 + rnd() * .35; rock(Math.cos(a) * 4.9, .3, Math.sin(a) * 2.7, w, .5 + rnd() * .3, w * .8, pick([BA, BA2, BA3])); } this.pool = [-12.2, 45.8];
      for (let i = 0; i < 12; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 3.5; ball(Math.cos(a) * r, .25, Math.sin(a) * r * .5, .28, .12, 10, 5, pick([0x5a4a3a, 0x8a6a4a, 0x6a5a4a])); }
      for (let i = 0; i < 4; i++) { const x = -3.4 + i * 2.2, zz = -3 - (i % 2) * .4; ball(x, .5, zz, .4, .38, 12, 8, 0xf07a1a); band(Array.from({ length: 13 }, (_, k) => [x + Math.cos(k / 12 * TAU) * .41, .5, zz + Math.sin(k / 12 * TAU) * .41]), .04, .02, 0x2a2a2a); grid((u, t) => [x + Math.cos(u * TAU) * .3 * (1 - t * .2), .12 - t * .6, zz - Math.sin(u * TAU) * .3 * (1 - t * .2)], 10, 1, 0x3a4a3a); }
      at(-12.2 + 4.8, 0, 45.8 - 3); box(0, 0, 0, 1.6, .9, 1.2, C.WOOD2); ball(0, 1.1, 0, .5, .25, 10, 5, 0x7a6a4a); at(0, 0, 0);
      /* ───── 오른쪽 앞: 귤 상자와 흑돼지 불판 ───── */
      at(13.6, 0, 46.4, -.06); box(0, 0, 0, 7.6, .25, 3.8, SAND); for (let i = 0; i < 6; i++) { const x = -3 + (i % 3) * .9, zz = -1 + (i / 3 | 0) * .9, y = .25 + (i > 2 ? .55 : 0) * 0; box(x, .25, zz, .8, .5, .7, C.WOOD2); for (let k = 0; k < 8; k++) ball(x - .26 + (k % 4) * .17, .8, zz - .15 + (k >> 2) * .3, .1, .09, 7, 5, 0xf28a12); }
      at(0, 0, 0); bbq(15.4, 46.4, 1.1); bbq(25.4, 43.6, 1.15);
      /* 바깥 밭담 */
      for (const e of [-1, 1]) { bwall([e * 28.8, 27.6], [e * 50.6, 24.6], 1.7, .9); bwall([e * 30, 40], [e * 52, 44], 1.3, .8); }
      K.front([BA, BA2, 0x5a5456], [0xf8e040, 0xf4d020, 0xffe860, 0xe8c818], 'stem');
      at(0, 0, 0);
    },
    props(X) {
      const P = KR.props(X, this), { T, S } = X;
      P.ground((g, N) => { g.fillStyle = '#8a8470'; g.fillRect(0, 0, N, N); for (let i = 0; i < 30000; i++) { const l = 100 + Math.random() * 70 | 0; g.fillStyle = `rgba(${l + 8},${l + 4},${l - 10},.4)`; g.fillRect(Math.random() * N, Math.random() * N, 1 + Math.random() * 3, 1 + Math.random() * 3); } }, 3);
      P.sea(-.4, -900, 900, -900, -86);
      /* 성산일출봉: 바다에 솟은 분화구 봉우리 */
      { const p = [], c = [], ix = [], q = new T.Color(), A = P.lin(0x3f6a2e), B2 = P.lin(0x6a6a44), Rk = P.lin(0x5a5040), nu = 96, nv = 30, CX = 60, CZ = -300, R0 = 150, Rt = 56, Hh = 72; this.seong = [CX, CZ];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv; let r, y; if (t < .75) { const s = t / .75; r = R0 - (R0 - Rt) * Math.pow(s, .55); y = Hh * Math.pow(s, 2.6); } else { const s = (t - .75) / .25; r = Rt - 10 * s; y = Hh - 14 * Math.sin(s * Math.PI / 2); } const rid = .5 + .5 * Math.sin(a * 24), n = 1 + .05 * Math.sin(a * 7) + .03 * rid * (t < .75 ? 1 : 0); p.push(CX + Math.cos(a) * r * n, y - 4 + rid * 2.4 * Math.sin(Math.PI * Math.min(1, t * 1.3)), CZ + Math.sin(a) * r * n * .8); q.copy(A).lerp(B2, rid * .6 * Math.min(1, t * 1.6)).lerp(Rk, t > .7 ? .5 : 0); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } }
        P.mesh(p, c, ix, 16, -2);
        /* 분화구 둘레의 뾰족한 바위 봉우리들 */
        const sp = new T.ConeGeometry(1, 1, 5), sm2 = new T.MeshStandardMaterial({ color: P.lin(0x56603e), roughness: 1, flatShading: true }), im = new T.InstancedMesh(sp, sm2, 90), d = new T.Object3D(); for (let i = 0; i < 90; i++) { const a = i / 90 * TAU + Math.random() * .05, r = Rt - 6 + Math.random() * 9, h = 2 + Math.pow(Math.random(), 2) * 8; d.position.set(CX + Math.cos(a) * r, Hh - 6 + h / 2 + Math.random() * 2, CZ + Math.sin(a) * r * .8); d.scale.set(2.5 + Math.random() * 2.5, h, 2.5 + Math.random() * 2.5); d.rotation.set((Math.random() - .5) * .2, Math.random() * 6, (Math.random() - .5) * .2); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } S.add(im);
        const bowl = new T.Mesh(new T.CircleGeometry(1, 40), new T.MeshStandardMaterial({ color: P.lin(0x6a8a44), roughness: 1 })); bowl.scale.set(Rt - 8, (Rt - 8) * .8, 1); bowl.rotation.x = -Math.PI / 2; bowl.position.set(CX, Hh - 14, CZ); S.add(bowl); }
      /* 한라산: 멀리 왼쪽의 완만한 큰 산 */
      { const p = [], c = [], ix = [], q = new T.Color(), A = P.lin(0x5f6e78), Wt = P.lin(0xf4f4f0), nu = 80, nv = 20; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv, r = 520 * t, y = 190 * Math.pow(Math.max(0, 1 - t), 1.7) + 6 * Math.sin(a * 9) * (1 - t); p.push(-520 + Math.cos(a) * r, y - 8, -760 + Math.sin(a) * r * .6); q.copy(A).lerp(Wt, t < .06 ? .8 : 0); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } } P.mesh(p, c, ix, 30, 3); }
      P.grove('tangerine', 24); P.grove('palm', 10);
      { const [px, pz] = this.pool, wm = new T.MeshStandardMaterial({ color: P.lin(0x2a6a7a), roughness: .05, metalness: .2, transparent: true, opacity: .85 }), o = new T.Mesh(new T.CircleGeometry(1, 48), wm); o.scale.set(4.7, 2.5, 1); o.rotation.x = -Math.PI / 2; o.position.set(px, .32, pz); S.add(o); }
      P.cloths([['흑', '돼', '지'], ['해', '물', '탕']], { bg: ['#efe6d0', '#efe6d0'], fg: ['#1a1614', '#1a4a6a'] });
      const chung = P.lamps('chung'); P.hang(chung, this.posts, .62); P.shopLamps(chung, .6);
      P.steam([...(this.grills || []).map((g) => [g[0], g[1] + .2, g[2], .35]), ...this.chim.map((c) => [c[0], c[1] + .2, c[2], .32])], 26); for (const g of this.grills || []) P.halo(g[0], g[1] + .1, g[2], 1.6);
      P.birds(12, 0xffffff, 1.2, [[-100, 100], [22, 44], [-120, -40]]);
      P.petals([0xf8e040, 0xffe860, 0xffffff], 'petal', 380); P.fireflies(90);
    },
    tick(t, H) { KR.tick(this, t, H); }
  } });
  KR.theme('jeju', W, { '낮': { sky: '#78bce8', fog: '#e8f0f2', gnd: '#c8c2b0', ink: '#35523c', far: '#8ab0c0', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.6, hi: .55, dim: .42, dp: [-318, 172, -700] } });
})();
