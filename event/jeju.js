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
      this.haru = [[-4.5, 45.2], [4.5, 45.2]]; for (const [x, zz] of this.haru) { at(x, 0, zz); box(0, 0, 0, 1.9, .55, 1.9, BA3); for (let i = 0; i < 10; i++) rock((i % 4 - 1.5) * .45, .28, (i / 4 | 0) * .6 - .6, .3, .2, .28, pick([BA, BA2, BA3]), 8, 5); at(0, 0, 0); }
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
      /* 성산일출봉: 바다에서 솟은 응회구. 서쪽은 풀 비탈, 나머지는 세로 골 진 절벽, 꼭대기는 뾰족 바위가 왕관처럼 두른 분화구 */
      { const CX = 52, CZ = -290, H0 = 74, nu = 260, nv = 46; this.seong = [CX, CZ];
        const hs = (x) => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); }, vn = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hs(i) * (1 - u) + hs(i + 1) * u; };
        const gul = (a, y) => { let r = 0, k = 1, w = .5; for (let o = 0; o < 4; o++) { const q = 1 - Math.abs(vn(a * 38 * k + y * .02 * k + o * 7) * 2 - 1); r += q * q * w; k *= 2.1; w *= .5; } return r; };
        const PP = [], Cc = [], IX = [];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, s = j / nv, west = Math.pow(Math.max(0, -Math.cos(a)), 3) * (1 - Math.abs(Math.sin(a)) * .3), ex = 1 + .12 * Math.sin(a * 2 + .6) + .06 * Math.sin(a * 3 + 2);
          const R0 = 118 * ex * (1 + west * .55), R1 = 90 * ex * (1 + west * .28), R2 = 62 * ex, R3 = 55 * ex; let r, y;
          if (s < .22) { const t = s / .22; r = R0 + (R1 - R0) * t; y = (10 + west * 26) * Math.pow(t, 1.6); }
          else if (s < .56) { const t = (s - .22) / .34, tt = west > .3 ? Math.pow(t, .9) : 1 - Math.pow(1 - t, 3.4); r = R1 + (R2 - R1) * tt; y = (10 + west * 26) + (H0 - 10 - west * 26) * (west > .3 ? t : Math.pow(t, .72)); const g = gul(a, y) * (1 - west) * Math.sin(Math.PI * Math.min(1, t * 1.15)); r -= g * 7; }
          else if (s < .62) { const t = (s - .56) / .06; r = R2 + (R3 - R2) * t; y = H0 + 2 * Math.sin(t * Math.PI); }
          else { const t = (s - .62) / .38; r = R3 * (1 - t); y = H0 - 26 * Math.pow(Math.min(1, t * 2.2), .6) + 2 * t; }
          const spike = s > .5 && s < .64 ? Math.pow(vn(a * 70), 4) * 10 + Math.pow(vn(a * 23 + 3), 3) * 6 : 0; PP.push(CX + Math.cos(a) * r, y - 5 + spike, CZ + Math.sin(a) * r * .82); if (i < nu && j < nv) { const o = j * (nu + 1) + i; IX.push(o, o + nu + 2, o + 1, o, o + nu + 1, o + nu + 2); } }
        const g0 = new T.BufferGeometry(); g0.setAttribute('position', new T.Float32BufferAttribute(PP, 3)); g0.setIndex(IX); g0.computeVertexNormals(); const N = g0.attributes.normal.array, q = new T.Color();
        const grass = [P.lin(0x2f5a22), P.lin(0x3f6e2a), P.lin(0x527a34), P.lin(0x5f8a3a)], rockc = [P.lin(0x6a5c4c), P.lin(0x56493c), P.lin(0x7a6a56), P.lin(0x4a4038)];
        for (let k = 0; k < PP.length / 3; k++) { const y = PP[k * 3 + 1], ny = N[k * 3 + 1], x = PP[k * 3], z = PP[k * 3 + 2], steep = Math.pow(1 - Math.min(1, Math.max(0, (ny - .12) / .3)), 1.5) * (.55 + .45 * vn(x * .3 + z * .2 + y * .1)), band = .5 + .5 * Math.sin(y * 1.25 + vn(x * .05 + z * .05) * 4), pick = (arr, v) => arr[Math.min(arr.length - 1, Math.floor(v * arr.length))];
          q.copy(pick(grass, vn(x * .11 + z * .07 + 11))).lerp(pick(rockc, band), steep); if (y < 4) q.lerp(P.lin(0x2e2a28), .75); Cc.push(q.r, q.g, q.b); }
        const gm = new T.BufferGeometry(); gm.setAttribute('position', new T.Float32BufferAttribute(PP, 3)); gm.setAttribute('color', new T.Float32BufferAttribute(Cc, 3)); gm.setIndex(IX); gm.computeVertexNormals(); const sm3 = new T.Mesh(gm, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .4 })); sm3.frustumCulled = false; sm3.receiveShadow = true; S.add(sm3);
        /* 분화구 둘레 바위 기둥 */
        const rg = new T.DodecahedronGeometry(1, 0), rm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }), n = 140, im = new T.InstancedMesh(rg, rm, n), d = new T.Object3D(); let m = 0;
        for (let i = 0; i < 600 && m < n; i++) { const a = Math.random() * TAU; if (-Math.cos(a) > .75 && Math.random() < .8) continue; const ex = 1 + .12 * Math.sin(a * 2 + .6) + .06 * Math.sin(a * 3 + 2), r = (58 + Math.random() * 7) * ex, cl = Math.pow(vn(a * 9), 1.5); const h = (2.5 + Math.random() * 7) * (.5 + cl); d.position.set(CX + Math.cos(a) * r, H0 - 6 + h * .45 + Math.random() * 2, CZ + Math.sin(a) * r * .82); d.scale.set(1.6 + Math.random() * 2.2, h, 1.6 + Math.random() * 2.2); d.rotation.set((Math.random() - .5) * .35, Math.random() * 6, (Math.random() - .5) * .35); d.updateMatrix(); im.setMatrixAt(m, d.matrix); im.setColorAt(m, Math.random() < .4 ? new T.Color().setHSL(.26 + Math.random() * .04, .35, .22 + Math.random() * .08) : new T.Color().setHSL(.08 + Math.random() * .05, .12 + Math.random() * .1, .3 + Math.random() * .12)); m++; }
        im.count = m; im.castShadow = true; S.add(im);
      }
      /* 한라산: 멀리 왼쪽의 완만한 큰 산 */
      { const p = [], c = [], ix = [], q = new T.Color(), A = P.lin(0x5f6e78), Wt = P.lin(0xf4f4f0), nu = 80, nv = 20; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv, r = 520 * t, y = 190 * Math.pow(Math.max(0, 1 - t), 1.7) + 6 * Math.sin(a * 9) * (1 - t); p.push(-520 + Math.cos(a) * r, y - 8, -760 + Math.sin(a) * r * .6); q.copy(A).lerp(Wt, t < .06 ? .8 : 0); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } } P.mesh(p, c, ix, 30, 3); }
      /* 돌하르방: 구멍 숭숭한 현무암, 벙거지, 툭 튀어나온 눈, 큰 코, 배 위에 포갠 두 손 */
      { const stone = P.tex(512, 512, (k) => { k.fillStyle = '#4a4646'; k.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { const l = 50 + Math.random() * 45 | 0; k.fillStyle = `rgba(${l},${l - 2},${l - 4},.5)`; k.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 2, 1 + Math.random() * 2); } for (let i = 0; i < 1400; i++) { const r = .8 + Math.pow(Math.random(), 3) * 7; k.fillStyle = `rgba(14,12,12,${.55 + Math.random() * .35})`; k.beginPath(); k.ellipse(Math.random() * 512, Math.random() * 512, r, r * (.6 + Math.random() * .5), Math.random() * 3, 0, 7); k.fill(); } });
        stone.wrapS = stone.wrapT = T.RepeatWrapping; stone.repeat.set(2, 2); const bump = stone.clone(); bump.needsUpdate = true; const M = new T.MeshStandardMaterial({ map: stone, bumpMap: bump, bumpScale: .06, roughness: 1, color: 0xb8b4b0 });
        const mk = (f) => { const G = new T.Group(), add = (g, p, r, sc) => { const o = new T.Mesh(g, M); if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (sc) o.scale.set(...sc); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
          const bp = []; for (let i = 0; i <= 20; i++) { const t = i / 20; bp.push(new T.Vector2(.6 + .09 * Math.sin(Math.PI * Math.min(1, t * 1.3)) - .14 * Math.pow(t, 3), t * 2.05)); } add(new T.LatheGeometry(bp, 28), null, null, [1, 1, .86]);
          add(new T.SphereGeometry(1, 28, 20), [0, 2.55, .02], null, [.66, .74, .6]);
          const hp = [new T.Vector2(0, 0), new T.Vector2(.82, 0), new T.Vector2(.86, .06), new T.Vector2(.8, .14), new T.Vector2(.56, .16), new T.Vector2(.55, .42), new T.Vector2(.42, .62), new T.Vector2(.2, .72), new T.Vector2(0, .74)]; add(new T.LatheGeometry(hp, 28), [0, 3.02, -.02], [-.08, 0, 0], [1, 1, .92]);
          for (const e of [-1, 1]) { add(new T.SphereGeometry(.21, 16, 12), [e * .25, 2.74, .5], null, [1, .82, 1]); add(new T.TorusGeometry(.23, .045, 8, 20), [e * .25, 2.74, .53], [0, e * .22, 0], [1, .82, 1]); add(new T.SphereGeometry(.12, 10, 8), [e * .63, 2.55, .02], null, [.35, 1, .8]); }
          add(new T.SphereGeometry(.11, 12, 10), [0, 2.56, .62], null, [.9, 2, 1]); add(new T.SphereGeometry(.2, 14, 10), [0, 2.34, .58], null, [1.4, .85, .95]); for (const e of [-1, 1]) add(new T.SphereGeometry(.05, 8, 6), [e * .1, 2.31, .69], null, [1, .6, .5]).material = new T.MeshStandardMaterial({ color: 0x141212 });
          const mouth = add(new T.TorusGeometry(.2, .03, 6, 16, Math.PI * .8), [0, 2.13, .52], [0, 0, Math.PI * 1.1], [1.1, .5, 1]);
          const arm = (pts, rr) => add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 20, rr, 8));
          const hand = (x, y, w, s) => { const h = add(new T.SphereGeometry(1, 16, 10), [x, y, .58], [0, 0, s * .15], [w, .19, .14]); for (let k = 0; k < 4; k++) add(new T.BoxGeometry(.015, .3, .04), [x - w * .6 + k * w * .4, y, .7], [0, 0, s * .15]).material = new T.MeshStandardMaterial({ color: 0x1e1c1c }); };
          if (f > 0) { arm([[.58, 1.88, .05], [.66, 1.5, .3], [.42, 1.36, .56], [.1, 1.36, .62]], .12); arm([[-.58, 1.88, .05], [-.66, 1.3, .3], [-.44, 1.05, .56], [-.1, 1.04, .62]], .12); hand(.18, 1.36, .36, 1); hand(-.16, 1.04, .34, -1); }
          else { arm([[-.58, 1.88, .05], [-.66, 1.5, .3], [-.42, 1.36, .56], [-.1, 1.36, .62]], .12); arm([[.58, 1.88, .05], [.66, 1.3, .3], [.44, 1.05, .56], [.1, 1.04, .62]], .12); hand(-.18, 1.36, .36, -1); hand(.16, 1.04, .34, 1); }
          return G; };
        this.haru.forEach(([x, z], i) => { const G = mk(i ? -1 : 1); G.position.set(x, .55, z); G.scale.setScalar(1.15); G.rotation.y = i ? -.12 : .12; S.add(G); }); }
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
  KR.theme('jeju', W, { '낮': { sky: '#78bce8', fog: '#e8f0f2', ink: '#2f4a3a', far: '#7a9a98', si: 1.6 } });
})();
