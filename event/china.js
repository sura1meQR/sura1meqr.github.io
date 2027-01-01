/* 중식 테마: 천단 기년전, 중화 요릿집 두 채, 패방과 돌사자, 연못 정자와 비단잉어, 딤섬 포장마차, 계림 봉우리, 풍등과 불꽃놀이. scene.js 의 도구를 받아 짓는다 */
(function () {
  var q = new URLSearchParams(location.search); if ((q.get('theme') || window.THEME_ID) !== 'china') return;
  const RED = 0xb3261c, RED2 = 0x8c1d15, RED3 = 0xc8321f, JADE = 0x2e7867, JADE2 = 0x1f574c, JADE3 = 0x3f8f7a, BLUE = 0x2d4f93, BLUE2 = 0x1e3a72, BLUE3 = 0x4a6fb5, YEL = 0xd9a530, YEL2 = 0xb8861c,
    MAR = 0xf0ece2, MAR2 = 0xdcd6c8, MAR3 = 0xc4bdad, GOLD = 0xd8b25a, INK = 0x1d1b1c, ST = 0x958f84, ST2 = 0x7f7a71, ST3 = 0xa8a195, ST4 = 0x6d6962, WOOD = 0x5a3520, WOOD2 = 0x7a4c2a,
    BAMT = 0xcfae6e, BAMT2 = 0xb89356, MOSS = 0x5f7a3a, MOSS2 = 0x4c6832, PAPER = 0xf6dca8, PGRN = 0x2f6e58, PGRN2 = 0x24584a;
  const TAU = Math.PI * 2;
  const W = {
    hill: [0x48684e, 0x86927c, 0x7c9a5c],
    tileCol: [0xd6a12c, 0xb9841c, 0xe6b84a],
    kinds: { [RED]: 1, [RED2]: 1, [RED3]: 1, [JADE]: 1, [JADE2]: 1, [JADE3]: 1, [BLUE]: 7, [BLUE2]: 7, [BLUE3]: 7, [YEL]: 7, [YEL2]: 7, [MAR]: 2, [MAR2]: 2, [MAR3]: 2, [GOLD]: 9, [INK]: 10, [ST]: 2, [ST2]: 2, [ST3]: 2, [ST4]: 2, [WOOD]: 5, [WOOD2]: 5, [BAMT]: 5, [BAMT2]: 5, [MOSS]: 2, [MOSS2]: 2, [PGRN]: 7, [PGRN2]: 7, [0x2f7a58]: 7, [0x24604a]: 7 },
    keep: (x, z) => Math.hypot(x + 36, z + 52) < 16, orbTall: 300,
    /* 복숭아꽃 뭉치 */
    blossom({ p, k, R, fine, ball, v, col, tri, len }) {
      const a = (1.25 + R() * .7) * k, h = a * .66, C = [0xff9cc0, 0xf77aa6, 0xffc6da, 0xe8608e];
      ball(p[0], p[1] + .1, p[2], a * .8, h * .74, fine ? 9 : 6, fine ? 6 : 4, 0xe06a96);
      const n = fine ? 190 : 20, s0 = fine ? .19 : .6;
      for (let i = 0; i < n; i++) {
        const t = R() * TAU, y = R() * 1.9 - .9, r = Math.sqrt(Math.max(0, 1 - y * y)), nx = Math.cos(t) * r, nz = Math.sin(t) * r, c = col(C[Math.min(3, R() * 4 | 0)]), s = s0 * (.7 + R() * .6);
        const x0 = p[0] + nx * a * .9, y0 = p[1] + .1 + y * h * .92, z0 = p[2] + nz * a * .9, rx = -Math.sin(t), rz = Math.cos(t), ux = -nx * y + (R() - .5) * .7, uy = r + .25, uz = -nz * y + (R() - .5) * .7, b = len();
        const w = fine ? 5 : 4; v(x0 + nx * s * .3, y0 + y * s * .3, z0 + nz * s * .3, c);
        for (let j = 0; j < w; j++) { const e = j / w * TAU + t, ca = Math.cos(e) * s, sa = Math.sin(e) * s; v(x0 + rx * ca + ux * sa, y0 + uy * sa, z0 + rz * ca + uz * sa, c); }
        for (let j = 0; j < w; j++) tri(b, b + 1 + j, b + 1 + (j + 1) % w);
      }
    },
    farTree({ ball, band }) { band([[0, 0, 0], [.2, 4, 0]], .5, .2, 0x57443e); ball(0, 5.4, 0, 3, 2.1, 8, 5, 0xf08ab0); ball(1.5, 4.7, .6, 2, 1.4, 7, 4, 0xf7a8c4); ball(-1.4, 4.9, -.5, 2.1, 1.5, 7, 4, 0xe07098); },
    solid(X) {
      const { at, v, quad, grid, box, cyl, band, roof, rnd, door, into, big, curves, pal, col, KX, KR, KZ } = X;
      const pick = (a) => a[rnd() * a.length | 0];
      const ball = (x, y, z, w, h, n, m, c, d) => grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI; return [x + Math.cos(b) * Math.cos(a) * w, y + Math.sin(b) * h, z - Math.cos(b) * Math.sin(a) * (d || w)]; }, n, m, c);
      const rock = (x, y, z, w, h, d, c) => { const j = [rnd() * 6, rnd() * 6, rnd() * 6]; grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI, k = 1 + .2 * Math.sin(a * 2 + j[0]) * Math.cos(b) + .13 * Math.sin(a * 3 + j[1] + b * 2) * Math.cos(b) + .09 * Math.sin(a * 5 + b * 4 + j[2]) * Math.cos(b); return [x + Math.cos(b) * Math.cos(a) * w * k, y + Math.sin(b) * h * k, z - Math.cos(b) * Math.sin(a) * d * k]; }, 18, 10, c || pick([ST, ST2, ST4])); };
      const pipe = (P, Rr, c, n = 10) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, d = [0, 1, 2].map((k) => (b[k] - a[k]) / l), u = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let x = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const m = Math.hypot(...x); x = x.map((t) => t / m); const y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]; grid((p, t) => { const k = p * TAU, e = t ? b : a, z = t ? Rr[i + 1] : Rr[i]; return [0, 1, 2].map((j) => e[j] + (x[j] * Math.cos(k) + y[j] * Math.sin(k)) * z); }, n, 1, c); } };
      const disc = (x, y, z, r, c, n = 48) => grid((u, t) => [x + Math.cos(u * TAU) * r * t, y, z - Math.sin(u * TAU) * r * t], n, 1, c);
      const arc = (r, a0, a1, y, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [Math.sin(a) * r, y, Math.cos(a) * r]; });
      const seg = (r, y, h, a0, a1, c, n = 6, r2 = r) => grid((u, t) => { const a = a0 + (a1 - a0) * u, R = r + (r2 - r) * t; return [Math.sin(a) * R, y + h * t, Math.cos(a) * R]; }, n, 1, c);
      this.tools = { rock, pipe, ball };
      curves({ eave: [[.5, 0], [.9, .7]], slope: [[.45, .15], [.75, .5]] });

      /* ───── 천단 기년전: 흰 대리석 세 단 위 둥근 전각, 푸른 유리기와 세 겹 ───── */
      const TZ = -4, SH = 1.13, SV = 1.04; at(0, 0, TZ);
      const ter = [[21 * SH, 0], [17.5 * SH, 2.4], [14 * SH, 4.8]], TH = 2.4, TT = 7.2;
      for (const [R, y] of ter) {
        cyl(0, y, 0, R, TH, MAR2, R, 96); disc(0, y + TH, 0, R + .3, MAR, 96); cyl(0, y + TH - .25, 0, R + .32, .26, MAR, R + .32, 96); cyl(0, y + 1, 0, R + .02, .07, MAR3, R + .02, 96); cyl(0, y, 0, R + .12, .3, MAR3, R + .06, 96);
        const n = Math.round(TAU * R / 1.55), P = [];
        for (let i = 0; i < n; i++) { const a = i / n * TAU, x = Math.sin(a) * (R - .2), z = Math.cos(a) * (R - .2); if (z > 0 && Math.abs(x) < 4.6) { P.push(null); continue; } box(x, y + TH, z, .34, 1.15, .34, MAR); ball(x, y + TH + 1.25, z, .2, .2, 8, 5, MAR); box(Math.sin(a) * (R + .34), y + TH - .65, Math.cos(a) * (R + .34), .3, .3, .3, MAR3); P.push([x, z]); }
        for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; if (!a || !b) continue; band([[a[0], y + TH + .85, a[1]], [b[0], y + TH + .85, b[1]]], .2, .12, MAR); band([[a[0], y + TH + .25, a[1]], [b[0], y + TH + .25, b[1]]], .16, .1, MAR2); }
      }
      { const z0 = 14 * SH, L = 9.5, n = 24; for (let i = 0; i < n; i++) box(0, 0, z0 + (i + .5) * L / n, 8.8, TT * (1 - i / n) + .05, L / n + .02, i % 2 ? MAR2 : MAR);
        band([[0, TT + .15, z0], [0, .35, z0 + L + .2]], 2.4, .2, MAR3); for (let i = 0; i < 9; i++) { const t = (i + .5) / 9; ball(0, TT + .2 - (TT - .2) * t, z0 + (L + .2) * t, .7, .12, 10, 4, MAR); }
        for (const e of [-1, 1]) { band([[e * 4.5, TT + 1, z0 - .4], [e * 4.5, 1, z0 + L + .3]], .42, .5, MAR); for (let i = 0; i <= 6; i++) { const t = i / 6; box(e * 4.5, TT * (1 - t) + .05, z0 + L * t, .38, 1.15, .38, MAR); ball(e * 4.5, TT * (1 - t) + 1.3, z0 + L * t, .2, .2, 8, 5, MAR); } } }
      /* 전각 기단 */
      const y0 = TT; cyl(0, y0, 0, 11.4 * SH, .65, MAR2, 11.4 * SH, 72); disc(0, y0 + .65, 0, 11.4 * SH, MAR, 72);
      /* 둥근 벽: 붉은 기둥과 불 켜진 창살 */
      const drum = (R, y, h, n, skirt, cr) => {
        for (let i = 0; i < n; i++) {
          const a0 = i / n * TAU, a1 = (i + 1) / n * TAU, d = .03;
          into(door, () => seg(R - .25, y + skirt, h - skirt - .45, a0 + d, a1 - d, PAPER, 4));
          seg(R - .2, y, skirt, a0, a1, RED2, 4); seg(R - .18, y + skirt, .08, a0, a1, GOLD, 4);
          const m = 5; for (let j = 1; j < m; j++) { const a = a0 + (a1 - a0) * j / m; box(Math.sin(a) * (R - .2), y + skirt, Math.cos(a) * (R - .2), .07, h - skirt - .45, .07, RED2); }
          for (let k = 0; k <= 6; k++) band(arc(R - .17, a0, a1, y + skirt + (h - skirt - .45) * k / 6, 4), .07, .0, RED2);
          cyl(Math.sin(a0) * R, y, Math.cos(a0) * R, cr, h, RED, cr * .92, 12);
        }
        cyl(0, y + h - .45, 0, R + .05, .5, JADE, R + .05, 96); cyl(0, y + h - .3, 0, R + .07, .06, GOLD, R + .07, 96); cyl(0, y + h + .05, 0, R + .2, .35, BLUE3, R + .2, 96);
        const m = Math.round(TAU * R / .55); for (let i = 0; i < m; i++) { const a = i / m * TAU; box(Math.sin(a) * (R + .5), y + h + .4, Math.cos(a) * (R + .5), .34, .42, .34, i % 2 ? JADE : BLUE3); box(Math.sin(a) * (R + .85), y + h + .78, Math.cos(a) * (R + .85), .3, .3, .3, i % 2 ? GOLD : JADE3); }
      };
      /* 둥근 유리기와 지붕: 처마는 느리게, 꼭대기로 갈수록 가파르게 */
      const dome = (y0, r0, r1, H, wall, nr) => {
        const Y = (t) => y0 + H * Math.pow(t, 1.45) + .45 * Math.pow(1 - t, 5), Rr = (t) => r0 + (r1 - r0) * t;
        grid((u, t) => { const a = u * TAU; return [Math.cos(a) * Rr(t), Y(t), -Math.sin(a) * Rr(t)]; }, 144, 12, BLUE);
        for (let i = 0; i < nr; i++) { const a = i / nr * TAU, P = []; for (let j = 0; j <= 10; j++) { const t = j / 10 * .97; P.push([Math.cos(a) * Rr(t), Y(t) + .03, -Math.sin(a) * Rr(t)]); } band(P, .24, .12, BLUE2); if (i % 2 === 0) ball(Math.cos(a) * (r0 + .02), Y(0) - .05, -Math.sin(a) * (r0 + .02), .15, .17, 6, 4, BLUE3, .15); }
        grid((u, t) => { const a = u * TAU, r = r0 + (wall - r0) * t; return [Math.cos(a) * r, Y(0) - .25 - .25 * t, -Math.sin(a) * r]; }, 96, 2, JADE2);
        cyl(0, Y(0) - .32, 0, r0 + .05, .3, RED2, r0 + .05, 96); cyl(0, Y(0) - .32, 0, r0 + .07, .05, GOLD, r0 + .07, 96);
        cyl(0, Y(.97) - .1, 0, Rr(.97) + .28, .45, BLUE2, Rr(.97) + .12, 64);
      };
      const y1 = y0 + .65; drum(10.4 * SH, y1, 6.2, 24, 1.1, .45); const d1 = y1 + 6.2 + 1.2; dome(d1, 13.8 * SH, 9 * SH, 3 * SV, 10.6 * SH, 200);
      const y2 = d1 + 3 * SV - .2; drum(8.5 * SH, y2, 3.2, 16, .5, .36); const d2 = y2 + 3.2 + 1.2; dome(d2, 11.3 * SH, 6.7 * SH, 2.5 * SV, 8.7 * SH, 170);
      const y3 = d2 + 2.5 * SV - .2; drum(6.2 * SH, y3, 2.9, 12, .5, .32); const d3 = y3 + 2.9 + 1.2; dome(d3, 8.9 * SH, .55, 4.6 * SV, 6.4 * SH, 124);
      { const y = d3 + 4.6 * SV + .4; cyl(0, y - .2, 0, .55, .5, GOLD, .4, 16); ball(0, y + .8, 0, .9, .8, 18, 12, GOLD); cyl(0, y + 1.5, 0, .28, .4, GOLD, .2, 12); ball(0, y + 2.2, 0, .46, .42, 14, 9, GOLD); cyl(0, y + 2.6, 0, .14, .55, GOLD, .05, 8); }
      /* 앞뜰 청동 향로 */
      for (const e of [-1, 1]) { at(e * 9.6, 0, 21.2); box(0, 0, 0, 2.2, .5, 2.2, MAR2); cyl(0, .5, 0, .9, 1.2, 0x5b4a36, 1.2, 20); cyl(0, 1.7, 0, 1.2, .25, 0x4a3c2c, 1.25, 20); for (const f of [-1, 1]) { pipe([[f * 1.1, 1.8, 0], [f * 1.25, 2.4, 0], [f * .9, 2.5, 0]], [.08, .08, .08], 0x4a3c2c, 6); } for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; pipe([[Math.sin(a) * .7, .6, Math.cos(a) * .7], [Math.sin(a) * .85, 0, Math.cos(a) * .85]], [.12, .09], 0x4a3c2c, 6); } ball(0, 1.95, 0, .9, .1, 16, 4, 0x3a3026); }
      at(0, 0, 0);

      /* ───── 칠층 전탑 (왼쪽 뒤) ───── */
      { at(-36, 0, -52, .3); box(0, 0, 0, 15, 1.4, 15, MAR2); box(0, 1.4, 0, 14, .3, 14, MAR); let y = 1.7; pal({ TILE: 0x2f7a58, RIB: 0x24604a, LIME: YEL, GRN: JADE, DGRN: JADE2 });
        for (let i = 0; i < 7; i++) { const w = 4.6 - i * .42, h = i ? 2.2 : 3.4, A = w + 3; box(0, y, 0, w * 2, h, w * 2, 0xf3eee2); for (const a of [-1, 1]) for (const e of [1, -1]) { box(a * w, y, e * w, .42, h, .42, RED); } for (const e of [1, -1]) { box(0, y + h - .45, e * w, w * 2 + .6, .45, .45, JADE); box(e * w, y + h - .45, 0, .45, .45, w * 2 + .6, JADE); box(0, y + .15, e * (w + .06), w * .55, h * .62, .14, RED2); box(e * (w + .06), y + .15, 0, .14, h * .62, w * .55, RED2); }
          const up = i < 6 ? 4.6 - (i + 1) * .42 : .4; roof({ y: y + h + .45, A, B: A, A1: up, B1: up, H: i < 6 ? 1.5 : 2.8, lift: 1.3, wall: [w, w], wy: y + h + .3, plain: 1, det: 0 }); y += h + 1.85; }
        y += 1.1; cyl(0, y, 0, .18, 7.6, GOLD, .08, 8); cyl(0, y, 0, .8, .5, YEL2, .5, 12); for (let i = 0; i < 7; i++) cyl(0, y + 1.4 + i * .62, 0, .7 - i * .06, .12, GOLD, .7 - i * .06, 14); ball(0, y + 6.6, 0, .4, .5, 10, 7, GOLD); }

      /* ───── 중화 요릿집 두 채 ───── */
      pal({ TILE: YEL, RIB: YEL2, LIME: YEL2, GRN: JADE, DGRN: JADE2 });
      for (const HX of [KX, KR]) {
        at(HX, 0, KZ); big(true, HX); box(0, 0, 0, 18.6, .5, 9.6, MAR2); box(0, .48, 0, 18.9, .12, 9.9, MAR);
        for (let i = 0; i < 22; i++) box(0, .6, -4.2 + i * .4, 17.4, .22, .37, i % 2 ? 0x6a3a26 : 0x7a4430);
        const PX = [-8, -4.8, -1.6, 1.6, 4.8, 8]; for (const x of PX) { cyl(x, .8, 3.5, .3, 3.9, RED, .27, 12); cyl(x, .6, 3.5, .5, .3, MAR, .45, 12); cyl(x, .8, -3.5, .3, 3.9, RED, .27, 10); } for (const e of [-1, 1]) cyl(e * 8, .8, 0, .3, 3.9, RED, .27, 10);
        /* 들보 단청: 초록 바탕에 금줄과 파란 마디 */
        box(0, 4.2, 3.5, 17, .56, .5, JADE); box(0, 4.22, 3.77, 17, .06, .04, GOLD); box(0, 4.7, 3.77, 17, .06, .04, GOLD); for (let i = 0; i < 9; i++) box(-7.2 + i * 1.8, 4.3, 3.78, .7, .34, .04, BLUE3); box(0, 4.2, -3.5, 17, .5, .5, JADE); for (const e of [-1, 1]) box(e * 8, 4.2, 0, .5, .5, 7.4, JADE);
        box(0, 3.74, 3.5, 16.4, .12, .32, RED2); for (let i = 0; i < 5; i++) { const x = (PX[i] + PX[i + 1]) / 2; for (const f of [-1, 1]) { pipe([[x + f * 1.5, 3.8, 3.62], [x + f * .9, 3.45, 3.62], [x + f * .4, 3.78, 3.62]], [.06, .06, .06], GOLD, 5); } }
        /* 뒷벽: 붉은 격자창에 불빛 */
        const lat = (x, y, z, w, h, n, m) => { into(door, () => quad([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col(PAPER))); for (let i = 0; i <= n; i++) box(x - w / 2 + w * i / n, y, z + .05, i % n ? .06 : .16, h, .08, RED2); for (let j = 0; j <= m; j++) box(x, y + (h - .06) * j / m, z + .05, w, j % m ? .05 : .12, .08, RED2); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2) box(x - w / 2 + w * (i + .5) / n, y + h * (j + .5) / m - .04, z + .06, w / n * .45, .08, .06, RED2); };
        box(0, .8, -3.4, 16, 3.6, .2, RED2); for (let i = 0; i < 5; i++) lat((PX[i] + PX[i + 1]) / 2, 1.5, -3.2, 2.6, 2.5, 4, 5);
        for (const e of [-1, 1]) { box(e * 7.9, .8, 0, .2, 3.6, 7, RED2); }
        /* 양 끝 칸: 둥근 달창 */
        for (const e of [-1, 1]) { const x = e * 6.4; box(x, .8, 3.35, 2.9, 3.4, .28, 0xefe6d2); into(door, () => grid((u, t) => [x + Math.cos(u * TAU) * 1.05 * t, 2.55 + Math.sin(u * TAU) * 1.05 * t, 3.52], 32, 1, PAPER)); band(Array.from({ length: 33 }, (_, i) => [x + Math.cos(i / 32 * TAU) * 1.1, 2.55 + Math.sin(i / 32 * TAU) * 1.1, 3.56]), .16, .1, RED2); box(x, 1.5, 3.58, .08, 2.1, .06, RED2); box(x, 2.5, 3.58, 2.1, .08, .06, RED2); for (const d of [-.55, .55]) { box(x + d, 1.7, 3.58, .06, 1.7, .06, RED2); box(x, 2.55 + d, 3.58, 1.7, .06, .06, RED2); } }
        /* 카운터: 대나무 찜기와 만두 접시, 매달린 오리 */
        box(0, .8, .7, 9.2, 1.05, 1, RED2); box(0, .82, 1.22, 9, .9, .04, 0x6a1a12); for (let i = 0; i < 8; i++) box(-3.9 + i * 1.11, 1.1, 1.25, .8, .5, .03, GOLD); box(0, 1.85, .85, 9.6, .14, 1.5, 0x3a2216);
        for (let s = 0; s < 4; s++) { const x = -3.4 + s * 2.2; for (let k = 0; k < 3 - (s % 2); k++) { cyl(x, 1.99 + k * .3, .6, .45, .28, k % 2 ? BAMT2 : BAMT, .45, 18); cyl(x, 2.08 + k * .3, .6, .46, .04, BAMT2, .46, 18); } const top = 1.99 + (3 - (s % 2)) * .3; cyl(x, top, .6, .46, .1, BAMT, .2, 18); }
        for (let i = 0; i < 4; i++) { const x = -2.3 + i * 2.2; cyl(x, 1.99, 1.25, .32, .04, 0xf4f2ea, .36, 14); for (let j = 0; j < 4; j++) ball(x - .15 + (j % 2) * .3, 2.08, 1.15 + (j >> 1) * .22, .12, .08, 8, 5, 0xf8f2e2); }
        box(0, 3.35, 1.3, 9.4, .07, .07, 0x2b2622); for (let i = 0; i < 9; i++) { const x = -4 + i; pipe([[x, 3.35, 1.3], [x, 3.05, 1.3]], [.02, .02], 0x2b2622, 4); ball(x, 2.62, 1.3, .24, .4, 12, 8, 0x8a3412, .2); ball(x, 2.25, 1.3, .14, .14, 8, 5, 0x9a4418, .12); pipe([[x, 2.98, 1.3], [x + .04, 3.06, 1.33]], [.06, .05], 0x7a2e10, 5); }
        for (const y of [2.5, 3.3]) { box(0, y, -2.85, 9, .08, .5, WOOD2); for (let i = 0; i < 15; i++) { const x = -4 + i * .57, c = pick([0xf4f2ea, 0x2d4f93, 0xc8321f, 0x2e7867, 0xe8e6dc]); cyl(x, y + .08, -2.85, .16, .38, c, .12, 10); cyl(x, y + .46, -2.85, .12, .12, c, .05, 8); } }
        roof({ y: 4.8, A: 10.3, B: 5.9, A1: 7, H: 3.6, g: .5, lift: 1.55, bow: .55, wall: [8, 3.5], wy: 4.9, plain: 1 });
        for (const e of [-1, 1]) { const x = e * 7.1, y = 8.7; const P = [], Rr = []; for (let i = 0; i <= 12; i++) { const t = i / 12; P.push([x - e * (-.3 + .7 * Math.sin(t * 2.8) - t * .9), y + t * 2, 0]); Rr.push(.42 * Math.pow(Math.sin(Math.PI * (.25 + t * .68)), 1.1) + .05); } pipe(P, Rr, JADE3, 12); ball(P[12][0], P[12][1] + .2, 0, .22, .3, 8, 6, GOLD); for (const b of [1, -1]) ball(x + e * .2, y + .8, b * .4, .26, .16, 8, 5, GOLD, .18); }
        big(false);
        const s = Math.sign(HX); at(s * 30.6, 0, 33); box(0, 0, 0, 5.6, .4, 5.4, MAR2); box(0, .4, 0, 5.8, .1, 5.6, MAR);
      }

      /* ───── 길, 패방, 돌사자, 홍등 기둥, 대리석 다리 ───── */
      at(0, 0, 0); let z = 25; while (z < 50) { const d = 1.1 + rnd() * .4; let x = -2.5; while (x < 2.45) { let w = 1 + rnd() * 1.1; if (x + w > 2.1) w = 2.5 - x; box(x + w / 2, .02, z + d / 2, w - .09, .15 + rnd() * .04, d - .09, pick([MAR2, MAR, MAR3, ST3])); x += w; } z += d; }
      for (const e of [-1, 1]) box(e * 2.75, 0, 37.5, .36, .24, 25.2, MAR);
      const paifang = (z0) => {
        at(0, 0, z0); const C = [[-7.4, 5.6], [-2.9, 7.6], [2.9, 7.6], [7.4, 5.6]];
        for (const [x, h] of C) { cyl(x, 0, 0, .68, .9, MAR2, .6, 16); for (const f of [-1, 1]) { box(x, 0, f * .95, .7, 1.4, .8, MAR2); grid((u, t) => [x + (t - .5) * .7, .9 + Math.sin(u * Math.PI) * .6, f * .95 + Math.cos(u * Math.PI) * .6], 10, 1, MAR); } cyl(x, .9, 0, .34, h - .9, RED, .3, 14); }
        const beam = (x0, x1, y, h, c) => { box((x0 + x1) / 2, y, 0, x1 - x0, h, .5, c); box((x0 + x1) / 2, y + .02, .27, x1 - x0, .05, .03, GOLD); box((x0 + x1) / 2, y + h - .06, .27, x1 - x0, .05, .03, GOLD); };
        beam(-3.2, 3.2, 5.2, .55, JADE); beam(-3.2, 3.2, 7.1, .5, JADE); box(0, 5.75, 0, 5.4, 1.35, .3, BLUE2); for (const e of [-1, 1]) { beam(e * 3.2, e * 7.7, 4.1, .45, JADE); beam(e * 3.2, e * 7.7, 5.2, .4, JADE); box(e * 5.15, 4.55, 0, 3.9, .65, .26, RED2); }
        for (let i = 0; i < 9; i++) box(-2.6 + i * .65, 7.55, 0, .3, .32, .8, i % 2 ? BLUE3 : JADE3); for (const e of [-1, 1]) for (let i = 0; i < 5; i++) box(e * (3.9 + i * .72), 5.6, 0, .3, .3, .75, i % 2 ? BLUE3 : JADE3);
        roof({ y: 8.15, A: 4.5, B: 1.55, A1: 3.2, H: 1.55, g: .5, lift: .85, bow: .35, wall: [3.3, .35], wy: 7.9, plain: 1 });
        for (const e of [-1, 1]) { at(e * 5.3, 0, z0); roof({ y: 6.2, A: 3.1, B: 1.4, A1: 2, H: 1.25, g: .5, lift: .75, bow: .3, wall: [2.5, .35], wy: 5.95, plain: 1 }); at(0, 0, z0); }
        /* 돌사자 한 쌍 */
        for (const e of [-1, 1]) { at(e * 4.35, 0, z0 + 2.4); const c = ST3, c2 = 0x8f897c; box(0, 0, 0, 1.6, 1.3, 2.2, MAR2); box(0, 1.3, 0, 1.75, .14, 2.35, MAR); const y = 1.44;
          ball(0, y + .6, -.35, .62, .55, 14, 9, c, .6); ball(0, y + 1.15, .15, .55, .72, 14, 9, c, .5); for (const f of [-1, 1]) { pipe([[f * .32, y + .9, .4], [f * .34, y + .1, .62]], [.2, .17], c, 8); ball(f * .34, y + .12, .7, .22, .12, 8, 5, c); ball(f * .45, y + .3, -.3, .35, .35, 10, 7, c); }
          ball(0, y + 1.95, .45, .58, .55, 16, 10, c, .52); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, r = .58; ball(Math.cos(a) * r, y + 1.95 + Math.sin(a) * r * .9, .3 - Math.abs(Math.sin(a)) * .05, .17, .17, 7, 5, c2); }
          ball(0, y + 1.82, .95, .3, .22, 10, 7, c, .22); for (const f of [-1, 1]) { ball(f * .2, y + 2.15, .95, .09, .09, 7, 5, INK); ball(f * .22, y + 2.35, .8, .1, .14, 7, 5, c2); } ball(0, y + 1.65, 1.0, .16, .07, 8, 5, 0x5a2a22);
          ball(-e * .4, y + .25, .75, .3, .3, 12, 8, c2); }
        at(0, 0, 0);
      }; paifang(44.8);
      /* 길가 홍등 기둥 (등은 props 에서) */
      this.posts = []; const post = (x, zz, s) => { at(x, 0, zz); cyl(0, 0, 0, .34 * s, .5 * s, MAR2, .3 * s, 10); cyl(0, .5 * s, 0, .11 * s, 3.9 * s, RED, .1 * s, 10); const d = -Math.sign(x) * .9 * s; box(d / 2, 4.2 * s, 0, Math.abs(d) + .2 * s, .12 * s, .12 * s, RED2); pipe([[0, 4.38 * s, 0], [d * .5, 4.6 * s, 0], [d, 4.32 * s, 0]], [.05 * s, .05 * s, .05 * s], GOLD, 6); this.posts.push([x + d, 4.15 * s, zz, s]); at(0, 0, 0); };
      for (const e of [-1, 1]) for (const zz of [28.5, 34.5, 40.3]) post(e * 4.05, zz, .9);
      /* 대리석 아치 다리 */
      { at(0, 0, 0); const Z0 = 51.4, Z1 = 62.4, HW = 2.9, tp = (t) => .25 + Math.sin(t * Math.PI) * 1.9, n = 34;
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, zz = Z0 + (Z1 - Z0) * t, a = Math.atan2(tp(t + .02) - tp(t - .02), .04 * (Z1 - Z0)), h = (Z1 - Z0) / n * .5 / Math.cos(a) * .96, c = col(i % 3 ? MAR : MAR2), dy = Math.sin(a) * h, dz = Math.cos(a) * h, y = tp(t); quad([-HW, y - dy, zz - dz], [-HW, y + dy, zz + dz], [HW, y + dy, zz + dz], [HW, y - dy, zz - dz], c); quad([-HW, y + dy - .14, zz + dz], [HW, y + dy - .14, zz + dz], [HW, y + dy, zz + dz], [-HW, y + dy, zz + dz], c); }
        for (const e of [-1, 1]) { const cv = (h) => Array.from({ length: 25 }, (_, i) => [e * HW, tp(i / 24) + h, Z0 + (Z1 - Z0) * i / 24]); band(cv(-.5), .5, .55, MAR2); band(cv(1.05), .26, .16, MAR); band(cv(.2), .22, .1, MAR2); grid((u, t) => { const p = Math.round(u * 24), zz = Z0 + (Z1 - Z0) * u; return [e * HW, tp(u) + .05 + t * .95, zz]; }, 24, 1, MAR3); for (let i = 0; i <= 10; i++) { const t = i / 10, y = tp(t), zz = Z0 + (Z1 - Z0) * t; box(e * HW, y - .1, zz, .34, 1.45, .34, MAR); ball(e * HW, y + 1.5, zz, .22, .26, 10, 6, MAR); } }
        for (const e of [-1, 1]) grid((u, t) => { const zz = Z0 + .8 + (Z1 - Z0 - 1.6) * u; return [e * HW * .98, -.6 + (tp((zz - Z0) / (Z1 - Z0)) - .2 + .6) * t * 0 + (t ? tp((zz - Z0) / (Z1 - Z0)) - .3 : -.6), zz]; }, 20, 1, MAR2); }
      /* 다리 앞: 디딤돌 길과 꽃 덤불 */
      { at(0, 0, 0); let zz = 63; while (zz < 150) { const d = 1.5 + rnd() * .5; let x = -2.6; while (x < 2.5) { let w = 1.3 + rnd() * 1.2; if (x + w > 2.1) w = 2.6 - x; box(x + w / 2, -.12, zz + d / 2, w - .12, .2 + rnd() * .05, d - .12, pick([MAR2, MAR3, ST3, MAR])); x += w; } zz += d; }
        for (const e of [-1, 1]) { for (const q of [84, 104]) post(e * 5.6, q, 1.05); at(0, 0, 0); for (const [x, q, w] of [[9.6, 67.6, 1.5], [12.4, 68.6, 1.1], [16.5, 72, 1.7], [9.4, 80, 1.6], [13.2, 82, 2.1], [17.5, 86, 1.5], [9.2, 96, 1.8], [14, 100, 2.3], [10, 114, 2], [16, 119, 2.4]]) { const X = e * (x + rnd() * .8), Z = q + rnd() * 1.5; ball(X, w * .3, Z, w, w * .72, 18, 10, pick([0x4f7a3c, 0x46703a])); const cs = [0xffc53d, 0xff9a2e, 0xf6e05a, 0xff7a3d]; for (let i = 0; i < 200; i++) { const a = rnd() * TAU, y = rnd() * .98, k = Math.sqrt(1 - y * y), cx = X + Math.cos(a) * k * w, cy = w * .3 + y * w * .72, cz = Z + Math.sin(a) * k * w, c = col(rnd() < .22 ? 0x6f9e40 : cs[rnd() * 4 | 0]), u = .06 + rnd() * .05; quad([cx - u, cy, cz + u], [cx + u, cy - u * .3, cz + u], [cx + u, cy + u, cz - u], [cx - u, cy + u * 1.2, cz - u * .4], c); } } } }

      /* ───── 왼쪽 앞: 연못, 육각 정자, 태호석, 연잎 ───── */
      const SX = -12.2, SZ = 45.8; this.pond = [SX, SZ]; at(SX, 0, SZ);
      for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + rnd() * .1, w = .55 + rnd() * .4; rock(Math.cos(a) * 5.1, .22, Math.sin(a) * 2.75, w, .4 + rnd() * .3, w * .85, pick([ST3, MAR3, ST])); }
      ball(5.6, 0, .6, 1.5, .5, 14, 7, MOSS); ball(-6, 0, .3, 1.4, .5, 14, 7, MOSS2);
      /* 태호석: 구멍 뚫린 키 큰 돌 */
      for (const [x, zz, h] of [[3.8, -2.2, 2.6], [5.2, -1.6, 1.7], [-4.8, -2.4, 1.9]]) { for (let k = 0; k < 4; k++) rock(x + (rnd() - .5) * .5, h * (.2 + k * .22), zz + (rnd() - .5) * .3, .55 - k * .06, h * .24, .45, pick([0xbdb7aa, 0xa9a396, 0xcfc9bc])); }
      for (let i = 0; i < 9; i++) { const a = i * 2.2, r = 1 + (i % 3) * 1.1, x = Math.cos(a) * r * 1.5, zz = Math.sin(a) * r * .7; grid((u, t) => { const b = .25 + u * (TAU - .5); return [x + Math.cos(b) * .62 * t, .2 + .02 * t, zz - Math.sin(b) * .62 * t]; }, 14, 1, i % 2 ? 0x4f8a3a : 0x5f9a44); if (i % 3 === 0) { for (let k = 0; k < 8; k++) { const b = k / 8 * TAU, c = col(k % 2 ? 0xffc2d6 : 0xf48fb0); quad([x, .24, zz], [x + Math.cos(b - .3) * .18, .45, zz + Math.sin(b - .3) * .18], [x + Math.cos(b) * .32, .55, zz + Math.sin(b) * .32], [x + Math.cos(b + .3) * .18, .45, zz + Math.sin(b + .3) * .18], c); } ball(x, .36, zz, .08, .06, 8, 5, 0xf6d04a); } }
      /* 육각 정자 */
      { at(SX - 4.2, 0, SZ - 2.3); const R0 = 2.05; cyl(0, 0, 0, 2.6, .55, MAR2, 2.6, 6); disc(0, .55, 0, 2.6, MAR, 6);
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + TAU / 12, x = Math.sin(a) * R0, zz = Math.cos(a) * R0; cyl(x, .55, zz, .16, 3.1, RED, .15, 10); const b = (i + 1) / 6 * TAU + TAU / 12, x2 = Math.sin(b) * R0, z2 = Math.cos(b) * R0; band([[x, 3.35, zz], [x2, 3.35, z2]], .26, .26, JADE); band([[x, 3.55, zz], [x2, 3.55, z2]], .3, .06, GOLD); if (i !== 0) band([[x, .95, zz], [x2, .95, z2]], .2, .1, RED2); }
        const Rr = 3.3, y0 = 3.75, H = 2.9;
        for (let i = 0; i < 6; i++) { const a0 = i / 6 * TAU + TAU / 12, a1 = a0 + TAU / 6, P = (u, t) => { const c = Math.abs(u * 2 - 1), a = a0 + (a1 - a0) * u, rr = Rr * (1 + .12 * Math.pow(c, 2)) / Math.cos((a1 - a0) / 2 * (u * 2 - 1)) * Math.cos(TAU / 12), r = rr * (1 - t) + .1 * t; return [Math.sin(a) * r, y0 + H * Math.pow(t, 1.5) + .75 * Math.pow(c, 3) * Math.pow(1 - t, 2), Math.cos(a) * r]; }; grid(P, 16, 8, PGRN); for (let k = 1; k < 12; k++) band(Array.from({ length: 7 }, (_, j) => { const p = P(k / 12, j / 6 * .95); return [p[0], p[1] + .03, p[2]]; }), .14, .08, PGRN2); grid((u, t) => { const p = P(u, 0); return [p[0] * (1 - t * .3), p[1] - .22 - t * .1, p[2] * (1 - t * .3)]; }, 16, 1, JADE2); }
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + TAU / 12, P = []; for (let j = 0; j <= 10; j++) { const t = j / 10, r = Rr * 1.12 * (1 - t) + .1 * t; P.push([Math.sin(a) * r, y0 + H * Math.pow(t, 1.5) + .75 * Math.pow(1 - t, 2) + .08, Math.cos(a) * r]); } P.unshift([Math.sin(a) * Rr * 1.3, y0 + 1.15, Math.cos(a) * Rr * 1.3]); band(P, .22, .2, YEL2); }
        ball(0, y0 + H + .25, 0, .28, .3, 10, 7, GOLD); cyl(0, y0 + H + .4, 0, .12, .8, GOLD, .04, 8); ball(0, y0 + H + 1.25, 0, .18, .2, 8, 6, GOLD);
        box(0, .55, -.6, 2.4, .5, .5, WOOD2); at(0, 0, 0); }
      /* 수양버들: 가지 끝에서 늘어지는 가는 줄기 */
      { at(-25.8, 0, 47.2); pipe([[0, 0, 0], [.35, 2.8, .1], [-.15, 5.4, 0], [.3, 7.4, .2]], [.6, .45, .34, .22], 0x4a3a2c, 10); const tips = [];
        for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + rnd() * .4, r = 2.2 + rnd() * 1.3, tp = [Math.cos(a) * r, 7.2 + rnd() * 1.6, Math.sin(a) * r * .8]; pipe([[.1, 5.4 + rnd() * 1.5, .05], [tp[0] * .55, tp[1] + .8, tp[2] * .55], tp], [.18, .12, .06], 0x4a3a2c, 6); tips.push(tp); }
        for (let i = 0; i < 150; i++) { const a = rnd() * TAU, r = .6 + rnd() * 3.2, x = Math.cos(a) * r, zz = Math.sin(a) * r * .8, y = 7.6 + rnd() * 1.2 - r * .25, L = 3 + rnd() * 3.4, P = []; for (let j = 0; j <= 7; j++) { const t = j / 7; P.push([x * (1 + t * .12) + Math.sin(t * 3 + i) * .12, y - L * t, zz * (1 + t * .12)]); } const c = pick([0x8fbf52, 0x7faf46, 0xa3c862, 0x6f9e40]); band(P, .09, .02, c); for (let j = 2; j < 7; j++) { const p = P[j]; quad([p[0] - .12, p[1], p[2]], [p[0], p[1] + .05, p[2] + .1], [p[0] + .12, p[1] - .2, p[2]], [p[0], p[1] - .3, p[2] - .08], col(c)); } }
        at(0, 0, 0); }
      /* ───── 오른쪽 앞: 딤섬 포장마차 ───── */
      const BX = 13.6, BZ = 46.4; this.stall = [BX, BZ]; at(BX, 0, BZ, -.06);
      box(0, 0, 0, 7.6, .25, 3.4, MAR2); for (const e of [-1, 1]) for (const f of [-1, 1]) cyl(e * 3.4, .25, f * 1.2, .09, 1.2, WOOD, .09, 8); box(0, 1.45, 0, 7.4, .22, 2.8, WOOD2); box(0, 1.05, 1.38, 7.2, .4, .06, RED2); for (let i = 0; i < 6; i++) box(-3 + i * 1.2, 1.1, 1.42, .8, .3, .03, GOLD);
      for (const e of [-1, 1]) for (const f of [-1, 1]) cyl(e * 3.5, 1.67, f * 1.3, .07, 2.9, RED, .07, 8);
      grid((u, t) => [(u - .5) * 7.9, 4.7 + .25 * Math.sin(u * Math.PI * 5) * 0 + .35 * (1 - Math.abs(t * 2 - 1)), (t - .5) * 3.4], 20, 6, RED3); for (let i = 0; i <= 20; i++) { const x = (i / 20 - .5) * 7.9; band([[x, 4.58, 1.72], [x, 4.3 - (i % 2) * .14, 1.74]], .4, .02, i % 2 ? GOLD : RED3); }
      for (let s = 0; s < 3; s++) { const x = -2.6 + s * 1.5; for (let k = 0; k < 4; k++) { cyl(x, 1.67 + k * .32, .2, .55, .3, k % 2 ? BAMT2 : BAMT, .55, 20); cyl(x, 1.78 + k * .32, .2, .56, .05, BAMT2, .56, 20); } cyl(x, 2.95, .2, .56, .12, BAMT, .22, 20); cyl(x, 3.07, .2, .12, .06, BAMT2, .12, 8); }
      cyl(2, 1.67, .2, .58, .3, BAMT, .58, 20); cyl(2, 1.97, .2, .5, .02, 0xf4eddc, .5, 20); for (let j = 0; j < 7; j++) { const a = j * 2.4, r = j ? .3 : 0; ball(2 + Math.cos(a) * r, 2.07, .2 + Math.sin(a) * r, .14, .11, 10, 6, 0xf8f0dc); ball(2 + Math.cos(a) * r, 2.19, .2 + Math.sin(a) * r, .06, .05, 6, 4, 0xf0e4c8); }
      cyl(3.15, 1.67, -.5, .45, .7, 0x3a2e26, .5, 16); cyl(3.15, 2.37, -.5, .62, .12, 0x2b2622, .2, 20); ball(3.15, 2.5, -.5, .55, .2, 16, 5, 0x2b2622);
      { const zz = -1.2; pipe([[-3.9, 0, zz], [-3.9, 6.3, zz]], [.06, .05], RED2, 6); }
      /* 둥근 식탁과 회전판 */
      at(25.4, 0, 43.6); cyl(0, 0, 0, .35, 1, WOOD, .25, 12); cyl(0, 1, 0, 1.9, .08, RED3, 1.9, 32); grid((u, t) => [Math.cos(u * TAU) * 1.92, 1.02 - t * .55, -Math.sin(u * TAU) * 1.92], 32, 1, RED3); cyl(0, 1.08, 0, 1.1, .06, 0x3a2216, 1.1, 28);
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cyl(Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6, .35, .65, WOOD2, .4, 12); cyl(Math.cos(a) * 2.6, .65, Math.sin(a) * 2.6, .45, .08, RED2, .45, 14); const px = Math.cos(a) * .72, pz = Math.sin(a) * .72; cyl(px, 1.14, pz, .28, .04, 0xf4f2ea, .3, 14); if (i % 2) for (let j = 0; j < 3; j++) ball(px + (j - 1) * .12, 1.22, pz, .09, .07, 7, 5, 0xf8f0dc); else ball(px, 1.22, pz, .2, .07, 10, 5, [0xc8481e, 0x6f9e40, 0xe0b040][i / 2]); }
      grid((u, t) => [Math.cos(u * TAU) * .5 * t, 1.19, -Math.sin(u * TAU) * .5 * t], 20, 1, 0xf4f2ea); superFish(0, 1.24, 0); cyl(1.4, 1.08, .8, .14, .35, 0xf4f2ea, .12, 12); cyl(1.6, 1.08, .5, .1, .12, 0xf4f2ea, .12, 10);
      function superFish(x, y, zz) { grid((u, t) => { const a = u * TAU, b = (t - .5) * Math.PI, w = Math.cos(b), s = Math.pow(Math.abs(Math.cos(a)), .5) * Math.sign(Math.cos(a)); return [x + s * .42, y + Math.sin(b) * .08, zz - w * Math.sin(a) * .14 * (1 - .4 * Math.max(0, s))]; }, 16, 8, 0xc8601e); grid((u, t) => [x - .42 - t * .2, y + (u - .5) * .22 * t, zz], 2, 1, 0xb8501a); }
      at(0, 0, 0);
      /* 금수교 난간: 냇가를 따라 대리석 난간 */
      for (let x = -52; x < 52; x += 1.8) { if (Math.abs(x) < 3.6) continue; const zz = 50.1 + Math.sin(x * .3) * .1; box(x, 0, zz, .3, 1.25, .3, MAR); ball(x, 1.33, zz, .18, .2, 8, 5, MAR); if (Math.abs(x + 1.8) >= 3.6 && x + 1.8 < 52) { band([[x, 1.02, zz], [x + 1.8, 1.02, 50.1 + Math.sin((x + 1.8) * .3) * .1]], .16, .1, MAR); grid((u, t) => [x + .15 + u * 1.5, .2 + t * .72, zz], 1, 1, MAR2); } box(x, -.05, zz, 1.9, .2, .6, MAR2); }
      /* 붉은 궁궐 담: 요릿집 바깥쪽 */
      for (const e of [-1, 1]) { at(0, 0, 0); const A = [e * 28.8, 27.6], B2 = [e * 50.6, 24.6], L = Math.hypot(B2[0] - A[0], B2[1] - A[1]), r = Math.atan2(-(B2[1] - A[1]), B2[0] - A[0]); at((A[0] + B2[0]) / 2, 0, (A[1] + B2[1]) / 2, r); box(0, 0, 0, L, .6, 1.1, MAR2); box(0, .6, 0, L, 3, .8, RED2); box(0, 3.6, 0, L + .2, .3, 1.1, JADE); for (const f of [1, -1]) quad([-L / 2 - .3, 4.5, 0], [L / 2 + .3, 4.5, 0], [L / 2 + .3, 3.85, f * 1.05], [-L / 2 - .3, 3.85, f * 1.05], col(YEL)); band([[-L / 2 - .3, 4.45, 0], [L / 2 + .3, 4.45, 0]], .35, .25, YEL2); for (let i = 0; i <= L / .45; i++) for (const f of [1, -1]) band([[-L / 2 + i * .45, 4.5, 0], [-L / 2 + i * .45, 3.85, f * 1.05]], .16, .08, YEL2); }
      at(0, 0, 0);
    },

    props({ T, S, W: H, geo, scatter, skin, grid, box, cyl, band, ball, rnd, v, col, KX, KR, KZ, tri: TRI }) {
      const lin = (h) => new T.Color(h).convertSRGBToLinear(), tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
      const SER = "'Noto Serif SC','Noto Serif CJK SC','Noto Serif TC','Noto Serif KR','Nanum Myeongjo','Gowun Batang',serif";
      /* 마당: 회색 벽돌 포장, 가운데 흰 길 */
      { const N = 2048, WX = 104, WZ = 92, cx = 0, cz = 4, img = document.createElement('canvas'); img.width = img.height = N; const g = img.getContext('2d'); g.fillStyle = '#8f8a80'; g.fillRect(0, 0, N, N); const px = N / WX, s = 1.3 * px; let r = 0;
        for (let y = 0; y < N; y += s, r++) for (let x = -(r % 2) * s / 2; x < N; x += s) { const l = 150 + Math.random() * 38 | 0, t = Math.random() * 10 - 5; g.fillStyle = `rgb(${l + 6 + t},${l + 2 + t},${l - 6})`; g.fillRect(x + 2, y + 2, s - 4, s - 4); if (Math.random() < .2) { g.fillStyle = 'rgba(80,90,60,.18)'; g.fillRect(x, y, s, 2); } }
        const t = new T.CanvasTexture(img); t.encoding = T.sRGBEncoding; t.anisotropy = 16; const o = new T.Mesh(new T.PlaneGeometry(WX, WZ), new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: .03, roughness: .95 })); o.rotation.x = -Math.PI / 2; o.position.set(cx, .02, cz); o.receiveShadow = true; S.add(o); }
      /* 계림 봉우리: 안개 낀 석회암 탑 */
      { const p = [], c = [], ix = [], A = lin(0x5f7a72), B = lin(0x3f5a58), Gn = lin(0x5d7a4a), q = new T.Color(); let base = 0; const R = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
        const peak = (X, Z, Hh, Rb) => { const nu = 28, nv = 16, k1 = R() * 6, k2 = R() * 6; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, t = j / nv, y = Hh * t, prof = Math.pow(Math.max(0, 1 - Math.pow(t, 3.2)), .5) * (1 - .25 * t) + .04, n = 1 + .12 * Math.sin(a * 3 + k1 + t * 4) + .08 * Math.sin(a * 5 + k2 - t * 6), r = Rb * prof * n; p.push(X + Math.cos(a) * r, y, Z + Math.sin(a) * r * .8); const g = .5 + .5 * Math.sin(a * 7 + t * 9 + k1); q.copy(B).lerp(A, g * .7).lerp(Gn, Math.max(0, Math.sin(t * 9 + a * 2 + k2)) * .5); c.push(q.r, q.g, q.b); if (i < nu && j < nv) { const o = base + j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 2, o, o + nu + 2, o + nu + 1); } } base += (nu + 1) * (nv + 1); };
        for (let i = 0; i < 34; i++) { const x = -520 + i * 32 + (R() - .5) * 20, z = -330 - R() * 330, h = 70 + R() * 120 * (Math.abs(x) < 120 ? .7 : 1.1); peak(x, z, h, 24 + R() * 22); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
        const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .5 }); m.onBeforeCompile = (h) => { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHy = position.y;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHy;').replace('#include <fog_fragment>', 'gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, clamp(.22 + .78 * exp(-max(0., vHy - 4.) / 30.), 0., 1.));'); };
        const o = new T.Mesh(g, m); o.frustumCulled = false; S.add(o); this.karst = o; }
      const solid = (id, still, o) => skin(new T.MeshStandardMaterial(Object.assign({ vertexColors: true, side: T.DoubleSide }, o || {})), id, still, 0);
      /* 대숲 */
      { const cul = geo(() => { const n = 15; for (let i = 0; i < n; i++) { const y = i * 1.35, r = .2 * (1 - i / n * .62), b = (t) => .055 * Math.pow(t / n, 2.2) * 34; const x0 = b(i), x1 = b(i + 1); grid((u, t) => { const a = u * TAU, x = x0 + (x1 - x0) * t; return [x + Math.cos(a) * r, y + t * 1.35, -Math.sin(a) * r]; }, 9, 1, i % 2 ? 0x8fb052 : 0x84a64a); grid((u, t) => { const a = u * TAU; return [x1 + Math.cos(a) * r * 1.16, y + 1.31 + t * .07, -Math.sin(a) * r * 1.16]; }, 9, 1, 0xd8d49a); } }),
          lv = geo(() => { for (let i = 0; i < 150; i++) { const t = .34 + rnd() * .7, y = t * 20, x = .055 * Math.pow(Math.min(1, t), 2.2) * 34, a = rnd() * TAU, r = .5 + rnd() * 2.1 * (1.15 - t * .5), bx = x + Math.cos(a) * r, bz = Math.sin(a) * r, by = y - r * .22 + rnd() * .4, c = col([0x5f8f3a, 0x79a848, 0x4d7a32, 0x93bd58][rnd() * 4 | 0]); for (let j = 0; j < 4; j++) { const e = a + (j - 1.5) * .55 + (rnd() - .5) * .4, l = .75 + rnd() * .5, dx = Math.cos(e), dz = Math.sin(e), w = .085, b0 = v(bx, by, bz, c); v(bx + dx * l * .4 - dz * w, by - l * .12, bz + dz * l * .4 + dx * w, c); v(bx + dx * l, by - l * .5, bz + dz * l, c); v(bx + dx * l * .4 + dz * w, by - l * .12, bz + dz * l * .4 - dx * w, c); TRI(b0, b0 + 1, b0 + 2); TRI(b0, b0 + 2, b0 + 3); } } }), L = [];
        for (const e of [-1, 1]) for (let i = 0, k = 0; i < 60 && k < 900; k++) { const x = e * ((e < 0 ? 31 : 25) + rnd() * 27), z = -6 + rnd() * 29; if (Math.abs(x) < 31 && z > 18 || Math.hypot(Math.abs(x) - 40, z - 25) < 4) continue; if (L.some((q) => Math.hypot(q[0] - x, q[2] - z) < 1.2)) continue; const g = 205 + rnd() * 50 | 0; L.push([x, -.1, z, rnd() * TAU, .72 + rnd() * .42, `rgb(${g},${g},${g - 20})`, .9 + rnd() * .25]); i++; }
        scatter(cul, solid(7, true, { roughness: .45 }), L, true); scatter(lv, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .8 }), L, true); }
      /* 술독: 붉은 천을 덮고 酒 글씨 */
      { const words = ['酒', '福', '老酒', '紹興', '酒', '壽'], side = words.map((w, i) => tex(1024, 256, (k, W2, H2) => { const g = k.createLinearGradient(0, 0, 0, H2); g.addColorStop(0, '#3e2414'); g.addColorStop(.5, '#6a3e22'); g.addColorStop(1, '#2e1a0e'); k.fillStyle = g; k.fillRect(0, 0, W2, H2); for (const x of [256, 768]) { k.save(); k.translate(x, 128); k.rotate(Math.PI / 4); k.fillStyle = '#c3261c'; k.fillRect(-70, -70, 140, 140); k.restore(); k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = `900 ${w.length > 1 ? 64 : 110}px ${SER}`; k.fillStyle = '#16100c'; if (w.length > 1) { k.fillText(w[0], x, 96); k.fillText(w[1], x, 162); } else k.fillText(w, x, 134); } }));
        const pr = []; for (let i = 0; i <= 24; i++) { const t = i / 24, y = t * 1.7, r = .55 + .45 * Math.sin(Math.PI * (.08 + t * .84)) - (t > .9 ? (t - .9) * 3 : 0); pr.push(new T.Vector2(Math.max(.3, r), y)); } const jg = new T.LatheGeometry(pr, 28), cl = new T.MeshStandardMaterial({ color: lin(0xb5202a), roughness: .9 }), rope = new T.MeshStandardMaterial({ color: lin(0xd8b25a), roughness: .8 });
        for (const e of [-1, 1]) { let n = 0; for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) { if (k === 0 && i === 1) continue; const o = new T.Mesh(jg, new T.MeshStandardMaterial({ map: side[(n++ + (e > 0 ? 3 : 0)) % 6], roughness: .3, metalness: .05 })); const x = e * 30.6 + (i - 1) * 1.75, zz = 33 + (1 - k) * 1.72; o.position.set(x, .5, zz); o.rotation.y = -Math.PI / 2 - e * .3 + n; o.castShadow = o.receiveShadow = true; S.add(o); const c = new T.Mesh(new T.SphereGeometry(.42, 16, 8, 0, TAU, 0, Math.PI / 2), cl); c.scale.y = .7; c.position.set(x, 2.15, zz); S.add(c); const r = new T.Mesh(new T.TorusGeometry(.36, .04, 6, 20), rope); r.rotation.x = Math.PI / 2; r.position.set(x, 2.12, zz); S.add(r); } } }
      /* 비단 휘장과 붉은 등롱 */
      const cloths = this.cloths = []; [[KX, ['點', '心', '樓'], '#a3151a'], [KR, ['中', '華', '館'], '#8a1216']].forEach(([X, ws, bg]) => { [-3.84, 0, 3.84].forEach((dx, i) => { const t = tex(512, 320, (k) => { const g = k.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, bg); g.addColorStop(1, '#5e0a0c'); k.fillStyle = g; k.fillRect(0, 0, 512, 320); for (let y = 0; y < 320; y += 3) { k.fillStyle = 'rgba(255,255,255,.04)'; k.fillRect(0, y, 512, 1); } k.strokeStyle = '#e8b84a'; k.lineWidth = 8; k.strokeRect(20, 14, 472, 272); k.lineWidth = 2; k.strokeRect(34, 26, 444, 248); k.fillStyle = '#f3c75a'; k.shadowColor = 'rgba(0,0,0,.5)'; k.shadowBlur = 8; k.font = `900 200px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(ws[i], 256, 160); k.shadowBlur = 0; for (let x = 24; x < 500; x += 28) { k.fillStyle = '#e8b84a'; k.beginPath(); k.moveTo(x, 298); k.lineTo(x + 14, 320); k.lineTo(x + 28, 298); k.fill(); } });
          const g = new T.PlaneGeometry(3.3, 2, 32, 8), o = new T.Mesh(g, new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, roughness: .45, metalness: .1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .1 })); o.position.set(X + dx, 4.0, KZ + 4.5); o.castShadow = o.receiveShadow = true; S.add(o); cloths.push([o, g.attributes.position.array.slice(), i + (X > 0 ? 5 : 0)]); }); });
      const lamps = (() => { const face = (w) => tex(1024, 512, (k) => { const g = k.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#7a0c08'); g.addColorStop(.5, '#f0341c'); g.addColorStop(1, '#7a0c08'); k.fillStyle = g; k.fillRect(0, 0, 1024, 512); for (let i = 0; i < 24; i++) { k.fillStyle = 'rgba(70,0,0,.35)'; k.fillRect(i * 42.7, 0, 3, 512); } k.fillStyle = '#ffd34a'; k.fillRect(0, 0, 1024, 30); k.fillRect(0, 482, 1024, 30); k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = `900 250px ${SER}`; k.fillStyle = '#ffd34a'; for (const x of [256, 768]) k.fillText(w, x, 262); });
        const pr = []; for (let i = 0; i <= 40; i++) { const t = i / 40, y = (t - .5) * 1.5, r = .82 * Math.pow(Math.sin(Math.PI * (.1 + .8 * t)), .7) + .02 * Math.cos(t * 16 * TAU); pr.push(new T.Vector2(r, y)); } const g = new T.LatheGeometry(pr, 32), cap = new T.CylinderGeometry(.42, .5, .22, 20), gold = new T.MeshStandardMaterial({ color: lin(0xd8a83a), roughness: .35, metalness: .6 }), tas = new T.CylinderGeometry(.05, .2, .9, 8), tm = new T.MeshStandardMaterial({ color: lin(0xd82a1c), roughness: .8 });
        const M = ['福', '喜', '春', '財'].map((w) => { const t = face(w); return new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .55, roughness: .7, side: T.DoubleSide }); });
        return { M, make: (i, s) => { const G = new T.Group(), o = new T.Mesh(g, M[i % 4]); o.rotation.y = -Math.PI / 2; o.position.y = -1.0; o.castShadow = true; G.add(o); for (const y of [-.2, -1.8]) { const c = new T.Mesh(cap, gold); c.position.y = y; G.add(c); } const t = new T.Mesh(tas, tm); t.position.y = -2.35; G.add(t); const s2 = new T.Mesh(new T.CylinderGeometry(.02, .02, .3, 5), gold); s2.position.y = -.05; G.add(s2); G.scale.setScalar(s); return G; } }; })();
      this.lampM = lamps.M; this.swing = [];
      for (const X of [KX, KR]) [-9.6, -5.76, -1.92, 1.92, 5.76, 9.6].forEach((dx, i) => { const G = lamps.make(i, .85); G.position.set(X + dx, 6.15, KZ + 5.6); S.add(G); this.swing.push([G, i + X]); });
      this.pts = [KX, KR].flatMap((X) => [-6, 6].map((d) => { const l = new T.PointLight(0xff4a28, 0, 14, 1.6); l.position.set(X + d, 4.6, KZ + 6.6); S.add(l); return l; }));
      /* 패방 현판 */
      { const t = tex(640, 160, (k) => { k.fillStyle = '#16244a'; k.fillRect(0, 0, 640, 160); k.strokeStyle = '#e0b85a'; k.lineWidth = 12; k.strokeRect(8, 8, 624, 144); k.fillStyle = '#f0c868'; k.font = `900 104px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; ['美', '食', '天', '下'].forEach((c, i) => k.fillText(c, 95 + i * 150, 86)); }), o = new T.Mesh(new T.PlaneGeometry(4.6, 1.15), new T.MeshStandardMaterial({ map: t, roughness: .4, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .25 })); o.position.set(0, 6.42, 44.97); S.add(o); }
      /* 포장마차 깃발 */
      { const t = tex(256, 512, (k) => { k.fillStyle = '#c3261c'; k.fillRect(0, 0, 256, 512); k.strokeStyle = '#f3c75a'; k.lineWidth = 10; k.strokeRect(12, 12, 232, 488); k.fillStyle = '#ffe08a'; k.font = `900 170px ${SER}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('點', 128, 150); k.fillText('心', 128, 360); }), g = new T.PlaneGeometry(1.3, 2.6, 12, 12), o = new T.Mesh(g, new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, roughness: .6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .12 })); const [bx, bz] = this.stall; o.position.set(bx - 3.9 + .68, 4.9, bz - 1.2); S.add(o); cloths.push([o, g.attributes.position.array.slice(), 11, 1]); }
      /* 길가 홍등과 줄등 */
      const P = this.posts.slice(); P.forEach(([x, y, zz, s], i) => { const G = lamps.make(i + 1, .5 * s); G.position.set(x, y, zz); S.add(G); this.swing.push([G, i * 1.7]); });
      for (const e of [-1, 1]) { const a = [e * 8.6, 7.6, 37.3], b = [e * 7.6, 7.9, 44.9], n = 7, pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(new T.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 1.4, a[2] + (b[2] - a[2]) * t)); } const cv = new T.CatmullRomCurve3(pts), w = new T.Mesh(new T.TubeGeometry(cv, 40, .025, 4), new T.MeshBasicMaterial({ color: 0x2b2622 })); S.add(w); for (let i = 1; i < n; i++) { const p = cv.getPoint(i / n), G = lamps.make(i + (e > 0 ? 2 : 0), .36); G.position.copy(p); S.add(G); this.swing.push([G, i * 2.1 + e]); } }
      /* 연못 물과 비단잉어 */
      { const [sx, sz] = this.pond, wm = new T.MeshStandardMaterial({ color: lin(0x2a5552), roughness: .05, metalness: .15, transparent: true, opacity: .8 }), G = new T.Group(); G.position.set(sx, 0, sz); S.add(G);
        const pd = new T.Mesh(new T.CircleGeometry(1, 48), wm); pd.scale.set(4.9, 2.6, 1); pd.rotation.x = -Math.PI / 2; pd.position.y = .18; pd.receiveShadow = true; G.add(pd); const bed = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshStandardMaterial({ color: lin(0x3c4a3e), roughness: 1 })); bed.scale.set(4.9, 2.6, 1); bed.rotation.x = -Math.PI / 2; bed.position.y = .05; G.add(bed);
        const body = new T.SphereGeometry(1, 14, 8), tail = new T.ConeGeometry(1, 1, 3); this.koi = [];
        [[0xf0701e, 0xf7f3ea], [0xf7f3ea, 0xd8281c], [0xf59a2a, 0xf59a2a], [0xf7f3ea, 0xf0701e], [0xd8281c, 0xf7f3ea], [0xf4c23a, 0xf7f3ea], [0xf0701e, 0x1d1b1c], [0xf7f3ea, 0xf59a2a]].forEach(([c1, c2], i) => { const f = new T.Group(), m1 = new T.MeshStandardMaterial({ color: lin(c1), roughness: .35 }), m2 = new T.MeshStandardMaterial({ color: lin(c2), roughness: .35 }); const b = new T.Mesh(body, m1); b.scale.set(.13, .07, .42); f.add(b); const s = new T.Mesh(body, m2); s.scale.set(.1, .06, .17); s.position.set(0, .025, .08); f.add(s); const t = new T.Mesh(tail, m2); t.scale.set(.16, .22, .02); t.rotation.x = -Math.PI / 2; t.position.z = -.5; f.add(t); f.position.y = .17; G.add(f); this.koi.push([f, t, i]); });
        this.rings = [0, 1, 2].map((i) => { const o = new T.Mesh(new T.RingGeometry(.86, 1, 40), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set([-2, 1.5, .5][i], .2, [.6, -.5, 1][i]); G.add(o); return o; }); }
      /* 김: 찜기와 웍에서 */
      { const st = tex(128, 128, (k) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); }); const [bx, bz] = this.stall; this.steam = [];
        const src = [[bx - 2.6, 3.1, bz + .2], [bx - 1.1, 3.1, bz + .2], [bx + .4, 3.1, bz + .2], [bx + 2, 2.1, bz + .2], [bx + 3.15, 2.6, bz - .5]]; for (let i = 0; i < 20; i++) { const o = new T.Sprite(new T.SpriteMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0 })); o.userData.q = src[i % src.length]; S.add(o); this.steam.push(o); }
        const fm = new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false }); this.fire = []; for (let i = 0; i < 4; i++) { const o = new T.Mesh(new T.ConeGeometry(.22, .8, 8), fm); o.position.set(bx + 3.15 + (i - 1.5) * .18, 2.2, bz - .5 + (i % 2 - .5) * .2); S.add(o); this.fire.push(o); } const fl = new T.PointLight(0xff7a2a, 1.2, 7, 2); fl.position.set(bx + 3.15, 2.6, bz - .2); S.add(fl); this.fireL = fl; }
      /* 풍등: 따뜻한 빛을 내며 하늘로 */
      { const N = 110, p = new Float32Array(N * 3), a = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) { p[i] = Math.random(); a[i] = Math.random(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aR', new T.BufferAttribute(a, 3)); this.sky = { uT: { value: 0 }, uP: { value: 1 }, uN: { value: .4 } };
        const m = new T.ShaderMaterial({ uniforms: this.sky, transparent: true, depthWrite: false, vertexShader: 'attribute vec3 aR; uniform float uT, uP; varying float vA; varying float vF; void main(){ vec3 q = vec3((position.x - .5) * 230., 0., -30. - position.z * 190.); float h = mod(aR.y * 120. + uT * (.9 + aR.x * 1.1), 120.); q.y = 6. + h; q.x += sin(uT * .15 + aR.z * 20.) * 5. + h * (aR.z - .5) * .4; vA = smoothstep(0., 10., h) * (1. - smoothstep(95., 120., h)); vF = .8 + .2 * sin(uT * 7. + aR.x * 40.); vec4 v = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(50., 1900. * (.8 + aR.z * .5) * uP / -v.z); }',
          fragmentShader: 'uniform float uN; varying float vA; varying float vF; void main(){ vec2 c = gl_PointCoord * 2. - 1.; float w = .42 * (1. - .22 * c.y), b = step(abs(c.x), w) * step(abs(c.y), .62); float r = length(vec2(c.x / .9, c.y)); float glow = exp(-r * r * 3.) * .55; vec3 col = mix(vec3(1., .92, .55), vec3(.9, .28, .1), smoothstep(.6, -.6, c.y)); col = mix(col, vec3(1., .97, .8), b * smoothstep(.2, .62, c.y) * .6); float a = max(b * (.55 + .45 * uN), glow * uN * vF); if (a < .02) discard; gl_FragColor = vec4(mix(vec3(1., .6, .25), col, b) * (.55 + .6 * uN), a * vA * smoothstep(.3, .8, uN)); }' });
        const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; S.add(o); H.noCover = (H.noCover || []).concat(o); }
      /* 불꽃놀이: 밤과 노을에만 */
      { const B = 7, P2 = 150, N = B * P2, p = new Float32Array(N * 3), d = new Float32Array(N * 3), k = new Float32Array(N * 2); for (let b = 0; b < B; b++) for (let i = 0; i < P2; i++) { const j = b * P2 + i, u = Math.random() * 2 - 1, a = Math.random() * TAU, r = Math.sqrt(1 - u * u), s = .75 + Math.random() * .25; d[j * 3] = Math.cos(a) * r * s; d[j * 3 + 1] = u * s; d[j * 3 + 2] = Math.sin(a) * r * s; k[j * 2] = b; k[j * 2 + 1] = Math.random(); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aD', new T.BufferAttribute(d, 3)); g.setAttribute('aK', new T.BufferAttribute(k, 2)); this.fw = { uT: { value: 0 }, uP: { value: 1 }, uN: { value: 0 } };
        const m = new T.ShaderMaterial({ uniforms: this.fw, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec3 aD; attribute vec2 aK; uniform float uT, uP, uN; varying vec3 vC; varying float vA; float h(float n){ return fract(sin(n) * 43758.5453); } void main(){ float per = 4.6, tt = uT + aK.x * 1.9, cyc = floor(tt / per), lt = mod(tt, per) - .8, id = aK.x * 17. + cyc * 3.1; vec3 c = vec3(-85. + h(id) * 170., 48. + h(id + 1.) * 30., -170. + h(id + 2.) * 70.); float e = max(lt, 0.); vec3 p = c + aD * 26. * (1. - exp(-e * 2.6)) + vec3(0., -e * e * 2.4, 0.); if (lt < 0.) p = vec3(c.x + sin(lt * 20.) * .3, c.y + lt * 55., c.z); float hu = h(id + 3.); vC = hu < .2 ? vec3(1., .3, .22) : hu < .4 ? vec3(1., .78, .3) : hu < .6 ? vec3(.4, .85, 1.) : hu < .8 ? vec3(.95, .45, 1.) : vec3(.5, 1., .5); vC = mix(vC, vec3(1., .96, .85), step(.82, aK.y)); vA = lt < 0. ? step(aK.y, .02) : clamp(1. - e / 2.6, 0., 1.) * (.65 + .35 * sin(uT * 35. + aK.y * 60.)); vA *= uN; vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(22., (lt < 0. ? 2200. : 2700.) * uP / -v.z); }',
          fragmentShader: 'varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if (d > .5 || vA < .01) discard; gl_FragColor = vec4(vC * (1.5 - d), vA * smoothstep(.5, .0, d)); }' });
        const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 4; S.add(o); H.noCover = (H.noCover || []).concat(o); }
    },
    tick(t, H) {
      const i = ['낮', '노을', '밤'].indexOf(H.state.time), pr = H.R.getPixelRatio();
      this.sky.uT.value = t; this.sky.uP.value = pr; this.sky.uN.value = [.25, .85, 1][i]; this.fw.uT.value = t; this.fw.uP.value = pr; this.fw.uN.value = [0, .75, 1][i];
      if (this.was !== i) { this.was = i; this.lampM.forEach((m) => { m.emissiveIntensity = [.45, 1, 1.45][i]; }); this.pts.forEach((l) => { l.intensity = [0, .8, 1.9][i]; }); this.cloths.forEach(([o]) => { o.material.emissiveIntensity = [.06, .14, .22][i]; }); }
      this.cloths.forEach(([o, b, k, flag]) => { const a = o.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const x = b[j * 3], y = b[j * 3 + 1]; if (flag) { const w = (x + .65) / 1.3; a.array[j * 3 + 2] = Math.sin(y * 2 + t * 2.4) * .12 * w + Math.sin(t * 1.3) * .1 * w; } else { const w = (1 - y) / 2; a.array[j * 3 + 2] = Math.sin(x * 3.8 + t * 1.3 + k) * .09 * w + Math.sin(t * .9 + k * 1.7) * .16 * w * w; } } a.needsUpdate = true; });
      this.swing.forEach(([g, k]) => { g.rotation.z = Math.sin(t * 1.1 + k) * .04; g.rotation.x = Math.sin(t * .8 + k * 2) * .03; });
      this.koi.forEach(([f, tl, j]) => { const sp = .22 + (j % 3) * .06, a = t * sp * (j % 2 ? 1 : -1) + j * .8, rx = 2.2 + (j % 4) * .55, rz = 1.0 + (j % 3) * .3, x = Math.cos(a) * rx + Math.sin(t * .3 + j) * .3, z = Math.sin(a) * rz; const dx = -Math.sin(a) * rx * (j % 2 ? 1 : -1), dz = Math.cos(a) * rz * (j % 2 ? 1 : -1); f.position.x = x; f.position.z = z; f.rotation.y = Math.atan2(dx, dz); tl.rotation.z = Math.sin(t * 6 + j) * .4; tl.position.x = Math.sin(t * 6 + j) * .04; });
      this.rings.forEach((o, j) => { const u = (t * .45 + j / 3) % 1; o.scale.setScalar(.2 + u * 1.2); o.material.opacity = (1 - u) * .35; });
      this.steam.forEach((o, j) => { const u = (t * .3 + j * .173) % 1, q = o.userData.q; o.position.set(q[0] + Math.sin(t * .8 + j) * .25 * u, q[1] + u * 2.6, q[2] + .15 * Math.sin(j * 2 + t * .5)); o.scale.set(.7 + u * 1.6, .8 + u * 1.8, 1); o.material.opacity = Math.sin(Math.min(1, u * 1.2) * Math.PI) * .45; });
      this.fire.forEach((o, j) => { o.scale.set(1, .8 + .45 * Math.sin(t * 13 + j * 2) + .25 * Math.sin(t * 21 + j), 1); }); this.fireL.intensity = 1.1 + .35 * Math.sin(t * 17) + .2 * Math.sin(t * 29);
    }
  };
  window.THEME = {
    id: 'china', snow: false, world: W, time: q.get('time') ? ({ day: '낮', dusk: '노을', night: '밤' })[q.get('time')] : '낮', hold: !!q.get('time'),
    tm: {
      '낮': { sky: '#7fb4de', fog: '#efe7de', gnd: '#cfc6b4', ink: '#35523c', far: '#7fa0a6', hs: 0xd6e8f6, hg: 0x9a8f78, si: 1.55, hi: .55, dim: .42, dp: [-318, 172, -700] },
      '노을': { sky: '#8a6fae', fog: '#ffbf98', gnd: '#9a6a5a', ink: '#3d2f48', far: '#a8708a', lamp: .55, dp: [-318, 150, -700] },
      '밤': { sky: '#0a1230', fog: '#34466e', ink: '#0a1424', far: '#2c4264', si: .8, dp: [-318, 172, -700] }
    }
  };
})();
