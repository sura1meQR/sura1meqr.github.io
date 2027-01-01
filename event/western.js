/* 양식 테마: 동화 속 유럽 성, 트라토리아와 비스트로, 개선문, 3단 분수, 화덕 피자 테라스, 줄전구, 에펠탑. scene.js 의 도구를 받아 짓는다 */
(function () {
  var q = new URLSearchParams(location.search); if ((q.get('theme') || window.THEME_ID) !== 'western') return;
  const CAS = 0xf1ece0, CAS2 = 0xdcd3c0, CAS3 = 0xc9bfa9, SLA = 0x3e4c66, SLA2 = 0x2e3a52, ZN = 0x66737f, ZN2 = 0x55616c, BRK = 0x9c4a32, BRK2 = 0x7d3a28, CRM = 0xeee2c4, BGRN = 0x1f4a3a, BGRN2 = 0x17382c,
    IRON = 0x23272b, GOLD = 0xd8b25a, WOOD = 0x5a3520, WOOD2 = 0x7a4c2a, ST = 0x958f84, ST2 = 0x7f7a71, ST3 = 0xa8a195, ST4 = 0x6d6962, HEDGE = 0x3f6b32, HEDGE2 = 0x355c2a, WARM = 0xf8d9a0, TERRA = 0xc0653a;
  const TAU = Math.PI * 2;
  const W = {
    hill: [0x56783e, 0x9aa06a, 0x88a04e],
    tileCol: [0x56636b, 0x3f4a50, 0x8b9596],
    kinds: { [CAS]: 3, [CAS2]: 3, [CAS3]: 3, [CRM]: 3, [SLA]: 4, [SLA2]: 4, [ZN]: 8, [ZN2]: 8, [BRK]: 2, [BRK2]: 2, [BGRN]: 10, [BGRN2]: 10, [IRON]: 8, [GOLD]: 9, [WOOD]: 5, [WOOD2]: 5, [ST]: 2, [ST2]: 2, [ST3]: 2, [ST4]: 2, [TERRA]: 7 },
    keep: (x, z) => false, orbTall: 260,
    /* 초록 잎 뭉치 */
    blossom({ p, k, R, fine, ball, v, col, tri, len }) {
      const a = (1.25 + R() * .7) * k, h = a * .7, C = [0x5f8f3a, 0x79a848, 0x4d7a32, 0x93bd58];
      ball(p[0], p[1] + .1, p[2], a * .82, h * .76, fine ? 9 : 6, fine ? 6 : 4, 0x4a7430);
      const n = fine ? 170 : 18, s0 = fine ? .24 : .62;
      for (let i = 0; i < n; i++) {
        const t = R() * TAU, y = R() * 1.9 - .9, r = Math.sqrt(Math.max(0, 1 - y * y)), nx = Math.cos(t) * r, nz = Math.sin(t) * r, c = col(C[Math.min(3, R() * 4 | 0)]), s = s0 * (.7 + R() * .6);
        const x0 = p[0] + nx * a * .9, y0 = p[1] + .1 + y * h * .92, z0 = p[2] + nz * a * .9, rx = -Math.sin(t), rz = Math.cos(t), ux = -nx * y + (R() - .5) * .7, uy = r + .25, uz = -nz * y + (R() - .5) * .7, b = len();
        const w = 4; v(x0 + nx * s * .3, y0 + y * s * .3, z0 + nz * s * .3, c);
        for (let j = 0; j < w; j++) { const e = j / w * TAU + t, ca = Math.cos(e) * s, sa = Math.sin(e) * s; v(x0 + rx * ca + ux * sa, y0 + uy * sa, z0 + rz * ca + uz * sa, c); }
        for (let j = 0; j < w; j++) tri(b, b + 1 + j, b + 1 + (j + 1) % w);
      }
    },
    /* 먼 사이프러스 */
    farTree({ ball, band }) { band([[0, 0, 0], [0, 1.6, 0]], .4, .2, 0x4a3a2c); ball(0, 5.6, 0, 1.15, 5, 8, 7, 0x2f4f2a); ball(.15, 7.8, .1, .8, 2.6, 7, 5, 0x3a5c32); },
    solid(X) {
      const { at, v, quad, grid, box, cyl, band, roof, rnd, door, into, big, curves, pal, col, KX, KR, KZ } = X;
      const pick = (a) => a[rnd() * a.length | 0];
      const ball = (x, y, z, w, h, n, m, c, d) => grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI; return [x + Math.cos(b) * Math.cos(a) * w, y + Math.sin(b) * h, z - Math.cos(b) * Math.sin(a) * (d || w)]; }, n, m, c);
      const rock = (x, y, z, w, h, d, c) => { const j = [rnd() * 6, rnd() * 6, rnd() * 6]; grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI, k = 1 + .17 * Math.sin(a * 2 + j[0]) * Math.cos(b) + .1 * Math.sin(a * 3 + j[1] + b * 2) * Math.cos(b) + .07 * Math.sin(a * 5 + b * 4 + j[2]) * Math.cos(b); return [x + Math.cos(b) * Math.cos(a) * w * k, y + Math.sin(b) * h * k, z - Math.cos(b) * Math.sin(a) * d * k]; }, 18, 10, c || pick([ST, ST2, ST4])); };
      const pipe = (P, Rr, c, n = 10) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, d = [0, 1, 2].map((k) => (b[k] - a[k]) / l), u = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let x = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const m = Math.hypot(...x); x = x.map((t) => t / m); const y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]; grid((p, t) => { const k = p * TAU, e = t ? b : a, z = t ? Rr[i + 1] : Rr[i]; return [0, 1, 2].map((j) => e[j] + (x[j] * Math.cos(k) + y[j] * Math.sin(k)) * z); }, n, 1, c); } };
      const disc = (x, y, z, r, c, n = 48) => grid((u, t) => [x + Math.cos(u * TAU) * r * t, y, z - Math.sin(u * TAU) * r * t], n, 1, c);
      const ring = (x, y, z, r0, r1, c, n = 48) => grid((u, t) => [x + Math.cos(u * TAU) * (r0 + (r1 - r0) * t), y, z - Math.sin(u * TAU) * (r0 + (r1 - r0) * t)], n, 1, c);
      const cone = (x, y, z, r, h, c, n = 32, sh = SLA2) => { cyl(x, y, z, r, h, c, .02, n); for (let i = 1; i < 9; i++) { const t = i / 9; cyl(x, y + h * t - .04, z, r * (1 - t) + .04, .08, sh, r * (1 - t) + .02, n); } };
      /* 아치 창: 앞(+z)을 본다 */
      const win = (x, y, z, w, h, fc, mul = IRON) => { box(x, y - .18, z, w + .45, .2, .3, fc); for (const e of [-1, 1]) box(x + e * (w / 2 + .12), y, z, .24, h, .22, fc); pipe(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [x + Math.cos(a) * (w / 2 + .12), y + h + Math.sin(a) * (w / 2 + .12), z]; }), Array(11).fill(.13), fc, 6);
        into(door, () => { quad([x - w / 2, y, z + .02], [x + w / 2, y, z + .02], [x + w / 2, y + h, z + .02], [x - w / 2, y + h, z + .02], col(WARM)); grid((u, t) => [x + Math.cos(Math.PI * u) * w / 2 * t, y + h + Math.sin(Math.PI * u) * w / 2 * t, z + .02], 10, 1, WARM); });
        box(x, y, z + .06, .06, h + w / 2 - .05, .05, mul); box(x, y + h * .55, z + .06, w, .05, .05, mul); };
      const merlons = (x0, x1, y, z, d, c) => { const n = Math.floor((x1 - x0) / .9); for (let i = 0; i <= n; i += 2) box(x0 + i * (x1 - x0) / n, y, z, .5, .7, d, c); };
      this.tools = { rock, pipe, ball };
      curves({ eave: [[.5, 0], [.9, .2]], slope: [[.25, .5], [.55, .92]] });

      /* ───── 동화 속 성 ───── */
      const TZ = -6; at(0, 0, TZ);
      /* 바위 기단과 돌 축대 */
      box(0, 0, -1, 46, 5, 28, ST); for (let y = .7; y < 5; y += .72) { box(0, y, 13.02, 46, .06, .04, ST4); for (const e of [-1, 1]) box(e * 23.02, y, -1, .04, .06, 28, ST4); }
      for (let i = 0; i < 46; i++) { const x = -23 + i + rnd() * .5; for (let r = 0; r < 6; r++) { const y = r * .72 + .36; if ((i + r) % 2) box(x, y - .3, 13.03, .06, .66, .04, ST4); } }
      for (let i = 0; i < 40; i++) { const a = rnd() * TAU; rock(Math.cos(a) * 24 + (rnd() - .5) * 3, .2, -1 + Math.sin(a) * 15 * (Math.sin(a) > 0 ? .95 : 1), 1.2 + rnd(), .9 + rnd() * .8, 1 + rnd(), pick([ST, ST2, ST4, MOSSY()])); }
      function MOSSY() { return 0x6b7a52; }
      box(0, 5, 12.6, 46, .3, .8, CAS3); merlons(-22.8, -4.6, 5.3, 12.6, .6, CAS2); merlons(4.6, 22.8, 5.3, 12.6, .6, CAS2);
      { const n = 18, L = 9; for (let i = 0; i < n; i++) box(0, 0, 13 + (i + .5) * L / n, 8.4, 5 * (1 - i / n) + .05, L / n + .02, i % 2 ? CAS3 : CAS2); for (const e of [-1, 1]) { band([[e * 4.4, 5.9, 12.8], [e * 4.4, .9, 22.2]], .5, .45, CAS2); for (let i = 0; i <= 5; i++) { const t = i / 5; box(e * 4.4, 5 * (1 - t) + .05, 13 + L * t, .5, .95, .5, CAS); ball(e * 4.4, 5 * (1 - t) + 1.15, 13 + L * t, .28, .3, 10, 6, CAS); } } }
      /* 성문 */
      box(0, 5, 9.6, 9, 7.5, 4, CAS); merlons(-4.4, 4.4, 12.5, 11.4, .5, CAS2); box(0, 12.2, 9.6, 9.4, .3, 4.4, CAS3);
      into(door, () => { quad([-1.7, 5, 11.62], [1.7, 5, 11.62], [1.7, 8.2, 11.62], [-1.7, 8.2, 11.62], col(WARM)); grid((u, t) => [Math.cos(Math.PI * u) * 1.7 * t, 8.2 + Math.sin(Math.PI * u) * 1.7 * t, 11.62], 12, 1, WARM); });
      for (let i = -3; i <= 3; i++) box(i * .5, 5, 11.68, .08, 4.6 - Math.abs(i) * .12, .08, IRON); for (let j = 0; j < 7; j++) box(0, 5.3 + j * .65, 11.68, 3.4, .07, .08, IRON); pipe(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [Math.cos(a) * 2, 8.2 + Math.sin(a) * 2, 11.65]; }), Array(13).fill(.22), CAS3, 6);
      for (const e of [-1, 1]) { cyl(e * 4.6, 5, 11.2, 1.25, 9.2, CAS, 1.25, 20); cyl(e * 4.6, 14.2, 11.2, 1.45, .6, CAS2, 1.45, 20); cone(e * 4.6, 14.8, 11.2, 1.6, 5, SLA, 20); win(e * 4.6, 9.5, 12.42, .5, 1.1, CAS2); }
      /* 본관 */
      box(0, 5, -2, 24, 15, 10, CAS); for (const y of [9.6, 14, 18.4]) box(0, y, 3.05, 24.2, .28, .2, CAS2); box(0, 19.7, -2, 24.6, .35, 10.6, CAS2);
      for (const y of [6.4, 10.8, 15.2]) for (let i = 0; i < 8; i++) { const x = -10.5 + i * 3; if (Math.abs(x) < 3.5) continue; win(x, y, 3.05, 1.1, 1.9, CAS2); }
      /* 가운데 박공 탑 */
      box(0, 5, 3.6, 6.4, 18, 1.4, CAS); for (const y of [9.6, 14, 18.4]) box(0, y, 4.32, 6.6, .28, .2, CAS2); win(0, 6.6, 4.32, 1.6, 2.4, CAS2); win(0, 11, 4.32, 1.4, 2, CAS2); win(0, 15.4, 4.32, 1.3, 1.8, CAS2); win(0, 19.6, 4.32, .9, 1.2, CAS2);
      quad([-3.2, 23, 4.31], [3.2, 23, 4.31], [0, 27.4, 4.31], [0, 27.4, 4.31], col(CAS)); for (const e of [-1, 1]) { quad([e * 3.6, 22.7, 4.6], [0, 27.7, 4.6], [0, 27.7, -1.5], [e * 3.6, 22.7, -1.5], col(SLA)); for (let k = 1; k < 7; k++) { const t = k / 7; band([[e * 3.6 * (1 - t), 22.75 + 5 * t, 4.6], [e * 3.6 * (1 - t), 22.75 + 5 * t, -1.5]], .06, .04, SLA2); } } ball(0, 28, 4.5, .25, .3, 8, 6, GOLD);
      /* 본관 지붕과 지붕창 */
      for (const e of [-1, 1]) { quad([-12.4, 20, -2 + e * 5.6], [12.4, 20, -2 + e * 5.6], [12.4, 27.5, -2], [-12.4, 27.5, -2], col(SLA)); for (let k = 1; k < 12; k++) { const t = k / 12; band([[-12.4, 20 + 7.5 * t, -2 + e * 5.6 * (1 - t)], [12.4, 20 + 7.5 * t, -2 + e * 5.6 * (1 - t)]], .06, .03, SLA2); } quad([e * 12, 20, 3.6], [e * 12, 20, -7.6], [e * 12, 27.4, -2], [e * 12, 27.4, -2], col(CAS)); }
      band([[-12.4, 27.5, -2], [12.4, 27.5, -2]], .4, .25, SLA2); for (let i = 0; i < 12; i++) { cyl(-11 + i * 2, 27.6, -2, .09, .7, GOLD, .02, 6); }
      for (const x of [-7.5, 7.5]) { box(x, 21, .4, 1.6, 2, 2.2, CAS); win(x, 21.2, 1.52, .7, 1, CAS2); for (const e of [-1, 1]) quad([x + e * 1.05, 22.9, 1.7], [x, 23.9, 1.7], [x, 23.9, -.9], [x + e * 1.05, 22.9, -.9], col(SLA)); quad([x - .8, 23, 1.52], [x + .8, 23, 1.52], [x, 23.8, 1.52], [x, 23.8, 1.52], col(CAS)); }
      /* 앞 모서리 작은 탑 */
      for (const e of [-1, 1]) { const x = e * 12.2; cyl(x, 15.5, 3.2, .2, 1.6, CAS2, 1.3, 16); cyl(x, 17.1, 3.2, 1.3, 6.4, CAS, 1.3, 18); cyl(x, 23.5, 3.2, 1.5, .4, CAS2, 1.5, 18); cone(x, 23.9, 3.2, 1.6, 5.2, SLA, 18); win(x, 19.5, 4.52, .45, .9, CAS2); ball(x, 29.2, 3.2, .16, .2, 8, 6, GOLD); }
      /* 왼쪽 큰 둥근 탑 */
      this.flagsAt = [];
      { const x = -14, z = 2; cyl(x, 5, z, 3.7, 20.5, CAS, 3.5, 32); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; box(x + Math.sin(a) * 3.75, 25, z + Math.cos(a) * 3.75, .4, .7, .4, CAS2); } cyl(x, 25.5, z, 4.2, 1.5, CAS, 4.2, 32); for (let i = 0; i < 24; i += 2) { const a = i / 24 * TAU; box(x + Math.sin(a) * 4.1, 27, z + Math.cos(a) * 4.1, .6, .6, .5, CAS); }
        cone(x, 27.2, z, 4.5, 10.5, SLA, 32); for (const y of [8, 13, 18]) win(x, y, z + 3.7, .55, 1.3, CAS2); win(x + 2.3, 21.4, z + 2.9, .6, 1.2, CAS2); cyl(x, 37.6, z, .07, 2.4, IRON, .05, 6); ball(x, 37.8, z, .22, .22, 8, 6, GOLD); this.flagsAt.push([x, 39.6, TZ + z]); }
      /* 오른쪽 가는 탑 */
      { const x = 13.5, z = -1.5; cyl(x, 5, z, 2.9, 23.5, CAS, 2.8, 28); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; box(x + Math.sin(a) * 2.95, 28.2, z + Math.cos(a) * 2.95, .35, .6, .35, CAS2); } cyl(x, 28.6, z, 3.3, 1, CAS, 3.3, 28); cone(x, 29.6, z, 3.6, 8.2, SLA, 28); for (const y of [9, 15, 21]) win(x, y, z + 2.9, .5, 1.2, CAS2); cyl(x, 37.7, z, .07, 2.2, IRON, .05, 6); ball(x, 37.9, z, .2, .2, 8, 6, GOLD); this.flagsAt.push([x, 39.5, TZ + z]); }
      /* 뒤쪽 네모 탑 */
      { const x = 4, z = -8.5; box(x, 5, z, 4.6, 26.5, 4.6, CAS2); for (const y of [23, 27]) win(x, y, z + 2.32, .7, 1.4, CAS3); box(x, 31.5, z, 5.2, .5, 5.2, CAS3); for (const e of [-1, 1]) { quad([x - 2.7, 32, z + e * 2.7], [x + 2.7, 32, z + e * 2.7], [x, 38, z], [x, 38, z], col(SLA)); quad([x + e * 2.7, 32, z - 2.7], [x + e * 2.7, 32, z + 2.7], [x, 38, z], [x, 38, z], col(SLA)); } cyl(x, 38, z, .07, 1.8, IRON, .05, 6); this.flagsAt.push([x, 39.6, TZ + z]); }
      /* 성벽 */
      for (const e of [-1, 1]) { box(e * 19, 5, -1, 6.6, 7.5, 1.8, CAS2); box(e * 19, 12.5, -1, 6.8, .3, 2.2, CAS3); merlons(e * 19 - 3.2, e * 19 + 3.2, 12.8, -.4, .5, CAS2); cyl(e * 22.4, 5, -1, 1.8, 10, CAS, 1.8, 20); cone(e * 22.4, 15, -1, 2.1, 5.5, SLA, 20); win(e * 22.4, 9.5, .8, .45, 1, CAS2); }
      at(0, 0, 0);

      /* ───── 트라토리아(왼쪽)와 비스트로(오른쪽) ───── */
      pal({ TILE: ZN, RIB: ZN2, LIME: ZN2, GRN: CRM, DGRN: CRM });
      for (const HX of [KX, KR]) {
        const L = HX < 0, FC = L ? BRK : BGRN, FC2 = L ? BRK2 : BGRN2, TR = L ? CRM : GOLD;
        at(HX, 0, KZ); big(true, HX); box(0, 0, 0, 18.6, .5, 9.6, ST2); box(0, .48, 0, 18.9, .12, 9.9, ST3);
        for (let i = 0; i < 22; i++) box(0, .6, -4.2 + i * .4, 17.4, .22, .37, i % 2 ? 0x6b4226 : 0x7a4c2a);
        const PX = [-8, -4.8, -1.6, 1.6, 4.8, 8];
        for (const x of PX) { box(x, .6, 3.5, .8, 3.5, .6, FC); box(x, .6, 3.5, 1, .35, .8, CRM); box(x, 3.7, 3.55, .95, .3, .7, CRM); if (!L) { box(x, 1, 3.82, .5, 2.5, .04, GOLD); box(x, 1.1, 3.84, .36, 2.3, .04, BGRN); } else for (let y = .95; y < 3.6; y += .3) box(x, y, 3.81, .82, .04, .02, 0xb88a70); }
        box(0, 4, 3.55, 17.6, 1, .75, L ? CRM : BGRN); box(0, 3.98, 3.95, 17.6, .08, .06, TR); box(0, 4.92, 3.6, 18, .22, .95, CRM); for (let i = 0; i < 44; i++) box(-8.6 + i * .4, 4.75, 3.95, .16, .16, .14, CRM);
        /* 진열창과 문 */
        for (let i = 0; i < 5; i++) { const x = (PX[i] + PX[i + 1]) / 2, w = 2.4; if (i === 2) { box(x, .6, 3.3, 2.4, .2, .3, FC2); into(door, () => quad([x - .9, .8, 3.31], [x + .9, .8, 3.31], [x + .9, 3.5, 3.31], [x - .9, 3.5, 3.31], col(WARM))); for (const e of [-1, 1]) box(x + e * .95, .8, 3.35, .14, 2.8, .12, FC2); box(x, 2.1, 3.36, 1.9, .1, .1, FC2); box(x, 3.5, 3.36, 2, .14, .14, FC2); box(x + .6, 1.8, 3.4, .05, .4, .05, GOLD); continue; }
          box(x, .6, 3.35, w, .6, .3, FC2); into(door, () => quad([x - w / 2, 1.2, 3.3], [x + w / 2, 1.2, 3.3], [x + w / 2, 3.55, 3.3], [x - w / 2, 3.55, 3.3], col(WARM))); for (let k = 0; k <= 3; k++) box(x - w / 2 + w * k / 3, 1.2, 3.36, k % 3 ? .05 : .12, 2.35, .06, FC2); box(x, 2.9, 3.36, w, .06, .06, FC2); box(x, 1.2, 3.36, w, .1, .08, FC2); }
        /* 안쪽: 바, 병 선반, 매달린 전등 */
        box(0, .8, -3.4, 16, 3.6, .2, L ? 0xd9c4a0 : 0x2a3a30); into(door, () => quad([-4.6, 1.9, -3.27], [4.6, 1.9, -3.27], [4.6, 3.5, -3.27], [-4.6, 3.5, -3.27], col(0xf2c98a))); for (const e of [-1, 1]) box(e * 7.9, .8, 0, .2, 3.6, 7, L ? 0xd9c4a0 : 0x2a3a30);
        box(0, .8, .7, 9.2, 1.05, 1, L ? WOOD : BGRN2); box(0, 1.85, .78, 9.6, .12, 1.3, CAS); box(0, .85, 1.22, 9, .06, .04, GOLD); for (let i = 0; i < 6; i++) { const x = -3.8 + i * 1.52; cyl(x, .8, 2, .2, .05, IRON, .2, 10); cyl(x, .85, 2, .04, .75, IRON, .04, 6); cyl(x, 1.6, 2, .25, .1, L ? 0x8a2a1c : 0x2f5a42, .25, 12); }
        for (const y of [2.2, 2.9]) { box(0, y, -2.95, 9, .06, .4, WOOD2); for (let i = 0; i < 20; i++) { const x = -4.3 + i * .45, c = pick([0x2a4a2a, 0x4a1a1a, 0x1e2e22, 0xd8c48a, 0x3a2a1a]); cyl(x, y + .06, -2.95, .1, .36, c, .1, 8); cyl(x, y + .42, -2.95, .1, .1, c, .035, 8); cyl(x, y + .52, -2.95, .035, .14, c, .035, 6); } }
        into(door, () => { for (let i = 0; i < 5; i++) ball(-4.8 + i * 2.4, 3.3, .4, .22, .2, 10, 6, 0xffe2a8); }); for (let i = 0; i < 5; i++) { pipe([[-4.8 + i * 2.4, 4.6, .4], [-4.8 + i * 2.4, 3.45, .4]], [.015, .015], IRON, 4); cyl(-4.8 + i * 2.4, 3.38, .4, .3, .2, L ? 0x8a2a1c : 0x1f4a3a, .08, 12); }
        /* 창가 꽃상자 */
        for (let i = 0; i < 5; i++) { if (i === 2) continue; const x = (PX[i] + PX[i + 1]) / 2; box(x, 1.05, 3.9, 2.2, .35, .4, L ? 0x6b4226 : BGRN2); for (let k = 0; k < 14; k++) { const px = x - 1 + k * .15 + (rnd() - .5) * .05; ball(px, 1.5 + rnd() * .12, 3.9 + (rnd() - .5) * .2, .12, .12, 6, 4, pick([0x4f7a3c, 0x3f6b32])); ball(px + .03, 1.62 + rnd() * .14, 3.95, .07, .07, 6, 4, pick(L ? [0xd8281c, 0xf04848, 0xffffff] : [0xf4f0e6, 0xb070d0, 0xffb0c8])); } }
        roof({ y: 5.05, A: 9.6, B: 5.2, A1: 7.6, B1: 2.6, H: 3.5, g: 1, lift: 0, bow: 0, wall: [9, 3.8], wy: 5.1, plain: 1, det: 0 });
        box(0, 8.5, -.1, 15.4, .12, 5.4, ZN2); box(0, 8.62, -.1, 15.6, .08, .12, ZN2);
        for (const x of [-5, 0, 5]) { box(x, 5.7, 3.8, 1.6, 1.8, 1.8, CRM); into(door, () => { quad([x - .45, 5.9, 4.72], [x + .45, 5.9, 4.72], [x + .45, 7.1, 4.72], [x - .45, 7.1, 4.72], col(WARM)); grid((u, t) => [x + Math.cos(Math.PI * u) * .45 * t, 7.1 + Math.sin(Math.PI * u) * .45 * t, 4.72], 8, 1, WARM); }); box(x, 6.4, 4.76, .9, .05, .05, CRM); box(x, 5.9, 4.76, .05, 1.6, .05, CRM); for (const e of [-1, 1]) quad([x + e * 1.05, 7.4, 4.8], [x, 8.3, 4.8], [x, 8.3, 2.8], [x + e * 1.05, 7.4, 2.8], col(ZN)); quad([x - .8, 7.5, 4.71], [x + .8, 7.5, 4.71], [x, 8.2, 4.71], [x, 8.2, 4.71], col(CRM)); }
        for (const e of [-1, 1]) { box(e * 6, 7, -1.6, 1, 3.2, 1, BRK); box(e * 6, 10.2, -1.6, 1.2, .2, 1.2, CRM); for (const f of [-.22, .22]) cyl(e * 6 + f, 10.4, -1.6, .13, .45, TERRA, .11, 8); }
        big(false);
        /* 술통 받침 */
        const s = Math.sign(HX); at(s * 30.6, 0, 33); box(0, 0, 0, 5.6, .4, 5.4, ST2); for (let i = 0; i < 6; i++) box(0, .4, -2.3 + i * .92, 5.6, .12, .8, WOOD2);
      }
      /* 테라스 식탁과 의자 */
      const table = (x, z, c) => { at(x, 0, z); disc(0, .02, 0, .32, IRON, 12); cyl(0, .02, 0, .05, .76, IRON, .04, 6); cyl(0, .78, 0, .55, .04, CAS, .55, 20); grid((u, t) => [Math.cos(u * TAU) * .58, .82 - t * .22, -Math.sin(u * TAU) * .58], 20, 1, c); disc(0, .83, 0, .58, c, 20);
        cyl(.18, .83, .05, .07, .02, 0xf4f4f0, .07, 8); cyl(.18, .85, .05, .015, .14, 0xf4f4f0, .015, 5); cyl(.18, .99, .05, .02, .13, 0xdadde0, .07, 8); cyl(-.15, .83, -.1, .08, .26, 0x2a4a2a, .08, 8); cyl(-.15, 1.09, -.1, .08, .06, 0x2a4a2a, .03, 8); cyl(-.15, 1.15, -.1, .03, .12, 0x2a4a2a, .03, 6);
        for (const e of [-1, 1]) { const cx = e * .85; disc(cx, .46, 0, .22, WOOD2, 12); for (const a of [.6, 2.2, 3.8, 5.4]) pipe([[cx + Math.cos(a) * .16, .45, Math.sin(a) * .16], [cx + Math.cos(a) * .2, 0, Math.sin(a) * .2]], [.02, .02], IRON, 4); pipe(Array.from({ length: 9 }, (_, i) => { const a = Math.PI * i / 8; return [cx + e * .2, .46 + Math.sin(a) * .5, Math.cos(a) * .2]; }), Array(9).fill(.025), IRON, 4); }
        at(0, 0, 0); };
      for (const e of [-1, 1]) { const c = e < 0 ? 0xb5202a : 0x2f6b3a; table(e * 8.6, 38.9, c); table(e * 12.2, 39.6, c); table(e * 20.2, 38.6, c); }

      /* ───── 길, 개선문, 가로등, 돌다리 ───── */
      at(0, 0, 0); for (let z = 25; z < 50; z += .46) for (let x = -2.5 + (Math.round(z / .46) % 2) * .22; x < 2.45; x += .46) box(x + .2, .02, z + .2, .4 + (rnd() - .5) * .04, .14 + rnd() * .05, .4, pick([ST, ST2, ST3, ST4, ST3]));
      for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .32, .22, 25.2, CAS3);
      /* 개선문 (작게) */
      { at(0, 0, 44.8); const zf = 1.05, zb = -1.05, R0 = 2.85, SP = 3.1, PH = 6.2, A = (u) => [-R0 * Math.cos(Math.PI * u), SP + R0 * Math.sin(Math.PI * u)], C2 = CAS2;
        for (const e of [-1, 1]) { box(e * 4.3, 0, 0, 2.9, PH, 2.1, C2); box(e * 4.3, 0, 0, 3.15, .8, 2.35, CAS3); box(e * 4.3, SP - .2, 0, 3.05, .22, 2.2, CAS); for (const f of [-1, 1]) { cyl(e * 4.3 + f * 1.05, .8, 1.1, .22, PH - 1.05, CAS, .2, 12); cyl(e * 4.3 + f * 1.05, PH - .3, 1.1, .32, .25, CAS, .24, 12); } box(e * 4.3, 1.2, 1.07, 1.2, 1.6, .05, CAS3); box(e * 4.3, 1.35, 1.1, .9, 1.3, .04, CAS); }
        for (const z of [zf, zb]) grid((u, t) => { const a = A(u); return [a[0] + (-R0 + 2 * R0 * u - a[0]) * t, a[1] + (PH - a[1]) * t, z]; }, 18, 1, C2);
        grid((u, t) => { const a = A(u); return [a[0], a[1], zf + (zb - zf) * t]; }, 18, 1, CAS3); for (let i = 0; i < 5; i++) { const zz = zf - (i + .5) * 2.1 / 5; pipe(Array.from({ length: 13 }, (_, k) => { const a = A(k / 12); return [a[0] * .985, a[1] - .03, zz]; }), Array(13).fill(.04), CAS, 4); }
        pipe(Array.from({ length: 15 }, (_, k) => { const a = A(k / 14); return [a[0] * 1.06, SP + (a[1] - SP) * 1.06, zf + .02]; }), Array(15).fill(.13), CAS, 6); box(0, SP + R0 - .1, zf + .04, .5, .7, .16, CAS);
        box(0, PH, 0, 11.8, .35, 2.5, CAS); box(0, PH + .35, 0, 11.2, 1.7, 2.2, C2); box(0, PH + 2.05, 0, 12, .32, 2.6, CAS); for (let i = 0; i < 23; i++) box(-5.5 + i * .5, PH + 1.88, 1.2, .16, .16, .14, CAS);
        cyl(0, PH + 2.37, 0, .8, .35, CAS3, .72, 14); ball(0, PH + 3.05, 0, .45, .38, 12, 8, GOLD); cyl(0, PH + 3.35, 0, .06, .7, GOLD, .02, 6); at(0, 0, 0); }
      /* 가로등: 철기둥과 등 (불빛은 props) */
      this.lampAt = []; const lamp = (x, z, s) => { at(x, 0, z); cyl(0, 0, 0, .34 * s, .25 * s, IRON, .3 * s, 10); cyl(0, .25 * s, 0, .22 * s, .8 * s, IRON, .12 * s, 10); cyl(0, 1.05 * s, 0, .09 * s, 2.6 * s, IRON, .07 * s, 8); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .78; pipe([[0, 3.2 * s, 0], [Math.cos(a) * .3 * s, 3.45 * s, Math.sin(a) * .3 * s], [Math.cos(a) * .12 * s, 3.62 * s, Math.sin(a) * .12 * s]], [.03 * s, .03 * s, .03 * s], IRON, 4); }
        cyl(0, 3.6 * s, 0, .22 * s, .1 * s, IRON, .3 * s, 8); into(door, () => grid((u, t) => { const a = u * TAU; return [Math.cos(a) * (.24 + .06 * t) * s, (3.7 + .62 * t) * s, -Math.sin(a) * (.24 + .06 * t) * s]; }, 8, 1, 0xffe4a8)); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; pipe([[Math.cos(a) * .24 * s, 3.7 * s, -Math.sin(a) * .24 * s], [Math.cos(a) * .3 * s, 4.32 * s, -Math.sin(a) * .3 * s]], [.018 * s, .018 * s], IRON, 4); }
        cyl(0, 4.32 * s, 0, .42 * s, .26 * s, IRON, .08 * s, 8); ball(0, 4.66 * s, 0, .08 * s, .1 * s, 6, 4, IRON); this.lampAt.push([x, 4 * s, z]); at(0, 0, 0); };
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) lamp(e * 4.05, zz, .95);
      /* 돌아치 다리 */
      { at(0, 0, 0); const Z0 = 51.4, Z1 = 62.4, HW = 2.9, tp = (t) => .25 + Math.sin(t * Math.PI) * 1.9, n = 34;
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, zz = Z0 + (Z1 - Z0) * t, a = Math.atan2(tp(t + .02) - tp(t - .02), .04 * (Z1 - Z0)), h = (Z1 - Z0) / n * .5 / Math.cos(a) * .96, c = col(i % 3 ? ST3 : ST), dy = Math.sin(a) * h, dz = Math.cos(a) * h, y = tp(t); quad([-HW, y - dy, zz - dz], [-HW, y + dy, zz + dz], [HW, y + dy, zz + dz], [HW, y - dy, zz - dz], c); quad([-HW, y + dy - .14, zz + dz], [HW, y + dy - .14, zz + dz], [HW, y + dy, zz + dz], [-HW, y + dy, zz + dz], c); }
        for (const e of [-1, 1]) { const cv = (h) => Array.from({ length: 25 }, (_, i) => [e * HW, tp(i / 24) + h, Z0 + (Z1 - Z0) * i / 24]); band(cv(-.55), .55, .6, CAS3); band(cv(1.05), .34, .16, CAS2); band(cv(.12), .3, .1, CAS3); for (let i = 0; i <= 30; i++) { const t = i / 30, y = tp(t), zz = Z0 + (Z1 - Z0) * t; cyl(e * HW, y + .1, zz, .08, .25, CAS2, .12, 8); cyl(e * HW, y + .35, zz, .12, .45, CAS2, .06, 8); cyl(e * HW, y + .8, zz, .06, .2, CAS2, .1, 8); } for (const t of [0, 1]) { box(e * HW, tp(t) - .2, Z0 + (Z1 - Z0) * t, .6, 1.5, .6, CAS2); } }
        for (const t of [.02, .98]) for (const e of [-1, 1]) lamp(e * (HW + .05), Z0 + (Z1 - Z0) * t, .78); }
      /* 다리 앞: 돌길, 가로등, 라벤더와 장미 */
      { at(0, 0, 0); let zz = 63; while (zz < 150) { const d = 1.5 + rnd() * .5; let x = -2.6; while (x < 2.5) { let w = 1.3 + rnd() * 1.2; if (x + w > 2.1) w = 2.6 - x; box(x + w / 2, -.12, zz + d / 2, w - .12, .2 + rnd() * .05, d - .12, pick([ST, ST2, ST3, ST3])); x += w; } zz += d; }
        for (const e of [-1, 1]) { for (const q of [84, 104]) lamp(e * 5.6, q, 1.1); at(0, 0, 0); for (const [x, q, w] of [[9.6, 67.6, 1.5], [12.4, 68.6, 1.1], [16.5, 72, 1.7], [9.4, 80, 1.6], [13.2, 82, 2.1], [17.5, 86, 1.5], [9.2, 96, 1.8], [14, 100, 2.3], [10, 114, 2], [16, 119, 2.4]]) { const X = e * (x + rnd() * .8), Z = q + rnd() * 1.5, lav = (x * 7 | 0) % 2; ball(X, w * .3, Z, w, w * .72, 18, 10, lav ? 0x6f8a5a : 0x4c6832); const cs = lav ? [0x8a6ad0, 0x9f82e0, 0x7256b8, 0xb9a2ee] : [0xd8281c, 0xf04858, 0xffffff, 0xf7c0c8]; for (let i = 0; i < 210; i++) { const a = rnd() * TAU, y = rnd() * .98, k = Math.sqrt(1 - y * y), cx = X + Math.cos(a) * k * w, cy = w * .3 + y * w * .72, cz = Z + Math.sin(a) * k * w, c = col(rnd() < .2 ? 0x7fae4a : cs[rnd() * 4 | 0]), u = .05 + rnd() * .045; quad([cx - u, cy, cz + u], [cx + u, cy - u * .3, cz + u], [cx + u, cy + u, cz - u], [cx - u, cy + u * 1.2, cz - u * .4], c); } } } }

      /* ───── 왼쪽 앞: 3단 분수 ───── */
      const SX = -12.2, SZ = 45.8; this.fount = [SX, SZ]; at(SX, 0, SZ);
      ring(0, .22, 0, 4.9, 5.6, CAS3, 56); cyl(0, 0, 0, 5.6, .22, CAS3, 5.6, 56); cyl(0, .22, 0, 4.85, .75, CAS2, 4.85, 56); cyl(0, .22, 0, 4.5, .75, CAS3, 4.5, 56); ring(0, .97, 0, 4.5, 5.0, CAS, 56); cyl(0, .85, 0, 5.02, .14, CAS, 5.02, 56); disc(0, .3, 0, 4.5, 0x3c4e4e, 48);
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ball(Math.cos(a) * 4.9, .6, -Math.sin(a) * 4.9, .22, .22, 8, 6, CAS3); }
      cyl(0, .3, 0, 1.1, .5, CAS3, 1, 20); cyl(0, .8, 0, .7, 1.2, CAS, .45, 20); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .78; pipe([[Math.cos(a) * .5, 1, -Math.sin(a) * .5], [Math.cos(a) * .95, 1.5, -Math.sin(a) * .95], [Math.cos(a) * .7, 1.95, -Math.sin(a) * .7]], [.16, .12, .08], CAS2, 8); }
      grid((u, t) => { const a = u * TAU, r = .45 + 1.9 * Math.pow(t, .6); return [Math.cos(a) * r, 1.9 + .5 * t * t, -Math.sin(a) * r]; }, 40, 6, CAS); cyl(0, 2.33, 0, 2.38, .14, CAS2, 2.38, 40); grid((u, t) => { const a = u * TAU, r = 2.3 * (1 - t); return [Math.cos(a) * r, 2.42 - .15 * t, -Math.sin(a) * r]; }, 40, 2, CAS3);
      cyl(0, 2.3, 0, .32, 1.3, CAS, .26, 16); grid((u, t) => { const a = u * TAU, r = .25 + 1.05 * Math.pow(t, .6); return [Math.cos(a) * r, 3.5 + .32 * t * t, -Math.sin(a) * r]; }, 32, 5, CAS); cyl(0, 3.8, 0, 1.32, .1, CAS2, 1.32, 32);
      cyl(0, 3.8, 0, .16, .7, CAS, .12, 12); ball(0, 4.65, 0, .3, .32, 12, 8, CAS); cyl(0, 4.9, 0, .1, .3, CAS, .04, 8);

      /* ───── 오른쪽 앞: 화덕 피자 테라스 ───── */
      const BX = 13.6, BZ = 46.4; this.oven = [BX, BZ]; at(BX, 0, BZ, -.06);
      box(0, 0, 0, 7.8, .3, 3.8, WOOD2); for (let i = 0; i < 19; i++) box(-3.75 + i * .42, .3, 0, .38, .04, 3.7, i % 2 ? 0x8a5a34 : WOOD2);
      box(1.9, .34, -.2, 2.9, 1.5, 2.6, BRK); for (let y = .5; y < 1.8; y += .22) box(1.9, y, 1.11, 2.9, .03, .02, 0xd0b090); box(1.9, 1.84, -.2, 3.1, .16, 2.8, CAS);
      grid((u, t) => { const a = u * TAU, b = t * Math.PI / 2; return [1.9 + Math.cos(a) * Math.cos(b) * 1.35, 2 + Math.sin(b) * 1.2, -.2 - Math.sin(a) * Math.cos(b) * 1.2]; }, 28, 8, BRK); for (let k = 1; k < 6; k++) { const b = k / 6 * Math.PI / 2; cyl(1.9, 2 + Math.sin(b) * 1.2 - .02, -.2, Math.cos(b) * 1.36, .04, 0xb86a4a, Math.cos(b) * 1.34, 28); }
      into(door, () => grid((u, t) => [1.9 + Math.cos(Math.PI * u) * .6 * t, 2 + Math.sin(Math.PI * u) * .55 * t, 1.02], 12, 1, 0xffb060)); pipe(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [1.9 + Math.cos(a) * .7, 2 + Math.sin(a) * .62, 1.04]; }), Array(11).fill(.1), CAS, 6);
      cyl(2.3, 3.1, -.5, .22, 1.6, IRON, .2, 10); cyl(2.3, 4.7, -.5, .32, .12, IRON, .1, 10);
      for (let i = 0; i < 7; i++) { const y = .5 + (i % 3) * .26, zz = -1.4 + (i >> 1) * .24; pipe([[.1, y, zz], [.1 + 1.2 * 0, y, zz + .01]], [.1, .1], 0x6a4a30, 6); cyl(-.05 + (i % 2) * .05, y - .1, zz, .11, .02, 0x6a4a30, .11, 8); }
      box(-1.9, .34, .2, 3.4, 1.05, 1.5, WOOD); box(-1.9, 1.39, .2, 3.6, .1, 1.7, CAS);
      for (let i = 0; i < 3; i++) { const x = -3.1 + i * 1.2; cyl(x, 1.49, .25, .5, .04, 0xe8b870, .52, 24); cyl(x, 1.53, .25, .44, .02, 0xc8381c, .44, 20); for (let k = 0; k < 10; k++) { const a = k * 2.4 + i, r = .12 + (k % 4) * .08; cyl(x + Math.cos(a) * r, 1.55, .25 + Math.sin(a) * r, .06, .02, k % 3 ? 0xf4ecd0 : 0x3f7a2a, .06, 8); } }
      /* 줄무늬 파라솔 식탁 */
      at(25.4, 0, 43.6, -.2); box(0, 0, 0, 5.2, .15, 3.6, ST3); table(25.4 - 1.2, 43.6 + .2, 0xf4f0e6); table(25.4 + 1.3, 43.6 - .4, 0xf4f0e6); at(25.4, 0, 43.6);
      cyl(0, 0, 0, .45, .35, ST2, .4, 12); pipe([[0, 0, 0], [0, 5.2, 0]], [.08, .07], 0xe8e6dc, 8); for (let i = 0; i < 16; i++) { const a0 = i / 16 * TAU, a1 = (i + 1) / 16 * TAU; grid((u, t) => { const a = a0 + (a1 - a0) * u, r = 3.2 * t; return [Math.cos(a) * r, 5.2 - .95 * t - .12 * t * t, -Math.sin(a) * r]; }, 3, 5, i % 2 ? 0x2f6b3a : 0xf4f0e6); grid((u, t) => { const a = a0 + (a1 - a0) * u; return [Math.cos(a) * 3.2, 4.13 - t * .35 * (1 - Math.pow(Math.abs(u * 2 - 1), 2) * .6), -Math.sin(a) * 3.2]; }, 4, 1, i % 2 ? 0x2f6b3a : 0xf4f0e6); }
      at(0, 0, 0);
      /* 냇가 회양목 울타리 */
      for (let x = -52; x < 52; x += 2.2) { if (Math.abs(x) < 3.8 || Math.abs(x + 2.2) < 3.8 && x < 0) continue; const x1 = Math.min(x + 2.2, x < 0 ? -3.8 : 52); box((x + x1) / 2, 0, 50.1 + Math.sin(x * .3) * .1, x1 - x - .05, .95, 1, x % 4.4 < 2.2 ? HEDGE : HEDGE2); for (let k = 0; k < 6; k++) ball(x + rnd() * (x1 - x), .95, 50.1 + (rnd() - .5) * .8, .35, .14, 7, 4, HEDGE); }
      for (const e of [-1, 1]) { box(e * 3.9, 0, 50.1, .8, 1.5, .8, CAS2); ball(e * 3.9, 1.85, 50.1, .34, .34, 10, 7, CAS); }
      /* 바깥쪽: 돌담과 철창 */
      for (const e of [-1, 1]) { at(0, 0, 0); const A = [e * 28.8, 27.6], B2 = [e * 50.6, 24.6], L = Math.hypot(B2[0] - A[0], B2[1] - A[1]), r = Math.atan2(-(B2[1] - A[1]), B2[0] - A[0]); at((A[0] + B2[0]) / 2, 0, (A[1] + B2[1]) / 2, r); box(0, 0, 0, L, 1.2, .9, CAS3); box(0, 1.2, 0, L + .1, .14, 1, CAS2); for (let i = 0; i <= L / .3; i++) { const x = -L / 2 + i * .3; pipe([[x, 1.3, 0], [x, 3, 0]], [.03, .03], IRON, 4); ball(x, 3.05, 0, .05, .09, 5, 4, GOLD); } band([[-L / 2, 2.6, 0], [L / 2, 2.6, 0]], .06, .04, IRON); for (let i = 0; i <= 4; i++) { const x = -L / 2 + i * L / 4; box(x, 0, 0, .9, 3.4, 1.1, CAS2); box(x, 3.4, 0, 1.1, .2, 1.3, CAS); ball(x, 3.85, 0, .3, .3, 10, 7, CAS); } }
      at(0, 0, 0);
    },

    props({ T, S, W: H, geo, scatter, skin, grid, box, cyl, band, ball, rnd, v, col, KX, KR, KZ, tri: TRI }) {
      const lin = (h) => new T.Color(h).convertSRGBToLinear(), tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
      const SER = "'Playfair Display','Cormorant Garamond','Georgia','Times New Roman',serif", pipe = this.tools.pipe;
      /* 마당: 부채꼴 포석 */
      { const N = 2048, WX = 104, WZ = 92, img = document.createElement('canvas'); img.width = img.height = N; const g = img.getContext('2d'); g.fillStyle = '#6f6a62'; g.fillRect(0, 0, N, N); const px = N / WX, R = 2.6 * px, s = .36 * px;
        for (let cy = 0; cy < N + R; cy += R * .9) for (let cx = ((cy / (R * .9)) % 2) * R; cx < N + R; cx += R * 2) for (let r = s; r < R; r += s) { const n = Math.ceil(Math.PI * r / s); for (let i = 0; i < n; i++) { const a = Math.PI + Math.PI * (i + .5) / n, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, l = 138 + Math.random() * 42 | 0; g.fillStyle = `rgb(${l + 8},${l + 3},${l - 6})`; g.beginPath(); g.ellipse(x, y, s * .44, s * .4, a, 0, 7); g.fill(); } }
        const t = new T.CanvasTexture(img); t.encoding = T.sRGBEncoding; t.anisotropy = 16; const o = new T.Mesh(new T.PlaneGeometry(WX, WZ), new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: .05, roughness: .92 })); o.rotation.x = -Math.PI / 2; o.position.set(0, .02, 4); o.receiveShadow = true; S.add(o); }
      /* 에펠탑 */
      { const Sx = (y) => 1.2 + 24 * Math.exp(-y / 32), P = [], sp = [];
        const g = geo(() => { const C = 0x6e5638, C2 = 0x5e4a32;
          for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const pts = [], rr = []; for (let y = 0; y <= 150; y += 5) { pts.push([a * Sx(y), y, b * Sx(y)]); rr.push(1.15 - y / 150 * .85); } pipe(pts, rr, C, 6); const lw = (y) => Sx(y) * .34 * (1 - y / 34); for (const [p, q2] of [[1, 0], [0, 1], [1, 1]]) { const P2 = []; for (let y = 0; y <= 30; y += 3) P2.push([a * (Sx(y) - p * lw(y)), y, b * (Sx(y) - q2 * lw(y))]); pipe(P2, P2.map(() => .7), C, 5); } pts.forEach((p) => sp.push(p)); }
          for (let f = 0; f < 4; f++) { const rot = (x, y, z) => [[x, y, z], [z, y, -x], [-x, y, -z], [-z, y, x]][f]; for (let y = 30, k = 0; y < 146; k++) { const dy = 3.2 + y * .02, y2 = y + dy, s1 = Sx(y), s2 = Sx(y2), e = k % 2 ? 1 : -1; band([rot(-s1 * e, y, s1), rot(s2 * e, y2, s2)], .5, .2, C2); band([rot(-s1, y, s1), rot(s1, y, s1)], .45, .22, C2); y = y2; }
            for (let y = 0, k = 0; y < 30; k++) { const dy = 2.6, y2 = y + dy, lw1 = Sx(y) * .34 * (1 - y / 34), lw2 = Sx(y2) * .34 * (1 - y2 / 34); for (const sd of [1, -1]) { const x1a = sd * Sx(y), x1b = sd * (Sx(y) - lw1), x2a = sd * Sx(y2), x2b = sd * (Sx(y2) - lw2); band([rot(k % 2 ? x1a : x1b, y, Sx(y)), rot(k % 2 ? x2b : x2a, y2, Sx(y2))], .5, .2, C2); } y = y2; }
            pipe(Array.from({ length: 17 }, (_, i) => { const u = i / 16, x = -(Sx(0) * .66) * Math.cos(Math.PI * u), y = 17 * Math.sin(Math.PI * u); return rot(x, y, Sx(y) + .1); }), Array(17).fill(.55), C, 5); }
          for (const [y, h] of [[30, 2.6], [62, 1.6]]) { const s = Sx(y) + 1.2; for (let f = 0; f < 4; f++) { const rot = (x, yy, z) => [[x, yy, z], [z, yy, -x], [-x, yy, -z], [-z, yy, x]][f], a = rot(-s, y, s), b = rot(s, y, s); box((a[0] + b[0]) / 2, y - h / 2, (a[2] + b[2]) / 2, Math.abs(b[0] - a[0]) + 1, h, Math.abs(b[2] - a[2]) + 1, C2); } }
          box(0, 144, 0, 3.4, 4.5, 3.4, C2); pipe([[0, 148.5, 0], [0, 160, 0]], [.4, .12], C, 5); });
        const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, emissive: 0xffb04a, emissiveIntensity: 0, envMapIntensity: .5 }); m.onBeforeCompile = (h) => { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHy = position.y;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <fog_fragment>', '#include <fog_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, .28 * exp(-vHy / 50.));'); };
        const o = new T.Mesh(g, m); o.rotation.y = .35; o.frustumCulled = false; S.add(o); this.eiffel = o; this.eiffelM = m;
        const N = 700, p = new Float32Array(N * 3), a = new Float32Array(N); for (let i = 0; i < N; i++) { const y = Math.pow(Math.random(), 1.3) * 146, f = Math.random() * 4 | 0, s = Sx(y) * (Math.random() < .5 ? 1 : 1 - Math.random() * .2), u = Math.random() * 2 - 1, q2 = [[u * s, y, s], [s, y, -u * s], [-u * s, y, -s], [-s, y, u * s]][f]; p.set(q2, i * 3); a[i] = Math.random(); }
        const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(p, 3)); sg.setAttribute('aR', new T.BufferAttribute(a, 1)); this.spark = { uT: { value: 0 }, uN: { value: 0 }, uP: { value: 1 } };
        const spm = new T.ShaderMaterial({ uniforms: this.spark, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute float aR; uniform float uT, uP; varying float vA; void main(){ float c = mod(uT, 14.), on = smoothstep(0., .5, c) * (1. - smoothstep(6., 7., c)); float tw = pow(max(0., sin(uT * (9. + aR * 14.) + aR * 80.)), 12.); vA = tw * on; vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(9., 2800. * uP / -v.z); }', fragmentShader: 'uniform float uN; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); float a = vA * uN * (smoothstep(.5, 0., d) + smoothstep(.08, 0., abs(c.x)) * smoothstep(.5, 0., abs(c.y)) + smoothstep(.08, 0., abs(c.y)) * smoothstep(.5, 0., abs(c.x))); if (a < .01) discard; gl_FragColor = vec4(1., .97, .9, a); }' });
        const so = new T.Points(sg, spm); so.frustumCulled = false; o.add(so); H.noCover = (H.noCover || []).concat(so);
        const bm = new T.Mesh(new T.SphereGeometry(1.6, 12, 8), new T.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0 })); bm.position.y = 158; o.add(bm); this.beacon = bm; }
      const solid = (id, still, o) => skin(new T.MeshStandardMaterial(Object.assign({ vertexColors: true, side: T.DoubleSide }, o || {})), id, still, 0);
      /* 사이프러스와 둥근 나무 */
      { const cyp = geo(() => { grid((u, t) => { const a = u * TAU; return [Math.cos(a) * .22, t * 1.6, -Math.sin(a) * .22]; }, 8, 1, 0x4a3a2c); for (let k = 0; k < 3; k++) grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI, r = (1.05 - k * .12) * Math.cos(b) * (1 + .08 * Math.sin(a * 5 + t * 9 + k)); return [Math.cos(a) * r + k * .05, 1.2 + k * .3 + (Math.sin(b) + 1) * (5.2 - k * .6), -Math.sin(a) * r]; }, 14, 12, [0x2f4f2a, 0x3a5c32, 0x2a4626][k]); }),
          round = geo(() => { grid((u, t) => { const a = u * TAU; return [Math.cos(a) * .3, t * 3, -Math.sin(a) * .3]; }, 8, 1, 0x5a4636); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, r = k ? 1.3 : 0; grid((u, t) => { const q = u * TAU, b = (t - .5) * Math.PI; return [Math.cos(a) * r + Math.cos(b) * Math.cos(q) * 1.9, 4.6 + (k ? 0 : .8) + Math.sin(b) * 1.5, Math.sin(a) * r - Math.cos(b) * Math.sin(q) * 1.9]; }, 12, 8, [0x5f8f3a, 0x4d7a32, 0x6f9e40][k % 3]); } }), L1 = [], L2 = [];
        for (const e of [-1, 1]) for (let i = 0, k = 0; i < 34 && k < 900; k++) { const x = e * ((e < 0 ? 31 : 26) + rnd() * 26), z = -8 + rnd() * 30; if (Math.abs(x) < 31 && z > 18 || Math.hypot(Math.abs(x) - 40, z - 25) < 4.5) continue; if (L1.concat(L2).some((q) => Math.hypot(q[0] - x, q[2] - z) < 2.6)) continue; const g = 205 + rnd() * 50 | 0; (i % 3 ? L1 : L2).push([x, -.1, z, rnd() * TAU, .85 + rnd() * .5, `rgb(${g},${g},${g - 15})`, i % 3 ? 1 + rnd() * .35 : 1]); i++; }
        scatter(cyp, solid(0, true, { roughness: .9 }), L1, true); scatter(round, solid(0, true, { roughness: .9 }), L2, true); }
      /* 와인 통: 눕혀 쌓은 참나무 통 */
      { const side = tex(512, 256, (k) => { for (let x = 0; x < 512; x += 32) { const l = 120 + Math.random() * 30 | 0; k.fillStyle = `rgb(${l + 30},${l - 10},${l - 50})`; k.fillRect(x, 0, 32, 256); k.fillStyle = 'rgba(0,0,0,.35)'; k.fillRect(x, 0, 2, 256); } for (const y of [20, 60, 196, 236]) { k.fillStyle = '#2a2a2c'; k.fillRect(0, y - 8, 512, 16); } k.fillStyle = 'rgba(120,20,30,.5)'; k.font = `700 44px ${SER}`; k.textAlign = 'center'; k.fillText('VINO 1927', 256, 142); });
        const pr = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pr.push(new T.Vector2(.62 + .16 * Math.sin(Math.PI * t), (t - .5) * 1.6)); } const bg = new T.LatheGeometry(pr, 24), mt = new T.MeshStandardMaterial({ map: side, roughness: .75 }), end = new T.MeshStandardMaterial({ color: lin(0x8a5a34), roughness: .8 }), eg = new T.CircleGeometry(.62, 24);
        for (const e of [-1, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - j; i++) for (let k = 0; k < 2; k++) { const G = new T.Group(), o = new T.Mesh(bg, mt); G.add(o); for (const f of [-1, 1]) { const c = new T.Mesh(eg, end); c.position.y = f * .8; c.rotation.x = f * Math.PI / 2; G.add(c); } G.rotation.x = Math.PI / 2; G.rotation.z = e * .2; G.position.set(e * 30.6 + (i - (2 - j) / 2) * 1.62, 1.3 + j * 1.38, 33 + (k - .5) * 1.9); G.traverse((m) => { m.castShadow = m.receiveShadow = true; }); S.add(G); } }
      /* 줄무늬 차양 */
      const cloths = this.cloths = [];
      [[KX, ['#b5202a', '#f6f1e4']], [KR, ['#1f5a3a', '#f6f1e4']]].forEach(([X, C]) => { const t = tex(512, 256, (k) => { for (let i = 0; i < 16; i++) { k.fillStyle = C[i % 2]; k.fillRect(i * 32, 0, 32, 256); } k.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < 256; y += 4) k.fillRect(0, y, 512, 1); }), vt = tex(512, 96, (k) => { for (let i = 0; i < 16; i++) { k.fillStyle = C[i % 2]; k.fillRect(i * 32, 0, 32, 64); k.beginPath(); k.arc(i * 32 + 16, 60, 16, 0, Math.PI); k.fill(); } });
        [-6.4, -2.75, 2.75, 6.4].forEach((dx, i) => { const w = dx === -6.4 || dx === 6.4 ? 2.9 : 2.9, g = new T.PlaneGeometry(w, 1.5, 16, 6), m = new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, roughness: .85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .05 }), o = new T.Mesh(g, m); o.position.set(X + dx * 1.2, 4.45, KZ + 5.2); o.rotation.x = -1.05; S.add(o); cloths.push([o, g.attributes.position.array.slice(), i + (X > 0 ? 5 : 0)]);
          const vg = new T.PlaneGeometry(w, .5, 16, 2), vo = new T.Mesh(vg, new T.MeshStandardMaterial({ map: vt, alphaTest: .4, side: T.DoubleSide, roughness: .85 })); vo.position.set(X + dx * 1.2, 3.85 - .12, KZ + 5.2 + .68); S.add(vo); }); });
      /* 성 깃발 */
      { const ft = tex(256, 128, (k) => { k.fillStyle = '#b5202a'; k.beginPath(); k.moveTo(0, 0); k.lineTo(256, 64); k.lineTo(0, 128); k.fill(); k.fillStyle = '#f0c868'; k.beginPath(); k.moveTo(0, 48); k.lineTo(140, 64); k.lineTo(0, 80); k.fill(); }); this.flags = (this.flagsAt || []).map(([x, y, z], i) => { const g = new T.PlaneGeometry(3, 1.4, 14, 3), o = new T.Mesh(g, new T.MeshStandardMaterial({ map: ft, alphaTest: .4, side: T.DoubleSide, roughness: .7 })); g.translate(1.5, 0, 0); o.position.set(x, y, z); S.add(o); return [o, g.attributes.position.array.slice(), i]; }); }
      /* 개선문 글씨와 칠판 */
      { const t = tex(1024, 160, (k) => { k.fillStyle = '#d9cfb8'; k.fillRect(0, 0, 1024, 160); k.strokeStyle = '#b0a486'; k.lineWidth = 6; k.strokeRect(10, 10, 1004, 140); k.fillStyle = '#3a3226'; k.font = `700 92px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('BON APPÉTIT', 512, 86); }), o = new T.Mesh(new T.PlaneGeometry(10, 1.56), new T.MeshStandardMaterial({ map: t, roughness: .8 })); o.scale.setScalar(.78); o.position.set(0, 7.37, 44.8 + 1.12); S.add(o);
        const cb = tex(256, 340, (k) => { k.fillStyle = '#5a3a22'; k.fillRect(0, 0, 256, 340); k.fillStyle = '#1e2422'; k.fillRect(14, 14, 228, 312); k.fillStyle = '#f4f0e6'; k.textAlign = 'center'; k.font = `700 40px ${SER}`; k.fillText('MENU', 128, 62); k.font = `400 28px ${SER}`; ['Pizza', 'Pasta', 'Steak', 'Vino'].forEach((w, i) => k.fillText(w, 128, 122 + i * 50)); k.fillStyle = '#f0c868'; k.fillRect(60, 80, 136, 3); });
        const [bx, bz] = this.oven; for (const e of [-1, 1]) { const o2 = new T.Mesh(new T.PlaneGeometry(.9, 1.2), new T.MeshStandardMaterial({ map: cb, side: T.DoubleSide, roughness: .9 })); o2.position.set(bx - 4.5, .75, bz + 1.4 + e * .22); o2.rotation.set(e * .25, -.4, 0); S.add(o2); } }
      /* 가로등 불빛과 줄전구 */
      { const gt = tex(128, 128, (k) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(.25, 'rgba(255,200,120,.5)'); g.addColorStop(1, 'rgba(255,170,80,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); }); this.halo = [];
        const halo = (x, y, z, s) => { const o = new T.Sprite(new T.SpriteMaterial({ map: gt, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); o.position.set(x, y, z); o.scale.setScalar(s); o.userData.s = s; S.add(o); this.halo.push(o); H.noCover = (H.noCover || []).concat(o); return o; };
        this.lampAt.forEach(([x, y, z]) => halo(x, y + .1, z, 3.2));
        const bulbs = [], strand = (a, b, sag, n) => { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(new T.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t)); } const cv = new T.CatmullRomCurve3(pts); S.add(new T.Mesh(new T.TubeGeometry(cv, 30, .02, 4), new T.MeshBasicMaterial({ color: 0x1a1a1a }))); for (let i = 1; i < n; i++) bulbs.push(cv.getPoint(i / n)); };
        for (const zz of [28.5, 34.5, 40.3]) strand([-4.05, 3.75, zz], [4.05, 3.75, zz], .9, 9);
        for (const e of [-1, 1]) { strand([e * 4.05, 3.75, 28.5], [e * 4.05, 3.75, 34.5], .6, 6); strand([e * 4.05, 3.75, 34.5], [e * 4.05, 3.75, 40.3], .6, 6); strand([e * 4.05, 3.75, 40.3], [e * 3.2, 6.05, 45.9], .5, 6); strand([e * 9.8, 7.3, 36.8], [e * 4.05, 3.75, 34.5], .5, 7); strand([e * 20.4, 7.3, 36.8], [e * 25.4, 5.2, 43.6], .6, 7); strand([e * 9.8, 7.3, 36.8], [e * 20.4, 7.3, 36.8], .8, 12); }
        const bg = new T.SphereGeometry(.09, 8, 6), bm = new T.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffd890, emissiveIntensity: .4, roughness: .3 }), im = new T.InstancedMesh(bg, bm, bulbs.length), d = new T.Object3D(); bulbs.forEach((p, i) => { d.position.copy(p); d.position.y -= .09; d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); S.add(im); this.bulbM = bm;
        this.bulbH = bulbs.map((p) => halo(p.x, p.y - .09, p.z, .9)); }
      this.pts = [KX, KR].flatMap((X) => [-6, 6].map((d) => { const l = new T.PointLight(0xffb060, 0, 14, 1.6); l.position.set(X + d, 4.2, KZ + 6.6); S.add(l); return l; }));
      /* 분수 물: 출렁이는 수면, 그릇 가장자리로 넘쳐 흐르는 물막, 솟는 물줄기, 물보라, 거품 */
      { const [sx, sz] = this.fount, G = this.fountG = new T.Group(); G.position.set(sx, 0, sz); S.add(G); const U = this.fu = { uT: { value: 0 }, uN: { value: 0 }, uSky: { value: new T.Color(0xcfe4f2) } };
        const NOISE = 'float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }';
        /* 수면: 떨어지는 물이 만드는 동심원 물결 + 잔물결, 가장자리는 하늘을 비추고 가운데는 깊은 청록 */
        const surf = (R, y, ring) => { const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: Object.assign({ uR: { value: ring }, uRad: { value: R } }, U), vertexShader: 'varying vec2 vP; varying vec3 vW; void main(){ vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
            fragmentShader: `uniform float uT, uN, uR, uRad; uniform vec3 uSky; varying vec2 vP; varying vec3 vW; ${NOISE}
            void main(){ float r = length(vP); float d = abs(r - uR); float rip = sin(d * 14. - uT * 7.) * exp(-d * 1.4) * .6 + sin(r * 9. + uT * 3.) * .08;
              vec2 g = vec2(vn(vP * 3. + uT * .6) - vn(vP * 3. + vec2(.1, 0.) + uT * .6), vn(vP * 3. - uT * .5) - vn(vP * 3. + vec2(0., .1) - uT * .5)) * 2.;
              vec3 N = normalize(vec3(g.x + rip * vP.x / max(r, .01) * .35, 1., g.y + rip * vP.y / max(r, .01) * .35)); vec3 V = normalize(cameraPosition - vW); float fr = pow(1. - max(dot(N, V), 0.), 3.) * .9 + .1;
              vec3 deep = mix(vec3(.05, .28, .32), vec3(.02, .06, .12), uN), shal = mix(vec3(.25, .55, .58), vec3(.06, .14, .22), uN), sky = mix(uSky, vec3(.12, .16, .28), uN);
              vec3 c = mix(mix(shal, deep, smoothstep(0., uRad, uRad - r)), sky, fr); float sp = pow(max(0., dot(reflect(-V, N), normalize(vec3(.3, .9, .4)))), 80.) * (1. - uN * .7); c += sp * 1.3; c += uN * vec3(1., .78, .45) * .32 * smoothstep(uRad, 0., r);
              float foam = smoothstep(.55, .0, d) * (.45 + .55 * vn(vP * 9. + uT * 2.)) * step(.01, uR); c = mix(c, vec3(.96, .98, 1.), foam * .8);
              gl_FragColor = vec4(c, .86 + foam * .14); }` }); const o = new T.Mesh(new T.CircleGeometry(R, 72), m); o.rotation.x = -Math.PI / 2; o.position.y = y; o.renderOrder = 2; G.add(o); return o; };
        surf(4.5, .8, 2.75); surf(2.24, 2.36, 1.58); surf(1.22, 3.82, .3);
        /* 물막: 가장자리에서 바깥으로 살짝 뻗었다가 떨어지는 곡면. 아래로 흐르는 물줄기 무늬 */
        const sheetM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: U, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: `uniform float uT, uN; varying vec2 vU; ${NOISE}
          void main(){ float x = vU.x * 180., y = vU.y; float s = vn(vec2(x, y * 3. - uT * 4.)) * .6 + vn(vec2(x * 2.3, y * 6. - uT * 7.)) * .4; float br = smoothstep(.75, 1., y) * vn(vec2(x * .5, uT * 3.)) ; float a = (.32 + .45 * s) * (1. - br * .8) * smoothstep(0., .06, y) ;
            vec3 c = mix(vec3(.7, .86, .92), vec3(1.), s * .8) * mix(vec3(1.), vec3(.85, .7, .45), uN); gl_FragColor = vec4(c, a); }` });
        const sheet = (r0, y0, y1, out) => { const nu = 96, nv = 14, p = [], uv = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, v = j / nv, wob = 1 + .015 * Math.sin(a * 11); const r = (r0 + out * Math.sqrt(v) * (1 - v * .25)) * wob, y = y0 + .04 - (y0 - y1) * v * v; p.push(Math.cos(a) * r, y, Math.sin(a) * r); uv.push(i / nu, v); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const o = new T.Mesh(g, sheetM); o.renderOrder = 3; G.add(o); };
        sheet(2.4, 2.42, .8, .38); sheet(1.33, 3.9, 2.36, .28);
        /* 꼭대기 물줄기: 솟았다가 우산처럼 퍼져 떨어진다 */
        const jetM = sheetM.clone(); jetM.uniforms = U; const jg = new T.CylinderGeometry(.05, .09, 1.3, 12, 8, true); const jet = new T.Mesh(jg, jetM); jet.position.y = 5.55; G.add(jet); const um = []; for (let j = 0; j <= 12; j++) for (let i = 0; i <= 32; i++) { const a = i / 32 * TAU, v = j / 12; um.push(Math.cos(a) * (.05 + v * .95), 6.2 + .35 * Math.sin(v * Math.PI * .7) - v * v * 2.4, Math.sin(a) * (.05 + v * .95)); } { const ug = new T.BufferGeometry(), ix = [], uv = []; for (let j = 0; j <= 12; j++) for (let i = 0; i <= 32; i++) { uv.push(i / 32, j / 12); if (i < 32 && j < 12) { const o = j * 33 + i; ix.push(o, o + 1, o + 34, o, o + 34, o + 33); } } ug.setAttribute('position', new T.Float32BufferAttribute(um, 3)); ug.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ug.setIndex(ix); const uo = new T.Mesh(ug, sheetM); uo.renderOrder = 3; G.add(uo); }
        /* 물방울과 물보라 */
        const N = 900, p = new Float32Array(N * 3), dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(p, 3)); const dm = new T.PointsMaterial({ map: P0tex(), color: 0xf4fbff, size: .13, transparent: true, opacity: .8, depthWrite: false, sizeAttenuation: true }); this.drops = new T.Points(dg, dm); this.drops.frustumCulled = false; G.add(this.drops); this.dropSeed = Array.from({ length: N }, () => [Math.random(), Math.random(), Math.random()]);
        const mist = P0tex(); this.mist = []; for (let i = 0; i < 10; i++) { const o = new T.Sprite(new T.SpriteMaterial({ map: mist, transparent: true, depthWrite: false, opacity: 0 })); G.add(o); this.mist.push(o); }
        function P0tex() { const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'), g = k.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }
        this.rings = []; this.wt = { uniforms: { uT: { value: 0 } } };
        this.fountTick = (t, i) => { U.uT.value = t; U.uN.value = [0, .35, 1][i]; const a = this.drops.geometry.attributes.position.array, S2 = this.dropSeed; for (let k = 0; k < N; k++) { const [r1, r2, r3] = S2[k], ang = r1 * TAU; let x, y, z;
            if (k < 240) { const u = (t * 1.3 + r2) % 1, rr = 2.78 + r3 * .25; x = Math.cos(ang) * rr; z = Math.sin(ang) * rr; y = .82 + u * (1 - u) * 1.6 * r3; x += Math.cos(ang) * u * .5; z += Math.sin(ang) * u * .5; }
            else if (k < 420) { const u = (t * 1.5 + r2) % 1, rr = 1.6 + r3 * .2; x = Math.cos(ang) * (rr + u * .3); z = Math.sin(ang) * (rr + u * .3); y = 2.38 + u * (1 - u) * 1.1 * r3; }
            else if (k < 620) { const u = (t * 1.1 + r2) % 1, v = .3 + r3 * .9; x = Math.cos(ang) * u * v * 1.3; z = Math.sin(ang) * u * v * 1.3; y = 6.3 + u * .5 - u * u * (2.4 + r3 * .5); if (y < 3.85) y = 3.85 + (u * 7 % 1) * .1; }
            else { const j = k - 620, jj = j % 8, a0 = jj / 8 * TAU + .39, u = (t * .6 + r2) % 1, rr = 4.5 - u * 1.7; x = Math.cos(a0) * rr + (r3 - .5) * .06; z = Math.sin(a0) * rr + (r1 - .5) * .06; y = .95 + 2.3 * u * (1 - u) * 1.9 - u * .15; }
            a[k * 3] = x; a[k * 3 + 1] = y; a[k * 3 + 2] = z; } this.drops.geometry.attributes.position.needsUpdate = true;
          this.mist.forEach((o, j) => { const u = (t * .35 + j / 10) % 1, an = j * 2.4; const rr = j % 2 ? 2.8 : 1.62, y0 = j % 2 ? .9 : 2.45; o.position.set(Math.cos(an) * rr, y0 + u * .8, Math.sin(an) * rr); o.scale.setScalar(.6 + u * 1.4); o.material.opacity = Math.sin(u * Math.PI) * .35; }); }; }
      /* 화덕 불 */
      { const [bx, bz] = this.oven, fm = new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false }); this.fire = []; const c = Math.cos(-.06), s2 = Math.sin(-.06); for (let i = 0; i < 5; i++) { const o = new T.Mesh(new T.ConeGeometry(.16, .6, 8), fm); const lx = 1.9 + (i - 2) * .17, lz = .4; o.position.set(bx + lx * c + lz * s2, 2.25, bz - lx * s2 + lz * c); S.add(o); this.fire.push(o); } const fl = new T.PointLight(0xff7a2a, 1.2, 8, 2); fl.position.set(bx + 1.9, 2.4, bz + 1.6); S.add(fl); this.fireL = fl;
        const st = tex(128, 128, (k) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(230,230,230,.8)'); g.addColorStop(1, 'rgba(230,230,230,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); }); this.smoke = []; for (let i = 0; i < 8; i++) { const o = new T.Sprite(new T.SpriteMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0 })); o.userData.q = [bx + 2.3, 4.8, bz - .4]; S.add(o); this.smoke.push(o); } }
      H.noCover = (H.noCover || []).concat(this.fountG, this.smoke || [], (this.fire || []), (this.cloths || []).map((c) => c[0]), (this.flags || []).map((c) => c[0]), this.bulbH || []).filter(Boolean);
    },
    tick(t, H) {
      const tall = H.C.aspect < .9; if (this.tall !== tall) { this.tall = tall; this.eiffel.position.set(tall ? 92 : 160, tall ? -8 : -2, -370); this.eiffel.scale.setScalar(tall ? .95 : .9); H.paint(); }
      const i = ['낮', '노을', '밤'].indexOf(H.state.time), pr = H.R.getPixelRatio();
      if (this.was !== i) { this.was = i; this.eiffelM.emissiveIntensity = [0, .35, .9][i]; this.spark.uN.value = [0, .4, 1][i]; this.beacon.material.opacity = [0, .5, .9][i]; this.bulbM.emissiveIntensity = [.35, 1.4, 2.2][i]; this.pts.forEach((l) => { l.intensity = [0, .7, 1.6][i]; }); this.halo.forEach((o) => { o.material.opacity = [0, .55, .95][i]; }); this.cloths.forEach(([o]) => { o.material.emissiveIntensity = [.04, .1, .16][i]; }); }
      this.spark.uT.value = t; this.spark.uP.value = pr; this.beacon.scale.setScalar(1 + .25 * Math.sin(t * 2));
      this.cloths.forEach(([o, b, k]) => { const a = o.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const x = b[j * 3], y = b[j * 3 + 1], w = (.75 - y) / 1.5; a.array[j * 3 + 2] = Math.sin(x * 2.5 + t * 1.6 + k) * .04 * w; } a.needsUpdate = true; });
      this.flags.forEach(([o, b, k]) => { const a = o.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const x = b[j * 3]; a.array[j * 3 + 2] = Math.sin(x * 1.8 - t * 5 + k) * .22 * (x / 3); a.array[j * 3 + 1] = b[j * 3 + 1] * (1 - x / 3 * .25) + Math.sin(x * 1.2 - t * 4 + k) * .06 * x; } a.needsUpdate = true; });
      this.fountTick(t, i);
      this.fire.forEach((o, j) => { o.scale.set(1, .7 + .5 * Math.sin(t * 13 + j * 2) + .25 * Math.sin(t * 23 + j), 1); }); this.fireL.intensity = 1.1 + .35 * Math.sin(t * 17) + .2 * Math.sin(t * 29);
      this.smoke.forEach((o, j) => { const u = (t * .18 + j / 8) % 1, q = o.userData.q; o.position.set(q[0] + u * .8 + Math.sin(t + j) * .2, q[1] + u * 3.2, q[2]); o.scale.setScalar(.6 + u * 2.2); o.material.opacity = Math.sin(Math.min(1, u * 1.2) * Math.PI) * .3; });
      if (i) this.bulbH.forEach((o, j) => { o.material.opacity = (i === 2 ? .85 : .5) * (.85 + .15 * Math.sin(t * 3 + j * 1.7)); });
    }
  };
  window.THEME = {
    id: 'western', snow: false, world: W, time: q.get('time') ? ({ day: '낮', dusk: '노을', night: '밤' })[q.get('time')] : '낮', hold: !!q.get('time'),
    tm: {
      '낮': { sky: '#79b6e6', fog: '#eef0ec', gnd: '#cdc7b6', ink: '#35523c', far: '#8fa8b8', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.6, hi: .55, dim: .42, dp: [-318, 172, -700] },
      '노을': { sky: '#6f78b8', fog: '#ffc29a', gnd: '#9a6a5a', ink: '#3d2f48', far: '#a8708a', lamp: .55, dp: [-318, 150, -700] },
      '밤': { sky: '#0c1838', fog: '#3a4e76', ink: '#0a1424', far: '#2c4264', si: .8, dp: [-318, 172, -700] }
    }
  };
})();
