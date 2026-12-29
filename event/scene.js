class DCLogic { constructor(p) { this.props = p } setState(o) { Object.assign(this.state, o); if (o.failed) document.getElementById('fail').hidden = false; } }
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { view: '전체', time: '낮', failed: false, men: true, play: false, spin: false, tex: true, ao: true, flow: false, snow: true, bloom: true, note: '', gen: 5, seed: 6, grown: '' };
    this.curves = { eave: [[.58, 0], [.84, .34]], slope: [[.42, .12], [.72, .46]] };
    this.V = {
      '전체': { t: [0, 9, 2], r: 95, a: 0, p: Math.PI / 2 },
      '근정전': { t: [0, 14, -4], r: 74, a: .6, p: 1.42 },
      '기와': { t: [14, 15.4, 5.5], r: 24, a: .5, p: 1.06 },
      '수라일미': { t: [-17, 3.9, 33], r: 21, a: .14, p: 1.47 },
      '상차림': { t: [14, 1.2, 31], r: 19, a: .3, p: 1.14 },
      '가마솥': { t: [13, 1.4, 39], r: 8.5, a: .55, p: 1.2 },
      '개울': { t: [-4, .6, 57], r: 20, a: -.5, p: 1.2 },
      '소나무': { t: [-50, 9, 22], r: 42, a: -.46, p: 1.46 }
    };
    this.TM = {
      '낮': { dim: 0.47, gnd: '#cdbf9f', glint: 'rgba(255,250,235,1)', ink: '#14262c', far: '#5d7c84', sky: '#cfdad8', fog: '#e4e8e2', sun: 0xfff1d8, si: 1.4, hs: 0xd3e2ea, hg: 0x8d8068, hi: .5, dir: [90, 120, 95], disc: '#c4422c', lamp: 0, dp: [-175, 165, -700] },
      '노을': { dim: 0.3, gnd: '#8a6350', glint: 'rgba(255,196,130,1)', ink: '#3a2530', far: '#a06a66', sky: '#b98a86', fog: '#ecc7a4', sun: 0xffa15e, si: 1.9, hs: 0xd6bcc4, hg: 0x8d7468, hi: .72, dir: [-95, 62, 120], disc: '#cf4a2a', lamp: .25, dp: [-175, 165, -700] },
      '밤': { dim: 0.08, gnd: '#2a3644', glint: 'rgba(190,214,245,.8)', ink: '#081220', far: '#243b54', sky: '#16263a', fog: '#35506a', sun: 0xa9c4e6, si: .8, hs: 0x6f8fb4, hg: 0x3a475a, hi: .75, dir: [80, 130, -10], disc: '#f1ecd2', lamp: 1, dp: [-175, 165, -700] }
    };
    this.linkRef = (el) => { if (el) this.link = el; };
    this.veilRef = (el) => { if (el) this.veil = el; };
    this.canvasRef = (el) => { if (el && el !== this.cv) { this.cv = el; this.boot(0); } };
  }
  componentWillUnmount() { this.dead = true; clearTimeout(this.dayTimer); cancelAnimationFrame(this.raf); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect(); if (this.sh) { this.sh.rt.dispose(); this.sh.half.dispose(); } if (this.bl) { this.bl.src.dispose(); this.bl.lv.forEach((t) => t.dispose()); } if (this.coverRT) this.coverRT.dispose(); if (this.R) this.R.dispose(); }
  boot(n) {
    if (this.dead || this.R) return;
    if (!window.THREE) { if (n > 100) this.setState({ failed: true }); else setTimeout(() => this.boot(n + 1), 100); return; }
    const T = window.THREE, cv = this.cv;
    try { this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); }
    catch (e) { this.setState({ failed: true }); return; }
    this.R.outputEncoding = T.sRGBEncoding; this.R.shadowMap.enabled = true; this.R.shadowMap.autoUpdate = false; this.R.shadowMap.type = T.PCFSoftShadowMap;
    this.R.toneMapping = T.ACESFilmicToneMapping; this.R.toneMappingExposure = .86;
    this.softShadow(T); try { this.shadeSetup(T); } catch (e) { this.sh = null; }
    this.S = new T.Scene(); this.C = new T.PerspectiveCamera(34, 1, 2, 1600); this.C.layers.enable(1); this.low = matchMedia('(pointer: coarse)').matches ? 1 : 0; this.stamp = 0;
    this.cam = JSON.parse(JSON.stringify(this.V['전체']));
    this.build(T); this.setState({ note: '누르면 그곳으로 다가갑니다. 끌면 360도 회전, 두 손가락으로 이동과 확대' }); this.light(this.state.time); if (this.state.snow) this.setSnow(true, true); this.stillSetup(T); this.input(cv); this.days();
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(cv); this.size();
    this.io = new IntersectionObserver((e) => { this.away = !e[e.length - 1].isIntersecting; }); this.io.observe(cv);
    const mq = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => { if (mq.matches) this.setState({ play: false, spin: false }); else { this.setState({ play: true }); this.run(); } }; mq.addEventListener('change', calm); calm();
  }
  size() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return;
    this.R.setPixelRatio(Math.min(this.moving ? [2, 1.25, 1, .8][this.low || 0] : 2, window.devicePixelRatio || 1)); this.R.setSize(w, h, false);
    this.C.aspect = w / h; this.C.fov = w / h >= 1.2 ? 34 : Math.min(58, 34 + (1.2 - w / h) * 35); this.C.updateProjectionMatrix(); this.layout(); this.paint();
  }
  // 낮, 노을, 밤이 20초마다 돌아간다. 바뀌기 직전 화면을 덮어 두고 서서히 걷어 낸다
  days() {
    const order = Object.keys(this.TM); clearTimeout(this.dayTimer);
    this.dayTimer = setTimeout(() => {
      if (this.dead) return; if (document.hidden || this.away) { this.days(); return; } if (this.held || this.moving) { clearTimeout(this.dayTimer); this.dayWait = true; this.days(); return; }
      const v = this.veil, src = this.cv; if (v && src.width) { v.width = src.width; v.height = src.height; v.getContext('2d').drawImage(src, 0, 0); v.style.transition = 'none'; v.style.opacity = '1'; }
      this.light(order[(order.indexOf(this.state.time) + 1) % order.length]);
      requestAnimationFrame(() => requestAnimationFrame(() => { if (v) { v.style.transition = 'opacity 1.4s ease-in-out'; v.style.opacity = '0'; } }));
      this.days();
    }, this.dayWait ? (this.dayWait = false, 1200) : 20000);
  }
  paint() {
    if (!this.R) return; this.stamp++; if (this.queued) return; this.queued = true;
    this.raf = requestAnimationFrame(() => { this.queued = false; this.draw(); });
  }
  eye() { // 카메라 자리: 땅속으로 들어가지 않게 한다
    const c = this.cam, bl = Math.max(0, Math.min(1, (c.r - 30) / 40)), r = c.r * (bl > 0 ? Math.pow(Math.max(1, 1.35 / this.C.aspect * .3057 / Math.tan(this.C.fov * Math.PI / 360)), (this.C.aspect < .9 ? .55 : .8) * bl) : 1);
    return [c.t[0] + r * Math.sin(c.p) * Math.sin(c.a), Math.max(.35, c.t[1] + r * Math.cos(c.p)), c.t[2] + r * Math.sin(c.p) * Math.cos(c.a)];
  }
  draw() {
    if (!this.R || this.dead) return; const c = this.cam, sg = [...c.t, c.r, c.a, c.p].map((v) => v.toFixed(4)).join(), nw = performance.now();
    if (this.was && this.was !== sg) { this.movT = nw; clearTimeout(this.rest); this.rest = setTimeout(() => { if (!this.dead) this.paint(); }, 380); } this.was = sg;
    const mv = nw - (this.movT === undefined ? -1e9 : this.movT) < 360; if (mv !== !!this.moving) { this.moving = mv; const w = this.cv.clientWidth, h = this.cv.clientHeight; const vl = this.veil; if (vl && mv) { vl.style.transition = 'none'; vl.style.opacity = '0'; } if (this.low && vl && w && h) { if (mv) { vl.style.transition = 'none'; vl.style.opacity = '0'; } else { vl.width = this.cv.width; vl.height = this.cv.height; vl.getContext('2d').drawImage(this.cv, 0, 0); vl.style.transition = 'none'; vl.style.opacity = '1'; requestAnimationFrame(() => requestAnimationFrame(() => { if (!this.moving) { vl.style.transition = 'opacity .45s ease-out'; vl.style.opacity = '0'; } })); } } if (this.low && w && h) { this.R.setPixelRatio(Math.min(mv ? [2, 1.25, 1, .8][this.low] : 2, window.devicePixelRatio || 1)); this.R.setSize(w, h, false); } }
    this.C.position.set(...this.eye());
    this.C.near = Math.max(.06, Math.min(2, c.r * .025)); this.C.updateProjectionMatrix();
    const close = c.r < 200; this.tiles.forEach((o) => { o.visible = close; }); this.ribs.visible = !close; // 멀리서는 낱장 대신 골만 그린다
    this.C.lookAt(c.t[0], c.t[1], c.t[2]); if (this.flakes && this.flakes.visible) { const f = this.flakeU; f.uT.value = this.clock || 0; f.uBox.value = Math.max(14, Math.min(120, c.r * 1.3)); f.uC.value.copy(this.C.position).addScaledVector(this.C.getWorldDirection(this.fwd = this.fwd || new window.THREE.Vector3()), f.uBox.value * .46); f.uH.value = this.R.domElement.height; } this.sway(this.clock || 0); this.pin(); this.render(); this.place();
  }
  // 움직임: 1초에 30번, 화면에 보일 때만. 느린 기기에서는 화질을 낮춘다
  run() {
    if (this.ticking || this.dead) return; this.ticking = true; let last = 0, slow = 0, seen = 0;
    const tick = (now) => {
      if (this.dead || !(this.state.play || this.state.spin)) { this.ticking = false; return; }
      requestAnimationFrame(tick); if (document.hidden || this.away || now - last < 30) return;
      const dt = Math.min(.1, (now - last) / 1000); if (!this.moving) seen = slow = 0; else if (last && ++seen > 3) { slow = slow * .85 + (now - last) * .15; if (seen > 20 && slow > 50 && this.low < 3) { this.low++; seen = slow = 0; this.size(); } } last = now;
      if (this.state.play) { this.clock = (this.clock || 0) + dt; this.act(this.clock); }
      if (this.state.spin && !this.held) this.cam.a += dt * .16;
      this.draw();
    };
    requestAnimationFrame(tick);
  }
  flyTo(to, ms) {
    const A = JSON.parse(JSON.stringify(this.cam)), t0 = performance.now(), id = this.fly = (this.fly || 0) + 1; A.a = Math.atan2(Math.sin(A.a), Math.cos(A.a)); this.cam.a = A.a;
    const turn = Math.atan2(Math.sin(to.a - A.a), Math.cos(to.a - A.a)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => {
      if (id !== this.fly || this.dead) return;
      const q = calm ? 1 : Math.min(1, (performance.now() - t0) / ms), e = q * q * (3 - 2 * q), m = (x, y) => x + (y - x) * e;
      this.cam = { t: to.t.map((v, i) => m(A.t[i], v)), r: Math.exp(m(Math.log(A.r), Math.log(to.r))), a: A.a + turn * e, p: m(A.p, to.p) };
      this.paint(); if (q < 1) requestAnimationFrame(step);
    };
    step();
  }
  // 누른 곳으로 다가간다
  tap(x, y) {
    const T = window.THREE, b = this.cv.getBoundingClientRect(), ray = new T.Raycaster(); this.draw();
    ray.setFromCamera(new T.Vector2((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2), this.C); ray.far = 420; ray.layers.enable(1);
    const hit = ray.intersectObjects(this.S.children.filter((o) => o.isMesh && o.visible && o !== this.court[this.court.length - 1]), false)[0]; if (!hit) return;
    const h = hit.point; if (Math.abs(h.x) > 75 || Math.abs(h.z) > 90) return; this.setState({ view: '' }); this.flyTo({ t: [h.x, Math.max(.3, h.y), h.z], r: Math.max(3.2, Math.min(this.cam.r * .42, hit.distance * .42)), a: this.cam.a, p: Math.min(1.42, Math.max(this.cam.p, 1.12)) }, 900);
  }
  slide(dx, dy) { // 옆으로 옮기기
    if (this.props && this.props.guest) return;
    const c = this.cam, k = c.r * .0013, x = -dx * k, y = dy * k, s = Math.sin(c.a), q = Math.cos(c.a), u = Math.cos(c.p), lim = (v, m) => Math.max(-m, Math.min(m, v)), far = this.props && this.props.guest ? 35 : 110;
    c.t = [lim(c.t[0] + x * q - y * u * s, far), Math.max(.3, Math.min(34, c.t[1] + y * Math.sin(c.p))), lim(c.t[2] - x * s - y * u * q, far)]; this.paint();
  }
  go(name) { this.setState({ view: name }); if (this.R) this.flyTo(this.V[name], 1400); }
  plant(o) { this.setState(o); requestAnimationFrame(() => { if (this.sprout && !this.dead) { this.sprout(); this.R.shadowMap.needsUpdate = true; this.coverOk = false; if (this.state.snow) { this.coverMap(window.THREE); } this.paint(); } }); }
  zoom(f) { if (!this.R) return; this.fly = (this.fly || 0) + 1; this.cam.r = Math.max(this.props && this.props.guest ? 62 : 2.4, Math.min(this.props && this.props.guest ? 95 : this.C.aspect < .9 ? 95 : 240, this.cam.r * f)); this.paint(); }
  input(cv) {
    const P = new Map(), guest = this.props && this.props.guest; let gap = 0, mid = null, moved = 0, t0 = 0;
    const home = () => { clearTimeout(this.homeT); if (guest) this.homeT = setTimeout(() => { if (!this.dead && !P.size) this.flyTo(this.V['전체'], 1200); }, 5000); };
    const drop = () => { P.clear(); gap = 0; mid = null; this.held = false; if (guest) { this.fly = (this.fly || 0) + 1; this.cam = JSON.parse(JSON.stringify(this.V['전체'])); this.paint(); } };
    document.addEventListener('visibilitychange', drop); window.addEventListener('pageshow', drop); window.addEventListener('blur', () => { P.clear(); gap = 0; mid = null; this.held = false; });
    cv.addEventListener('lostpointercapture', (e) => { if (P.delete(e.pointerId)) { gap = 0; mid = null; if (!P.size) this.held = false; home(); } });
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => { clearTimeout(this.homeT); if (e.isPrimary) P.clear(); if (!P.size) { moved = 0; t0 = performance.now(); } else moved = 99; P.set(e.pointerId, [e.clientX, e.clientY]); try { cv.setPointerCapture(e.pointerId); } catch (x) {} gap = 0; mid = null; this.held = true; this.fly = (this.fly || 0) + 1; cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', (e) => {
      const o = P.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; moved += Math.abs(dx) + Math.abs(dy); P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 1) { if (e.buttons === 2 || e.shiftKey) this.slide(dx, dy); else { this.cam.a -= dx * .006; this.cam.p = Math.max(guest ? 1.25 : .12, Math.min(guest ? Math.PI / 2 : 1.56, this.cam.p - dy * .004)); if (guest) this.cam.a = Math.max(-.5, Math.min(.5, this.cam.a)); this.paint(); } }
      else if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (gap && d > 20) { this.zoom(Math.max(.85, Math.min(1.18, gap / d))); this.slide(m[0] - mid[0], m[1] - mid[1]); } gap = d; mid = m; }
    });
    const up = (e) => { const one = P.size === 1; P.delete(e.pointerId); gap = 0; mid = null; if (!P.size) this.held = false; cv.style.cursor = 'grab'; home(); if (!guest && one && e.type === 'pointerup' && e.button !== 2 && moved < 8 && performance.now() - t0 < 450) this.tap(e.clientX, e.clientY); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(e.deltaY * .001)); home(); }, { passive: false });
  }
  light(name) {
    const T = window.THREE, m = this.TM[name], S = this.S; if (this.state.time !== name) this.state.time = name;
    if (!this.sun) {
      this.sun = new T.DirectionalLight(); this.sun.castShadow = true; const c = this.sun.shadow.camera;
      c.left = -120; c.right = 120; c.top = 120; c.bottom = -120; c.near = 10; c.far = 560; this.sun.shadow.mapSize.set(4096, 4096); this.sun.shadow.bias = -.0001; this.sun.shadow.normalBias = .12;
      this.hemi = new T.HemisphereLight(); S.add(this.sun, this.sun.target, this.hemi);
      const d = document.createElement('canvas'); d.width = d.height = 256; this.dc = d; this.dt = new T.CanvasTexture(d); this.dt.encoding = T.sRGBEncoding;
      this.disc = new T.Sprite(new T.SpriteMaterial({ map: this.dt, fog: false, toneMapped: false, depthWrite: false })); this.disc.scale.set(58, 58, 1); S.add(this.disc);
      S.fog = new T.Fog(0xffffff, 230, 980);
      this.bg = document.createElement('canvas'); this.bg.width = 256; this.bg.height = 512; this.bt = new T.CanvasTexture(this.bg); this.bt.encoding = T.sRGBEncoding; S.background = this.bt;
    }
    this.sun.color.set(m.sun).convertSRGBToLinear(); this.sun.intensity = m.si; this.sun.position.set(m.dir[0] * 1.8, m.dir[1] * 1.8, m.dir[2] * 1.8);
    this.hemi.color.set(m.hs).convertSRGBToLinear(); this.hemi.groundColor.set(m.hg).convertSRGBToLinear(); this.hemi.intensity = m.hi * .62;
    S.fog.color.set(m.fog); this.ink.paper.value.set(m.fog); this.ink.dark.value.set(m.ink); this.ink.far.value.set(m.far); this.ink.sunDir.value.set(...m.dir).normalize();
    let g = this.dc.getContext('2d'); g.clearRect(0, 0, 256, 256); g.fillStyle = m.disc; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); this.dt.needsUpdate = true; this.disc.position.set(...m.dp);
    g = this.bg.getContext('2d'); const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, m.sky); q.addColorStop(.5, m.fog); g.fillStyle = q; g.fillRect(0, 0, 256, 512); this.bt.needsUpdate = true;
    this.mist.forEach((s) => { s.material.color.set(m.fog).convertSRGBToLinear(); });
    const hz = Math.hypot(m.dir[0], m.dir[2]); this.cast = [Math.atan2(m.dir[0], m.dir[2]), Math.min(3.6, 1.95 * hz / m.dir[1])]; this.weather(this.pbrU.uSnow.value); this.sky(m); if (this.act) this.act(this.clock || 0); this.lampK = [.35, .8, 1.5][['낮', '노을', '밤'].indexOf(name)]; this.lamps.forEach((o) => { o.intensity = this.lampK; }); const nk = [0, 1, 2][['낮', '노을', '밤'].indexOf(name)]; this.halos.forEach((o) => { o.userData.a = o.userData.op * [.55, .85, 1.15][nk]; }); this.bloomLight(); this.signLamp.intensity = [.25, .9, 1.7][nk]; this.promoLight(nk); this.R.shadowMap.needsUpdate = true;
    this.glow.emissive.set(0xffa040).convertSRGBToLinear(); this.glow.emissiveIntensity = m.lamp * 1.5;
    this.paint();
  }
  // 색마다 어떤 재질인지: 1 단청 나무, 2 화강암, 3 회벽, 4 기와, 5 나무, 6 옷감, 7 도자기, 8 무쇠, 9 놋쇠, 10 옻칠, 11 나무껍질
  kinds() {
    const K = {}, set = (m, a) => a.forEach((h) => { K[h] = m; });
    set(1, [0x96392a, 0x3a7565, 0x26544a, 0x7c3326, 0x5c9680, 0xc06a3e, 0x3f7f6c, 0x2b5c50, 0x2f5c4e, 0x587a66, 0x8a4a34, 0xa8482f]); set(2, [0xc3b9a4, 0xd8d0bd, 0x8d846f, 0xe2dbc9, 0xa9977c, 0xc2b092]); set(3, [0xe8e2d2, 0xe0d5bd]); set(4, [0x4a555c, 0x2f393f, 0xb9ab8c, 0x596063, 0x3b3f40]);
    set(5, [0x7a5638, 0x8c6644, 0x6b4a30, 0xa87c50, 0x7d5a38, 0xd9b27c, 0x8a5a34, 0x7a4c2a, 0x5a3520, 0xb98f58]); set(6, [0xffffff, 0xf6f2e6, 0xfdfbf4, 0x4a5a6a, 0x3d4b59, 0x23262b]); set(7, [0xf4f2ea, 0xe8e6dc, 0x2b2622]); set(8, [0xc8ced2, 0x7d868b]); set(9, [0xc99b3f, 0xd8b25a]); set(10, [0x5b2a1c, 0x8a4630, 0x4a2014]); set(11, [0x6a4c38, 0x5a4030, 0x8a5a40, 0x5d4636, 0x6b4936]);
    return K;
  }
  // 재질 그림을 계산으로 만든다: R 밝기, G 거칠기, B·A 표면 기울기
  textures(T) {
    const N = 256, L = 8, data = new Uint8Array(N * N * 4 * L); let q = 11; const rd = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }, RT = new Float32Array(65536); for (let i = 0; i < 65536; i++) RT[i] = rd();
    const n2 = (x, y, px, py, k) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), g = (i, j) => RT[((((i % px) + px) % px) * 157 + (((j % py) + py) % py) * 6151 + k * 977) & 65535]; const A = g(X, Y), C = g(X, Y + 1); return (A + (g(X + 1, Y) - A) * u) * (1 - v) + (C + (g(X + 1, Y + 1) - C) * u) * v; };
    const fb = (u, v, f, o, k) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * n2(u * f, v * f, f, f, k + i); a *= .5; f *= 2; } return s / (1 - Math.pow(.5, o)); }, sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, TAU = 6.28318;
    // 각 재질: [높이, 밝기, 거칠기], 마지막은 울퉁불퉁한 정도
    const F = [
      [(u, v) => { const g = n2(u * 90, v * 5, 90, 5, 1) * .6 + n2(u * 200, v * 9, 200, 9, 2) * .4, c = sm(.8, .9, n2(u * 34, v * 3, 34, 3, 5)) * sm(.45, .6, fb(u, v, 5, 2, 7)), w = fb(u, v, 4, 4, 9); return [g * .5 - c * 1.6, .5 + (g - .5) * .16 + (w - .5) * .34 - c * .3, .5 + (w - .5) * .7 + c * .3]; }, 1.5],
      [(u, v) => { const a = n2(u * 110, v * 110, 110, 110, 1), b = n2(u * 190, v * 190, 190, 190, 2), w = fb(u, v, 4, 4, 3), d = sm(.74, .86, a), l = sm(.76, .88, b); return [a * .5 + b * .35 + fb(u, v, 14, 3, 6) * 1.4, .5 + (w - .5) * .42 - d * .26 + l * .2, .6 + (w - .5) * .3 - l * .25]; }, 1.7],
      [(u, v) => { const w = fb(u, v, 3, 5, 1), f = fb(u, v, 60, 2, 4), s = n2(u * 26, v * 2, 26, 2, 8) * sm(.5, .75, n2(u * 6, v, 6, 1, 9)); return [w * 2 + f * .4, .52 + (w - .5) * .28 - s * .16, .6 + (f - .5) * .2]; }, .9],
      [(u, v) => { const a = fb(u, v, 90, 2, 1), w = fb(u, v, 5, 4, 3), l = sm(.62, .72, fb(u, v, 11, 3, 6)); return [a * .8 + w * 1.2 + l * .3, .48 + (w - .5) * .5 + (a - .5) * .2 + l * .16, .5 + (w - .5) * .6 + l * .3]; }, 1.4],
      [(u, v) => { const w = fb(u, v, 3, 3, 1), ring = .5 + .5 * Math.sin((u * 9 + w * 2.6) * TAU), p = Math.pow(ring, 3), g = n2(u * 230, v * 7, 230, 7, 5); return [g * .5 + p * .4, .5 - p * .26 + (g - .5) * .3 + (w - .5) * .22, .55 + p * .2 + (g - .5) * .3]; }, 1.3],
      [(u, v) => { const a = Math.sin(u * 64 * TAU), b = Math.sin(v * 64 * TAU), o = (Math.floor(u * 64) + Math.floor(v * 64)) % 2 ? a * a : b * b, w = fb(u, v, 5, 3, 2); return [o * .5 + w * .3, .5 + (o - .5) * .2 + (w - .5) * .16, .6]; }, 1.1],
      [(u, v) => { const w = fb(u, v, 3, 4, 1), f = n2(u * 130, v * 130, 130, 130, 4), d = sm(.84, .94, f); return [w * .9 + d * .1, .5 + (w - .5) * .5 - d * .2, .45 + (w - .5) * .7 + d * .2]; }, .35],
      [(u, v) => { const a = fb(u, v, 46, 3, 1), w = fb(u, v, 4, 4, 4), r = sm(.58, .72, w); return [a * 1.3, .5 + (a - .5) * .3 + (w - .5) * .3, .45 + r * .35 + (a - .5) * .4]; }, 1.2]
    ];
    F.forEach(([f, amp], l) => {
      const H = new Float32Array(N * N), o = l * N * N * 4; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const e = f(x / N, y / N), i = y * N + x; H[i] = e[0]; data[o + i * 4] = Math.max(0, Math.min(255, e[1] * 255)); data[o + i * 4 + 1] = Math.max(0, Math.min(255, e[2] * 255)); }
      const M = N - 1; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, gx = (H[y * N + ((x + 1) & M)] - H[y * N + ((x - 1) & M)]) * amp, gy = (H[((y + 1) & M) * N + x] - H[((y - 1) & M) * N + x]) * amp; data[o + i * 4 + 2] = Math.max(0, Math.min(255, 127.5 + gx * 127.5)); data[o + i * 4 + 3] = Math.max(0, Math.min(255, 127.5 + gy * 127.5)); }
    });
    const t = new T.DataArrayTexture(data, N, N, L); t.format = T.RGBAFormat; t.type = T.UnsignedByteType; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
  }
  // 재질에 질감을 입힌다. id가 0보다 크면 전체를 그 재질로 본다
  skin(m, id, still, snowy = 1) {
    const U = this.pbrU, prev = m.onBeforeCompile, own = { uId: { value: id || 0 }, uStill: { value: still ? 1 : 0 }, uSnK: { value: snowy } }, key = 'pbr' + (this.keys = (this.keys || 0) + 1); m.customProgramCacheKey = () => key;
    m.onBeforeCompile = (h, R) => {
      if (prev) prev.call(m, h, R); Object.assign(h.uniforms, U, own);
      h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nattribute float aM; uniform float uStill; varying float vMt; varying vec3 vPl, vNl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMt = aM; vPl = position; vNl = normal;\n#ifdef USE_INSTANCING\nvPl += uStill * instanceMatrix[3].xyz * .37;\n#endif');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray tPbr; uniform float uPbr, uId, uSnow, uSnK; uniform highp sampler2D tCover, tTread; varying float vMt; varying vec3 vPl, vNl; vec3 pG; vec2 pV;
vec4 pT(vec2 q, float l){ return texture(tPbr, vec3(q, l)); }
float upk(vec4 v){ return dot(v, vec4(1. / 16777216., 1. / 65536., 1. / 256., 1.) * (255. / 256.)); }
float openSky(vec3 w){ vec2 c = w.xz / 250. + .5; if (c.x < .01 || c.y < .01 || c.x > .99 || c.y > .99) return 1.; c.y = 1. - c.y; float a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.28318, s = 0.; for (int i = 0; i < 10; i++) { float f = (float(i) + .5) / 10., a = a0 + float(i) * 2.39996; float h = 60. - 1. - 61. * upk(texture2D(tCover, c + vec2(cos(a), sin(a)) * sqrt(f) * .0024)); s += step(h - .3, w.y); } return s / 10.; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float mt = uId > .5 ? uId : floor(vMt + .5); vec3 an = abs(normalize(vNl)), bw = pow(an, vec3(6.)); bw /= bw.x + bw.y + bw.z;
float ly = mt < 1.5 ? 0. : mt < 2.5 ? 1. : mt < 3.5 ? 2. : mt < 4.5 ? 3. : mt < 5.5 ? 4. : mt < 6.5 ? 5. : mt < 7.5 ? 6. : mt < 9.5 ? 7. : mt < 10.5 ? 6. : 4.;
float sc = mt < 1.5 ? .55 : mt < 2.5 ? .6 : mt < 3.5 ? .4 : mt < 4.5 ? 1.3 : mt < 5.5 ? .9 : mt < 6.5 ? 2.6 : mt < 7.5 ? .9 : mt < 8.5 ? 1.2 : mt < 9.5 ? 2.5 : mt < 10.5 ? .8 : .5;
bool gx = mt > 4.5 && mt < 5.5; vec2 ux = vPl.zy * sc, uy = vPl.zx * sc, uz = (gx ? vPl.yx : vPl.xy) * sc;
vec4 tx = pT(ux, ly), ty = pT(uy, ly), tz = pT(uz, ly); vec4 tt = tx * bw.x + ty * bw.y + tz * bw.z; vec2 gxv = tx.zw * 2. - 1., gyv = ty.zw * 2. - 1., gzv = tz.zw * 2. - 1.;
float on = uPbr * step(.5, mt), am = mt < 1.5 ? .8 : mt < 2.5 ? .85 : mt < 3.5 ? .9 : mt < 4.5 ? 1.1 : mt < 5.5 ? .62 : mt < 6.5 ? .7 : mt < 7.5 ? .55 : mt < 9.5 ? .5 : mt < 10.5 ? .3 : .75;
diffuseColor.rgb *= max(vec3(.12), vec3(1. + (tt.x - .5) * 2. * am * on)); if (mt > 1.5 && mt < 2.5) diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.96, .985, 1.03), vec3(1.05, 1., .93), tt.y), on);
pG = (vec3(0., gxv.y, gxv.x) * bw.x + vec3(gyv.y, 0., gyv.x) * bw.y + (gx ? vec3(gzv.y, gzv.x, 0.) : vec3(gzv.x, gzv.y, 0.)) * bw.z) * on * (mt > 5.5 && mt < 7.5 ? .5 : mt > 8.5 && mt < 10.5 ? .25 : 1.);
pV = vec2(mt, tt.y);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
if (uPbr > .5 && pV.x > .5) { float b = pV.x, r0 = b < 1.5 ? .58 : b < 2.5 ? .86 : b < 3.5 ? .93 : b < 4.5 ? .68 : b < 5.5 ? .74 : b < 6.5 ? .95 : b < 7.5 ? .24 : b < 8.5 ? .42 : b < 9.5 ? .26 : b < 10.5 ? .3 : .95; roughnessFactor = clamp(r0 + (pV.y - .5) * .45, .08, 1.); }`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
if (uPbr > .5) metalnessFactor = pV.x > 7.5 && pV.x < 8.5 ? .75 : pV.x > 8.5 && pV.x < 9.5 ? 1. : 0.;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 dx = dFdx(vPl), dy = dFdy(vPl), sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec2 dH = vec2(dot(pG, dx), dot(pG, dy)) * .55; vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1) * faceDirection; if (abs(dt) > 1e-12) normal = normalize(abs(dt) * normal - sign(dt) * (dH.x * r1 + dH.y * r2)); }
if (uSnow * uSnK > .001) { // 하늘을 보는 면에만, 가린 곳과 밟힌 곳은 빼고 쌓인다
  vec3 wn = (vec4(normal, 0.) * viewMatrix).xyz, wp = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz; vec4 z0 = pT(wp.xz * .09 + wp.y * .05, 2.), z1 = pT(wp.xz * .55 + wp.y * .3, 1.);
  float th = mix(1.25, .36, uSnow), k = smoothstep(th, th + .3, wn.y + (z0.x - .5) * .7 + (z1.x - .5) * .35); if (k > .001) { float os = openSky(wp); k *= wp.y < .35 ? mix(.45, 1., os) : os; }
  vec2 tc = wp.xz / 130. + .5; float tr = wp.y < 8. && tc.x > 0. && tc.x < 1. && tc.y > 0. && tc.y < 1. ? texture2D(tTread, vec2(tc.x, 1. - tc.y)).r : 0.; k *= 1. - tr * smoothstep(.25, .6, tr + (z1.x - .5) * .9) * .92;
  vec3 sn = normalize(mix(normal, normalize((viewMatrix * vec4(normalize(wn + vec3((z1.z - .5) * .35 + (z0.z - .5) * .5, .9, (z1.w - .5) * .35 + (z0.w - .5) * .5)), 0.)).xyz), .8));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .845, .90) * (.95 + z0.x * .12), k); normal = normalize(mix(normal, sn, k)); roughnessFactor = mix(roughnessFactor, .72, k); metalnessFactor *= 1. - k; diffuseColor.rgb *= 1. - .22 * uSnow * smoothstep(.2, .6, tr) * (1. - k);
  vec3 gl = floor(wp * 38.); float ha = fract(sin(dot(gl, vec3(12.9898, 78.233, 37.719))) * 43758.5453), tw = fract(ha * 91.7 + dot(normalize(vViewPosition), vec3(7.3, 5.1, 3.7))); diffuseColor.rgb += k * step(.985, ha) * smoothstep(.8, 1., tw) * 1.4 * smoothstep(40., 6., length(vViewPosition)); // 반짝임
}`);
    }; return m;
  }
  // 부드러운 그림자: 가리는 물체가 멀수록 가장자리를 넓게 흐린다
  softShadow(T) {
    const C = T.ShaderChunk; if (C.softReady) return; C.softReady = '1';
    C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('float getShadow(', `float softIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float softSun(sampler2D map, vec2 uv, float z){
  float a0 = softIGN(gl_FragCoord.xy) * 6.28318, sum = 0., n = 0.;
  for (int i = 0; i < 16; i++) { float f = (float(i) + .5) / 16., a = a0 + float(i) * 2.39996; float d = unpackRGBAToDepth(texture2D(map, uv + vec2(cos(a), sin(a)) * sqrt(f) * .0028)); if (d < z - .0007) { sum += d; n += 1.; } }
  if (n < .5) return 1.;
  float w = clamp((z - sum / n) * 550. * .075, .035, .68) / 240., lit = 0.;
  for (int i = 0; i < 28; i++) { float f = (float(i) + .5) / 28., a = a0 + float(i) * 2.39996; lit += step(z - .00012 - w * .22, unpackRGBAToDepth(texture2D(map, uv + vec2(cos(a), sin(a)) * sqrt(f) * w))); }
  return lit / 28.;
}
float getShadow(`).replace('#if defined( SHADOWMAP_TYPE_PCF )', `if (frustumTest) return softSun(shadowMap, shadowCoord.xy, shadowCoord.z);
#if defined( SHADOWMAP_TYPE_PCF )`);
  }
  // AO: 깊이를 보고 구석과 맞닿은 곳에 그늘을 더한다
  shadeSetup(T) {
    const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const vs = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', pass = (fs, u) => { const m = new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false }), o = new T.Mesh(tri, m), S = new T.Scene(); o.frustumCulled = false; S.add(o); return { S, u }; };
    const rt = new T.WebGLRenderTarget(4, 4, { samples: 4, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); rt.isXRRenderTarget = true; rt.texture.encoding = T.sRGBEncoding; rt.texture.internalFormat = 'RGBA8'; rt.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
    const half = new T.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), px = { value: new T.Vector2() }, hp = { value: new T.Vector2() }, nf = { value: new T.Vector2() }, D = { value: rt.depthTexture }, lin = 'uniform vec2 nf; float vz(float d){ return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }';
    const ao = pass(`uniform highp sampler2D tD; uniform vec2 px, proj; uniform float rad; varying vec2 vUv; ${lin}
vec3 P(vec2 u){ u = (floor(u / px) + .5) * px; float z = vz(texture2D(tD, u).x); return vec3((u * 2. - 1.) * proj * z, -z); }
void main(){
  vec2 U = (floor((vUv + .25 * px) / px) + .5) * px;
  float d0 = texture2D(tD, U).x; if (d0 > .99999) { gl_FragColor = vec4(1.); return; }
  vec3 p = P(U), l = P(U - vec2(px.x, 0.)), r = P(U + vec2(px.x, 0.)), b = P(U - vec2(0., px.y)), t = P(U + vec2(0., px.y));
  vec3 dx = abs(l.z - p.z) < abs(r.z - p.z) ? p - l : r - p, dy = abs(b.z - p.z) < abs(t.z - p.z) ? p - b : t - p, n = normalize(cross(dx, dy));
  float R = rad * clamp(-p.z / 9., .45, 2.4), s = min(R / (proj.y * -p.z) * .5, .16), a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.28318, o = 0.;
  for (int i = 0; i < 14; i++) { float f = (float(i) + .6) / 14., a = a0 + float(i) * 2.39996; vec3 v = P(U + vec2(cos(a) * proj.y / proj.x, sin(a)) * f * s) - p; float q = dot(v, v), c = max(0., dot(v, n) - .0025 * -p.z) / sqrt(q + 1e-5); o += c * max(0., 1. - q / (R * R)); }
  float v = 1. - o / 14. * 2.3; v = mix(clamp(v, 0., 1.), 1., smoothstep(110., 260., -p.z)); gl_FragColor = vec4(v, 0., 0., 1.);
}`, { tD: D, px, nf, proj: { value: new T.Vector2() }, rad: { value: .9 } });
    const mix = pass(`uniform highp sampler2D tC, tD, tA, tB; uniform float kA, kB; uniform vec2 hp; uniform vec3 tone; varying vec2 vUv; ${lin}
void main(){
  vec4 c = texture2D(tC, vUv); float a = 1.; if (kA > 0.) { float z = vz(texture2D(tD, vUv).x), s = 0., w = 0.;
  for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = vUv + (vec2(float(x), float(y)) + .5) * hp; float k = max(.0005, 1. - abs(vz(texture2D(tD, u).x) - z) / (.02 * z + .02)); s += texture2D(tA, u).x * k; w += k; }
  a = s / w; float m = max(c.r, max(c.g, c.b)), g = m - min(c.r, min(c.g, c.b)); a = mix(a, 1., smoothstep(.93, 1., m) * smoothstep(.45, .8, g)); // 네온은 어둡게 하지 않는다
  }
  vec3 o = c.rgb * mix(tone, vec3(1.), a);
  if (kB > 0.) { vec3 b = texture2D(tB, vUv).rgb * kB; o = pow(1. - (1. - pow(o, vec3(2.2))) * exp(-b), vec3(1. / 2.2)); o += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.; } // 밝은 곳은 타지 않게 화면 합성
  gl_FragColor = vec4(o, 1.);
}`, { tC: { value: rt.texture }, tD: D, tA: { value: half.texture }, tB: { value: null }, kA: { value: 1 }, kB: { value: 0 }, hp, nf, tone: { value: new T.Vector3(.2, .17, .19) } });
    this.sh = { rt, half, ao, mix, px, hp, nf, cam: new T.Camera() };
  }
  // 발광 블룸: 스스로 빛나는 것만 따로 그려 여러 크기로 번지게 한다
  bloomSetup(T) {
    const E = new T.Scene(), q = this.sh, U = { tD: { value: q.rt.depthTexture }, nf: q.nf, sz: { value: new T.Vector2() } }, L = this.lit = [];
    const mat = (col, vc, disc) => new T.ShaderMaterial({ uniforms: { ...U, uE: { value: new T.Color(col).convertSRGBToLinear() }, uK: { value: 1 } }, vertexColors: !!vc, side: T.DoubleSide, toneMapped: false, vertexShader: `varying vec3 vC; varying vec2 vP; void main(){ vP = position.xy; vC = vec3(1.);
#ifdef USE_COLOR
vC = color;
#endif
vec4 p = vec4(position, 1.);
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`, fragmentShader: `uniform highp sampler2D tD; uniform vec2 nf, sz; uniform vec3 uE; uniform float uK; varying vec3 vC; varying vec2 vP; float vz(float d){ return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }
void main(){ ${disc ? 'if (length(vP) > .476) discard; ' : ''}float z = vz(gl_FragCoord.z), d = vz(texture2D(tD, gl_FragCoord.xy / sz).x); if (d < z - .06 - z * .004) discard; gl_FragColor = vec4(uE * vC * uK, 1.); }` });
    const add = (src, m, kind) => { const o = src.isInstancedMesh ? new T.InstancedMesh(src.geometry, m, src.count) : new T.Mesh(src.geometry, m); if (src.isInstancedMesh) o.instanceMatrix = src.instanceMatrix; o.frustumCulled = false; o.matrixAutoUpdate = false; src.updateWorldMatrix(true, false); o.matrix.copy(src.matrixWorld); E.add(o); L.push({ o, kind, mats: [].concat(m) }); };
    this.neons.forEach(([o, col]) => add(o, mat(col), 'neon')); add(this.fires, mat('#ffffff', true), 'fire');
    this.S.traverse((o) => { if (o.isMesh && o.material === this.glow) add(o, mat('#ffa040'), 'window'); });
    const moon = new T.Mesh(new T.PlaneGeometry(1, 1), mat('#ffffff', false, true)); moon.frustumCulled = false; E.add(moon); L.push({ o: moon, kind: 'disc', mats: [moon.material] }); this.moonGlow = moon;
    const tri = q.ao.S.children[0].geometry, vs = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', pass = (fs, u, blend) => { const m = new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, blending: blend ? T.AdditiveBlending : T.NoBlending, transparent: !!blend }), o = new T.Mesh(tri, m), S = new T.Scene(); o.frustumCulled = false; S.add(o); return { S, u }; };
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter }, src = new T.WebGLRenderTarget(4, 4, { ...o, samples: 4 }), lv = Array.from({ length: 6 }, () => new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }));
    const down = pass(`uniform highp sampler2D t; uniform vec2 h; varying vec2 vUv; vec3 g(float x, float y){ return texture2D(t, vUv + vec2(x, y) * h).rgb; }
void main(){ vec3 c = g(0., 0.) * .125 + (g(-1., -1.) + g(1., -1.) + g(-1., 1.) + g(1., 1.)) * .125; c += (g(-2., -2.) + g(2., -2.) + g(-2., 2.) + g(2., 2.)) * .03125 + (g(0., -2.) + g(0., 2.) + g(-2., 0.) + g(2., 0.)) * .0625; gl_FragColor = vec4(c, 1.); }`, { t: { value: null }, h: { value: new T.Vector2() } });
    const up = pass(`uniform highp sampler2D t; uniform vec2 h; uniform float w; varying vec2 vUv; vec3 g(float x, float y){ return texture2D(t, vUv + vec2(x, y) * h).rgb; }
void main(){ vec3 c = g(0., 0.) * 4. + (g(-1., 0.) + g(1., 0.) + g(0., -1.) + g(0., 1.)) * 2. + g(-1., -1.) + g(1., -1.) + g(-1., 1.) + g(1., 1.); gl_FragColor = vec4(c / 16. * w, 1.); }`, { t: { value: null }, h: { value: new T.Vector2() }, w: { value: 1 } }, true);
    this.bl = { E, U, src, lv, down, up }; q.mix.u.tB.value = lv[0].texture; this.bloomLight();
  }
  bloomLight() {
    if (!this.lit) return; const i = ['낮', '노을', '밤'].indexOf(this.state.time), K = { neon: [.5, 1, 1.5], fire: [1, 2.2, 4], window: [0, .3, .55], disc: [.1, .5, .6] };
    this.lit.forEach((l) => { const k = K[l.kind][i]; l.o.visible = k > 0; l.mats.forEach((m) => { m.uniforms.uK.value = k; }); });
    const d = this.moonGlow; d.material.uniforms.uE.value.set(this.TM[this.state.time].disc).convertSRGBToLinear(); d.position.copy(this.disc.position); d.scale.copy(this.disc.scale);
  }
  bloomDraw() {
    const R = this.R, q = this.sh, b = this.bl, bp = Math.min(2, window.devicePixelRatio || 1) / 2, w = Math.ceil(this.cv.clientWidth * bp), h = Math.ceil(this.cv.clientHeight * bp) || Math.ceil(q.h / 2); if (b.w !== w || b.h !== h) { b.w = w; b.h = h; b.src.setSize(w, h); b.U.sz.value.set(w, h); b.lv.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); }
    this.moonGlow.quaternion.copy(this.C.quaternion); const cc = this.cc = this.cc || new window.THREE.Color(), ca = R.getClearAlpha(); R.getClearColor(cc); R.setClearColor(0x000000, 1); R.setRenderTarget(b.src); R.clear(); R.render(b.E, this.C);
    let p = b.src; for (const t of b.lv) { b.down.u.t.value = p.texture; b.down.u.h.value.set(1 / p.width, 1 / p.height); R.setRenderTarget(t); R.render(b.down.S, q.cam); p = t; }
    const ac = R.autoClear, W = [.7, .55, .5, .5, .5]; R.autoClear = false; for (let i = b.lv.length - 1; i > 0; i--) { const f = b.lv[i]; b.up.u.t.value = f.texture; b.up.u.h.value.set(1 / f.width, 1 / f.height); b.up.u.w.value = W[i - 1]; R.setRenderTarget(b.lv[i - 1]); R.render(b.up.S, q.cam); } R.autoClear = ac; R.setClearColor(cc, ca);
  }
  // 움직이는 것(사람, 김, 불꽃, 물, 깃발)은 층 1에 따로 둔다
  stillSetup(T) {
    if (!this.sh || !this.R.capabilities.isWebGL2) return; const q = this.sh, off = new Set([this.kite, this.board, ...this.flags.map((x) => x.g)]);
    [...this.court, ...this.steam, ...this.noCover.filter((o) => !off.has(o)), ...this.flags.map((x) => x.g)].forEach((o) => o.traverse((x) => x.layers.set(1))); this.S.traverse((o) => { if (o.isLight) o.layers.enable(1); });
    q.keep = new T.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    const m = new T.ShaderMaterial({ uniforms: { t: { value: q.keep.texture }, d: { value: q.rt.depthTexture } }, depthFunc: T.AlwaysDepth, toneMapped: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform highp sampler2D t, d; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); gl_FragDepthEXT = min(1., texture2D(d, vUv).x + 1e-6); }' });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const o = new T.Mesh(g, m); o.frustumCulled = false; q.blit = new T.Scene(); q.blit.add(o);
  }
  render() {
    const R = this.R, q = this.sh, S = this.S, C = this.C; if (!q || !q.keep) { this.renderAll(null); return; }
    const v = R.getDrawingBufferSize(new window.THREE.Vector2()), key = [this.stamp, this.was, v.x, v.y].join();
    if (this.kept !== key) { this.kept = key; q.keep.setSize(v.x, v.y); C.layers.set(0); this.renderAll(q.keep); C.layers.enable(1); this.builds = (this.builds || 0) + 1; }
    const ac = R.autoClear, bg = S.background; R.setRenderTarget(null); R.render(q.blit, q.cam); R.autoClear = false; S.background = null; C.layers.set(1); R.render(S, C); C.layers.enable(0); S.background = bg; R.autoClear = ac;
  }
  renderAll(out) {
    const R = this.R, q = this.sh, hi = !!q, glow = hi && this.state.bloom && this.neons && this.fires, on = hi && (this.state.ao || glow); if (glow && !this.bl) this.bloomSetup(window.THREE);
    if (this.halos) { const k = glow ? .3 : 1; this.halos.forEach((o) => { o.material.opacity = (o.userData.a || 0) * k; }); } if (!on) { R.setRenderTarget(out); R.render(this.S, this.C); return; }
    const v = q.v = q.v || new window.THREE.Vector2(); R.getDrawingBufferSize(v); if (q.w !== v.x || q.h !== v.y) { q.w = v.x; q.h = v.y; q.rt.setSize(v.x, v.y); const a = Math.ceil(v.x / 2), b = Math.ceil(v.y / 2); q.half.setSize(a, b); q.px.value.set(1 / v.x, 1 / v.y); q.hp.value.set(1 / a, 1 / b); }
    const t = Math.tan(this.C.fov * Math.PI / 360); q.ao.u.proj.value.set(t * this.C.aspect, t); q.nf.value.set(this.C.near, this.C.far);
    R.setRenderTarget(q.rt); R.render(this.S, this.C); const au = R.shadowMap.autoUpdate; if (this.state.ao) { R.setRenderTarget(q.half); R.render(q.ao.S, q.cam); } if (glow) this.bloomDraw(); q.mix.u.kA.value = this.state.ao ? 1 : 0; q.mix.u.kB.value = glow ? .34 : 0; R.setRenderTarget(out); R.render(q.mix.S, q.cam); R.setRenderTarget(null); R.shadowMap.autoUpdate = au;
  }
  // 개울 길과 흐름 지도: 바위와 물가가 물길을 휘게 하는 방향을 그림(RG)에, 거품을 B에 담는다
  stream(T) {
    const V = (x, z) => new T.Vector3(x, 0, z), C = new T.CatmullRomCurve3([V(-104, -96), V(-82, -66), V(-74, -22), V(-73, 14), V(-60, 47), V(-30, 57), V(0, 56), V(34, 58), V(66, 51), V(102, 66)]), n = 260, P = C.getSpacedPoints(n), L = C.getLength(), D = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z); return [(b.x - a.x) / l, (b.z - a.z) / l]; });
    let q = 5; const rd = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }, wide = (s) => 3.1 + .55 * Math.sin(s * .11) + .3 * Math.sin(s * .31 + 1), at = (s, m) => { const f = Math.max(0, Math.min(n - .001, s / L * n)), i = Math.floor(f), k = f - i, a = P[i], b = P[i + 1], d = D[i], e = D[i + 1], dx = d[0] + (e[0] - d[0]) * k, dz = d[1] + (e[1] - d[1]) * k; return [a.x + (b.x - a.x) * k - dz * m, a.z + (b.z - a.z) * k + dx * m, dx, dz]; };
    const mid = C.getUtoTmapping ? L * .56 : L * .56, rocks = []; let bridge = 0, best = 1e9; for (let s = 0; s < L; s += .5) { const a = at(s, 0); if (Math.abs(a[0]) < best && a[1] > 40) { best = Math.abs(a[0]); bridge = s; } }
    for (let i = 0, t = 0; i < 64 && t < 900; t++) { const s = 6 + rd() * (L - 12), R = .32 + Math.pow(rd(), 2) * .75, m = (rd() * 2 - 1) * (wide(s) - .5); if (Math.abs(s - bridge) < 5 || rocks.some((k) => Math.hypot(k[0] - s, k[1] - m) < k[2] + R + 1.3)) continue; rocks.push([s, m, R]); i++; }
    const W = 1024, H = 64, data = new Uint8Array(W * H * 4), F = new Float32Array(W * H * 2);
    for (let x = 0; x < W; x++) { const s = (x + .5) / W * L, w = wide(s), near = rocks.filter((k) => Math.abs(k[0] - s) < 9), i = Math.min(n - 1, Math.floor(s / L * n)), bend = D[Math.min(n, i + 3)][0] * D[Math.max(0, i - 3)][1] - D[Math.min(n, i + 3)][1] * D[Math.max(0, i - 3)][0];
      for (let y = 0; y < H; y++) { const m = ((y + .5) / H * 2 - 1) * w, e = 1 - (m / w) * (m / w), U0 = (.35 + .75 * e) * (1 + bend * m * .35); let u = U0, v = 0, foam = Math.pow(1 - e, 6) * .55;
        for (const [a, b, R] of near) { const dx = s - a, dy = m - b, d2 = dx * dx + dy * dy, R2 = R * R * 1.25; if (d2 < R2 * .8) { u = v = 0; foam = Math.max(foam, .5); continue; } const c = U0 * R2 / (d2 * d2); u -= c * (dx * dx - dy * dy); v -= c * 2 * dx * dy; const d = Math.sqrt(d2); if (dx > 0) { const k = Math.exp(-dy * dy / (R * R * 1.1)) * Math.exp(-dx / (4.5 * R)); u *= 1 - .65 * k; v += Math.sin(dx * 3 / R) * k * .28; foam = Math.max(foam, k * .95); } foam = Math.max(foam, Math.exp(-Math.pow((d - R * 1.2) / (R * .28), 2)) * (dx < R * .4 ? .85 : .5)); }
        v *= Math.min(1, e * 2.2); u = Math.max(-.4, u); const o = (y * W + x) * 4, g = (y * W + x) * 2; F[g] = u; F[g + 1] = v; data[o] = Math.max(0, Math.min(255, 127.5 + u * 63.75)); data[o + 1] = Math.max(0, Math.min(255, 127.5 + v * 63.75)); data[o + 2] = Math.min(1, foam) * 255; data[o + 3] = 255; } }
    const map = new T.DataTexture(data, W, H); map.minFilter = map.magFilter = T.LinearFilter; map.needsUpdate = true;
    // 물결 무늬: RG 기울기, B 거품 알갱이, A 바닥 자갈
    const N = 256, wd = new Uint8Array(N * N * 4), h = new Float32Array(N * N), G = Array.from({ length: 4096 }, rd), n2 = (x, y, p, k) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), g = (i, j) => G[(((i % p + p) % p) * 73 + ((j % p + p) % p) * 1511 + k * 97) & 4095]; const A = g(X, Y), B = g(X, Y + 1); return (A + (g(X + 1, Y) - A) * u) * (1 - v) + (B + (g(X + 1, Y + 1) - B) * u) * v; }, cells = 18, pts = Array.from({ length: cells * cells }, () => [rd(), rd(), rd()]);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N; let a = 0, am = .5; for (let k = 0, f = 6; k < 4; k++, f *= 2, am *= .5) a += am * (1 - Math.abs(n2(u * f, v * f, f, k) * 2 - 1)); h[y * N + x] = a; let d1 = 9, d2 = 9, c = 0; const cx = u * cells, cy = v * cells, ix = Math.floor(cx), iy = Math.floor(cy); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = pts[((iy + j + cells) % cells) * cells + (ix + i + cells) % cells], d = Math.hypot(ix + i + p[0] - cx, iy + j + p[1] - cy); if (d < d1) { d2 = d1; d1 = d; c = p[2]; } else if (d < d2) d2 = d; } const o = (y * N + x) * 4; wd[o + 2] = Math.min(255, (n2(u * 40, v * 40, 40, 9) * .55 + n2(u * 90, v * 90, 90, 11) * .45) * 255); wd[o + 3] = Math.min(1, (d2 - d1) * 2.4) * (.45 + c * .55) * 255; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4; wd[o] = Math.max(0, Math.min(255, 127.5 + (h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * 1100)); wd[o + 1] = Math.max(0, Math.min(255, 127.5 + (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 1100)); }
    const wave = new T.DataTexture(wd, N, N); wave.wrapS = wave.wrapT = T.RepeatWrapping; wave.magFilter = T.LinearFilter; wave.minFilter = T.LinearMipmapLinearFilter; wave.generateMipmaps = true; wave.anisotropy = 4; wave.needsUpdate = true;
    const speed = (s, m) => { const x = Math.max(0, Math.min(W - 1, Math.floor(s / L * W))), y = Math.max(0, Math.min(H - 1, Math.floor((m / wide(s) + 1) / 2 * H))), g = (y * W + x) * 2; return [F[g], F[g + 1]]; };
    const dist = (x, z) => { let d = 1e9; for (let i = 0; i <= n; i += 2) d = Math.min(d, Math.hypot(P[i].x - x, P[i].z - z)); return d; };
    return { L, at, wide, rocks, map, wave, speed, dist, bridge };
  }
  waterMaterial(T, k) {
    const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .07, metalness: 0, transparent: true }), U = this.waterU = { tFlow: { value: k.map }, tWave: { value: k.wave }, uSnow: this.pbrU.uSnow, uT: { value: 0 }, uShow: { value: 0 } }; m.customProgramCacheKey = () => 'water';
    m.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, U); h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aS; attribute vec2 aD; varying vec4 vS; varying vec2 vD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = aS; vD = aD;');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D tFlow, tWave; uniform float uT, uShow, uSnow; varying vec4 vS; varying vec2 vD; vec2 wN; float wF;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
vec4 fm = texture2D(tFlow, vS.xy); vec2 fl = (fm.xy * 2. - 1.) * 2.; float sp = length(fl), ed = abs(vS.y * 2. - 1.);
float c0 = uT * .42, p0 = fract(c0), p1 = fract(c0 + .5), k0 = floor(c0), k1 = floor(c0 + .5), wt = abs(1. - 2. * p0); // 두 장을 번갈아 섞어 끊김을 숨긴다
vec2 q = vS.zw, a0 = q - fl * (p0 - .5) * 2.3, a1 = q - fl * (p1 - .5) * 2.3, j0 = vec2(k0 * .37, k0 * .61), j1 = vec2(k1 * .37 + .5, k1 * .61 + .25);
vec4 s0 = texture2D(tWave, a0 * .21 + j0), s1 = texture2D(tWave, a1 * .21 + j1), t0 = texture2D(tWave, a0 * .55 + j0.yx), t1 = texture2D(tWave, a1 * .55 + j1.yx), S = mix(s0, s1, wt), Q = mix(t0, t1, wt);
wN = ((S.xy - .5) * 1.1 + (Q.xy - .5) * .8) * (.22 + sp * .42);
float bed = texture2D(tWave, q * .16 + wN * .06).a, deep = 1. - ed * ed; vec3 low = mix(vec3(.2, .17, .11), vec3(.42, .37, .27), bed), wa = mix(low, vec3(.022, .1, .098), smoothstep(.12, .85, deep) * .86);
float lace = smoothstep(.42, .72, S.z * .5 + Q.z * .5 + fm.z * .34 - .1); wF = clamp(smoothstep(.16, .85, fm.z) * lace * 1.25, 0., 1.);
float icN = texture2D(tWave, q * .11).b, ic = uSnow * smoothstep(.52, .66, ed + (icN - .5) * .5 - sp * .06), cr = texture2D(tWave, q * .07 + .3).a;
diffuseColor.rgb = mix(wa, vec3(.86, .9, .88), wF); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.62, .74, .8), vec3(.84, .88, .93), smoothstep(.1, .5, cr)), ic); wN *= 1. - ic; wF = max(wF * (1. - ic), ic * .45); diffuseColor.a = smoothstep(0., .035, vS.x) * smoothstep(1., .965, vS.x);
if (uShow > .5) { float hu = atan(fl.y, fl.x) / 6.28318 + .55; vec3 rb = clamp(abs(fract(hu + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); vec2 ce = floor(q * 1.25) / 1.25 + .4, lo = (q - ce) * 1.25; vec4 cf = texture2D(tFlow, vec2(vS.x + (ce.x - q.x) / ${k.L.toFixed(2)}, vS.y + (ce.y - q.y) / (q.y / max(1e-3, abs(vS.y - .5)) * sign(vS.y - .5) + 1e-4))); vec2 di = normalize((cf.xy * 2. - 1.) + 1e-4); float al = dot(lo, di), ac = abs(dot(lo, vec2(-di.y, di.x))); float ar = step(ac, .045) * step(abs(al), .32) + step(ac, (.36 - al) * .7) * step(.12, al) * step(al, .36); diffuseColor.rgb = mix(rb * (.12 + .5 * min(1., sp)), vec3(1.), clamp(ar, 0., 1.)); wN *= 0.; wF = 1.; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(.07, .85, wF);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec3 wT = vec3(vD.x, 0., vD.y), wB = vec3(-vD.y, 0., vD.x); normal = normalize((viewMatrix * vec4(normalize(vec3(0., 1., 0.) - (wT * wN.x + wB * wN.y)), 0.)).xyz); }');
    }; return m;
  }
  // 눈: 위에서 내려다본 높이 지도로 처마 밑처럼 가린 곳을 찾는다
  coverMap(T) {
    const R = this.R, S = this.S, cam = new T.OrthographicCamera(-125, 125, 125, -125, 1, 62); cam.position.set(0, 60, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
    const rt = this.coverRT || (this.coverRT = new T.WebGLRenderTarget(2048, 2048, { minFilter: T.NearestFilter, magFilter: T.NearestFilter })), off = [], hide = (o) => { if (o && o.visible) { o.visible = false; off.push(o); } };
    this.court.forEach(hide); (this.noCover || []).forEach(hide); S.children.forEach((o) => { if (o.isSprite || o.isPoints) hide(o); }); const show = this.tiles.map((o) => o.visible), rb = this.ribs.visible; this.tiles.forEach((o) => { o.visible = true; }); this.ribs.visible = false; this.halos.forEach(hide);
    const bg = S.background, cc = new T.Color(), ca = R.getClearAlpha(); R.getClearColor(cc); S.background = null; S.overrideMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); R.setClearColor(0xffffff, 1); R.setRenderTarget(rt); R.clear(); R.render(S, cam); R.setRenderTarget(null); R.setClearColor(cc, ca); S.overrideMaterial.dispose(); S.overrideMaterial = null; S.background = bg; off.forEach((o) => { o.visible = true; }); this.tiles.forEach((o, i) => { o.visible = show[i]; }); this.ribs.visible = rb;
    this.pbrU.tCover.value = rt.texture; this.coverOk = true;
  }
  snowSetup(T) {
    // 사람이 다니고 불을 때는 자리
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), k = 512 / 130, X = (v) => (v + 65) * k; g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); const dot = (x, z, r, a) => { const q = g.createRadialGradient(X(x), X(z), 0, X(x), X(z), r * k); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(.55, `rgba(255,255,255,${a * .8})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(X(x) - r * k, X(z) - r * k, 2 * r * k, 2 * r * k); };
    const W = this.way; for (let i = 1; i < W.length; i++) { const a = W[i - 1], b = W[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / .5); for (let j = 0; j <= n; j++) dot(a[0] + (b[0] - a[0]) * j / n, a[2] + (b[2] - a[2]) * j / n, 1.15, .5); } this.spots.forEach((q) => dot(q[0], q[1], q[2], .95)); const tr = new T.CanvasTexture(c); tr.generateMipmaps = false; tr.minFilter = T.LinearFilter; this.pbrU.tTread.value = tr;
    // 내리는 눈: 카메라 둘레 상자 안에서 끝없이 돈다
    const N = 14000, p = new Float32Array(N * 3), a = new Float32Array(N * 2); for (let i = 0; i < N; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); a[i * 2] = Math.random(); a[i * 2 + 1] = Math.random(); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(p, 3)); G.setAttribute('aR', new T.BufferAttribute(a, 2)); this.flakeU = { uT: { value: 0 }, uBox: { value: 40 }, uC: { value: new T.Vector3() }, uH: { value: 800 }, uA: { value: 0 }, uTint: { value: new T.Color(1, 1, 1) }, tCover: this.pbrU.tCover };
    const m = new T.ShaderMaterial({ uniforms: this.flakeU, transparent: true, depthWrite: false, toneMapped: false, vertexShader: `#include <packing>
attribute vec2 aR; uniform float uT, uBox, uH, uA; uniform vec3 uC; uniform highp sampler2D tCover; varying float vA;
void main(){ vec3 b = position * uBox, w = vec3(.9 + aR.x * .5, -(1.5 + aR.y * 1.3), .35) * uT; w.x += sin(uT * (.7 + aR.x) + aR.y * 40.) * .5; w.z += cos(uT * (.6 + aR.y) + aR.x * 40.) * .5; vec3 q = mod(b + w - uC, uBox) - uBox * .5 + uC;
  vec2 c = q.xz / 250. + .5; c.y = 1. - c.y; float h = 59. - 61. * unpackRGBAToDepth(texture2D(tCover, c)); vA = uA * step(h - .1, q.y) * step(aR.x, uA); vec4 v = viewMatrix * vec4(q, 1.); float d = -v.z; vA *= smoothstep(uBox * .5, uBox * .32, length(q - uC)) * smoothstep(uBox * .004, uBox * .03, d); gl_PointSize = clamp((.024 + .034 * aR.y) * (1. + uBox * .03) * uH / max(d, .1), uH * .0032, 28.); gl_Position = projectionMatrix * v; }`, fragmentShader: `uniform vec3 uTint; varying float vA; void main(){ vec2 p = gl_PointCoord - .5; float a = smoothstep(.5, .12, length(p)) * vA; if (a < .01) discard; gl_FragColor = vec4(uTint, a * .9); }` });
    const o = new T.Points(G, m); o.frustumCulled = false; o.visible = false; o.renderOrder = 5; this.S.add(o); this.flakes = o;
  }
  setSnow(on, now) {
    const T = window.THREE; if (!this.R) return; if (!this.flakes) this.snowSetup(T); if (!this.coverOk) this.coverMap(T); this.flakes.visible = false;
    const from = this.pbrU.uSnow.value, to = on ? 1 : 0, t0 = performance.now(), id = this.snowId = (this.snowId || 0) + 1, calm = now || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => { if (id !== this.snowId || this.dead) return; const q = calm ? 1 : Math.min(1, (performance.now() - t0) / (on ? 7000 : 3500)), v = from + (to - from) * q; this.pbrU.uSnow.value = v; this.flakeU.uA.value = Math.min(1, v * 2.2); this.weather(v); if (q >= 1 && !on) this.flakes.visible = false; this.paint(); if (q < 1) requestAnimationFrame(step); }; step();
  }
  weather(v) { const m = this.TM[this.state.time]; this.sun.intensity = m.si * (1 - .34 * v); this.hemi.intensity = m.hi * .62 * (1 - .12 * v); this.S.fog.near = 230 - 90 * v; this.S.fog.far = 980 - 360 * v; if (this.flakeU) this.flakeU.uTint.value.set(this.state.time === '밤' ? '#aebfd6' : this.state.time === '노을' ? '#fff0e2' : '#ffffff'); }
  // 하늘빛 반사: 놋쇠, 옻칠, 장독이 주변을 비추게 한다
  sky(m) {
    const kept = this.skies = this.skies || new Map(); if (kept.has(m)) { this.S.environment = kept.get(m).texture; return; }
    const T = window.THREE, c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, m.sky); q.addColorStop(.46, m.fog); q.addColorStop(.52, m.fog); q.addColorStop(.56, m.gnd); q.addColorStop(1, m.gnd); g.fillStyle = q; g.fillRect(0, 0, 512, 256);
    const d = new T.Vector3(...m.dir).normalize(), u = (Math.atan2(d.z, -d.x) / 6.28318 + 1) % 1 * 512, v = Math.acos(d.y) / 3.14159 * 256, h = g.createRadialGradient(u, v, 2, u, v, 46); h.addColorStop(0, m.glint); h.addColorStop(.25, m.glint); h.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = h; g.fillRect(0, 0, 512, 256);
    g.fillStyle = `rgba(0,0,0,${m.dim})`; g.fillRect(0, 0, 512, 256);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.mapping = T.EquirectangularReflectionMapping; const P = new T.PMREMGenerator(this.R), e = P.fromEquirectangular(t); kept.set(m, e); this.S.environment = e.texture; t.dispose(); P.dispose();
  }
  // 홍보물: 광고판, 깃발, 청사초롱, 연
  promo(T) {
    const S = this.S, col = (h) => new T.Color(h).convertSRGBToLinear();
    const flat = (h) => new T.MeshBasicMaterial({ color: col(h), toneMapped: false, fog: false, side: T.DoubleSide });
    const tints = this.tints = [], keep = (m, v) => { tints.push([m, m.color.clone(), v]); return m; };
    const sheet = (w, h, pw, ph) => { const c = document.createElement('canvas'); c.width = pw; c.height = ph; const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const m = keep(new T.MeshBasicMaterial({ map: t, toneMapped: false, fog: false, side: T.DoubleSide, transparent: true }), 1); return { c, g: c.getContext('2d'), t, o: new T.Mesh(new T.PlaneGeometry(w, h, 12, 4), m) }; };
    const box = (g, w, h, d, x, y, z, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
    const wood = keep(flat(0x5a3826), 0), tile = keep(flat(0x2c3338), 0), snow = keep(flat(0xeef2f6), 0), red = keep(flat(0xa32b20), 0);
    // 1. 광고판
    const bd = new T.Group(), face = sheet(16, 7, 1600, 700); face.o.position.z = .05; bd.add(face.o);
    this.balloons = [-1, 1].map((side) => {
      const c = sheet(4, 5.8, 400, 580), g = c.g;
      const one = (x, y, r, a, b) => { g.strokeStyle = '#4a3a30'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y + r * 1.2); g.quadraticCurveTo(x, 480, 200, 576); g.stroke(); const q = g.createRadialGradient(x - r * .35, y - r * .45, r * .08, x, y, r * 1.25); q.addColorStop(0, '#ffffff'); q.addColorStop(.22, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, r, r * 1.2, 0, 0, 7); g.fill(); g.fillStyle = b; g.beginPath(); g.moveTo(x, y + r * 1.15); g.lineTo(x - 13, y + r * 1.2 + 20); g.lineTo(x + 13, y + r * 1.2 + 20); g.closePath(); g.fill(); };
      one(108, 196, 92, '#ffd83a', '#c98a00'); one(294, 210, 92, '#3f9bff', '#12469c'); one(202, 122, 100, '#ff4a3d', '#9c120c'); c.t.needsUpdate = true;
      c.o.position.set(side * 6.7, 3.3 + 2.9, 0); bd.add(c.o); return c.o;
    });
    bd.traverse((o) => { if (o.isMesh) { o.renderOrder = 10; o.material.depthTest = false; o.material.depthWrite = false; o.frustumCulled = false; } });
    S.add(bd); this.board = bd; this.face = face;
    // 2. 깃발
    this.flags = ['된장', '청국장', '묵은지청국장'].map((word, i) => {
      const g = new T.Group(), f = sheet(2.1, 6, 210, 600), k = f.g, bg = ['#a32b20', '#1f4a5c', '#1f4a5c', '#a32b20'][i];
      k.fillStyle = '#e8c46a'; k.fillRect(0, 0, 210, 600); k.fillStyle = bg; k.fillRect(12, 12, 186, 576);
      f.word = () => { k.fillStyle = bg; k.fillRect(12, 12, 186, 576); k.fillStyle = '#fff6e0'; k.textAlign = 'center'; k.textBaseline = 'middle'; const n = word.length, step = 540 / n, size = Math.min(140, step * .86); k.font = `700 ${size}px 'Gowun Batang','Noto Serif KR',serif`; if (n > 4) { k.font = "700 90px 'Gowun Batang','Noto Serif KR',serif"; [word.slice(0, 3), word.slice(3)].forEach((w, c) => [...w].forEach((q, j) => k.fillText(q, 59 + c * 92, 150 + 150 * j))); } else [...word].forEach((q, j) => k.fillText(q, 105, 34 + step * (j + .5))); f.t.needsUpdate = true; };
      f.o.position.set(1.2, 4.6, 0); g.add(f.o); box(g, .22, 8.4, .22, 0, 4.2, 0, wood); box(g, 2.5, .16, .16, 1.15, 7.68, 0, wood); box(g, .5, .3, .5, 0, 8.5, 0, snow);
      S.add(g); return { g, f };
    });
    // 4. 방패연과 긴 띠
    const kite = new T.Group(), k0 = sheet(5, 6.4, 500, 640), q = k0.g; k0.word = () => { q.fillStyle = '#f7f0dd'; q.fillRect(0, 0, 500, 640); q.fillStyle = '#c4422c'; q.beginPath(); q.arc(250, 130, 78, 0, 7); q.fill(); q.fillStyle = '#1f4a5c'; q.fillRect(0, 500, 500, 140); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(250, 340, 70, 0, 7); q.fill(); q.globalCompositeOperation = 'source-over'; q.strokeStyle = '#5a3826'; q.lineWidth = 10; q.strokeRect(5, 5, 490, 630); q.beginPath(); q.moveTo(5, 5); q.lineTo(495, 635); q.moveTo(495, 5); q.lineTo(5, 635); q.stroke(); k0.t.needsUpdate = true; };
    kite.add(k0.o);
    const rb = sheet(19, 2.6, 1460, 200), p = rb.g; rb.word = () => { p.clearRect(0, 0, 1460, 200); p.fillStyle = '#a32b20'; p.beginPath(); p.moveTo(0, 0); p.lineTo(1460, 0); p.lineTo(1380, 100); p.lineTo(1460, 200); p.lineTo(0, 200); p.closePath(); p.fill(); p.fillStyle = '#fff6e0'; p.font = "700 118px 'Gowun Batang','Noto Serif KR',serif"; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillText('보리밥 전문점 수라일미', 700, 106); rb.t.needsUpdate = true; };
    const ribbon = new T.Mesh(new T.PlaneGeometry(19, 2.6, 40, 1), rb.o.material); ribbon.position.set(13, -1.2, 0); kite.add(ribbon);
    const line = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0, -3, 0), new T.Vector3(-5, -16, 8)]), new T.LineBasicMaterial({ color: 0x6b5a4a, fog: false })); kite.add(line);
    S.add(kite); this.kite = kite; this.ribbon = ribbon; this.ribbonBase = ribbon.geometry.attributes.position.array.slice();
    this.words = [...this.flags.map((x) => x.f), k0, rb];
    this.noCover = (this.noCover || []).concat(kite, bd, ...this.flags.map((x) => x.g));
    const redraw = () => { this.words.forEach((x) => x.word()); this.paintBoard(); };
    redraw(); if (document.fonts) { Promise.all([document.fonts.load("700 40px 'Gowun Batang'", '수라일미보리밥청국장된묵은지전문점')]).catch(() => {}).then(() => { if (!this.dead) { redraw(); this.paint(); } }); }
    this.layout();
  }
  // 쌀포대: 사진에서 편 앞면과 옆면을 입체 자루에 입혀 간판 아래 평상에 세운다
  sacks(T) {
    const S = this.S, tx = new T.Texture(), im = new Image(); tx.encoding = T.sRGBEncoding; tx.anisotropy = 8;
    const m = this.sackM = new T.MeshStandardMaterial({ map: tx, emissiveMap: tx, emissive: 0xffffff, emissiveIntensity: .2, roughness: .62, side: T.DoubleSide });
    const H = 4.5, W = 2.75, D = 1.15, NU = 12, NV = 28, pos = [], uv = [], ix = [];
    const deep = (v) => D * (v > .5 ? Math.sqrt(Math.max(0, 1 - Math.pow(2 * v - 1, 6))) : .72 + .28 * Math.sin(Math.PI * v)) + .05, wide = (v) => W * (.93 + .07 * Math.sin(Math.PI * v));
    // 앞, 오른쪽, 뒤, 왼쪽 네 면을 차례로 만든다
    for (let f = 0; f < 4; f++) { const b = pos.length / 3; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
      const u = i / NU, v = j / NV, w = wide(v) / 2, d = deep(v) / 2, r = Math.sin(Math.PI * v), puff = Math.pow(Math.sin(Math.PI * u), .7) * Math.pow(r, .6), wr = .022 * Math.sin(u * 9 + v * 23 + f) * puff;
      const p = f % 2 ? [w + .1 * puff + wr, d - 2 * d * u] : [-w + 2 * w * u, d + .2 * puff + wr], s = f < 2 ? 1 : -1;
      pos.push(p[0] * s, v * H, p[1] * s); uv.push(f % 2 ? .7525 + u * .245 : .001 + u * .7475, .002 + v * .996); }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = b + j * (NU + 1) + i, c = a + NU + 1; ix.push(a, a + 1, c, a + 1, c + 1, c); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const G = new T.Group(), wood = this.skin(new T.MeshStandardMaterial({ color: new T.Color(0x6b4a30).convertSRGBToLinear(), roughness: .85 }), 11);
    const bx = (w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), wood); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; G.add(o); };
    for (let i = 0; i < 5; i++) bx(6.9, .12, .42, 0, .5, -.98 + i * .49); for (const x of [-2.9, 0, 2.9]) { bx(.28, .2, 2.3, x, .34, 0); bx(.28, .3, .28, x, .12, .9); bx(.28, .3, .28, x, .12, -.9); }
    for (const [x, z, ry, s] of [[-1.65, .05, .1, 1], [1.6, 0, -.3, .98]]) { const o = new T.Mesh(g, m); o.position.set(x, .56, z); o.rotation.set(-.05, ry, 0); o.scale.setScalar(s); o.castShadow = o.receiveShadow = true; G.add(o); }
    G.position.set(-7.2, 0, 64.5); G.visible = false; S.add(G); this.sackG = G;
    im.onload = () => { if (this.dead) return; tx.image = im; tx.needsUpdate = true; G.visible = true; this.R.shadowMap.needsUpdate = true; this.coverOk = false; if (this.flakes && this.state.snow) this.coverMap(T); this.paint(); };
    im.src = 'sack.jpg';
  }
  paintBoard() {
    const f = this.face; if (!f) return; const g = f.g;
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 1600, 700); g.fillStyle = '#c8170f'; g.fillRect(22, 22, 1556, 656);
    const line = (t, y, size, c) => { g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; let n = size; do { g.font = `700 ${n}px 'Gowun Batang','Noto Serif KR',serif`; n -= 4; } while (g.measureText(t).width > 1490); g.fillText(t, 800, y); };
    line('수라일미 보리밥 · 솥밥', 106, 104, '#ffffff'); line('꽝 없는 행운 룰렛', 278, 190, '#ffe81a'); line('2인 식사권에 도전!', 448, 128, '#ffffff');
    g.fillStyle = '#ffe81a'; g.beginPath(); g.roundRect ? g.roundRect(290, 540, 1020, 122, 61) : g.rect(290, 540, 1020, 122); g.fill(); line('눌러서 룰렛 돌리기 ▶', 603, 86, '#8a0d07');
    f.t.needsUpdate = true;
  }
  promoLight(i) {
    if (!this.tints) return; const day = [[1, 1, 1], [1, .86, .74], [.45, .56, .78]][i], lit = [[1, 1, 1], [1, 1, 1], [1, 1, 1]][i];
    this.tints.forEach(([m, base, shine]) => { const k = shine ? lit : day; m.color.setRGB(base.r * Math.pow(k[0], 2.2), base.g * Math.pow(k[1], 2.2), base.b * Math.pow(k[2], 2.2)); });
    if (this.sackM) this.sackM.emissiveIntensity = [.1, .16, .34][i];
    this.paintBoard(); this.twinkle(this.clock || 0);
  }
  // 전구가 차례로 돌아가며 반짝인다
  twinkle(t) {
    if (!this.bulbs) return; const s = Math.floor(t * 6); this.bulbs.forEach((b, i) => { const on = (i + s) % 3 !== 0; b.m.color.setRGB(1, on ? .78 : .22, on ? .25 : .02); b.g.opacity = (on ? .95 : .15) * this.glowK; });
  }
  pin() {
    if (!this.board) return; const tall = this.C.aspect < .9, far = this.cam.r >= 60, parts = [this.board, this.signG, ...this.flags.map((q) => q.g)];
    this.kite.visible = this.board.visible = false; parts.slice(1).forEach((o) => { if (o) o.visible = true; });
    this.flags.forEach((q) => q.g.quaternion.identity()); if (this.signG) this.signG.rotation.set(.05, 0, 0);
    if (far) {
      const T = window.THREE, C = this.C; C.updateMatrixWorld(); const D = 12, H = 2 * D * Math.tan(C.fov * Math.PI / 360), W = H * C.aspect, e = C.matrixWorld.elements;
      const R = new T.Vector3(e[0], e[1], e[2]), U = new T.Vector3(e[4], e[5], e[6]), F = new T.Vector3(-e[8], -e[9], -e[10]);
      // sx, sy: 화면에서의 가운데 자리(0~1), wide: 화면 폭에서 차지하는 비율, tallest: 화면 높이에서의 한도
      const put = (o, sx, sy, wide, tallest, ow, oh, cx, cy) => { if (!o) return; const s = Math.min(wide * W / ow, tallest * H / oh); o.quaternion.copy(C.quaternion); o.scale.setScalar(s); o.position.copy(C.position).addScaledVector(F, D).addScaledVector(R, (sx - .5) * W - cx * s).addScaledVector(U, (.5 - sy) * H - cy * s); };
    }
    const sg = this.signG; if (sg) { sg.updateMatrixWorld(true); if (this.lit) this.neons.forEach(([o], i) => { this.lit[i].o.matrix.copy(o.matrixWorld); this.lit[i].o.visible = sg.visible; this.lit[i].o.matrixWorldNeedsUpdate = true; }); }
  }
  // 화면 모양에 맞춰 자리를 잡는다: 세로 화면은 앞 눈밭을 크게 쓴다
  layout() {
    if (!this.board) return; const tall = this.C.aspect < .9, camZ = 2 + 95 * Math.pow(Math.max(1, 1.35 / this.C.aspect * .3057 / Math.tan(this.C.fov * Math.PI / 360)), .8);
    const at = (o, x, y, z, s) => { o.position.set(x, y, z); o.scale.setScalar(s); };
    const sg = this.signG; if (sg) { sg.position.set(-17.3, 8.9, 38.2); sg.scale.setScalar(tall ? 1.5 : 1.6); this.signLamp.position.set(sg.position.x + 1.6, sg.position.y, sg.position.z + 1.6); }
    this.flags.forEach((q, i) => at(q.g, [3.8, 6.9, 10][i], 0, 65, .66));
    // 세로 화면은 장면을 조금 내려 위아래 가운데에 놓는다
    const vw = this.cv.clientWidth, vh = this.cv.clientHeight; if (tall && vw && vh) this.C.setViewOffset(vw, vh, -.06 * vw, -.1 * vh, vw, vh); else if (vw && vh && this.C.aspect < 1.25) this.C.setViewOffset(vw, vh, -.035 * vw, 0, vw, vh); else this.C.clearViewOffset(); this.C.updateProjectionMatrix();
    this.kiteHome = tall ? [-2, 45, 14, 1.2] : [17, 27, 12, .95]; this.kite.scale.setScalar(this.kiteHome[3]);
    { // 처음 화면에서 보이는 자리를 기준으로 산 위(z = -420)에 세워 둔다
      const t = Math.tan(this.C.fov * Math.PI / 360), m = Math.pow(Math.max(1, 1.35 / this.C.aspect * .3057 / t), tall ? .55 : .8), D = 2 + 95 * m + 420, H = 2 * D * t, W = H * this.C.aspect;
      const sx = tall ? .44 : this.C.aspect < 1.25 ? .745 : .785, sy = tall ? .095 : .22, s = Math.min((tall ? .74 : .4) * W / 17.6, .42 * H / 12.6);
      this.board.quaternion.identity(); this.board.scale.setScalar(s); this.board.position.set((sx - .5) * W, 9 + (.5 - sy) * H - 2.8 * s, -420);
    }
    this.coverOk = false; if (this.flakes && this.state.snow) this.coverMap(window.THREE);
  }
  sway(t) {
    this.twinkle(t); if (!this.kite) return; const h = this.kiteHome;
    this.kite.position.set(h[0] + Math.sin(t * .35) * 2, h[1] + Math.sin(t * .8) * .8, h[2]); this.kite.rotation.z = Math.sin(t * .6) * .07;
    const a = this.ribbon.geometry.attributes.position, b = this.ribbonBase; for (let i = 0; i < a.count; i++) { const u = (b[i * 3] + 9.5) / 19; a.setY(i, b[i * 3 + 1] + Math.sin(u * 7 - t * 2.6) * .55 * u); a.setZ(i, Math.cos(u * 7 - t * 2.6) * .7 * u); } a.needsUpdate = true;
    this.flags.forEach((q, i) => { q.f.o.rotation.y = Math.sin(t * 1.7 + i * 1.3) * .16; });
  }
  // 광고판 위에 보이지 않는 링크를 겹쳐 둔다
  place() {
    const a = this.link, b = this.board; if (!a || !b) return; const T = window.THREE, w = this.cv.clientWidth, h = this.cv.clientHeight; this.C.updateMatrixWorld(); b.updateMatrixWorld();
    const P = [[-8.6, -4], [8.6, -4], [-8.6, 9.2], [8.6, 9.2]].map(([x, y]) => new T.Vector3(x, y, .2).applyMatrix4(b.matrixWorld).project(this.C));
    const cl = (v, m) => Math.max(0, Math.min(m, v)), xs = P.map((p) => cl((p.x + 1) / 2 * w, w)), ys = P.map((p) => cl((1 - p.y) / 2 * h, h)), l = Math.min(...xs), top = Math.min(...ys), W = Math.max(...xs) - l, H = Math.max(...ys) - top;
    const front = b.visible && P.every((p) => p.z < 1) && W > 4 && H > 4 && Math.max(...P.map((p) => p.x)) - Math.min(...P.map((p) => p.x)) < 2.4;
    Object.assign(a.style, { display: front ? 'block' : 'none', left: l + 'px', top: top + 'px', width: W + 'px', height: H + 'px' });
  }
  // 가게 간판: 사진에서 딴 글씨 윤곽을 입체 네온으로 세운다
  neon(T, x, y, z) {
    const D = { ye: 'M1.498 -1.148C1.458 -1.140 1.423 -1.109 1.423 -1.081C1.423 -1.064 1.423 -1.064 1.415 -1.064C1.406 -1.064 1.404 -1.062 1.400 -1.044C1.394 -1.024 1.396 -0.927 1.403 -0.900C1.404 -0.893 1.408 -0.877 1.410 -0.864C1.412 -0.848 1.415 -0.836 1.418 -0.827C1.420 -0.820 1.425 -0.803 1.428 -0.791C1.432 -0.778 1.438 -0.758 1.441 -0.747C1.445 -0.736 1.449 -0.723 1.450 -0.718C1.451 -0.713 1.456 -0.698 1.460 -0.685C1.464 -0.672 1.472 -0.649 1.476 -0.634C1.500 -0.561 1.521 -0.504 1.533 -0.482C1.537 -0.476 1.542 -0.466 1.545 -0.460C1.548 -0.454 1.556 -0.440 1.562 -0.429C1.599 -0.365 1.603 -0.353 1.605 -0.291C1.607 -0.202 1.603 -0.135 1.592 -0.098C1.590 -0.092 1.586 -0.076 1.582 -0.062C1.579 -0.049 1.574 -0.031 1.571 -0.022C1.568 -0.013 1.565 0.001 1.563 0.008C1.561 0.015 1.558 0.025 1.557 0.030C1.553 0.040 1.550 0.052 1.541 0.089C1.530 0.136 1.528 0.150 1.524 0.181C1.523 0.189 1.522 0.199 1.521 0.203C1.520 0.208 1.519 0.217 1.518 0.224C1.517 0.231 1.516 0.243 1.515 0.250C1.510 0.283 1.510 0.323 1.515 0.339C1.520 0.357 1.521 0.365 1.522 0.377C1.524 0.417 1.534 0.447 1.549 0.456C1.563 0.464 1.599 0.459 1.626 0.446C1.650 0.434 1.654 0.431 1.670 0.416C1.706 0.381 1.708 0.372 1.692 0.337C1.689 0.330 1.685 0.321 1.683 0.316C1.682 0.312 1.678 0.303 1.675 0.296C1.657 0.254 1.646 0.223 1.636 0.187C1.630 0.165 1.629 0.102 1.633 0.067C1.635 0.057 1.636 0.045 1.636 0.041C1.637 0.036 1.638 0.027 1.638 0.019C1.644 -0.033 1.646 -0.053 1.647 -0.065C1.648 -0.073 1.649 -0.086 1.650 -0.095C1.652 -0.118 1.651 -0.195 1.649 -0.220C1.648 -0.231 1.647 -0.248 1.646 -0.257C1.645 -0.281 1.640 -0.318 1.637 -0.335C1.636 -0.343 1.634 -0.355 1.633 -0.363C1.632 -0.370 1.631 -0.380 1.630 -0.383C1.629 -0.387 1.628 -0.395 1.627 -0.401C1.624 -0.427 1.611 -0.489 1.598 -0.537C1.595 -0.547 1.592 -0.562 1.590 -0.568C1.589 -0.575 1.586 -0.585 1.584 -0.591C1.583 -0.596 1.580 -0.607 1.577 -0.615C1.575 -0.623 1.572 -0.636 1.570 -0.644C1.561 -0.677 1.559 -0.682 1.557 -0.694C1.556 -0.702 1.553 -0.715 1.551 -0.724C1.544 -0.760 1.540 -0.792 1.538 -0.827C1.537 -0.842 1.536 -0.856 1.535 -0.860C1.532 -0.882 1.529 -0.932 1.528 -1.017C1.528 -1.074 1.527 -1.072 1.537 -1.088C1.558 -1.126 1.539 -1.156 1.498 -1.148ZM2.549 -1.095C2.549 -1.094 2.542 -1.094 2.534 -1.093C2.507 -1.091 2.498 -1.088 2.476 -1.074C2.448 -1.057 2.445 -1.052 2.445 -1.021C2.445 -0.957 2.489 -0.899 2.594 -0.825C2.601 -0.821 2.610 -0.814 2.614 -0.810C2.631 -0.795 2.648 -0.781 2.660 -0.774C2.667 -0.769 2.682 -0.759 2.693 -0.750C2.705 -0.741 2.720 -0.730 2.728 -0.725C2.833 -0.653 2.838 -0.617 2.747 -0.581C2.686 -0.556 2.681 -0.552 2.672 -0.520C2.663 -0.487 2.668 -0.472 2.701 -0.421C2.758 -0.335 2.772 -0.311 2.777 -0.290C2.784 -0.257 2.764 -0.255 2.696 -0.282C2.634 -0.307 2.619 -0.320 2.592 -0.370C2.558 -0.436 2.510 -0.446 2.456 -0.397C2.420 -0.365 2.418 -0.360 2.428 -0.335C2.431 -0.329 2.436 -0.316 2.440 -0.306C2.452 -0.276 2.456 -0.269 2.473 -0.249C2.487 -0.232 2.497 -0.228 2.545 -0.224C2.566 -0.222 2.570 -0.221 2.596 -0.214C2.614 -0.210 2.627 -0.205 2.652 -0.195C2.659 -0.193 2.669 -0.189 2.674 -0.187C2.680 -0.185 2.691 -0.180 2.700 -0.176C2.746 -0.157 2.792 -0.148 2.826 -0.152C2.850 -0.154 2.871 -0.161 2.881 -0.168C2.885 -0.171 2.893 -0.176 2.898 -0.180C2.919 -0.194 2.937 -0.233 2.937 -0.261C2.938 -0.286 2.914 -0.326 2.871 -0.376C2.865 -0.382 2.857 -0.391 2.853 -0.397C2.849 -0.402 2.840 -0.411 2.833 -0.417C2.801 -0.447 2.789 -0.469 2.790 -0.497C2.791 -0.527 2.805 -0.540 2.845 -0.550C2.882 -0.560 2.913 -0.573 2.942 -0.593C2.957 -0.603 2.967 -0.644 2.961 -0.668C2.954 -0.691 2.933 -0.706 2.857 -0.742C2.744 -0.795 2.709 -0.816 2.672 -0.854C2.607 -0.919 2.595 -0.977 2.648 -0.965C2.662 -0.962 2.686 -0.952 2.744 -0.928C2.772 -0.917 2.785 -0.912 2.843 -0.892C2.942 -0.858 2.961 -0.902 2.870 -0.955C2.867 -0.957 2.853 -0.966 2.841 -0.974C2.828 -0.982 2.812 -0.992 2.804 -0.996C2.797 -1.000 2.787 -1.005 2.781 -1.008C2.775 -1.012 2.763 -1.018 2.754 -1.023C2.718 -1.043 2.690 -1.058 2.683 -1.063C2.665 -1.073 2.653 -1.078 2.638 -1.080C2.633 -1.081 2.621 -1.084 2.611 -1.087C2.594 -1.093 2.591 -1.093 2.579 -1.094C2.564 -1.095 2.550 -1.095 2.549 -1.095ZM0.378 -0.808C0.367 -0.805 0.361 -0.798 0.356 -0.781C0.341 -0.735 0.337 -0.702 0.337 -0.618C0.337 -0.562 0.337 -0.561 0.340 -0.543C0.342 -0.532 0.344 -0.516 0.345 -0.506C0.350 -0.465 0.359 -0.436 0.383 -0.380C0.401 -0.339 0.381 -0.329 0.326 -0.350C0.320 -0.353 0.307 -0.357 0.299 -0.359C0.290 -0.361 0.276 -0.365 0.267 -0.367C0.258 -0.370 0.247 -0.373 0.241 -0.374C0.236 -0.375 0.225 -0.378 0.217 -0.381C0.209 -0.383 0.193 -0.388 0.182 -0.390C0.171 -0.392 0.155 -0.397 0.147 -0.399C0.060 -0.427 -0.012 -0.401 -0.012 -0.341C-0.012 -0.319 0.011 -0.309 0.091 -0.296C0.097 -0.295 0.106 -0.293 0.112 -0.292C0.121 -0.289 0.147 -0.284 0.164 -0.283C0.168 -0.282 0.176 -0.281 0.182 -0.279C0.231 -0.268 0.257 -0.264 0.293 -0.263C0.307 -0.262 0.323 -0.262 0.330 -0.262C0.349 -0.262 0.354 -0.260 0.372 -0.249C0.398 -0.233 0.435 -0.225 0.491 -0.225C0.506 -0.225 0.522 -0.226 0.525 -0.226C0.529 -0.227 0.540 -0.229 0.551 -0.230C0.562 -0.231 0.575 -0.233 0.581 -0.234C0.586 -0.236 0.595 -0.238 0.601 -0.239C0.607 -0.241 0.618 -0.244 0.625 -0.247C0.640 -0.253 0.648 -0.255 0.664 -0.256C0.698 -0.260 0.717 -0.274 0.726 -0.304C0.743 -0.362 0.696 -0.392 0.642 -0.356C0.609 -0.334 0.593 -0.331 0.500 -0.329C0.437 -0.328 0.434 -0.329 0.435 -0.349C0.436 -0.357 0.437 -0.360 0.445 -0.380C0.467 -0.435 0.469 -0.490 0.451 -0.613C0.447 -0.640 0.447 -0.648 0.446 -0.669C0.445 -0.682 0.444 -0.712 0.444 -0.737C0.443 -0.782 0.443 -0.787 0.439 -0.792C0.434 -0.798 0.389 -0.810 0.378 -0.808ZM0.917 -0.609C0.890 -0.602 0.894 -0.556 0.926 -0.487C0.931 -0.477 0.936 -0.466 0.938 -0.462C0.943 -0.446 0.963 -0.414 0.978 -0.394C1.000 -0.367 1.028 -0.338 1.049 -0.320C1.064 -0.306 1.120 -0.251 1.131 -0.239C1.136 -0.234 1.144 -0.224 1.150 -0.218C1.189 -0.177 1.155 -0.149 1.068 -0.149C1.018 -0.148 0.986 -0.137 0.976 -0.117C0.974 -0.112 0.974 -0.111 0.973 -0.068C0.973 -0.007 0.975 0.006 0.991 0.031C1.015 0.069 1.034 0.117 1.028 0.128C1.021 0.141 1.008 0.139 0.970 0.120C0.938 0.104 0.895 0.098 0.876 0.108C0.845 0.124 0.865 0.178 0.918 0.223C0.923 0.227 0.931 0.234 0.936 0.239C0.977 0.277 0.983 0.281 1.032 0.291C1.072 0.300 1.121 0.295 1.140 0.281C1.194 0.241 1.190 0.185 1.128 0.076C1.087 0.005 1.085 0.002 1.083 -0.015C1.076 -0.056 1.104 -0.081 1.167 -0.087C1.241 -0.094 1.250 -0.096 1.269 -0.116C1.291 -0.138 1.294 -0.163 1.278 -0.196C1.270 -0.214 1.265 -0.220 1.228 -0.256C1.209 -0.274 1.188 -0.295 1.181 -0.302C1.173 -0.310 1.162 -0.320 1.156 -0.326C1.131 -0.349 1.095 -0.401 1.086 -0.428C1.074 -0.463 1.101 -0.469 1.191 -0.450C1.201 -0.448 1.212 -0.446 1.217 -0.446C1.226 -0.444 1.232 -0.443 1.238 -0.441C1.241 -0.440 1.251 -0.437 1.261 -0.435C1.270 -0.433 1.286 -0.429 1.294 -0.426C1.322 -0.417 1.336 -0.415 1.352 -0.416C1.359 -0.417 1.372 -0.418 1.381 -0.418C1.429 -0.418 1.437 -0.434 1.403 -0.458C1.392 -0.466 1.383 -0.475 1.373 -0.490C1.363 -0.505 1.359 -0.509 1.351 -0.512C1.344 -0.515 1.305 -0.525 1.294 -0.527C1.279 -0.529 1.225 -0.543 1.204 -0.550C1.176 -0.559 1.159 -0.564 1.086 -0.584C1.058 -0.592 1.038 -0.596 1.028 -0.596C1.019 -0.596 1.007 -0.599 0.999 -0.602C0.986 -0.608 0.983 -0.609 0.951 -0.609C0.935 -0.610 0.920 -0.609 0.917 -0.609ZM4.004 -0.499C3.978 -0.489 3.939 -0.436 3.936 -0.406C3.935 -0.391 3.937 -0.388 3.955 -0.377C3.984 -0.357 3.992 -0.344 4.003 -0.296C4.005 -0.288 4.009 -0.270 4.012 -0.256C4.016 -0.242 4.019 -0.226 4.021 -0.221C4.032 -0.183 4.037 -0.058 4.030 -0.007C4.030 -0.000 4.028 0.010 4.027 0.017C4.024 0.045 4.012 0.075 3.997 0.096C3.994 0.100 3.988 0.108 3.985 0.113C3.971 0.132 3.955 0.143 3.934 0.147C3.928 0.149 3.922 0.150 3.920 0.151C3.919 0.151 3.911 0.152 3.904 0.153C3.871 0.155 3.869 0.185 3.900 0.218C3.905 0.223 3.910 0.229 3.913 0.232C3.923 0.243 3.943 0.234 3.963 0.208C3.971 0.196 3.977 0.191 3.989 0.185C4.005 0.176 4.028 0.148 4.051 0.110C4.054 0.104 4.060 0.094 4.063 0.089C4.077 0.068 4.085 0.045 4.092 0.005C4.100 -0.040 4.100 -0.140 4.092 -0.176C4.091 -0.183 4.089 -0.195 4.089 -0.205C4.088 -0.214 4.087 -0.224 4.087 -0.226C4.086 -0.229 4.084 -0.238 4.083 -0.246C4.082 -0.254 4.080 -0.265 4.079 -0.270C4.078 -0.275 4.076 -0.285 4.074 -0.292C4.069 -0.320 4.055 -0.377 4.049 -0.400C4.045 -0.416 4.039 -0.441 4.035 -0.463C4.028 -0.494 4.020 -0.504 4.004 -0.499ZM3.401 -0.338C3.384 -0.332 3.356 -0.302 3.332 -0.262C3.329 -0.256 3.323 -0.246 3.319 -0.241C3.291 -0.199 3.264 -0.138 3.234 -0.052C3.208 0.027 3.202 0.106 3.220 0.151C3.239 0.198 3.263 0.217 3.303 0.219C3.339 0.220 3.352 0.210 3.361 0.174C3.367 0.152 3.391 0.092 3.399 0.079C3.410 0.061 3.423 0.059 3.436 0.074C3.466 0.108 3.561 0.122 3.642 0.105C3.648 0.103 3.657 0.101 3.664 0.100C3.723 0.090 3.737 0.079 3.748 0.036C3.761 -0.017 3.751 -0.044 3.704 -0.080C3.641 -0.127 3.613 -0.171 3.620 -0.209C3.626 -0.243 3.677 -0.275 3.703 -0.262C3.706 -0.260 3.714 -0.257 3.719 -0.256C3.735 -0.251 3.741 -0.248 3.765 -0.231C3.789 -0.213 3.797 -0.229 3.778 -0.258C3.771 -0.270 3.766 -0.276 3.753 -0.286C3.723 -0.310 3.710 -0.316 3.702 -0.312C3.695 -0.308 3.686 -0.311 3.681 -0.319C3.672 -0.333 3.634 -0.343 3.608 -0.338C3.538 -0.326 3.507 -0.282 3.522 -0.218C3.527 -0.198 3.541 -0.164 3.559 -0.128C3.613 -0.021 3.605 0.029 3.537 0.015C3.515 0.011 3.508 0.012 3.484 0.028C3.434 0.062 3.395 0.043 3.384 -0.019C3.380 -0.041 3.382 -0.101 3.387 -0.122C3.389 -0.128 3.390 -0.137 3.391 -0.141C3.394 -0.158 3.405 -0.205 3.411 -0.221C3.414 -0.231 3.418 -0.248 3.421 -0.265C3.422 -0.272 3.424 -0.283 3.425 -0.288C3.432 -0.327 3.423 -0.345 3.401 -0.338ZM1.838 -0.201C1.769 -0.198 1.722 -0.182 1.704 -0.154C1.680 -0.119 1.686 -0.097 1.726 -0.074C1.756 -0.057 1.752 -0.058 1.781 -0.057C1.867 -0.055 1.890 -0.057 1.946 -0.073C1.980 -0.083 2.019 -0.146 2.004 -0.168C1.986 -0.195 1.939 -0.204 1.838 -0.201ZM0.142 -0.182C0.127 -0.178 0.111 -0.165 0.103 -0.151C0.081 -0.114 0.080 -0.071 0.099 -0.011C0.104 0.005 0.127 0.058 0.135 0.070C0.137 0.074 0.142 0.080 0.145 0.085C0.154 0.101 0.166 0.119 0.172 0.127C0.175 0.131 0.180 0.138 0.183 0.142C0.192 0.155 0.215 0.181 0.237 0.203C0.264 0.230 0.263 0.229 0.264 0.257C0.265 0.289 0.267 0.291 0.296 0.292C0.362 0.292 0.429 0.267 0.440 0.237C0.449 0.212 0.434 0.156 0.410 0.126C0.407 0.122 0.398 0.110 0.390 0.100C0.382 0.090 0.371 0.075 0.365 0.068C0.359 0.060 0.353 0.050 0.350 0.046C0.347 0.042 0.342 0.032 0.338 0.026C0.331 0.014 0.324 0.003 0.305 -0.031C0.295 -0.050 0.281 -0.072 0.274 -0.081C0.271 -0.085 0.266 -0.091 0.264 -0.096C0.226 -0.160 0.181 -0.191 0.142 -0.182ZM0.551 -0.136C0.518 -0.132 0.513 -0.129 0.490 -0.096C0.486 -0.089 0.479 -0.080 0.476 -0.076C0.473 -0.072 0.466 -0.060 0.461 -0.051C0.455 -0.041 0.447 -0.026 0.443 -0.018C0.401 0.059 0.400 0.064 0.433 0.058C0.456 0.054 0.463 0.052 0.486 0.043C0.523 0.028 0.530 0.024 0.547 0.010C0.553 0.005 0.563 -0.002 0.569 -0.006C0.608 -0.032 0.627 -0.078 0.614 -0.118C0.609 -0.136 0.590 -0.141 0.551 -0.136ZM2.862 -0.072C2.845 -0.065 2.834 -0.031 2.838 0.004C2.841 0.033 2.852 0.093 2.867 0.155C2.885 0.230 2.885 0.229 2.885 0.254C2.885 0.286 2.875 0.309 2.849 0.335C2.830 0.354 2.829 0.356 2.828 0.390C2.827 0.415 2.826 0.422 2.823 0.440C2.810 0.517 2.818 0.540 2.855 0.538C2.870 0.537 2.875 0.534 2.884 0.515C2.887 0.509 2.892 0.498 2.896 0.491C2.903 0.478 2.907 0.470 2.911 0.455C2.912 0.450 2.915 0.442 2.917 0.437C2.924 0.423 2.937 0.370 2.939 0.349C2.940 0.343 2.941 0.335 2.942 0.330C2.944 0.325 2.945 0.317 2.946 0.306C2.946 0.296 2.948 0.282 2.949 0.274C2.955 0.238 2.957 0.148 2.952 0.118C2.951 0.110 2.949 0.096 2.949 0.087C2.947 0.064 2.942 0.036 2.936 0.021C2.934 0.015 2.931 0.005 2.929 -0.000C2.923 -0.021 2.908 -0.047 2.892 -0.064C2.883 -0.073 2.872 -0.076 2.862 -0.072ZM2.244 -0.045C2.175 -0.039 2.114 0.003 2.092 0.058C2.069 0.115 2.073 0.165 2.106 0.239C2.158 0.358 2.270 0.431 2.301 0.366C2.328 0.311 2.326 0.274 2.295 0.248C2.248 0.207 2.234 0.188 2.219 0.142C2.197 0.074 2.202 0.059 2.254 0.050C2.317 0.039 2.335 0.070 2.320 0.165C2.315 0.194 2.319 0.215 2.330 0.225C2.340 0.233 2.373 0.231 2.394 0.221C2.448 0.194 2.481 0.158 2.492 0.116C2.506 0.065 2.460 -0.001 2.394 -0.027C2.377 -0.034 2.343 -0.041 2.318 -0.042C2.312 -0.043 2.299 -0.043 2.289 -0.044C2.259 -0.046 2.254 -0.046 2.244 -0.045ZM-0.774 0.143C-0.822 0.156 -0.830 0.239 -0.786 0.267C-0.771 0.277 -0.758 0.282 -0.747 0.282C-0.724 0.282 -0.653 0.281 -0.630 0.280C-0.576 0.276 -0.525 0.275 -0.490 0.277C-0.434 0.279 -0.380 0.282 -0.363 0.284C-0.333 0.288 -0.331 0.288 -0.323 0.288C-0.316 0.289 -0.299 0.292 -0.295 0.294C-0.289 0.297 -0.246 0.305 -0.221 0.308C-0.214 0.309 -0.202 0.311 -0.196 0.312C-0.189 0.314 -0.180 0.316 -0.175 0.316C-0.169 0.317 -0.159 0.319 -0.151 0.321C-0.144 0.322 -0.129 0.325 -0.119 0.327C-0.109 0.329 -0.092 0.332 -0.082 0.335C-0.034 0.347 -0.012 0.352 -0.001 0.354C0.036 0.362 0.049 0.365 0.066 0.370C0.076 0.373 0.089 0.376 0.095 0.377C0.100 0.378 0.109 0.380 0.113 0.381C0.117 0.383 0.126 0.384 0.134 0.386C0.175 0.393 0.238 0.414 0.262 0.429C0.306 0.456 0.326 0.480 0.345 0.526C0.362 0.565 0.371 0.603 0.383 0.687C0.385 0.699 0.391 0.727 0.395 0.740C0.396 0.745 0.398 0.754 0.399 0.759C0.402 0.772 0.407 0.792 0.411 0.804C0.413 0.811 0.415 0.818 0.416 0.821C0.416 0.823 0.420 0.836 0.424 0.848C0.428 0.861 0.434 0.878 0.436 0.886C0.438 0.894 0.443 0.906 0.446 0.914C0.448 0.922 0.452 0.934 0.454 0.941C0.456 0.948 0.460 0.959 0.463 0.966C0.466 0.972 0.470 0.985 0.473 0.995C0.481 1.023 0.492 1.048 0.501 1.057C0.504 1.060 0.506 1.063 0.506 1.064C0.506 1.068 0.531 1.067 0.541 1.063C0.578 1.048 0.582 1.035 0.564 0.994C0.558 0.978 0.553 0.967 0.553 0.963C0.553 0.962 0.555 0.962 0.572 0.962C0.590 0.962 0.590 0.962 0.590 0.956C0.590 0.951 0.590 0.951 0.600 0.950C0.606 0.950 0.626 0.949 0.646 0.947C1.408 0.890 2.182 0.897 3.506 0.973C3.538 0.975 3.538 0.975 3.538 0.982C3.538 0.988 3.538 0.988 3.570 0.988C3.607 0.988 3.604 0.986 3.598 1.007C3.596 1.018 3.589 1.053 3.585 1.082C3.579 1.119 3.580 1.142 3.588 1.146C3.599 1.151 3.631 1.147 3.641 1.140C3.655 1.129 3.676 1.085 3.681 1.057C3.681 1.052 3.684 1.036 3.687 1.021C3.690 1.006 3.693 0.986 3.695 0.975C3.698 0.958 3.701 0.937 3.708 0.904C3.709 0.897 3.712 0.883 3.714 0.874C3.716 0.866 3.718 0.853 3.720 0.847C3.721 0.841 3.723 0.832 3.723 0.827C3.725 0.818 3.730 0.797 3.736 0.780C3.739 0.769 3.743 0.751 3.746 0.735C3.747 0.730 3.749 0.720 3.751 0.713C3.758 0.681 3.761 0.670 3.764 0.652C3.775 0.582 3.783 0.554 3.796 0.536C3.799 0.533 3.803 0.526 3.806 0.522C3.817 0.501 3.846 0.490 3.894 0.486C3.922 0.484 3.936 0.481 3.964 0.472C3.973 0.469 3.986 0.465 3.992 0.464C4.009 0.460 4.037 0.453 4.060 0.447C4.072 0.444 4.087 0.440 4.095 0.439C4.102 0.437 4.111 0.435 4.114 0.434C4.118 0.434 4.126 0.432 4.132 0.431C4.139 0.429 4.152 0.426 4.162 0.423C4.182 0.416 4.192 0.414 4.214 0.411C4.233 0.409 4.248 0.405 4.274 0.396C4.297 0.389 4.320 0.384 4.341 0.383C4.349 0.382 4.363 0.380 4.370 0.379C4.378 0.378 4.391 0.376 4.398 0.376C4.406 0.375 4.418 0.373 4.425 0.371C4.440 0.368 4.465 0.365 4.502 0.361C4.509 0.360 4.518 0.359 4.522 0.358C4.526 0.358 4.537 0.356 4.546 0.355C4.556 0.354 4.569 0.353 4.575 0.352C4.591 0.350 4.607 0.348 4.627 0.348C4.657 0.347 4.672 0.345 4.681 0.343C4.688 0.341 4.689 0.341 4.696 0.343C4.704 0.344 4.708 0.344 4.713 0.341C4.717 0.338 4.726 0.338 4.730 0.341C4.734 0.344 4.738 0.345 4.751 0.347C4.758 0.348 4.769 0.350 4.777 0.352C4.847 0.369 4.890 0.364 4.921 0.335C4.951 0.307 4.928 0.197 4.891 0.184C4.876 0.180 4.849 0.187 4.837 0.200C4.828 0.209 4.825 0.219 4.822 0.239C4.819 0.268 4.812 0.272 4.777 0.269C4.755 0.267 4.745 0.267 4.735 0.269C4.725 0.272 4.719 0.271 4.715 0.267C4.710 0.262 4.706 0.261 4.698 0.261C4.694 0.261 4.687 0.260 4.680 0.258C4.642 0.248 4.548 0.246 4.487 0.254C4.480 0.255 4.466 0.256 4.456 0.256C4.404 0.260 4.391 0.262 4.366 0.272C4.355 0.276 4.347 0.278 4.331 0.280C4.325 0.280 4.315 0.281 4.308 0.282C4.284 0.285 4.263 0.289 4.246 0.297C4.232 0.303 4.221 0.305 4.200 0.307C4.178 0.309 4.146 0.315 4.121 0.321C4.110 0.324 4.089 0.328 4.076 0.331C4.040 0.338 4.020 0.341 4.005 0.345C3.977 0.352 3.954 0.357 3.939 0.359C3.931 0.361 3.918 0.364 3.910 0.366C3.901 0.368 3.888 0.371 3.880 0.373C3.843 0.381 3.803 0.393 3.790 0.400C3.768 0.411 3.740 0.434 3.730 0.451C3.710 0.482 3.694 0.534 3.681 0.603C3.680 0.608 3.678 0.618 3.676 0.624C3.675 0.631 3.672 0.640 3.671 0.645C3.671 0.650 3.668 0.661 3.667 0.669C3.662 0.689 3.658 0.709 3.655 0.725C3.654 0.733 3.652 0.745 3.650 0.751C3.644 0.777 3.640 0.800 3.637 0.814C3.636 0.823 3.633 0.836 3.631 0.843C3.630 0.850 3.627 0.866 3.624 0.878C3.605 0.984 3.603 0.993 3.603 0.950L3.603 0.913L3.571 0.913C3.538 0.913 3.538 0.913 3.538 0.906C3.538 0.900 3.538 0.899 3.537 0.899C3.536 0.899 3.456 0.895 3.360 0.891C2.689 0.860 2.416 0.850 2.004 0.843C1.904 0.841 1.462 0.841 1.374 0.843C1.070 0.849 0.872 0.858 0.608 0.876C0.598 0.877 0.590 0.878 0.590 0.878C0.590 0.879 0.575 0.879 0.557 0.879L0.525 0.879L0.517 0.852C0.506 0.813 0.503 0.802 0.484 0.720C0.453 0.587 0.436 0.530 0.417 0.494C0.413 0.486 0.406 0.471 0.401 0.461C0.383 0.426 0.340 0.377 0.315 0.360C0.283 0.339 0.217 0.312 0.181 0.305C0.178 0.305 0.166 0.302 0.153 0.299C0.140 0.295 0.121 0.291 0.111 0.289C0.068 0.280 0.056 0.278 0.045 0.276C0.022 0.272 0.005 0.268 -0.017 0.263C-0.028 0.261 -0.047 0.257 -0.057 0.255C-0.068 0.253 -0.082 0.251 -0.088 0.249C-0.108 0.245 -0.129 0.241 -0.143 0.239C-0.164 0.236 -0.179 0.233 -0.205 0.229C-0.250 0.221 -0.285 0.218 -0.302 0.221C-0.316 0.224 -0.317 0.223 -0.332 0.216C-0.353 0.206 -0.442 0.202 -0.473 0.209C-0.484 0.212 -0.484 0.212 -0.495 0.209C-0.510 0.205 -0.575 0.204 -0.608 0.208C-0.618 0.209 -0.634 0.210 -0.643 0.211C-0.652 0.212 -0.664 0.213 -0.670 0.214C-0.692 0.218 -0.698 0.214 -0.707 0.190C-0.721 0.153 -0.746 0.135 -0.774 0.143Z', wh: 'M-3.608 -0.576C-3.626 -0.567 -3.631 -0.558 -3.629 -0.539C-3.627 -0.517 -3.627 -0.509 -3.627 -0.481C-3.626 -0.466 -3.626 -0.438 -3.626 -0.418C-3.624 -0.364 -3.627 -0.357 -3.649 -0.351C-3.676 -0.344 -3.665 -0.326 -3.630 -0.321C-3.624 -0.320 -3.615 -0.319 -3.609 -0.318C-3.564 -0.311 -3.556 -0.318 -3.554 -0.364C-3.553 -0.384 -3.551 -0.390 -3.549 -0.391C-3.545 -0.393 -3.485 -0.393 -3.476 -0.392C-3.459 -0.389 -3.432 -0.390 -3.425 -0.393C-3.406 -0.401 -3.393 -0.394 -3.391 -0.375C-3.388 -0.344 -3.395 -0.329 -3.415 -0.325C-3.429 -0.322 -3.435 -0.311 -3.426 -0.306C-3.422 -0.303 -3.386 -0.294 -3.377 -0.293C-3.343 -0.289 -3.332 -0.291 -3.325 -0.301L-3.322 -0.306L-3.322 -0.340C-3.322 -0.359 -3.323 -0.379 -3.324 -0.385C-3.328 -0.423 -3.325 -0.484 -3.318 -0.498C-3.307 -0.520 -3.308 -0.535 -3.320 -0.548C-3.329 -0.558 -3.336 -0.559 -3.358 -0.554C-3.365 -0.552 -3.377 -0.549 -3.385 -0.548L-3.399 -0.546L-3.412 -0.548C-3.419 -0.549 -3.430 -0.551 -3.436 -0.551C-3.442 -0.552 -3.451 -0.553 -3.457 -0.554C-3.475 -0.557 -3.496 -0.557 -3.511 -0.554C-3.546 -0.549 -3.554 -0.550 -3.566 -0.562C-3.581 -0.578 -3.595 -0.583 -3.608 -0.576ZM-1.603 -0.548C-1.626 -0.541 -1.629 -0.534 -1.627 -0.497C-1.626 -0.480 -1.625 -0.452 -1.624 -0.426C-1.624 -0.402 -1.624 -0.378 -1.623 -0.371C-1.622 -0.344 -1.627 -0.332 -1.646 -0.321C-1.666 -0.310 -1.667 -0.299 -1.649 -0.293C-1.629 -0.287 -1.601 -0.285 -1.528 -0.285C-1.491 -0.284 -1.462 -0.284 -1.449 -0.283C-1.304 -0.272 -1.303 -0.272 -1.306 -0.354C-1.307 -0.369 -1.308 -0.399 -1.308 -0.419C-1.308 -0.460 -1.308 -0.457 -1.301 -0.472C-1.294 -0.488 -1.294 -0.500 -1.299 -0.517C-1.305 -0.534 -1.311 -0.536 -1.353 -0.533C-1.363 -0.532 -1.376 -0.532 -1.395 -0.533C-1.418 -0.534 -1.424 -0.534 -1.432 -0.533C-1.446 -0.530 -1.467 -0.530 -1.491 -0.531C-1.503 -0.532 -1.522 -0.532 -1.534 -0.533C-1.557 -0.533 -1.562 -0.534 -1.575 -0.542C-1.587 -0.549 -1.594 -0.551 -1.603 -0.548ZM-2.758 -0.544C-2.791 -0.532 -2.802 -0.512 -2.800 -0.469C-2.797 -0.386 -2.797 -0.386 -2.827 -0.370C-2.851 -0.359 -2.855 -0.346 -2.837 -0.341C-2.802 -0.332 -2.767 -0.328 -2.752 -0.333C-2.732 -0.339 -2.733 -0.338 -2.732 -0.414C-2.731 -0.490 -2.732 -0.486 -2.705 -0.488C-2.669 -0.491 -2.633 -0.492 -2.620 -0.491C-2.614 -0.490 -2.608 -0.491 -2.603 -0.491C-2.597 -0.492 -2.596 -0.492 -2.588 -0.490C-2.577 -0.486 -2.549 -0.484 -2.512 -0.484L-2.485 -0.483L-2.481 -0.486C-2.467 -0.495 -2.468 -0.526 -2.481 -0.537C-2.491 -0.544 -2.498 -0.546 -2.512 -0.546C-2.518 -0.545 -2.534 -0.544 -2.546 -0.544C-2.562 -0.543 -2.571 -0.542 -2.580 -0.540C-2.594 -0.537 -2.593 -0.537 -2.615 -0.538C-2.628 -0.538 -2.637 -0.539 -2.645 -0.541C-2.664 -0.545 -2.676 -0.546 -2.715 -0.547L-2.751 -0.547L-2.758 -0.544ZM-2.202 -0.538C-2.202 -0.538 -2.208 -0.537 -2.214 -0.535C-2.237 -0.531 -2.252 -0.519 -2.262 -0.499C-2.267 -0.490 -2.267 -0.475 -2.264 -0.441C-2.262 -0.414 -2.262 -0.407 -2.266 -0.399C-2.270 -0.394 -2.271 -0.393 -2.290 -0.381C-2.308 -0.370 -2.312 -0.364 -2.306 -0.356C-2.302 -0.349 -2.300 -0.349 -2.256 -0.348C-2.190 -0.346 -2.191 -0.345 -2.191 -0.420C-2.192 -0.481 -2.192 -0.479 -2.150 -0.483C-2.143 -0.483 -2.133 -0.485 -2.129 -0.486C-2.121 -0.488 -2.119 -0.488 -2.111 -0.488C-2.105 -0.487 -2.089 -0.487 -2.075 -0.487C-2.060 -0.487 -2.048 -0.486 -2.047 -0.486C-2.046 -0.485 -1.979 -0.483 -1.957 -0.484C-1.935 -0.484 -1.928 -0.490 -1.928 -0.511C-1.928 -0.530 -1.940 -0.535 -1.983 -0.535C-2.006 -0.535 -2.038 -0.534 -2.044 -0.532C-2.047 -0.531 -2.061 -0.530 -2.076 -0.530C-2.091 -0.529 -2.107 -0.529 -2.111 -0.528C-2.118 -0.528 -2.121 -0.528 -2.132 -0.531C-2.150 -0.535 -2.200 -0.541 -2.202 -0.538ZM-3.912 -0.522C-3.922 -0.517 -3.923 -0.516 -3.925 -0.512C-3.928 -0.509 -3.928 -0.502 -3.926 -0.492C-3.926 -0.489 -3.925 -0.470 -3.924 -0.450C-3.922 -0.374 -3.921 -0.348 -3.920 -0.336C-3.919 -0.329 -3.919 -0.273 -3.918 -0.211C-3.918 -0.149 -3.917 -0.080 -3.917 -0.057C-3.916 0.001 -3.916 0.006 -3.918 0.013C-3.921 0.028 -3.928 0.034 -3.942 0.034C-3.961 0.034 -3.979 0.046 -3.974 0.056C-3.971 0.064 -3.962 0.066 -3.936 0.067C-3.926 0.068 -3.908 0.069 -3.895 0.071C-3.852 0.076 -3.852 0.076 -3.854 0.007C-3.854 -0.007 -3.855 -0.042 -3.856 -0.071C-3.858 -0.164 -3.859 -0.202 -3.860 -0.243C-3.861 -0.265 -3.862 -0.321 -3.862 -0.368C-3.864 -0.474 -3.864 -0.481 -3.874 -0.501C-3.885 -0.522 -3.897 -0.528 -3.912 -0.522ZM-3.536 -0.504L-3.527 -0.501L-3.463 -0.500C-3.390 -0.500 -3.395 -0.501 -3.390 -0.491C-3.386 -0.483 -3.388 -0.458 -3.393 -0.449C-3.397 -0.442 -3.412 -0.439 -3.424 -0.444C-3.431 -0.447 -3.456 -0.447 -3.469 -0.445C-3.487 -0.442 -3.496 -0.442 -3.508 -0.445C-3.514 -0.447 -3.525 -0.450 -3.532 -0.451C-3.550 -0.454 -3.556 -0.463 -3.556 -0.486C-3.556 -0.503 -3.549 -0.508 -3.536 -0.504ZM-4.675 -0.468C-4.679 -0.467 -4.710 -0.467 -4.745 -0.466C-4.779 -0.466 -4.808 -0.466 -4.809 -0.465C-4.812 -0.463 -4.850 -0.462 -4.862 -0.463C-4.922 -0.469 -4.957 -0.411 -4.899 -0.400C-4.868 -0.395 -4.716 -0.393 -4.702 -0.398C-4.694 -0.401 -4.685 -0.401 -4.681 -0.398C-4.675 -0.394 -4.674 -0.388 -4.676 -0.354C-4.676 -0.343 -4.676 -0.332 -4.676 -0.330C-4.676 -0.319 -4.686 -0.317 -4.699 -0.324L-4.705 -0.328L-4.714 -0.327C-4.724 -0.325 -4.726 -0.326 -4.739 -0.334C-4.772 -0.353 -4.801 -0.341 -4.794 -0.312C-4.791 -0.297 -4.788 -0.088 -4.791 -0.076C-4.794 -0.066 -4.799 -0.062 -4.812 -0.061C-4.823 -0.060 -4.826 -0.059 -4.833 -0.051C-4.845 -0.038 -4.831 -0.027 -4.792 -0.022C-4.783 -0.021 -4.768 -0.019 -4.760 -0.017C-4.727 -0.012 -4.724 -0.015 -4.725 -0.062C-4.725 -0.091 -4.724 -0.112 -4.722 -0.118C-4.720 -0.123 -4.718 -0.123 -4.653 -0.123L-4.592 -0.124L-4.582 -0.127C-4.558 -0.133 -4.556 -0.130 -4.555 -0.089C-4.555 -0.046 -4.558 -0.040 -4.581 -0.033C-4.602 -0.027 -4.605 -0.016 -4.590 -0.004C-4.580 0.003 -4.522 0.012 -4.504 0.009C-4.495 0.007 -4.491 0.002 -4.488 -0.012C-4.485 -0.026 -4.485 -0.029 -4.486 -0.040C-4.487 -0.046 -4.488 -0.067 -4.488 -0.087C-4.489 -0.107 -4.490 -0.142 -4.490 -0.166C-4.491 -0.189 -4.492 -0.216 -4.493 -0.226C-4.496 -0.257 -4.495 -0.260 -4.488 -0.271C-4.476 -0.288 -4.476 -0.300 -4.488 -0.314C-4.498 -0.326 -4.530 -0.329 -4.557 -0.320C-4.590 -0.308 -4.602 -0.316 -4.605 -0.351C-4.609 -0.396 -4.614 -0.393 -4.540 -0.396C-4.483 -0.399 -4.470 -0.399 -4.423 -0.398C-4.361 -0.397 -4.356 -0.399 -4.359 -0.426C-4.362 -0.447 -4.368 -0.449 -4.466 -0.453C-4.481 -0.454 -4.497 -0.455 -4.503 -0.455C-4.508 -0.456 -4.521 -0.457 -4.532 -0.457C-4.577 -0.460 -4.585 -0.460 -4.608 -0.465C-4.633 -0.469 -4.654 -0.470 -4.675 -0.468ZM-1.389 -0.465C-1.384 -0.462 -1.383 -0.458 -1.385 -0.435C-1.386 -0.408 -1.386 -0.404 -1.386 -0.371C-1.385 -0.331 -1.388 -0.327 -1.412 -0.335C-1.425 -0.340 -1.439 -0.341 -1.453 -0.339C-1.464 -0.337 -1.466 -0.337 -1.477 -0.339C-1.515 -0.344 -1.520 -0.345 -1.528 -0.342C-1.548 -0.337 -1.550 -0.340 -1.551 -0.391C-1.553 -0.450 -1.553 -0.462 -1.548 -0.464C-1.538 -0.468 -1.395 -0.469 -1.389 -0.465ZM-2.097 -0.413C-2.129 -0.402 -2.140 -0.381 -2.134 -0.341C-2.129 -0.315 -2.128 -0.286 -2.131 -0.281C-2.135 -0.273 -2.145 -0.274 -2.150 -0.283C-2.152 -0.287 -2.222 -0.286 -2.245 -0.282C-2.249 -0.281 -2.261 -0.281 -2.271 -0.281C-2.282 -0.281 -2.293 -0.281 -2.298 -0.281C-2.309 -0.281 -2.359 -0.279 -2.367 -0.278C-2.394 -0.274 -2.410 -0.248 -2.395 -0.233C-2.391 -0.229 -2.387 -0.228 -2.368 -0.226C-2.358 -0.226 -2.348 -0.225 -2.343 -0.224C-2.332 -0.223 -2.201 -0.222 -2.142 -0.223C-2.114 -0.224 -2.085 -0.224 -2.080 -0.223C-2.069 -0.222 -2.046 -0.222 -1.954 -0.219C-1.931 -0.218 -1.902 -0.217 -1.889 -0.217C-1.829 -0.214 -1.827 -0.214 -1.819 -0.222C-1.806 -0.235 -1.813 -0.271 -1.831 -0.280L-1.837 -0.283L-1.888 -0.283C-1.946 -0.283 -1.987 -0.285 -2.009 -0.289C-2.022 -0.291 -2.026 -0.291 -2.039 -0.289C-2.045 -0.288 -2.048 -0.298 -2.050 -0.326C-2.054 -0.384 -2.074 -0.421 -2.097 -0.413ZM-2.519 -0.368C-2.542 -0.360 -2.551 -0.351 -2.548 -0.338C-2.547 -0.332 -2.547 -0.320 -2.545 -0.213C-2.544 -0.137 -2.543 -0.139 -2.549 -0.135C-2.554 -0.132 -2.568 -0.135 -2.581 -0.141C-2.595 -0.149 -2.641 -0.147 -2.657 -0.139C-2.683 -0.126 -2.690 -0.108 -2.675 -0.093C-2.667 -0.084 -2.601 -0.077 -2.573 -0.082C-2.542 -0.088 -2.539 -0.083 -2.544 -0.037C-2.544 -0.032 -2.545 -0.017 -2.545 -0.004C-2.545 0.047 -2.549 0.056 -2.576 0.062C-2.591 0.065 -2.606 0.080 -2.603 0.088C-2.601 0.093 -2.583 0.100 -2.569 0.101C-2.565 0.101 -2.556 0.103 -2.549 0.104C-2.503 0.112 -2.483 0.108 -2.475 0.092L-2.473 0.086L-2.473 0.041C-2.473 -0.131 -2.475 -0.283 -2.478 -0.307C-2.481 -0.347 -2.500 -0.374 -2.519 -0.368ZM-4.266 -0.351C-4.281 -0.346 -4.293 -0.337 -4.302 -0.323C-4.307 -0.315 -4.307 -0.316 -4.304 -0.292C-4.294 -0.222 -4.298 -0.202 -4.319 -0.196C-4.357 -0.186 -4.347 -0.165 -4.303 -0.163C-4.210 -0.160 -4.183 -0.159 -4.174 -0.158C-4.166 -0.157 -4.161 -0.157 -4.151 -0.158C-4.123 -0.161 -4.121 -0.159 -4.122 -0.120C-4.124 -0.068 -4.126 -0.065 -4.159 -0.073C-4.173 -0.077 -4.200 -0.078 -4.226 -0.076C-4.235 -0.075 -4.252 -0.074 -4.265 -0.074C-4.318 -0.071 -4.343 -0.047 -4.308 -0.030C-4.303 -0.028 -4.301 -0.027 -4.274 -0.027C-4.193 -0.024 -4.169 -0.023 -4.136 -0.018C-4.113 -0.014 -4.081 -0.013 -4.072 -0.015C-4.056 -0.020 -4.051 -0.036 -4.054 -0.069C-4.055 -0.076 -4.056 -0.101 -4.057 -0.126C-4.058 -0.185 -4.058 -0.186 -4.073 -0.202C-4.086 -0.216 -4.083 -0.215 -4.138 -0.215C-4.164 -0.216 -4.189 -0.216 -4.193 -0.216C-4.199 -0.217 -4.202 -0.216 -4.208 -0.215C-4.229 -0.209 -4.234 -0.216 -4.234 -0.259C-4.235 -0.283 -4.233 -0.287 -4.222 -0.292C-4.217 -0.294 -4.082 -0.294 -4.050 -0.292C-4.024 -0.290 -4.017 -0.295 -4.018 -0.314C-4.020 -0.337 -4.036 -0.347 -4.068 -0.346C-4.079 -0.345 -4.086 -0.345 -4.095 -0.347C-4.101 -0.347 -4.111 -0.348 -4.117 -0.349C-4.123 -0.349 -4.133 -0.350 -4.139 -0.351C-4.161 -0.354 -4.180 -0.354 -4.193 -0.352C-4.206 -0.350 -4.224 -0.351 -4.241 -0.354C-4.251 -0.355 -4.255 -0.355 -4.266 -0.351ZM-2.662 -0.275C-2.680 -0.268 -2.684 -0.266 -2.693 -0.258C-2.697 -0.255 -2.703 -0.250 -2.706 -0.247C-2.716 -0.239 -2.742 -0.215 -2.746 -0.209C-2.758 -0.194 -2.767 -0.190 -2.773 -0.195C-2.779 -0.199 -2.782 -0.201 -2.788 -0.201C-2.792 -0.201 -2.799 -0.204 -2.805 -0.209C-2.810 -0.213 -2.844 -0.233 -2.857 -0.240C-2.861 -0.242 -2.868 -0.246 -2.872 -0.249C-2.876 -0.252 -2.881 -0.256 -2.885 -0.257C-2.888 -0.259 -2.895 -0.262 -2.901 -0.265C-2.920 -0.275 -2.928 -0.276 -2.941 -0.269C-2.958 -0.261 -2.959 -0.251 -2.943 -0.243C-2.924 -0.234 -2.910 -0.224 -2.895 -0.209C-2.888 -0.203 -2.876 -0.192 -2.868 -0.185C-2.859 -0.177 -2.849 -0.166 -2.843 -0.158C-2.837 -0.151 -2.828 -0.141 -2.824 -0.136C-2.811 -0.123 -2.800 -0.109 -2.795 -0.101C-2.793 -0.097 -2.790 -0.092 -2.789 -0.091C-2.760 -0.047 -2.760 -0.027 -2.789 -0.032C-2.810 -0.035 -2.839 -0.035 -2.904 -0.031C-2.925 -0.030 -2.937 -0.020 -2.937 -0.005C-2.937 0.014 -2.920 0.018 -2.841 0.019C-2.814 0.019 -2.812 0.019 -2.793 0.022C-2.767 0.027 -2.720 0.032 -2.708 0.031C-2.670 0.028 -2.662 -0.012 -2.690 -0.064C-2.692 -0.068 -2.696 -0.075 -2.698 -0.080C-2.700 -0.084 -2.705 -0.094 -2.709 -0.101C-2.728 -0.133 -2.729 -0.130 -2.676 -0.170C-2.629 -0.205 -2.621 -0.215 -2.621 -0.240C-2.621 -0.271 -2.637 -0.284 -2.662 -0.275ZM-4.563 -0.264C-4.556 -0.257 -4.553 -0.191 -4.559 -0.181C-4.564 -0.172 -4.571 -0.171 -4.580 -0.179L-4.585 -0.184L-4.609 -0.184C-4.657 -0.183 -4.706 -0.184 -4.709 -0.186C-4.718 -0.191 -4.720 -0.197 -4.723 -0.217C-4.727 -0.254 -4.724 -0.263 -4.711 -0.261C-4.707 -0.261 -4.650 -0.260 -4.599 -0.259C-4.590 -0.259 -4.589 -0.259 -4.584 -0.262C-4.573 -0.269 -4.572 -0.269 -4.569 -0.269C-4.568 -0.268 -4.565 -0.266 -4.563 -0.264ZM-3.360 -0.266C-3.376 -0.262 -3.377 -0.258 -3.376 -0.213C-3.376 -0.193 -3.375 -0.148 -3.375 -0.114C-3.374 -0.079 -3.373 -0.042 -3.373 -0.032C-3.369 0.021 -3.374 0.034 -3.396 0.036C-3.424 0.040 -3.438 0.054 -3.426 0.068C-3.420 0.075 -3.412 0.077 -3.379 0.080C-3.303 0.088 -3.307 0.090 -3.308 0.028C-3.309 -0.013 -3.309 -0.046 -3.308 -0.055C-3.307 -0.068 -3.304 -0.069 -3.247 -0.069C-3.200 -0.069 -3.201 -0.069 -3.198 -0.077C-3.186 -0.100 -3.200 -0.111 -3.240 -0.113C-3.297 -0.116 -3.297 -0.117 -3.304 -0.123C-3.308 -0.128 -3.310 -0.133 -3.310 -0.146C-3.310 -0.234 -3.326 -0.274 -3.360 -0.266ZM-3.728 -0.261C-3.747 -0.253 -3.750 -0.247 -3.747 -0.231C-3.746 -0.228 -3.745 -0.201 -3.745 -0.170C-3.744 -0.140 -3.743 -0.109 -3.742 -0.103C-3.738 -0.058 -3.743 -0.033 -3.759 -0.029C-3.769 -0.026 -3.771 -0.025 -3.774 -0.023C-3.789 -0.011 -3.774 0.001 -3.740 0.003C-3.731 0.004 -3.724 0.004 -3.723 0.005C-3.721 0.006 -3.697 0.008 -3.692 0.007C-3.681 0.006 -3.675 -0.001 -3.674 -0.014C-3.673 -0.018 -3.672 -0.028 -3.671 -0.037C-3.669 -0.048 -3.669 -0.056 -3.669 -0.062C-3.671 -0.077 -3.672 -0.077 -3.623 -0.073C-3.596 -0.071 -3.595 -0.071 -3.587 -0.073C-3.560 -0.080 -3.549 -0.068 -3.552 -0.038C-3.555 -0.015 -3.560 -0.009 -3.576 -0.009C-3.594 -0.009 -3.603 0.008 -3.592 0.019C-3.585 0.026 -3.582 0.027 -3.558 0.027C-3.546 0.028 -3.532 0.028 -3.527 0.029C-3.491 0.034 -3.488 0.031 -3.488 -0.017C-3.488 -0.034 -3.487 -0.056 -3.486 -0.067C-3.484 -0.091 -3.486 -0.125 -3.489 -0.154C-3.492 -0.177 -3.492 -0.181 -3.484 -0.189C-3.465 -0.212 -3.480 -0.246 -3.510 -0.246C-3.513 -0.246 -3.532 -0.246 -3.552 -0.246C-3.608 -0.246 -3.616 -0.246 -3.635 -0.245C-3.647 -0.245 -3.654 -0.244 -3.660 -0.243C-3.672 -0.239 -3.678 -0.241 -3.685 -0.252C-3.695 -0.266 -3.709 -0.269 -3.728 -0.261ZM-1.493 -0.241C-1.508 -0.239 -1.530 -0.228 -1.543 -0.216C-1.559 -0.201 -1.572 -0.187 -1.577 -0.181C-1.586 -0.167 -1.595 -0.161 -1.600 -0.166C-1.602 -0.167 -1.606 -0.169 -1.608 -0.169C-1.617 -0.170 -1.655 -0.191 -1.678 -0.205C-1.699 -0.220 -1.709 -0.225 -1.718 -0.228C-1.722 -0.229 -1.727 -0.231 -1.730 -0.232C-1.743 -0.238 -1.772 -0.240 -1.782 -0.235C-1.798 -0.226 -1.794 -0.212 -1.774 -0.204C-1.764 -0.201 -1.752 -0.193 -1.745 -0.186C-1.742 -0.184 -1.734 -0.177 -1.728 -0.172C-1.693 -0.145 -1.642 -0.096 -1.631 -0.081C-1.629 -0.078 -1.626 -0.073 -1.624 -0.071C-1.613 -0.056 -1.596 -0.031 -1.593 -0.023C-1.585 -0.003 -1.603 -0.001 -1.629 -0.018C-1.637 -0.023 -1.641 -0.024 -1.653 -0.023C-1.658 -0.023 -1.674 -0.022 -1.690 -0.021C-1.720 -0.020 -1.727 -0.019 -1.740 -0.012C-1.744 -0.010 -1.749 -0.008 -1.752 -0.007C-1.774 0.001 -1.783 0.024 -1.770 0.036C-1.755 0.049 -1.755 0.049 -1.673 0.049C-1.625 0.049 -1.600 0.049 -1.581 0.050C-1.520 0.054 -1.508 0.053 -1.498 0.043C-1.484 0.029 -1.489 -0.015 -1.508 -0.041C-1.516 -0.052 -1.515 -0.054 -1.503 -0.052C-1.499 -0.051 -1.489 -0.050 -1.481 -0.050C-1.472 -0.049 -1.454 -0.048 -1.441 -0.047C-1.418 -0.046 -1.416 -0.046 -1.402 -0.048C-1.369 -0.052 -1.366 -0.049 -1.371 -0.018C-1.373 -0.003 -1.374 0.022 -1.372 0.041C-1.371 0.064 -1.375 0.071 -1.394 0.074C-1.403 0.076 -1.407 0.078 -1.420 0.088C-1.448 0.109 -1.428 0.123 -1.365 0.127C-1.294 0.132 -1.286 0.122 -1.291 0.039C-1.292 0.028 -1.293 -0.007 -1.293 -0.039C-1.294 -0.070 -1.294 -0.101 -1.295 -0.106C-1.296 -0.111 -1.296 -0.128 -1.297 -0.144L-1.298 -0.171L-1.304 -0.196C-1.313 -0.235 -1.318 -0.240 -1.342 -0.240C-1.374 -0.240 -1.381 -0.232 -1.378 -0.200C-1.370 -0.102 -1.372 -0.095 -1.401 -0.104L-1.414 -0.108L-1.425 -0.107C-1.430 -0.106 -1.444 -0.105 -1.454 -0.104C-1.500 -0.100 -1.503 -0.099 -1.516 -0.090C-1.524 -0.084 -1.529 -0.084 -1.535 -0.089C-1.544 -0.095 -1.547 -0.101 -1.544 -0.106C-1.539 -0.116 -1.537 -0.117 -1.495 -0.149C-1.452 -0.181 -1.447 -0.190 -1.453 -0.220C-1.458 -0.242 -1.465 -0.246 -1.493 -0.241ZM-3.610 -0.188L-3.563 -0.187L-3.560 -0.184C-3.555 -0.180 -3.554 -0.173 -3.555 -0.153C-3.558 -0.123 -3.561 -0.120 -3.580 -0.129C-3.591 -0.135 -3.600 -0.135 -3.615 -0.132C-3.626 -0.130 -3.661 -0.128 -3.664 -0.130C-3.668 -0.132 -3.670 -0.136 -3.671 -0.148C-3.675 -0.180 -3.672 -0.191 -3.660 -0.188C-3.659 -0.188 -3.636 -0.188 -3.610 -0.188ZM-2.230 -0.182C-2.255 -0.177 -2.264 -0.165 -2.260 -0.142C-2.256 -0.123 -2.252 -0.044 -2.253 -0.007C-2.253 0.008 -2.260 0.016 -2.276 0.019C-2.289 0.022 -2.298 0.037 -2.291 0.044C-2.281 0.053 -2.280 0.053 -2.187 0.056C-2.106 0.059 -2.065 0.060 -2.034 0.061C-2.015 0.062 -1.994 0.063 -1.988 0.063C-1.952 0.068 -1.942 0.064 -1.940 0.046C-1.939 0.033 -1.941 -0.055 -1.943 -0.071C-1.946 -0.093 -1.946 -0.097 -1.939 -0.109C-1.928 -0.131 -1.928 -0.145 -1.939 -0.156C-1.947 -0.164 -1.950 -0.165 -1.996 -0.165C-2.068 -0.166 -2.104 -0.167 -2.115 -0.170C-2.122 -0.171 -2.132 -0.172 -2.146 -0.173C-2.158 -0.174 -2.168 -0.174 -2.169 -0.175C-2.170 -0.175 -2.177 -0.176 -2.185 -0.176C-2.193 -0.177 -2.202 -0.178 -2.208 -0.180C-2.220 -0.183 -2.223 -0.184 -2.230 -0.182ZM-2.017 -0.108C-2.011 -0.104 -2.010 -0.099 -2.012 -0.079C-2.013 -0.067 -2.013 -0.053 -2.012 -0.032C-2.011 0.011 -2.014 0.014 -2.040 0.008C-2.048 0.006 -2.055 0.005 -2.097 0.004C-2.123 0.004 -2.147 0.003 -2.149 0.002C-2.151 0.002 -2.157 0.001 -2.162 0.001C-2.174 0.001 -2.177 -0.001 -2.178 -0.012C-2.179 -0.025 -2.181 -0.073 -2.180 -0.078C-2.179 -0.082 -2.180 -0.085 -2.183 -0.093C-2.189 -0.109 -2.188 -0.110 -2.162 -0.109C-2.129 -0.108 -2.043 -0.109 -2.035 -0.110C-2.027 -0.111 -2.021 -0.111 -2.017 -0.108Z', st: 'M4.297 -0.582C4.288 -0.579 4.281 -0.574 4.279 -0.568C4.278 -0.561 4.279 -0.544 4.283 -0.539L4.286 -0.533L4.283 -0.527C4.279 -0.520 4.279 -0.514 4.283 -0.508C4.286 -0.504 4.286 -0.502 4.282 -0.499C4.280 -0.497 4.277 -0.492 4.275 -0.487L4.271 -0.478L4.271 -0.464C4.271 -0.431 4.283 -0.421 4.326 -0.421L4.349 -0.421L4.355 -0.424C4.368 -0.431 4.371 -0.438 4.371 -0.464C4.370 -0.486 4.365 -0.498 4.354 -0.502C4.347 -0.504 4.348 -0.506 4.356 -0.505C4.366 -0.504 4.378 -0.502 4.379 -0.501C4.381 -0.500 4.383 -0.470 4.382 -0.455C4.380 -0.431 4.388 -0.419 4.405 -0.418C4.423 -0.417 4.427 -0.424 4.425 -0.451C4.423 -0.482 4.424 -0.530 4.426 -0.539C4.434 -0.576 4.432 -0.580 4.402 -0.582C4.377 -0.584 4.303 -0.584 4.297 -0.582ZM4.568 -0.577C4.552 -0.575 4.551 -0.574 4.551 -0.490C4.551 -0.430 4.551 -0.428 4.556 -0.421C4.563 -0.410 4.585 -0.409 4.589 -0.419C4.596 -0.433 4.598 -0.568 4.592 -0.573C4.589 -0.575 4.580 -0.578 4.577 -0.578C4.576 -0.578 4.572 -0.577 4.568 -0.577ZM4.457 -0.574C4.444 -0.572 4.440 -0.567 4.439 -0.552C4.439 -0.546 4.438 -0.532 4.437 -0.522C4.436 -0.510 4.436 -0.489 4.436 -0.471C4.437 -0.419 4.436 -0.420 4.494 -0.420C4.542 -0.420 4.541 -0.418 4.541 -0.471C4.541 -0.489 4.541 -0.517 4.542 -0.532C4.543 -0.565 4.543 -0.568 4.537 -0.571C4.533 -0.574 4.470 -0.576 4.457 -0.574ZM4.496 -0.536C4.501 -0.532 4.500 -0.464 4.494 -0.459C4.483 -0.447 4.479 -0.459 4.480 -0.503L4.481 -0.534L4.484 -0.536C4.487 -0.539 4.493 -0.539 4.496 -0.536ZM4.326 -0.472C4.332 -0.465 4.328 -0.454 4.320 -0.454C4.309 -0.454 4.305 -0.467 4.314 -0.472C4.319 -0.475 4.323 -0.475 4.326 -0.472ZM4.338 -0.406C4.328 -0.404 4.326 -0.400 4.326 -0.389C4.326 -0.374 4.323 -0.372 4.298 -0.371C4.269 -0.370 4.261 -0.361 4.270 -0.342C4.273 -0.337 4.273 -0.337 4.271 -0.328C4.267 -0.311 4.268 -0.309 4.290 -0.298C4.311 -0.288 4.315 -0.284 4.323 -0.266C4.336 -0.236 4.357 -0.231 4.363 -0.257C4.364 -0.264 4.367 -0.266 4.386 -0.273C4.407 -0.280 4.421 -0.299 4.422 -0.322C4.423 -0.329 4.423 -0.337 4.424 -0.339C4.426 -0.345 4.425 -0.361 4.423 -0.364C4.420 -0.367 4.418 -0.367 4.395 -0.369C4.368 -0.370 4.368 -0.370 4.367 -0.388C4.365 -0.405 4.358 -0.410 4.338 -0.406ZM4.560 -0.399C4.555 -0.398 4.552 -0.396 4.548 -0.394L4.544 -0.390L4.538 -0.392C4.535 -0.393 4.533 -0.394 4.532 -0.394C4.532 -0.394 4.517 -0.394 4.500 -0.394C4.440 -0.396 4.436 -0.393 4.436 -0.347C4.436 -0.315 4.449 -0.296 4.468 -0.300C4.481 -0.303 4.494 -0.296 4.494 -0.287C4.494 -0.278 4.492 -0.277 4.471 -0.277C4.446 -0.276 4.442 -0.274 4.442 -0.260C4.442 -0.245 4.448 -0.242 4.489 -0.243C4.533 -0.243 4.531 -0.241 4.533 -0.287C4.535 -0.334 4.536 -0.333 4.506 -0.334C4.481 -0.335 4.475 -0.337 4.475 -0.345C4.475 -0.357 4.479 -0.358 4.510 -0.358C4.530 -0.358 4.536 -0.359 4.539 -0.360C4.546 -0.364 4.547 -0.359 4.547 -0.313C4.547 -0.246 4.548 -0.243 4.559 -0.237C4.578 -0.227 4.589 -0.242 4.587 -0.273C4.586 -0.284 4.587 -0.287 4.595 -0.293C4.606 -0.303 4.607 -0.316 4.596 -0.325C4.589 -0.331 4.588 -0.332 4.588 -0.364C4.588 -0.402 4.586 -0.405 4.560 -0.399ZM4.350 -0.335C4.385 -0.334 4.387 -0.333 4.381 -0.322C4.369 -0.302 4.356 -0.299 4.340 -0.314C4.336 -0.317 4.329 -0.321 4.325 -0.323C4.309 -0.331 4.307 -0.337 4.321 -0.336C4.323 -0.336 4.337 -0.335 4.350 -0.335Z' }, g = new T.Group(), dark = new T.Color(0x2a211b).convertSRGBToLinear();
    const shapes = (d) => { const p = new T.ShapePath(); for (const m of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) { const n = m[2].trim().split(' ').map(Number); if (m[1] === 'M') p.moveTo(...n); else if (m[1] === 'L') p.lineTo(...n); else if (m[1] === 'C') p.bezierCurveTo(...n); } return p.toShapes(false); };
    const c = (h) => new T.Color(h).convertSRGBToLinear(), lit = (h) => new T.MeshBasicMaterial({ color: c(h), toneMapped: false, fog: false });
    const word = (d, face, side, z0, deep) => { const o = new T.Mesh(new T.ExtrudeGeometry(shapes(d), { depth: deep, bevelEnabled: false, curveSegments: 5 }), [lit(face), lit(side)]); o.position.z = z0; g.add(o); return o; };
    // 나무 살 판과 뒤 받침
    const wood = this.skin(new T.MeshStandardMaterial({ color: dark, roughness: .85 }), 11), slat = this.skin(new T.MeshStandardMaterial({ color: c(0x4a3a30), roughness: .8 }), 11, true), bx = (w, h, d, px, py, pz, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(px, py, pz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    bx(10.9, 2.86, .1, 0, 0, -.12, wood); const n = 52, bars = new T.InstancedMesh(new T.BoxGeometry(.11, 2.8, .07), slat, n), M = new T.Matrix4(); for (let i = 0; i < n; i++) bars.setMatrixAt(i, M.makeTranslation(-5.35 + 10.7 * i / (n - 1), 0, -.04)); bars.receiveShadow = true; g.add(bars);
    for (const q of [1.4, -1.4]) bx(11, .12, .22, 0, q, -.06, wood); for (const q of [-5.45, 5.45]) bx(.12, 2.92, .22, q, 0, -.06, wood); for (const q of [-4.2, 0, 4.2]) { const o = bx(.1, .1, 2.1, q, .55, -1.1, wood); o.rotation.x = -.12; }
    const yeM = word(D.ye, 0xffdf1c, 0xd98a00, .05, .13), whM = word(D.wh, 0xffffff, 0xa9c8e8, .05, .11);
    const rx = 4.4423, ry = -0.4167, R = .26, k = .07, sq = new T.Shape(); sq.moveTo(rx - R + k, ry - R); sq.lineTo(rx + R - k, ry - R); sq.quadraticCurveTo(rx + R, ry - R, rx + R, ry - R + k); sq.lineTo(rx + R, ry + R - k); sq.quadraticCurveTo(rx + R, ry + R, rx + R - k, ry + R); sq.lineTo(rx - R + k, ry + R); sq.quadraticCurveTo(rx - R, ry + R, rx - R, ry + R - k); sq.lineTo(rx - R, ry - R + k); sq.quadraticCurveTo(rx - R, ry - R, rx - R + k, ry - R);
    const st = new T.Mesh(new T.ExtrudeGeometry(sq, { depth: .1, bevelEnabled: false }), [lit(0xe8202e), lit(0x8c0f18)]); st.position.z = .05; g.add(st); word(D.st, 0xffffff, 0xffc9c9, .152, .015);
    // 번지는 빛: 글씨 모양 그대로 흐려서 판 위에 겹친다
    const cv = document.createElement('canvas'); cv.width = 1536; cv.height = 512; const q = cv.getContext('2d'), U = 1536 / 13.2; const glow = (d, col, b, a) => { q.save(); q.globalAlpha = a; q.shadowColor = col; q.shadowBlur = b * 2; q.shadowOffsetX = 4000; q.translate(768 - 4000, 256); q.scale(U, -U); q.fillStyle = '#000'; q.fill(new Path2D(d), 'nonzero'); q.restore(); };
    q.globalCompositeOperation = 'lighter'; for (const [b, a] of [[4, .7], [12, .7], [30, .75]]) { glow(D.ye, '#ffb300', b, a); glow(D.wh, '#9cc8ff', b, a * .8); } q.shadowColor = '#ff2030'; q.shadowBlur = 24; q.shadowOffsetX = 4000; q.globalAlpha = .6; q.fillStyle = '#000'; q.fillRect(768 - 4000 + (rx - R) * U, 256 - (ry + R) * U, R * 2 * U, R * 2 * U);
    const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const halo = (pz, op) => { const o = new T.Mesh(new T.PlaneGeometry(13.2, 4.4), new T.MeshBasicMaterial({ map: t, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, opacity: op, side: T.DoubleSide })); o.position.z = pz; o.userData.op = op; o.raycast = () => {}; g.add(o); return o; };
    this.halos = [halo(.03, 1), halo(.2, .14)]; this.neons = [[yeM, '#ffc414'], [whM, '#b9d8ff'], [st, '#ff2434']];
    g.position.set(x, y, z); g.rotation.x = .05; this.S.add(g); this.signG = g;
    const lamp = new T.PointLight(0xffc040, 0, 16, 1.5); lamp.position.set(x + 1.6, y, z + 1.6); this.S.add(lamp); this.signLamp = lamp;
  }
  // 노이즈로 바위결과 먹 번짐을 그리는 산 재질
  inkMaterial(T, base) {
    const m = new T.MeshStandardMaterial(base), U = this.ink = { paper: { value: new T.Color() }, dark: { value: new T.Color() }, far: { value: new T.Color() }, sunDir: { value: new T.Vector3(0, 1, 0) } };
    m.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, U);
      h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vG = normal;');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
uniform vec3 paper, dark, far, sunDir; varying vec3 vW; varying vec3 vG;
float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float rg(vec2 p){ float r = 0., a = .5; for (int k = 0; k < 4; k++) { float q = 1. - abs(vn(p) * 2. - 1.); r += q * q * a; a *= .5; p = p * 2.07 + 13.1; } return r; }`)
      .replace('#include <fog_fragment>', `
float H = vW.y, D = distance(vW, cameraPosition), wide = 1. - smoothstep(350., 900., D) * .6;
vec2 q = vW.xz * .055; float e = .06, g0 = rg(q);
vec3 N = normalize(normalize(vG) * (vG.y < 0. ? -1. : 1.) + vec3(g0 - rg(q + vec2(e, 0.)), 0., g0 - rg(q + vec2(0., e))) * 2.6 * wide);
float st = 1. - N.y, li = dot(N, normalize(sunDir * vec3(1., .7, 1.)));
float sw = vn(vW.xz * .03) * 5.;
float streak = vn(vec2(vW.x * .2 + vW.z * .13 + sw, H * .028)) * .6 + vn(vec2(vW.x * .47 - vW.z * .31 + sw, H * .06 + 9.)) * .4;
float dots = smoothstep(.6, .78, vn(vW.xz * .34)) * (1. - smoothstep(.35, .7, st)) * smoothstep(5., 22., H);
float d = .17 + st * .75 + (.6 - li) * .62 + (streak - .5) * 1.1 * smoothstep(.06, .4, st) + dots * .4;
float roll = vn(vW.xz * .012) * 26.;
float low = exp(-max(0., H - 3. - roll * .5) / 17.), dep = 1. - exp(-max(0., D - 230.) / 620.);
d = clamp(d, 0., .96) * (1. - low) * (1. - dep * dep * .8);
vec3 ik = mix(paper + (hs(floor(gl_FragCoord.xy * .5)) - .5) * .012, mix(dark, far, min(1., dep * 1.2)), d);
float wh = uSnow * smoothstep(.95, .35, st) * (.55 + .45 * smoothstep(.35, .6, vn(vW.xz * .05 + H * .03))); ik = mix(ik, mix(paper, vec3(1.), .5 * max(paper.r, max(paper.g, paper.b))), wh * .85);
gl_FragColor.rgb = mix(gl_FragColor.rgb, ik, smoothstep(.3, 5., H));`);
    };
    return m;
  }
  build(T) {
    this.pbrU = { tPbr: { value: this.textures(T) }, uPbr: { value: 1 }, uSnow: { value: 0 }, tCover: { value: null }, tTread: { value: null } };
    const S = this.S, cc = {}, kind = this.kinds(), col = (h) => { if (!cc[h]) { cc[h] = new T.Color(h).convertSRGBToLinear(); cc[h].m = kind[h] || 0; } return cc[h]; };
    const mk = () => ({ p: [], c: [], i: [], m: [] });
    const main = mk(), door = mk(), hill = mk(), ribs = mk();
    let B = main, ox = 0, oy = 0, oz = 0, ca = 1, sa = 0, big = false;
    const bx = (x) => big ? -17 + (x + 17) * 1.2 : x, bz = (z) => big ? 31 + (z - 31) * 1.2 : z, by = (y) => big && y > .82 ? .82 + (y - .82) * 1.45 : y;
    const at = (x, y, z, r = 0) => { ox = x; oy = y; oz = z; ca = Math.cos(r); sa = Math.sin(r); };
    const v = (x, y, z, c) => { B.p.push(bx(ox + x * ca + z * sa), by(oy + y), bz(oz - x * sa + z * ca)); B.c.push(c.r, c.g, c.b); B.m.push(c.m || 0); return B.p.length / 3 - 1; };
    const quad = (a, b, c, d, k) => { const n = [a, b, c, d].map((q) => v(q[0], q[1], q[2], k)); B.i.push(n[0], n[1], n[2], n[0], n[2], n[3]); };
    const grid = (f, nu, nv, h) => { const k = col(h), n = B.p.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = f(i / nu, j / nv); v(q[0], q[1], q[2], k); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = n + j * (nu + 1) + i; B.i.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1); } };
    const box = (x, y, z, w, h, d, hx) => {
      const k = col(hx), a = x - w / 2, b = x + w / 2, e = y + h, f = z - d / 2, g = z + d / 2;
      quad([a, y, g], [b, y, g], [b, e, g], [a, e, g], k); quad([b, y, f], [a, y, f], [a, e, f], [b, e, f], k); quad([b, y, g], [b, y, f], [b, e, f], [b, e, g], k); quad([a, y, f], [a, y, g], [a, e, g], [a, e, f], k); quad([a, e, g], [b, e, g], [b, e, f], [a, e, f], k); quad([a, y, f], [b, y, f], [b, y, g], [a, y, g], k);
    };
    const cyl = (x, y, z, r, h, hx, r2 = r, n = 8) => grid((u, t) => { const q = u * 6.2832, R = r + (r2 - r) * t; return [x + Math.cos(q) * R, y + h * t, z - Math.sin(q) * R]; }, n, 1, hx);
    // 점들을 따라가는 네모 단면 띠 (마루, 기왓골, 서까래)
    const band = (P, w, h, hx) => {
      const k = col(hx); let L = null;
      P.forEach((q, i) => {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2;
        const N = [[q[0] + nx, q[1] - .1, q[2] + nz], [q[0] + nx, q[1] + h, q[2] + nz], [q[0] - nx, q[1] + h, q[2] - nz], [q[0] - nx, q[1] - .1, q[2] - nz]];
        if (L) for (let j = 0; j < 3; j++) quad(L[j], N[j], N[j + 1], L[j + 1], k); else quad(N[0], N[1], N[2], N[3], k);
        if (i === P.length - 1) quad(N[3], N[2], N[1], N[0], k); L = N;
      });
    };
    const TILE = 0x4a555c, RIB = 0x2f393f, LIME = 0xe8e2d2, RED = 0x96392a, GRN = 0x3a7565, DGRN = 0x26544a, STONE = 0xc3b9a4, STONE2 = 0xd8d0bd;
    // 베지어 곡선 (0,0)→(1,1): 두 조절점으로 모양을 정한다
    const bezier = (P) => {
      const n = 64, L = new Float32Array(n + 1), f = (t, a, b) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
      for (let i = 0; i <= n; i++) { let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (f(m, P[0][0], P[1][0]) < i / n) lo = m; else hi = m; } L[i] = f((lo + hi) / 2, P[0][1], P[1][1]); }
      return (x) => { const q = Math.max(0, Math.min(1, x)) * n, i = Math.min(n - 1, Math.floor(q)); return L[i] + (L[i + 1] - L[i]) * (q - i); };
    };
    let EAVE, SLOPE; const setCurves = (c) => { EAVE = bezier(c.eave); SLOPE = bezier(c.slope); }; setCurves(this.curves);
    // 기왓장 자리: 지붕 곡면을 따라 한 장씩 놓을 위치와 방향을 모은다
    const tiles = { su: [], am: [], mak: [] }, TL = .66;
    const lay = (list, f, e, end) => { // f(t, 옆으로 이동) → 곡면 위의 점
      const n = 36, P = []; let len = 0; for (let i = 0; i <= n; i++) { const q = f(e * i / n, 0); if (i) len += Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1], q[2] - P[i - 1][2]); P.push([...q, len]); }
      const m = Math.max(1, Math.round(len / TL)); let k = 1;
      for (let j = 0; j < m; j++) {
        const L = len * (j + .5) / m; while (k < n && P[k][3] < L) k++;
        const a = P[k - 1], b = P[k], w = (L - a[3]) / (b[3] - a[3] || 1), t = e * (k - 1 + w) / n, c = [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * w), g = f(t, .12);
        const U = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), D = U.clone().negate(), R = new T.Vector3(g[0] - c[0], g[1] - c[1], g[2] - c[2]); let N = new T.Vector3().crossVectors(D, R).normalize(); if (N.y < 0) N.negate(); const X = new T.Vector3().crossVectors(N, D);
        const put = (l, up, fwd) => { const o = [X, N, D].map((v) => [(v.x * ca + v.z * sa) * (big ? 1.2 : 1), v.y * (big ? 1.45 : 1), (-v.x * sa + v.z * ca) * (big ? 1.2 : 1)]), x = c[0] + N.x * up + D.x * fwd, y = c[1] + N.y * up + D.y * fwd, z = c[2] + N.z * up + D.z * fwd; l.push(...o[0], 0, ...o[1], 0, ...o[2], 0, bx(ox + x * ca + z * sa), by(oy + y), bz(oz - x * sa + z * ca), 1); };
        put(list, .02, 0); if (end && !j) put(tiles.mak, .05, len / m / 2 + .03);
      }
    };
    // 지붕: A,B 처마 반너비 / A1,B1 위쪽 반너비 / g 합각이 시작되는 높이 비율
    const roof = (o) => {
      const { y, A, B: D, A1, B1 = 0, H, g = 1, lift = 1.2, gap = .75, wall, wy, det = 1 } = o, sk = B1 > 0;
      const bow = o.bow ?? lift * .55, out = (t) => bow * Math.pow(Math.max(0, 1 - t / g), 2);
      const X0 = (t) => A + (A1 - A) * Math.min(1, t / g), Z0 = (t) => D + (B1 - D) * t, X = (t) => X0(t) + out(t), Z = (t) => Z0(t) + out(t);
      const zf = (t, c) => Z0(t) + out(t) * EAVE(Math.abs(c)), xs = (t, c) => X0(t) + out(t) * EAVE(Math.abs(c)); // 안허리곡: 모서리가 밖으로 뻗는다
      const reach = (f, m, a) => { let t = 0; while (t < m && f(t + .02) >= a) t += .02; return Math.min(m, t); };
      const Y = (t, c) => y + H * SLOPE(t) + lift * EAVE(Math.abs(c)) * Math.pow(1 - t, 2.4);
      const nv = det ? 11 : 5, nu = det ? 40 : 12;
      for (const s of [1, -1]) {
        grid((u, t) => { const c = (u * 2 - 1); return [c * X(t) * s, Y(t, c), zf(t, c) * s]; }, nu, nv, TILE);
        grid((u, t) => { const c = (u * 2 - 1), q = t * g; return [xs(q, c) * s, Y(q, c), -c * Z(q) * s]; }, nu, nv, TILE);
        if (det) {
          const G = .54, W = X(0) - .3, nx = Math.floor(W * 2 / G), D2 = Z(0) - .3, nz = Math.floor(D2 * 2 / G);
          for (let i = 0; i <= nx * 2; i++) { const x = -W + (W * 2) * i / (nx * 2), e = Math.abs(x) <= A1 ? 1 : reach(X, g, Math.abs(x)); if (e > .05) lay(i % 2 ? tiles.am : tiles.su, (t, d) => { const c = (x + d) / X(t); return [(x + d) * s, Y(t, Math.min(1, Math.abs(c))), zf(t, Math.min(1, Math.abs(c))) * s]; }, e, !(i % 2)); }
          for (let i = 0; i <= nz * 2; i++) { const z = -D2 + (D2 * 2) * i / (nz * 2), e = reach(Z, g, Math.abs(z)); if (e > .05) lay(i % 2 ? tiles.am : tiles.su, (t, d) => { const c = Math.min(1, Math.abs((z + d) / Z(t))); return [xs(t, c) * s, Y(t, c), z + d]; }, e, !(i % 2)); }
          B = ribs;
        }
        for (let x = -A - bow + gap / 2; x < A + bow - .1; x += gap) {
          const e = Math.abs(x) <= A1 ? 1 : reach(X, g, Math.abs(x)), P = [], n = e > .5 ? nv - 2 : 3;
          for (let i = 0; i <= n; i++) { const t = e * i / n; P.push([x * s, Y(t, x / X(t)) + .02, zf(t, x / X(t)) * s]); } if (e > .04) band(P, .3, .17, RIB);
        }
        for (let z = -D - bow + gap / 2; z < D + bow - .1; z += gap) {
          const e = reach(Z, g, Math.abs(z)), P = [], n = 5;
          for (let i = 0; i <= n; i++) { const t = e * i / n; P.push([xs(t, z / Z(t)) * s, Y(t, z / Z(t)) + .02, z]); } if (e > .04) band(P, .3, .17, RIB);
        }
        B = main;
        // 처마 끝 띠와 처마 밑
        grid((u, t) => { const c = u * 2 - 1; return [c * X(0) * s, Y(0, c) - t * .42, zf(0, c) * s]; }, nu, 1, 0xb9ab8c); grid((u, t) => { const c = u * 2 - 1; return [xs(0, c) * s, Y(0, c) - t * .42, -c * Z(0) * s]; }, nu, 1, 0xb9ab8c);
        const [wa, wd] = wall;
        grid((u, t) => { const c = u * 2 - 1; return [c * (X(0) + (wa - X(0)) * t) * s, (Y(0, c) - .42) * (1 - t) + wy * t, (zf(0, c) * (1 - t) + wd * t) * s]; }, nu, 2, DGRN); grid((u, t) => { const c = u * 2 - 1; return [(xs(0, c) * (1 - t) + wa * t) * s, (Y(0, c) - .42) * (1 - t) + wy * t, -c * (Z(0) + (wd - Z(0)) * t) * s]; }, nu, 2, DGRN);
        if (det) {
          for (let x = -.93; x < .94; x += .62 / A) band([[x * wa, wy - .12, wd * s], [x * X(0), Y(0, x) - .68, (zf(0, x) - .1) * s]], .24, .2, GRN);
          for (let z = -.93; z < .94; z += .62 / D) band([[wa * s, wy - .12, z * wd], [(xs(0, z) - .1) * s, Y(0, z) - .68, z * Z(0)]], .24, .2, GRN);
        }
        for (const q of [1, -1]) { // 추녀마루, 내림마루
          const P = []; for (let i = 0; i <= 14; i++) { const t = (sk ? 1 : g) * i / 14; P.push([X(t) * s, Y(t, 1), Z(t) * q]); } band(P, .62, .62, LIME);
          if (det && !o.plain) for (let i = 1; i < 6; i++) { const t = .05 + i * .045; box(X(t) * s, Y(t, 1) + .6, Z(t) * q, .3, .62, .3, 0x3b3f40); }
          if (g < 1) { const Q = []; for (let i = 0; i <= 5; i++) { const t = g + (1 - g) * i / 5; Q.push([(A1 - .1) * s, Y(t, 0), Z(t) * q]); } band(Q, .62, .62, LIME); }
        }
        if (g < 1) grid((u, t) => { const q = g + (1 - g) * t; return [(A1 - .5) * s, Y(q, 0) - .1, -(u * 2 - 1) * Z(q) * s]; }, 6, 4, 0x8a4a34);
      }
      if (!sk) { const e = Y(1, 0); band([[-A1, e + .35, 0], [-A1 * .5, e, 0], [A1 * .5, e, 0], [A1, e + .35, 0]], .85, .95, LIME); if (det) for (const s of [1, -1]) { box(A1 * s, e + .5, 0, .9, 1.7, .8, 0x596063); box((A1 - .5) * s, e + 1.7, 0, .7, .6, .6, 0x596063); } }
    };
    // 몸채: 기둥, 문, 단청
    const body = (hw, hd, y, h, nx, nz, br, open, det = 1) => {
      const sides = [[hw, hd, nx, 0], [hw, hd, nx, 2], [hd, hw, nz, 1], [hd, hw, nz, 3]], sv = [ox, oz, ca, sa];
      for (const [L, off, n, k] of sides) {
        const r = Math.atan2(sv[3], sv[2]) + k * Math.PI / 2; at(sv[0], oy, sv[1], r);
        const bay = 2 * L / n;
        for (let i = 0; i <= n; i++) cyl(-L + i * bay, y, off, .42, h, RED, .38, det ? 9 : 5);
        if (!open) for (let i = 0; i < n; i++) {
          const x = -L + (i + .5) * bay, w = bay - .7;
          box(x, y, off - .15, w, h * .24, .3, 0x7c3326); B = door; quad([x - w / 2, y + h * .24, off - .1], [x + w / 2, y + h * .24, off - .1], [x + w / 2, y + h, off - .1], [x - w / 2, y + h, off - .1], col(0x587a66)); B = main;
          if (det) { const m = Math.max(4, Math.round(w / .42)); for (let j = 0; j <= m; j++) box(x - w / 2 + w * j / m, y + h * .24, off - .04, j % 2 ? .06 : .12, h * .76, .1, 0x2f5c4e); for (let j = 0; j < 7; j++) box(x, y + h * (.27 + j * .095), off - .05, w, .06, .08, 0x2f5c4e); }
        }
        box(0, y + h - .55, off, 2 * L + .8, .55, .55, GRN); box(0, y + h, off, 2 * L + 1.2, .22, .8, RED);
        if (br) { box(0, y + h + .2, off - .2, 2 * L, br - .2, .5, 0x2b5c50); const s = det ? 1.05 : 2.2, m = Math.floor(2 * L / s); for (let i = 0; i <= m; i++) { const x = -L + 2 * L * i / m; box(x, y + h + .22, off + .15, .5, br * .32, .6, 0x5c9680); box(x, y + h + .22 + br * .32, off + .4, .62, br * .3, 1.1, i % 2 ? 0xc06a3e : 0x5c9680); box(x, y + h + .22 + br * .62, off + .65, .74, br * .3, 1.6, 0x3f7f6c); } }
      }
      at(sv[0], oy, sv[1], Math.atan2(sv[3], sv[2]));
    };
    const terrace = (hw, hd, y, h, gapF, rail = 1) => {
      box(0, y, 0, hw * 2, h, hd * 2, STONE); box(0, y + h - .3, 0, hw * 2 + .7, .32, hd * 2 + .7, STONE2);
      for (const s of [1, -1]) { for (let x = -hw + 2; x < hw; x += 2.6) box(x, y + .1, hd * s, .07, h - .4, .06, 0x8d846f); for (let z = -hd + 2; z < hd; z += 2.6) box(hw * s, y + .1, z, .06, h - .4, .07, 0x8d846f); box(0, y + h * .45, hd * s, hw * 2, .07, .06, 0x8d846f); box(hw * s, y + h * .45, 0, .06, .07, hd * 2, 0x8d846f); }
      if (!rail) return;
      const run = (a, b, f) => { const n = Math.max(1, Math.round((b - a) / 2)); for (let i = 0; i <= n; i++) { const q = f(a + (b - a) * i / n); box(q[0], y + h, q[1], .32, 1.15, .32, STONE2); box(q[0], y + h + 1.15, q[1], .42, .3, .42, STONE2); } const p = f(a), q = f(b); band([[p[0], y + h + .78, p[1]], [q[0], y + h + .78, q[1]]], .2, .1, STONE2); };
      for (const s of [1, -1]) { run(-hw + .2, -gapF, (x) => [x, (hd - .2) * s]); run(gapF, hw - .2, (x) => [x, (hd - .2) * s]); run(-hd + .2, -2.4, (z) => [(hw - .2) * s, z]); run(2.4, hd - .2, (z) => [(hw - .2) * s, z]); }
    };
    const stairs = (hw, z, y, h) => { const n = 7; for (let i = 0; i < n; i++) box(0, y, z + (i + .5) * .42, hw * 2, h * (1 - i / n), .43, i % 2 ? STONE2 : STONE); for (const x of [-hw, -hw * .36, hw * .36, hw]) band([[x, y + h, z], [x, y + .1, z + n * .42 + .2]], .4, .5, STONE2); };
    // 근정전
    at(0, 0, -6); terrace(29, 25, 0, 2.3, 4.6); terrace(23, 19, 2.3, 2.3, 4); stairs(4, 25, 0, 2.3); stairs(3.4, 19, 2.3, 2.3);
    for (const s of [1, -1]) { at(0, 0, -6, s * Math.PI / 2); stairs(2, 29, 0, 2.3); stairs(2, 23, 2.3, 2.3); }
    at(0, 0, -6); box(0, 4.6, 0, 33, .7, 24, STONE2); body(15, 10.5, 5.3, 5.6, 5, 5, 1.5, 0);
    roof({ y: 12.4, A: 19.6, B: 15.1, A1: 12.4, B1: 7.9, H: 4.2, lift: 2.4, wall: [15, 10.5], wy: 12.7 });
    body(12.2, 7.7, 15.6, 2.7, 5, 3, 1.4, 0); roof({ y: 19.7, A: 16.7, B: 12.2, A1: 9.8, H: 8, g: .5, lift: 2.6, wall: [12.2, 7.7], wy: 20 });
    box(0, 17, 12.3, 4.6, 2, .3, 0x1c2a2c); box(0, 16.85, 12.22, 5, 2.3, .2, 0xa8482f);
    // 마당: 어도, 품계석
    at(0, 0, 0); box(0, .02, 34.5, 5, .22, 25, STONE2); box(0, .02, 34.5, 1.9, .34, 25, 0xe2dbc9); for (let i = 0; i < 9; i++) for (const s of [1, -1]) box(5 * s, 0, 25 + i * 2.4, .5, 1.1, .3, STONE2);
    // 수라간: 앞이 트인 부엌채
    const KX = -17, KZ = 31; at(KX, 0, KZ); big = true; box(0, 0, 0, 18.4, .7, 9.4, STONE); box(0, .68, 0, 18.8, .14, 9.8, STONE2);
    body(8, 3.5, .8, 3.7, 5, 2, 0, 1); box(0, .8, -3.3, 16, 1.2, .35, 0x7c3326); box(0, 2, -3.3, 16, 2.5, .3, 0xe0d5bd); for (const q of [-1, 1]) { box(7.85 * q, .8, -1.7, .3, 1.2, 3.4, 0x7c3326); box(7.85 * q, 2, -1.7, .28, 2.5, 3.4, 0xe0d5bd); }
    roof({ y: 4.8, A: 9.9, B: 5.5, A1: 7.2, H: 3.7, g: .5, lift: 1, wall: [8, 3.5], wy: 4.9, plain: 1 });
    big = false;
    const pots = [], hearth = (x, z, n, ry) => { at(x, 0, z, ry); const y0 = x < 0 ? .8 : .02; box(0, y0, 0, n * 2.1 + .3, 1.05, 1.9, 0xa9977c); box(0, y0 + 1, 0, n * 2.1 + .5, .12, 2.1, 0xc2b092); for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * 2.1; box(q, y0, .96, .95, .72, .04, 0x1d1512); B = door; quad([q - .34, y0 + .02, 1], [q + .34, y0 + .02, 1], [q + .22, y0 + .5, 1], [q - .22, y0 + .5, 1], col(0xe07a28)); B = main; const c = Math.cos(ry), e = Math.sin(ry); pots.push([x + q * c, y0 + 1.1, z - q * e]); } };
    hearth(KX, KZ - 1.4, 5, 0); hearth(13, 38.4, 3, 0);
    at(25.5, 0, 31.5); box(0, 0, 0, 7.6, .45, 13.4, STONE); box(0, .43, 0, 7.9, .12, 13.7, STONE2); // 장독대
    at(-30.4, 0, 31.5); box(0, 0, 0, 5, .45, 8.6, STONE); box(0, .43, 0, 5.3, .12, 8.9, STONE2);
    at(-9, 0, 41); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; at(-9 + Math.cos(a) * 1.15, 0, 41 - Math.sin(a) * 1.15, a + Math.PI / 2); box(0, 0, 0, .98, 1, .3, i % 2 ? STONE : STONE2); } at(-9, 0, 41); cyl(0, .5, 0, 1.05, .02, 0x35504f, 0, 12); // 우물
    at(-24, 0, 40.5, .15); for (let j = 0; j < 4; j++) for (let i = 0; i < 8 - j; i++) band([[-1.5, .2 + j * .38, (i - (7 - j) / 2) * .42], [1.5, .2 + j * .38, (i - (7 - j) / 2) * .42]], .32, .28, [0x7a5638, 0x8c6644, 0x6b4a30][(i + j) % 3]); // 장작
    // 돌다리: 어도를 이어 개울을 건넌다
    at(0, 0, 0); box(0, .02, 49.6, 5, .22, 5.4, STONE2); box(0, .02, 64.6, 5, .22, 6, STONE2);
    { const Z0 = 51.6, Z1 = 62, top = (t) => .2 + Math.sin(t * Math.PI) * .95, HW = 2.9; grid((u, t) => [(1 - u * 2) * HW, top(t), Z0 + (Z1 - Z0) * t], 6, 18, STONE2); for (const e of [-1, 1]) { grid((k, t) => { const u = e > 0 ? 1 - k : k, z = Z0 + (Z1 - Z0) * u, d = Math.abs(z - 56.4), arch = d < 2.9 ? Math.sqrt(1 - d * d / 8.41) * .82 - .1 : -.3; return [e * HW, arch + (top(u) - arch) * t, z]; }, 40, 3, STONE); band(Array.from({ length: 19 }, (_, i) => [e * (HW - .2), top(i / 18) + .72, Z0 + (Z1 - Z0) * i / 18]), .2, .14, STONE2); for (let i = 0; i <= 6; i++) { const t = i / 6, z = Z0 + (Z1 - Z0) * t; box(e * (HW - .2), top(t) - .05, z, .34, 1.15, .34, STONE2); ball0(e * (HW - .2), top(t) + 1.2, z); } }
      grid((u, t) => { const a = Math.PI * u, y = Math.sin(a) * .82 - .1; return [(t * 2 - 1) * HW, y, 56.4 - Math.cos(a) * 2.9]; }, 18, 1, STONE); }
    function ball0(x, y, z) { grid((u, t) => { const a = u * 6.2832, b = (t - .5) * Math.PI; return [x + Math.cos(b) * Math.cos(a) * .2, y + Math.sin(b) * .2, z - Math.cos(b) * Math.sin(a) * .2]; }, 10, 6, STONE2); }
    // 북악산과 인왕산: 노이즈 지형
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; const RT = Array.from({ length: 4096 }, rnd);
    const ns = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b), g = (i, j) => RT[((i * 73 + j * 1021) % 4096 + 4096) % 4096]; return (g(X, Y) * (1 - u) + g(X + 1, Y) * u) * (1 - w) + (g(X, Y + 1) * (1 - u) + g(X + 1, Y + 1) * u) * w; };
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const ground = (x, z) => {
      const e = sm(0, 1, (Math.max(Math.abs(x) - 78, Math.abs(z) - 88)) / 200); if (!e) return -.15;
      const X = x + (ns(x * .012 + 40, z * .012) - .5) * 70, Z = z + (ns(x * .012, z * .012 + 80) - .5) * 70;
      let r = 0, a = .56, f = .0062, w = 1; for (let k = 0; k < 7; k++) { let q = 1 - Math.abs(ns(X * f + 9 * k, Z * f + 5 * k) * 2 - 1); q *= q; r += q * a * w; w = Math.min(1, q * 1.5 + .15); a *= .46; f *= 2.05; }
      const pk = (u, t, h, s) => h * Math.pow(Math.max(0, 1 - Math.hypot(x - u, (z - t) * .8) / s), 1.25), north = sm(190, -220, z);
      const env = 20 + 26 * north + pk(60, -470, 165, 210) + pk(-330, -430, 135, 220) + pk(330, -520, 80, 230) + pk(-150, -640, 95, 190);
      return e * (Math.pow(r, 1.35) * env + 3) - .15;
    };
    B = hill; at(0, 0, 0); const NN = 330, HS = 760, G = []; const c1 = col(0x3f5d55), c2 = col(0x8d9a8c), c3 = col(0xcfc6ae), tmp = new T.Color();
    for (let j = 0; j <= NN; j++) for (let i = 0; i <= NN; i++) G.push(ground(-HS + 2 * HS * i / NN, -HS + 2 * HS * j / NN - 60));
    for (let j = 0; j <= NN; j++) for (let i = 0; i <= NN; i++) {
      const g = (a, b) => G[Math.min(NN, Math.max(0, b)) * (NN + 1) + Math.min(NN, Math.max(0, a))], h = g(i, j), sl = Math.hypot(g(i + 1, j) - g(i - 1, j), g(i, j + 1) - g(i, j - 1)) / 9.2, x = -HS + 2 * HS * i / NN, z = -HS + 2 * HS * j / NN - 60;
      tmp.copy(c3).lerp(c1, sm(1, 14, h)).lerp(c2, sm(.55, 1.15, sl + ns(x * .06, z * .06) * .45) * .75); v(x, h, z, tmp);
    }
    for (let j = 0; j < NN; j++) for (let i = 0; i < NN; i++) { const a = j * (NN + 1) + i; B.i.push(a, a + NN + 1, a + NN + 2, a, a + NN + 2, a + 1); }
    // 인스턴싱: 모형 하나를 만들고 위치·크기·색만 바꿔 한 번에 여러 개 그린다
    const geo = (f) => { const b = mk(), o = B; B = b; at(0, 0, 0); f(); B = o; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(b.m, 1)); g.setIndex(b.i); g.computeVertexNormals(); return g; };
    const ball = (x, y, z, w, h, n, m, c) => grid((u, t) => { const a = u * 6.2832, b = (t - .5) * Math.PI; return [x + Math.cos(b) * Math.cos(a) * w, y + Math.sin(b) * h, z - Math.cos(b) * Math.sin(a) * w]; }, n, m, c);
    const W0 = 0xffffff, dum = new T.Object3D(), tint = new T.Color();
    const scatter = (g, m, L, cast) => { const o = new T.InstancedMesh(g, m, L.length); L.forEach((q, i) => { dum.position.set(q[0], q[1], q[2]); dum.rotation.y = q[3]; dum.scale.set(q[4], q[4] * (q[6] || 1), q[4]); dum.updateMatrix(); o.setMatrixAt(i, dum.matrix); o.setColorAt(i, tint.set(q[5]).convertSRGBToLinear()); }); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; S.add(o); return o; };
    const leaf = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .9 });
    leaf.onBeforeCompile = (h) => { // 먼 나무는 산자락 안개에 묻힌다
      h.uniforms.paper = this.ink.paper; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vI;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvI = position;\n#ifdef USE_INSTANCING\nvI = (instanceMatrix * vec4(position, 1.)).xyz;\n#endif');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 paper; varying vec3 vI;').replace('#include <fog_fragment>', '#include <fog_fragment>\nfloat dI = distance(vI, cameraPosition); gl_FragColor.rgb = mix(gl_FragColor.rgb, paper, smoothstep(300., 560., dI) * (.3 + .6 * exp(-max(0., vI.y - 8.) / 22.)));');
    };
    this.skin(leaf);
    // L-시스템 소나무: 글자를 규칙대로 바꿔 쓴 뒤, 그 글을 읽으며 가지를 뻗는다
    // A 줄기 끝, B 가지 끝, C 잔가지, F 줄기 마디, G 가지 마디, P 솔잎 뭉치, [ ] 갈라졌다 돌아오기
    const grow = (seed, gen, fine) => {
      let q = (seed * 48271 + 11) % 2147483647; const R = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }; for (let i = 0; i < 5; i++) R();
      const rule = { A: () => (R() < .3 ? 'F[B]/FA' : 'F[B]/F[B]/A'), B: () => (R() < .3 ? 'G[-C]B' : 'G[+C]G[-C]B'), C: () => (R() < .25 ? 'GC' : 'GP') };
      let w = 'FFA'; for (let i = 0; i < gen; i++) w = [...w].map((c) => (rule[c] ? rule[c]() : c)).join('');
      const st = []; let p = [0, -.3, 0], h = [0, 1, 0], rad = .3 + gen * .05, len = 1.5, trunk = true, roll = R() * 6.28, limbs = 0, pads = 0;
      const n = fine ? 7 : 3, lean = [(R() - .5) * .5, (R() - .5) * .5];
      const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((t) => t / l); };
      const tube = (a0, b, ra, rb, c) => { const d = unit([b[0] - a0[0], b[1] - a0[1], b[2] - a0[2]]), a = a0.map((t, i) => t - d[i] * ra * .45), x = unit(Math.abs(d[1]) > .9 ? [d[1], -d[0], 0] : [d[2], 0, -d[0]]), y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]; grid((u, t) => { const k = u * 6.2832, e = t ? b : a, z = t ? rb : ra; return [0, 1, 2].map((i) => e[i] + (x[i] * Math.cos(k) + y[i] * Math.sin(k)) * z); }, n, 1, c); limbs++; };
      const go = (l, bend, up, shrink) => { h = unit([h[0] + (R() - .5) * bend + (trunk ? lean[0] * .3 : 0), h[1] + (R() - .5) * bend * .5 + up, h[2] + (R() - .5) * bend + (trunk ? lean[1] * .3 : 0)]); const to = p.map((t, i) => t + h[i] * l), r2 = rad * shrink; tube(p, to, rad, r2, trunk ? (p[1] > 3 ? 0x8a5a40 : 0x5d4636) : 0x6b4936); p = to; rad = r2; };
      const pad = (k) => {
        const a = (1 + R() * .55) * k, tone = [0x2c5143, 0x376052, 0x3f6b52, 0x4a7856]; pads++;
        if (!fine) { ball(p[0], p[1] + .12, p[2], a, a * .36, 6, 3, tone[Math.min(3, R() * 4 | 0)]); return; }
        ball(p[0], p[1] + .08, p[2], a * .86, a * .26, 9, 5, 0x24453a);
        for (let i = 0; i < 46; i++) { // 솔잎 다발
          const q = R() * 6.2832, e = Math.sqrt(R()), up = R() < .82 ? 1 : -.7, x = p[0] + Math.cos(q) * a * .84 * e, z = p[2] + Math.sin(q) * a * .84 * e, y = p[1] + .08 + up * a * .24 * Math.sqrt(1 - e * e * .96), c = col([0x3f6f5b, 0x4f8267, 0x61936c, 0x78a673][Math.min(3, R() * 4 | 0)]);
          for (let j = 0; j < 5; j++) { const t = j * 1.2566 + R(), l = .3 + R() * .16, o = .55 + e * .3, dx = Math.cos(t) * o + Math.cos(q) * e * .5, dz = Math.sin(t) * o + Math.sin(q) * e * .5, b = B.p.length / 3; v(x - dz * .05, y, z + dx * .05, c); v(x + dz * .05, y, z - dx * .05, c); v(x + dx * l, y + up * l * .75, z + dz * l, c); B.i.push(b, b + 1, b + 2); }
        }
      };
      for (const c of w) {
        if (c === 'F') { go(len, .62, .16, .9); len *= .93; } else if (c === 'G') { go(len, .5, .05, .82); len *= .87; }
        else if (c === '/') roll += 2.4 + (R() - .5) * .7;
        else if (c === '[') { st.push([p, h, rad, len, trunk]); if (trunk) { trunk = false; h = unit([Math.cos(roll), .12 + R() * .3, Math.sin(roll)]); rad *= .52; len = 1.05 + R() * .35; } }
        else if (c === ']') [p, h, rad, len, trunk] = st.pop();
        else if (c === '+' || c === '-') { const a = (c === '+' ? 1 : -1) * (.6 + R() * .4), x = h[0], z = h[2]; h = [x * Math.cos(a) - z * Math.sin(a), h[1] + .1, x * Math.sin(a) + z * Math.cos(a)]; rad *= .7; }
        else if (c === 'P') pad(1); else if (c === 'A') pad(1.25); else if (c === 'B' || c === 'C') { go(len, .4, .08, .7); pad(1.05); }
      }
      return { limbs, pads };
    };
    const pineC = geo(() => { band([[0, 0, 0], [.3, 6, 0]], .5, .2, 0x5a4030); ball(.7, 4.4, 0, 2.7, .95, 5, 3, 0x2f5446); ball(-.5, 6, .2, 2.5, .95, 5, 3, 0x3a6150); ball(.3, 7.5, 0, 1.6, .8, 5, 3, 0x44705b); });
    const shade = () => { const g = 200 + rnd() * 55 | 0; return `rgb(${g - (rnd() * 26 | 0)},${g},${g - (rnd() * 30 | 0)})`; };
    const brook = this.brook = this.stream(T);
    const near = [[], [], [], [], []], far = [], add = (x, z, k) => near[rnd() * 5 | 0].push([x, ground(x, z), z, rnd() * 6.28, k, shade(), .85 + rnd() * .4]);
    for (let i = 0, t = 0; i < 300 && t < 9000; t++) {
      const x = -210 + rnd() * 420, z = -200 + rnd() * 330; if (Math.abs(x) < 50 && Math.abs(z) < 56 || Math.hypot(x + 56, z - 26) < 13 || (z > 40 && Math.abs(x) < 78) || ns(x * .024 + 7, z * .024) < .46 || brook.dist(x, z) < 6.5) continue; add(x, z, .75 + rnd() * .5); i++;
    }
    for (let t = 0; far.length < 2400 && t < 40000; t++) {
      const x = -620 + rnd() * 1240, z = -640 + rnd() * 900, h = ground(x, z); if (h < 5 || h > 88 || (Math.abs(x) < 205 && z > -195 && z < 135) || ns(x * .016, z * .016 + 30) < .42) continue;
      if (Math.hypot(ground(x + 3, z) - h, ground(x, z + 3) - h) > 4.6) continue; far.push([x, h - .4, z, rnd() * 6.28, .7 + rnd() * .55, shade(), .85 + rnd() * .4]);
    }
    near.forEach((L, i) => scatter(geo(() => grow([3, 8, 14, 21, 35][i], 3, false)), leaf, L, true)); this.farPine = scatter(pineC, leaf, far, false);
    // 마당 옆 큰 소나무: 세대와 씨앗을 바꿔 다시 키운다
    this.sprout = () => {
      let info; const g = geo(() => { info = grow(this.state.seed, this.state.gen, true); });
      if (this.hero) { this.hero.geometry.dispose(); this.hero.geometry = g; } else { this.hero = new T.Mesh(g, leaf); this.hero.position.set(-56, 0, 26); this.hero.scale.setScalar(1.25); this.hero.castShadow = this.hero.receiveShadow = true; S.add(this.hero); }
      this.setState({ grown: `가지 ${info.limbs}마디, 솔잎 ${info.pads}뭉치` });
    };
    this.sprout();
    { // 개울
      const K = brook, n = 420, m = 10, pos = [], st = [], dir = [], ix = []; for (let i = 0; i <= n; i++) { const a = i / n * K.L, w = K.wide(a); for (let j = 0; j <= m; j++) { const t = j / m, y = (t * 2 - 1) * w, q = K.at(a, y); pos.push(q[0], Math.max(-.15, ground(q[0], q[1])) + .1, q[1]); st.push(i / n, t, a, y); dir.push(q[2], q[3]); if (i < n && j < m) { const o = i * (m + 1) + j; ix.push(o, o + 1, o + m + 2, o, o + m + 2, o + m + 1); } } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('aS', new T.Float32BufferAttribute(st, 4)); g.setAttribute('aD', new T.Float32BufferAttribute(dir, 2)); g.setIndex(ix); const wm = this.waterMaterial(T, K); wm.side = T.DoubleSide; const water = new T.Mesh(g, wm); this.noCover = (this.noCover || []).concat(water); water.receiveShadow = true; S.add(water);
      const stone = (sd) => geo(() => { const J = Array.from({ length: 60 }, () => rnd()); grid((u, t) => { const a = u * 6.28318, b = (t - .5) * Math.PI, k = (i) => J[(i + sd) % 60], c = 1 + .22 * Math.sin(a * 2 + k(1) * 6) * Math.cos(b) + .14 * Math.sin(a * 3 + k(2) * 6 + b * 2) * Math.cos(b) + .1 * Math.sin(b * 3 + k(3) * 6); return [Math.cos(b) * Math.cos(a) * c, Math.max(-.5, Math.sin(b) * .72 * c), -Math.cos(b) * Math.sin(a) * c]; }, 12, 7, W0); });
      const rm = this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }), 2, true), sets = [[], [], []], tone = () => { const v = 118 + rnd() * 62 | 0; return `rgb(${v + 6},${v},${v - 14})`; };
      K.rocks.forEach(([a, y, R]) => { const q = K.at(a, y); sets[rnd() * 3 | 0].push([q[0], ground(q[0], q[1]) + .12, q[1], rnd() * 6.3, R * 1.02, tone(), .9 + rnd() * .5]); });
      for (let a = 1; a < K.L; a += .62) for (const e of [-1, 1]) { if (Math.abs(a - K.bridge) < 3.7) continue; for (let c = 0; c < 2; c++) { if (c && rnd() < .45) continue; const y = e * (K.wide(a) + .12 + c * .75 + rnd() * .3), q = K.at(a + rnd() * .4, y); sets[rnd() * 3 | 0].push([q[0], ground(q[0], q[1]) + .02, q[1], rnd() * 6.3, .26 + rnd() * rnd() * .55, tone(), .7 + rnd() * .5]); } }
      sets.forEach((l, i) => scatter(stone(i * 7), rm, l, true));
      // 물 위를 떠가는 잎
      const leafG = geo(() => { const c = col(0xffffff); const b = B.p.length / 3; for (const [x, z] of [[0, -.16], [.075, -.03], [.05, .1], [0, .15], [-.05, .1], [-.075, -.03]]) v(x, .012, z, c); for (let i = 1; i < 5; i++) B.i.push(b, b + i, b + i + 1); }), n2 = 46, fl = new T.InstancedMesh(leafG, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .7 }), n2), LF = Array.from({ length: n2 }, (_, i) => { fl.setColorAt(i, tint.set(['#c4572f', '#d99a35', '#8f3b26', '#7f8f3f'][i % 4]).convertSRGBToLinear()); return { s: 8 + rnd() * (K.L - 16), m: (rnd() * 2 - 1) * 1.8, a: rnd() * 6.3, k: .8 + rnd() * .7 }; }); fl.frustumCulled = false; fl.receiveShadow = true; S.add(fl); this.noCover.push(fl); let was = 0;
      this.drift = (t) => { const dt = Math.max(0, Math.min(.1, t - was)); was = t; this.waterU.uT.value = t; LF.forEach((p, i) => { const f = K.speed(p.s, p.m); p.s += Math.max(.12, f[0]) * dt * 1.3; p.m += f[1] * dt * 1.3 - p.m * dt * .01; const w = K.wide(p.s) - .25; p.m = Math.max(-w, Math.min(w, p.m)); p.a += (f[1] * 1.5 + .15) * dt; if (p.s > K.L - 7) { p.s = 7; p.m = Math.sin(i * 9 + t) * 1.8; } const q = K.at(p.s, p.m); dum.position.set(q[0], Math.max(-.15, ground(q[0], q[1])) + .112, q[1]); dum.rotation.set(0, p.a, 0); dum.scale.setScalar(p.k); dum.updateMatrix(); fl.setMatrixAt(i, dum.matrix); }); fl.instanceMatrix.needsUpdate = true; };
    }
    // 기왓장: 수키와(볼록), 암키와(오목), 막새(처마 끝)
    const clay = this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .7 }), 4, true);
    const su = geo(() => { const f = (v) => .125 + .03 * v; grid((u, v) => { const a = Math.PI * u; return [Math.cos(a) * f(v), Math.sin(a) * f(v) + .05 * v, (v - .5) * (TL + .05)]; }, 6, 1, W0); grid((u, v) => { const a = Math.PI * u; return [Math.cos(a) * f(1) * v, Math.sin(a) * f(1) * v + .05, (TL + .05) / 2]; }, 6, 1, 0x9a9a9a); });
    const am = geo(() => { const h = (u) => .085 * Math.pow(u * 2 - 1, 2); grid((u, v) => [(u - .5) * .5, h(u) + .015 + .055 * v, (v - .5) * (TL + .05)], 4, 1, W0); grid((u, v) => [(u - .5) * .5, h(u) + .07 - .06 * v, (TL + .05) / 2], 4, 1, 0x8c8c8c); });
    const mak = geo(() => { const disc = (x, y, R, z, c, n) => { const k = col(c), o = v(x, y + .06, z, k); for (let i = 0; i <= n; i++) { const a = i / n * 6.2832; v(x + Math.cos(a) * R, y + .06 + Math.sin(a) * R, z, k); if (i) B.i.push(o, o + i, o + i + 1); } }; disc(0, 0, .185, 0, W0, 12); disc(0, 0, .142, .012, 0x858585, 12); for (let i = 0; i < 6; i++) { const a = i * 1.0472; disc(Math.cos(a) * .088, Math.sin(a) * .088, .036, .024, W0, 6); } disc(0, 0, .036, .024, W0, 6); });
    const many = (g, L, base) => { const n = L.length / 16, o = new T.InstancedMesh(g, clay, n); o.instanceMatrix.array.set(L); for (let i = 0; i < n; i++) { const k = .8 + rnd() * .42, q = rnd(); tint.set(base).convertSRGBToLinear().multiplyScalar(k); if (q > .94) { tint.r *= 1.35; tint.g *= 1.18; } else if (q < .05) { tint.g *= 1.22; } o.setColorAt(i, tint); } o.receiveShadow = true; o.frustumCulled = false; o.visible = false; S.add(o); return o; };
    this.tiles = [many(su, tiles.su, 0x56636b), many(am, tiles.am, 0x3f4a50), many(mak, tiles.mak, 0x8b9596)];
    const tileCount = (tiles.su.length + tiles.am.length + tiles.mak.length) / 16;
    // 수라간 사람들과 살림: 몸을 나눠 만들고 매 순간 자세를 바꿔 움직인다
    const cloth = this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .6 }), 0, false, 0), W = 0xffffff, SK = 0xdcb594, HAIR = 0x17150f;
    const pipe = (P, R, c, n = 9) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, d = [0, 1, 2].map((k) => (b[k] - a[k]) / l), u = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let x = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const m = Math.hypot(...x); x = x.map((t) => t / m); const y = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]; grid((p, t) => { const k = p * 6.2832, e = t ? b : a, z = t ? R[i + 1] : R[i]; return [0, 1, 2].map((j) => e[j] + (x[j] * Math.cos(k) + y[j] * Math.sin(k)) * z); }, n, 1, c); } };
    const PT = {
      skirt: geo(() => { grid((u, t) => { const a = u * 6.2832, R = (.53 - .33 * Math.pow(t, 1.35)) * (1 + .045 * Math.cos(a * 11) * (1 - t)); return [Math.cos(a) * R, t * 1.02, -Math.sin(a) * R]; }, 44, 7, W); }),
      apron: geo(() => { grid((u, t) => { const a = (u - .5) * 1.5, R = (.55 - .31 * Math.pow(t, 1.35)) + .012; return [Math.sin(a) * R, .16 + t * .84, -Math.cos(a) * R]; }, 8, 5, 0xf6f2e6); }),
      torso: geo(() => { cyl(0, 0, 0, .215, .3, W, .2, 14); ball(0, .3, 0, .215, .13, 14, 6, W); }),
      trimA: geo(() => { band([[-.1, .4, -.1], [-.02, .3, -.205], [.05, .16, -.225]], .035, .03, 0xfdfbf4); band([[.1, .4, -.1], [.03, .3, -.205]], .035, .03, 0xfdfbf4); box(.05, .06, -.232, .035, .16, .012, 0xb23a48); box(.09, .02, -.23, .03, .2, .012, 0xb23a48); }),
      trimC: geo(() => { band([[-.1, .4, -.1], [-.02, .3, -.205], [.05, .16, -.225]], .035, .03, 0x4a5a6a); band([[.1, .4, -.1], [.03, .3, -.205]], .035, .03, 0x4a5a6a); cyl(0, -.02, 0, .225, .07, 0x3d4b59, .225, 14); }),
      maid: geo(() => { face(); ball(0, .235, .03, .168, .155, 16, 9, HAIR); ball(0, .1, .165, .085, .075, 10, 7, HAIR); pipe([[-.15, .1, .18], [.17, .1, .18]], [.014, .014], 0xd8b25a, 6); ball(.18, .1, .18, .026, .026, 7, 5, 0xc23a34); }),
      cook: geo(() => { face(); ball(0, .2, .035, .162, .12, 14, 7, HAIR); cyl(0, .225, .005, .168, .17, 0x23262b, .15, 14); cyl(0, .395, .005, .15, .012, 0x2c3036, 0, 14); pipe([[-.05, .02, -.13], [0, -.02, -.14], [.05, .02, -.13]], [.012, .02, .012], HAIR, 5); }),
      armR: geo(() => pipe([[0, 0, 0], [.09, -.2, -.07], [.0, -.29, -.3]], [.075, .085, .1], W, 10)), armL: geo(() => pipe([[0, 0, 0], [-.09, -.2, -.07], [.0, -.29, -.3]], [.075, .085, .1], W, 10)),
      handR: geo(() => { pipe([[0, -.29, -.28], [-.02, -.31, -.38]], [.04, .035], SK, 7); ball(-.03, -.315, -.42, .045, .038, 8, 6, SK); pipe([[-.05, -.3, -.42], [-.07, -.31, -.47]], [.016, .012], SK, 5); }), handL: geo(() => { pipe([[0, -.29, -.28], [.02, -.31, -.38]], [.04, .035], SK, 7); ball(.03, -.315, -.42, .045, .038, 8, 6, SK); pipe([[.05, -.3, -.42], [.07, -.31, -.47]], [.016, .012], SK, 5); }),
      knife: geo(() => { box(-.03, -.335, -.47, .028, .035, .13, 0x5a3520); box(-.03, -.39, -.62, .008, .09, .2, 0xc8ced2); }),
      ladle: geo(() => { pipe([[-.03, -.2, -.36], [-.03, -.31, -.44], [-.03, -.8, -.63]], [.014, .015, .013], 0x8a5a34, 6); ball(-.03, -.835, -.655, .08, .05, 9, 5, 0x7a4c2a); }),
      axe: geo(() => { pipe([[-.03, -.31, -.36], [-.1, -.1, -.98]], [.018, .018], 0x8a5a34, 6); box(-.11, -.2, -.96, .035, .2, .11, 0x7d868b); }),
      chop: geo(() => { pipe([[-.035, -.29, -.44], [-.03, -.42, -.6]], [.007, .004], 0xc99b3f, 5); pipe([[-.055, -.29, -.44], [-.04, -.42, -.6]], [.007, .004], 0xc99b3f, 5); })
    };
    function face() { pipe([[0, -.06, .01], [0, .04, 0]], [.055, .055], SK, 9); ball(0, .17, 0, .148, .182, 18, 12, SK); for (const q of [-1, 1]) { ball(.052 * q, .185, -.138, .017, .012, 8, 5, 0x1a1512); box(.052 * q, .216, -.142, .045, .007, .008, 0x2a1f18); ball(.075 * q, .13, -.122, .024, .016, 7, 5, 0xe09c84); ball(.146 * q, .165, .01, .02, .035, 6, 5, SK); } ball(0, .15, -.15, .014, .02, 7, 5, 0xd2a683); box(0, .092, -.139, .05, .011, .01, 0xb5483f); }
    // 음식: 그릇마다 조각을 쌓아 만든다
    const RB = (a) => a[rnd() * a.length | 0], bowl = (x, y, z, R, h, c, f) => { grid((u, t) => { const a = u * 6.2832, k = R * (.55 + .45 * Math.sqrt(t)); return [x + Math.cos(a) * k, y + h * t, z - Math.sin(a) * k]; }, 18, 3, c); cyl(x, y + h * .72, z, R * .9, .004, f, 0, 18); };
    const FOODS = [
      (x, y, z, R) => { bowl(x, y, z, R * .8, .12, 0xc99b3f, 0xf6f3ea); ball(x, y + .1, z, R * .66, .07, 12, 7, 0xfaf8f1); for (let i = 0; i < 16; i++) { const a = rnd() * 6.3, e = rnd() * R * .5; ball(x + Math.cos(a) * e, y + .155 - e * .25, z + Math.sin(a) * e, .012, .008, 5, 3, 0xffffff); } }, // 밥
      (x, y, z, R) => { bowl(x, y, z, R, .06, 0xf4f2ea, 0xb8402c); for (let i = 0; i < 16; i++) box(x + (rnd() - .5) * R * 1.05, y + .045 + rnd() * .05, z + (rnd() - .5) * R * 1.05, .06, .016, .04, RB([0xc4392a, 0xd9553a, 0xe9b48a, 0x9c2f24])); }, // 김치
      (x, y, z, R) => { bowl(x, y, z, R, .045, 0xf4f2ea, 0xe9e4d4); for (let i = 0; i < 6; i++) { const a = i * 1.047; cyl(x + Math.cos(a) * R * .42, y + .045 + i * .004, z + Math.sin(a) * R * .42, R * .38, .02, 0xe3b04a, R * .36, 12); cyl(x + Math.cos(a) * R * .42, y + .066 + i * .004, z + Math.sin(a) * R * .42, R * .36, .003, 0xecc56a, 0, 12); ball(x + Math.cos(a) * R * .42, y + .072 + i * .004, z + Math.sin(a) * R * .42, .018, .005, 6, 4, i % 2 ? 0xc23a2a : 0x4f8a42); } }, // 전
      (x, y, z, R) => { bowl(x, y, z, R, .055, 0xf4f2ea, 0x55793f); for (let i = 0; i < 18; i++) { const a = rnd() * 3.14, l = .05; pipe([[x + (rnd() - .5) * R - Math.cos(a) * l, y + .05 + rnd() * .035, z + (rnd() - .5) * R - Math.sin(a) * l], [x + (rnd() - .5) * R * .6, y + .07 + rnd() * .03, z + (rnd() - .5) * R * .6]], [.007, .006], RB([0x3f6f34, 0x5f8f4a, 0x79a85a]), 4); } }, // 나물
      (x, y, z, R) => { bowl(x, y, z, R, .11, 0x2b2622, 0xb5532f); for (const [a, b, c] of [[-.3, .1, 0xf8f4e4], [.25, -.2, 0xf8f4e4], [.1, .35, 0xf8f4e4]]) box(x + a * R, y + .078, z + b * R, .06, .022, .05, c); for (let i = 0; i < 7; i++) box(x + (rnd() - .5) * R, y + .084, z + (rnd() - .5) * R, .022, .006, .012, 0x4f8a42); }, // 된장찌개
      (x, y, z, R) => { box(x, y, z, R * 2.1, .025, R * 1.25, 0xe8e6dc); ball(x, y + .045, z, R * .74, .035, 14, 7, 0x9a6a3c); ball(x, y + .055, z, R * .6, .03, 12, 6, 0xb98348); box(x - R * .86, y + .04, z, .07, .015, .1, 0x7a5230); ball(x + R * .55, y + .072, z - .025, .009, .009, 6, 4, 0x14100c); }, // 생선구이
      (x, y, z, R) => { bowl(x, y, z, R, .05, 0xf4f2ea, 0x7a3c22); for (let i = 0; i < 14; i++) box(x + (rnd() - .5) * R * 1.05, y + .045 + rnd() * .045, z + (rnd() - .5) * R * 1.05, .055, .028, .04, RB([0x7a3c22, 0x8f4a28, 0x5f2d1a])); for (let i = 0; i < 6; i++) ball(x + (rnd() - .5) * R * .8, y + .11, z + (rnd() - .5) * R * .8, .006, .004, 4, 3, 0xf4e8c4); } // 갈비찜
    ];
    const legs = (w, d, h, c) => { for (const x of [-1, 1]) for (const z of [-1, 1]) pipe([[x * (w - .1), 0, z * (d - .08)], [x * (w - .14), h * .5, z * (d - .12)], [x * (w - .1), h, z * (d - .08)]], [.05, .038, .06], c, 7); };
    const tray = geo(() => { cyl(0, 0, 0, .43, .035, 0x5b2a1c, .45, 24); cyl(0, .035, 0, .45, .004, 0x8a4630, 0, 24); cyl(0, .035, 0, .45, .025, 0x4a2014, .455, 24); FOODS[0](0, .04, .2, .12); FOODS[4](.2, .04, .05, .11); FOODS[1](-.2, .04, .05, .1); FOODS[3](-.12, .04, -.2, .1); FOODS[2](.13, .04, -.2, .11); });
    const feast = geo(() => { box(0, .62, 0, 3.3, .07, 1.6, 0x5b2a1c); box(0, .69, 0, 3.2, .012, 1.5, 0x8a4630); box(0, .56, .74, 3.1, .07, .04, 0x4a2014); box(0, .56, -.74, 3.1, .07, .04, 0x4a2014); legs(1.62, .78, .6, 0x4a2014); let i = 0; for (let x = -1.38; x < 1.45; x += .395) for (const z of [-.5, -.02, .47]) { FOODS[(i * 3 + (i / 7 | 0)) % 7](x + (rnd() - .5) * .03, .702, z + (rnd() - .5) * .03, .135 + rnd() * .025); i++; } });
    const prep = geo(() => { box(0, .62, 0, 3.3, .08, 1.6, 0xa87c50); for (let i = 0; i < 5; i++) box(0, .701, -.64 + i * .32, 3.28, .004, .012, 0x7d5a38); legs(1.62, .78, .62, 0x7d5a38);
      for (const [x, z] of [[-.8, .42], [.64, .42], [.24, -.45]]) { box(x, .7, z, .74, .045, .42, 0xd9b27c); const c = RB([0xf2efe2, 0x7fae5a, 0xe08a3a]); for (let i = 0; i < 9; i++) cyl(x - .3 + i * .035, .745, z + (rnd() - .5) * .04, .05, .012, c, .05, 10); pipe([[x + .06, .79, z], [x + .32, .79, z]], [.05, .042], c, 10); for (let i = 0; i < 12; i++) box(x - .28 + rnd() * .2, .746, z - .12 + (rnd() - .5) * .1, .025, .012, .02, c); }
      for (let i = 0; i < 4; i++) { const x = -1.42 + i * .02, z = -.45 + i * .17; pipe([[x, .77, z], [x + .32, .77, z + .02]], [.03, .062], 0xf4f1e6, 10); pipe([[x + .32, .77, z + .02], [x + .5, .82, z + .04]], [.03, .05], 0x5f9447, 6); } // 무
      for (let i = 0; i < 9; i++) pipe([[1.0, .72 + (i % 3) * .02, -.2 + i * .035], [1.52, .72 + (i % 3) * .02, -.24 + i * .045]], [.012, .018], i % 3 ? 0x5f9447 : 0x86b566, 5); // 대파
      cyl(-.36, .7, -.42, .2, .14, 0xb98f58, .26, 16); for (let i = 0; i < 11; i++) { const a = rnd() * 6.3, e = rnd() * .16; ball(-.36 + Math.cos(a) * e, .83 + (.16 - e) * .3, -.42 + Math.sin(a) * e, .05, .06, 8, 6, RB([0xf0dcc0, 0xe6c49c])); } // 달걀
      ball(1.2, .75, .45, .26, .05, 14, 7, 0x8f9aa0); ball(1.2, .76, .45, .2, .05, 12, 6, 0xb9c2c6); box(1.5, .73, .45, .12, .03, .17, 0x7c878d); ball(1.02, .785, .42, .012, .012, 6, 4, 0x111111); // 생선
      FOODS[1](.86, .7, -.45, .14); });
    const jar = geo(() => { const P = [[.24, 0], [.4, .18], [.5, .42], [.535, .62], [.5, .82], [.4, 1], [.3, 1.08], [.345, 1.14]]; for (let k = 0; k < 7; k++) cyl(0, P[k][1], 0, P[k][0], P[k + 1][1] - P[k][1], W, P[k + 1][0], 20); cyl(0, .84, 0, .505, .02, 0xb8b0a8, .5, 20); cyl(0, 1.13, 0, .4, .06, 0xd0c8c0, .34, 20); cyl(0, 1.19, 0, .34, .09, 0xd0c8c0, .07, 20); ball(0, 1.3, 0, .06, .05, 8, 5, 0xd0c8c0); });
    const pot = geo(() => { cyl(0, -.1, 0, .6, .3, 0x25282b, .74, 24); cyl(0, .2, 0, .84, .04, 0x3a3f42, .84, 24); cyl(0, .24, 0, .84, .005, 0x44494c, .7, 24); cyl(0, .12, 0, .66, .12, 0x1c1e20, .7, 24); }), lid = geo(() => { cyl(0, 0, 0, .74, .2, 0x2c3033, .2, 24); cyl(0, .2, 0, .2, .01, 0x3a3f42, 0, 24); cyl(0, .2, 0, .06, .1, 0x454b4e, .1, 10); });
    const soup = geo(() => { cyl(0, 0, 0, .68, .004, W, 0, 24); for (let i = 0; i < 26; i++) { const a = rnd() * 6.3, e = Math.sqrt(rnd()) * .58; box(Math.cos(a) * e, .004, Math.sin(a) * e, .05 + rnd() * .03, .018, .035, RB([0xfaf6e8, 0x7fae5a, 0xf2d9a0, 0xe8e2d0])); } }), bub = geo(() => ball(0, 0, 0, .05, .035, 8, 5, W)), flame = geo(() => { cyl(0, 0, 0, .1, .1, 0xffb347, .12, 7); cyl(0, .1, 0, .12, .34, 0xff7a1f, 0, 7); });
    const jars = []; const rack = (cx, cz, nx, nz) => { for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) jars.push([cx + (i - (nx - 1) / 2) * 1.35 + (rnd() - .5) * .12, .55, cz + (j - (nz - 1) / 2) * 1.35 + (rnd() - .5) * .12, rnd() * 6, (.72 + .16 * (nz - j) / nz + rnd() * .22) * 1.05, ['#5b3a28', '#6b4530', '#4a3024', '#7a5238'][rnd() * 4 | 0], .9 + rnd() * .35]); }; rack(25.5, 31.5, 5, 9); rack(-30.4, 31.5, 3, 6);
    const X3 = [9, 14.1, 19.2], TZ = [26, 32]; scatter(feast, cloth, X3.map((x) => [x, .02, TZ[0], 0, 1.25, '#ffffff']), true); scatter(prep, cloth, X3.map((x) => [x, .02, TZ[1], 0, 1.25, '#ffffff']), true);
    scatter(jar, this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .35 }), 7, true), jars, true);
    const broth = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .22 }), iron = this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .5 }), 8, true, 0), shut = [1, 3, 6], open = pots.map((q, i) => i).filter((i) => !shut.includes(i));
    scatter(pot, iron, pots.map((q) => [...q, 0, 1, '#ffffff']), true); const SOUP = ['#b5482a', '', '#e9dcb8', '', '#8a5a30', '#c4572f', '', '#e2cf9c']; scatter(soup, broth, open.map((i) => [pots[i][0], pots[i][1] + .16, pots[i][2], i, 1, SOUP[i]]), false);
    const dyn = (g, m, n, cast) => { const o = new T.InstancedMesh(g, m, n); o.frustumCulled = false; o.receiveShadow = !cast; tint.set('#ffffff'); for (let i = 0; i < n; i++) o.setColorAt(i, tint); S.add(o); return o; };
    const lids = dyn(lid, this.skin(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }), 8, false, 0), shut.length), bubs = dyn(bub, broth, open.length * 7), fires = dyn(flame, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false }), pots.length * 3);
    open.forEach((i, a) => { for (let k = 0; k < 7; k++) bubs.setColorAt(a * 7 + k, tint.set(SOUP[i]).convertSRGBToLinear().multiplyScalar(1.35)); });
    // 사람 목록: 역할마다 다른 몸짓
    const P = [], see = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z)), who = (kind, role, x, y, z, tx, tz, tool) => P.push({ kind, role, x, y, z, ry: see(x, z, tx, tz), k: 1.2 + rnd() * .08, ph: rnd() * 6.28, sp: .85 + rnd() * .3, tool });
    X3.forEach((x, i) => { who('A', 'plate', x - .95, .02, TZ[0] + 1.55, x - .95, TZ[0], 'chop'); who('A', 'plate', x + 1, .02, TZ[0] + 1.55, x + 1, TZ[0], 'chop'); who(i % 2 ? 'C' : 'A', 'plate', x + .1, .02, TZ[0] - 1.55, x + .1, TZ[0], 'chop');
      who(i % 2 ? 'A' : 'C', 'cut', x - 1.0, .02, TZ[1] + 1.5, x - 1.0, TZ[1], 'knife'); who(i % 2 ? 'C' : 'A', 'cut', x + .8, .02, TZ[1] + 1.5, x + .8, TZ[1], 'knife'); who('A', 'cut', x + .3, .02, TZ[1] - 1.55, x + .3, TZ[1], 'knife'); });
    pots.forEach((q, i) => { if (!shut.includes(i)) who(i % 2 ? 'A' : 'C', 'stir', q[0] + .04, i < 5 ? .82 : .02, q[2] + 1.62, q[0] + .04, q[2], 'ladle'); }); who('A', 'fan', KX - 2.1, .82, KZ + .5, KX - 2.1, KZ - 1.4); who('C', 'plate', 15.1 - 2.1, .02, 40.35, 13, 38.4);
    who('A', 'scoop', 21.1, .02, 29, 24, 29, 'ladle'); who('A', 'scoop', 21.1, .02, 34.4, 24, 34.4, 'ladle'); who('A', 'scoop', -27.3, .02, 33, -30, 33, 'ladle'); who('A', 'pull', -10.75, .02, 41, -9, 41); who('A', 'pull', -7.25, .02, 41, -9, 41); who('C', 'axe', -20.8, .02, 41.6, -22.2, 41.2, 'axe');
    const fixed = P.length, WALK = 14; for (let i = 0; i < WALK; i++) P.push({ kind: i % 5 === 4 ? 'C' : 'A', role: 'walk', k: 1.24, ph: i * .9, sp: 1, u: i / WALK });
    // 수라상 나르는 길: 수라간 앞 → 어도 → 월대 계단 → 근정전 문 앞, 옆줄로 돌아온다
    const way = [[-7.2, .02, 37.5], [-3, .02, 40.6], [-.75, .36, 41.5], [-.75, .36, 22.4], [-.75, 2.32, 19.1], [-.75, 2.32, 16.3], [-.75, 4.62, 13.1], [-.75, 5.32, 6.6], [0, 5.32, 5.7], [.75, 5.32, 6.6], [.75, 4.62, 13.1], [.75, 2.32, 16.3], [.75, 2.32, 19.1], [.75, .36, 22.4], [.75, .36, 42.6], [-3, .02, 43], [-7.4, .02, 40.2], [-7.2, .02, 37.5]], cum = [0]; for (let i = 1; i < way.length; i++) cum.push(cum[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][2] - way[i - 1][2]) + Math.abs(way[i][1] - way[i - 1][1]) * .4);
    this.way = way; this.spots = [...pots.map((q) => [q[0], q[2] + .9, 2.6]), ...P.filter((p) => p.role !== 'walk').map((p) => [p.x, p.z, 1.25]), [0, 5.7, 2.2], [-24, 40.5, 2.2]];
    const along = (d) => { d = ((d % cum[cum.length - 1]) + cum[cum.length - 1]) % cum[cum.length - 1]; let i = 1; while (cum[i] < d) i++; const a = way[i - 1], b = way[i], w = (d - cum[i - 1]) / (cum[i] - cum[i - 1]); return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w, d]; };
    // 바닥 우물 도마: 장작 받침
    B = main; const parts = { skirt: P, torso: P, armR: P, armL: P, handR: P, handL: P, apron: P, trimA: P.filter((p) => p.kind === 'A'), trimC: P.filter((p) => p.kind === 'C'), maid: P.filter((p) => p.kind === 'A'), cook: P.filter((p) => p.kind === 'C') }; for (const t of ['knife', 'ladle', 'axe', 'chop']) parts[t] = P.filter((p) => p.tool === t);
    const M = {}; for (const n in parts) { M[n] = dyn(PT[n], cloth, parts[n].length, true); parts[n].forEach((p, i) => { (p.i = p.i || {})[n] = i; }); }
    M.tray = dyn(tray, cloth, WALK, true); const sc = document.createElement('canvas'); sc.width = 128; sc.height = 256; { const k = sc.getContext('2d'); for (let y = 0; y < 256; y += 2) { const t = y / 226, body = t < .55 ? .36 - .2 * (t / .55) : t < .8 ? .2 : .13, b = 2 + t * 13, w = Math.max(.02, body) * 128; for (let j = -3; j <= 3; j++) { k.fillStyle = `rgba(0,0,0,${(t > 1 ? 0 : .3) * (1 - t * .45)})`; k.fillRect(64 - w + Math.abs(j) * b * .5, 256 - 22 - y + j * b * .25, 2 * (w - Math.abs(j) * b * .5), 3); } } const g = k.createRadialGradient(64, 232, 4, 64, 232, 60); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(.6, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = g; k.save(); k.scale(1, 1); k.fillRect(0, 170, 128, 86); k.restore(); const lo = document.createElement('canvas'); lo.width = 22; lo.height = 44; const lk = lo.getContext('2d'); lk.imageSmoothingQuality = 'high'; lk.drawImage(sc, 1, 1, 20, 42); k.clearRect(0, 0, 128, 256); k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high'; k.drawImage(lo, 0, 0, 128, 256); }
    const shade2 = new T.InstancedMesh(new T.PlaneGeometry(1, 1).translate(0, .41, 0).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x1a140c, map: new T.CanvasTexture(sc), transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), P.length); shade2.frustumCulled = false; S.add(shade2); M.shade = shade2;
    P.forEach((p, i) => { const pick = (a) => a[(i * 7 + (i / 3 | 0)) % a.length], sk = p.kind === 'A' ? pick(['#2f4a7a', '#27406b', '#8c2f3a', '#3b4f86']) : pick(['#e6dfcd', '#d8d0bc']), jk = p.kind === 'A' ? pick(['#a8cdb6', '#e7c7c0', '#e3d9a8', '#c9d8e6']) : pick(['#f0eadb', '#e2dac6']); M.skirt.setColorAt(i, tint.set(sk).convertSRGBToLinear()); tint.set(jk).convertSRGBToLinear(); M.torso.setColorAt(i, tint); M.armR.setColorAt(i, tint); M.armL.setColorAt(i, tint); });
    this.fires = fires; this.court = Object.values(M); (this.noCover = this.noCover || []).push(lids, bubs, fires);
    const V3 = (x, y, z) => new T.Vector3(x, y, z), one = V3(1, 1, 1), E = new T.Euler(), Q = new T.Quaternion(), root4 = new T.Matrix4(), body4 = new T.Matrix4(), tmp4 = new T.Matrix4(), loc = new T.Matrix4(), vv = V3(), vs = V3(), hip = V3(0, .95, 0), neck = V3(0, .4, 0), shR = V3(.19, .31, 0), shL = V3(-.19, .31, 0);
    const joint = (parent, at3, rx, ry, rz, out) => out.multiplyMatrices(parent, loc.compose(at3, Q.setFromEuler(E.set(rx, ry, rz)), one)), arm4 = new T.Matrix4(), zero = new T.Matrix4().makeScale(0, 0, 0);
    this.act = (t) => {
      P.forEach((p, i) => {
        let { x, y, z, ry } = p, bend = -.05, yaw = 0, nod = -.12, look = 0, R = [0, 0, 0], L = [0, 0, 0]; const w = t * p.sp + p.ph;
        if (p.role === 'cut') { const c = Math.pow(Math.abs(Math.sin(w * 6)), .8), on = Math.sin(w * .8) > -.7; R = [-.5 + (on ? c * .42 : .25), .14, 0]; L = [-.42, -.22 + Math.sin(w * .8) * .08, 0]; bend = -.33; nod = -.42; if (!on) { look = Math.sin(w * .8) * .4; nod = -.1; } }
        else if (p.role === 'stir') { R = [.97 + .07 * Math.sin(w * 2.6), .26 * Math.cos(w * 2.6), 0]; L = [-.15, 0, -.1]; bend = -.24 + .05 * Math.sin(w * 2.6); yaw = .08 * Math.cos(w * 2.6); nod = -.38; }
        else if (p.role === 'plate') { const k = Math.sin(w * 1.5); R = [-.42 + .4 * Math.max(0, Math.cos(w * 3)), .42 * k, 0]; L = [-.4 + .16 * Math.max(0, -k), .15 * k, 0]; bend = -.32 - .06 * Math.abs(k); yaw = -.14 * k; nod = -.4; }
        else if (p.role === 'scoop') { const k = .5 + .5 * Math.sin(w * 1.3); R = [.8 + .4 * k, .2 * Math.cos(w * 1.3), 0]; L = [.35, 0, 0]; bend = -.2 + .1 * k; nod = -.3; }
        else if (p.role === 'pull') { const k = Math.sin(w * 2.2); R = [.1 + .5 * k, 0, 0]; L = [.1 - .5 * k, 0, 0]; bend = -.22 + .05 * k; nod = -.35; }
        else if (p.role === 'fan') { R = [-.3 + .3 * Math.sin(w * 7), .1, 0]; L = [-.4, 0, 0]; bend = -.5; nod = -.2; y -= .1; }
        else if (p.role === 'axe') { const u = (w * .42) % 1, a = u < .5 ? -.35 + 2.5 * (u / .5) * (u / .5) * (3 - 4 * u) : u < .6 ? 2.15 - 2.6 * (u - .5) / .1 : -.45 + .1 * (u - .6) / .4; R = [a, .28, 0]; L = [a, -.28, 0]; bend = u < .5 ? .05 * u : -.3; nod = -.15; }
        else { const D = cum[cum.length - 1], d = p.u * D + t * 1.15, q = along(d), f = along(d + .8), b = along(d - .4); x = q[0]; y = q[1]; z = q[2]; const want = Math.atan2(-(f[0] - b[0]), -(f[2] - b[2])); p.ry = p.ry === undefined ? want : p.ry + Math.atan2(Math.sin(want - p.ry), Math.cos(want - p.ry)) * .18; ry = p.ry; const s = d * 3.1; y += Math.abs(Math.sin(s)) * .035; p.full = q[3] < cum[8]; const h = p.full ? .02 : -.45; R = [h + (p.full ? 0 : .12 * Math.sin(s)), .1, 0]; L = [h - (p.full ? 0 : .12 * Math.sin(s)), -.1, 0]; yaw = .05 * Math.sin(s); nod = p.full ? -.16 : -.04; bend = -.04; }
        bend += .012 * Math.sin(w * 1.7);
        root4.compose(vv.set(x, y, z), Q.setFromEuler(E.set(0, ry, 0)), vs.setScalar(p.k)); M.skirt.setMatrixAt(i, root4); M.apron.setMatrixAt(i, root4); joint(root4, hip, bend, yaw, 0, body4); M.torso.setMatrixAt(i, body4); const A = p.kind === 'A'; M[A ? 'trimA' : 'trimC'].setMatrixAt(p.i[A ? 'trimA' : 'trimC'], body4);
        joint(body4, neck, nod, look, 0, tmp4); M[A ? 'maid' : 'cook'].setMatrixAt(p.i[A ? 'maid' : 'cook'], tmp4);
        joint(body4, shR, ...R, arm4); M.armR.setMatrixAt(i, arm4); M.handR.setMatrixAt(i, arm4); if (p.tool) M[p.tool].setMatrixAt(p.i[p.tool], arm4); joint(body4, shL, ...L, arm4); M.armL.setMatrixAt(i, arm4); M.handL.setMatrixAt(i, arm4);
        if (p.role === 'walk') M.tray.setMatrixAt(i - fixed, p.full ? joint(root4, vv.set(0, .93, -.72), 0, 0, 0, tmp4) : zero);
        const flatOn = y < .4 ? 1 : 0; dum.position.set(x, y + .018, z); dum.rotation.set(0, this.cast[0], 0); dum.scale.set(1.55 * p.k, 1, (flatOn ? this.cast[1] : .9) * p.k * 1.15); dum.updateMatrix(); M.shade.setMatrixAt(i, dum.matrix);
      });
      shut.forEach((i, k) => { const q = pots[i], j = Math.max(0, Math.sin(t * 9 + i) * Math.sin(t * 1.3 + i * 2)); dum.position.set(q[0], q[1] + .25 + j * .035, q[2]); dum.rotation.set(j * .05, 0, j * .04); dum.scale.setScalar(1); dum.updateMatrix(); lids.setMatrixAt(k, dum.matrix); });
      open.forEach((i, a) => { for (let k = 0; k < 7; k++) { const u = (t * .9 + k * .37 + i * .21) % 1, c = Math.floor(t * .9 + k * .37 + i * .21), an = (k * 2.4 + c * 1.7 + i) % 6.28, e = .15 + ((k * .31 + c * .47) % 1) * .4; dum.position.set(pots[i][0] + Math.cos(an) * e, pots[i][1] + .165, pots[i][2] + Math.sin(an) * e); dum.rotation.set(0, 0, 0); dum.scale.setScalar(Math.sin(u * 3.14) * 1.1 + .01); dum.updateMatrix(); bubs.setMatrixAt(a * 7 + k, dum.matrix); } });
      pots.forEach((q, i) => { for (let k = 0; k < 3; k++) { dum.position.set(q[0] + (k - 1) * .17, q[1] - 1.06, q[2] + .93); dum.rotation.set(0, t + k, 0); dum.scale.set(.9, .75 + .4 * Math.sin(t * 11 + k * 2 + i) + .2 * Math.sin(t * 17 + i * 3), .5); dum.updateMatrix(); fires.setMatrixAt(i * 3 + k, dum.matrix); } });
      if (this.drift) this.drift(t);
      for (const o of [...this.court, lids, bubs, fires]) o.instanceMatrix.needsUpdate = true;
      this.steam.forEach((o, i) => { const u = (t * .22 + i * .371) % 1, q = o.userData.q; o.position.set(q[0] + Math.sin(t * .8 + i) * .22 * u, q[1] + .35 + u * 3, q[2] + .15 * Math.sin(i * 2 + t * .5)); o.scale.set(.8 + u * 1.9, 1 + u * 2.1, 1); o.material.opacity = Math.sin(Math.min(1, u * 1.25) * 3.14) * .42; });
      this.lamps.forEach((o, i) => { o.intensity = this.lampK * (1 + .16 * Math.sin(t * 9 + i * 2) + .1 * Math.sin(t * 23)); });
    };
    this.lamps = [[KX, 2.6, KZ + .2], [13, 1.6, 40]].map((q) => { const o = new T.PointLight(0xff9a48, 0, 22, 1.6); o.position.set(...q); S.add(o); return o; });
    this.count = { tree: near.reduce((a, L) => a + L.length, 1) + far.length, men: P.length, jar: jars.length, tile: tileCount };
    const put = (b, m, cast) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(b.m, 1)); g.setIndex(b.i); g.computeVertexNormals(); const o = new T.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; S.add(o); return o; };
    const base = { vertexColors: true, side: T.DoubleSide, roughness: .88, metalness: 0 };
    const mm = this.skin(new T.MeshStandardMaterial(base)); put(main, mm, true); this.ribs = put(ribs, mm, false); this.glow = this.skin(new T.MeshStandardMaterial(base), 0, false, 0); put(door, this.glow, false); put(hill, this.skin(this.inkMaterial(T, base), 2), false);
    // 박석 마당과 연못
    const pc = document.createElement('canvas'); pc.width = pc.height = 512; const g = pc.getContext('2d'); g.fillStyle = '#c9bea6'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = -40; x < 512;) { const w = 30 + rnd() * 34, l = 176 + rnd() * 34; g.fillStyle = `rgb(${l + 14},${l + 4},${l - 18})`; g.fillRect(x + 1.5, y + 1.5, w - 3, 29); x += w; }
    const pt = new T.CanvasTexture(pc); pt.wrapS = pt.wrapT = T.RepeatWrapping; pt.repeat.set(5, 6); pt.encoding = T.sRGBEncoding; pt.anisotropy = 8;
    const flat = (w, d, x, y, z, m) => { const o = new T.Mesh(new T.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); o.receiveShadow = true; S.add(o); };
    const pm = this.skin(new T.MeshStandardMaterial({ map: pt, roughness: .95 }), 2); flat(84, 92, 0, .02, 1, pm);
    // 현판 (오른쪽에서 왼쪽으로 읽는 옛 가로쓰기)
    const sign = (txt, x, y, z, w, h) => { const c = document.createElement('canvas'); c.width = 460; c.height = 190; const k = c.getContext('2d'); k.fillStyle = '#16181a'; k.fillRect(0, 0, 460, 190); k.fillStyle = '#e0b95c'; k.font = "700 132px 'Gowun Batang','Noto Serif KR','Noto Serif CJK KR',serif"; k.textAlign = 'center'; k.textBaseline = 'middle'; [...txt].forEach((q, i) => k.fillText(q, 84 + i * 146, 102)); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: .7, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .3 })); o.position.set(x, y, z); S.add(o); };
    sign('殿政勤', 0, 18, 6.48, 4.4, 1.82);
    this.neon(T, KX, 5.55, KZ + 5.95);
    this.sacks(T); this.promo(T);
    // 산자락 안개
    const mc = document.createElement('canvas'); mc.width = 256; mc.height = 128; const q = mc.getContext('2d'); q.scale(1, .5); const rg = q.createRadialGradient(128, 128, 0, 128, 128, 128); rg.addColorStop(0, 'rgba(255,255,255,.85)'); rg.addColorStop(.5, 'rgba(255,255,255,.38)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = rg; q.fillRect(0, 0, 256, 256);
    const mt = new T.CanvasTexture(mc); this.mist = []; for (let i = 0; i < 22; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: mt, transparent: true, depthWrite: false, fog: false, toneMapped: false, opacity: .72 })), a = -2.5 + 5 * i / 21; s.position.set(Math.sin(a) * 330 - 10, 24 + rnd() * 26, -Math.cos(a) * 300 - 30); const w = 170 + rnd() * 130; s.scale.set(w, w * .24, 1); S.add(s); this.mist.push(s); }
    this.steam = []; pots.forEach((q, i) => { if (shut.includes(i)) return; for (let k = 0; k < 4; k++) { const o = new T.Sprite(new T.SpriteMaterial({ map: mt, transparent: true, depthWrite: false, fog: false, toneMapped: false, opacity: 0 })); o.userData.q = q; S.add(o); this.steam.push(o); this.mist.push(o); } }); // 김
    this.cast = [0, 2]; this.act(0);
  }
  renderVals() {
    const s = this.state, look = (on) => ({ on, bg: on ? '#1f3a42' : 'transparent', fg: on ? '#ffffff' : '#16262b' });
    return {
      brook: s.view === '개울' || s.flow, flow: s.flow, flowText: s.flow ? '물 보기' : '흐름 지도 보기', toggleFlow: () => { this.setState({ flow: !s.flow }); if (this.waterU) { this.waterU.uShow.value = s.flow ? 0 : 1; this.paint(); } },
      pine: s.view === '소나무', gen: s.gen, grown: s.grown, genUp: () => this.plant({ gen: Math.min(6, s.gen + 1) }), genDown: () => this.plant({ gen: Math.max(0, s.gen - 1) }), reseed: () => this.plant({ seed: 1 + Math.floor(Math.random() * 9000) }),
      note: s.note || '짓는 중', men: s.men, menBg: look(s.men).bg, menFg: look(s.men).fg,
      bloom: s.bloom, bloomBg: look(s.bloom).bg, bloomFg: look(s.bloom).fg, toggleBloom: () => { this.setState({ bloom: !this.state.bloom }); setTimeout(() => this.paint(), 30); },
      snow: s.snow, snowBg: look(s.snow).bg, snowFg: look(s.snow).fg, toggleSnow: () => { const on = !this.state.snow; this.setState({ snow: on }); this.setSnow(on); },
      ao: s.ao, aoBg: look(s.ao).bg, aoFg: look(s.ao).fg, toggleAo: () => { this.setState({ ao: !s.ao }); setTimeout(() => this.paint(), 30); },
      tex: s.tex, texBg: look(s.tex).bg, texFg: look(s.tex).fg, toggleTex: () => { this.setState({ tex: !s.tex }); if (this.pbrU) { this.pbrU.uPbr.value = s.tex ? 0 : 1; this.paint(); } },
      play: s.play, playBg: look(s.play).bg, playFg: look(s.play).fg, spin: s.spin, spinBg: look(s.spin).bg, spinFg: look(s.spin).fg,
      togglePlay: () => { this.setState({ play: !s.play }); setTimeout(() => this.run(), 30); }, toggleSpin: () => { this.setState({ spin: !s.spin }); setTimeout(() => this.run(), 30); },
      toggleMen: () => { const men = !s.men; this.setState({ men }); if (this.court) { this.court.forEach((o) => { o.visible = men; }); this.paint(); } },
      canvasRef: this.canvasRef, veilRef: this.veilRef, linkRef: this.linkRef, failed: s.failed,
      views: Object.keys(this.V).map((name) => ({ name, ...look(s.view === name), pick: () => this.go(name) })),
      times: Object.keys(this.TM).map((name) => ({ name, ...look(s.time === name), pick: () => { this.setState({ time: name }); if (this.R) this.light(name); } })),
      zoomIn: () => this.zoom(.82), zoomOut: () => this.zoom(1.22)
    };
  }
}

(function () { var k = new Component({}), $ = function (i) { return document.getElementById(i); };
  if (!window.THREE) { $('fail').hidden = false; return; }
  k.veilRef($('veil')); try { k.canvasRef($('scene')); } catch (e) { console.error(e); $('fail').hidden = false; }
  $('wait').hidden = true; })();
