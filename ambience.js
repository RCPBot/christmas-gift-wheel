/* Backgrounds, snow, string lights, sound. Exposes window.Amb. */
var Amb = (function () {
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scenesEl = document.getElementById('scenes'), lightsEl = document.getElementById('lights');
  var W = 0, H = 0, portrait = false, scene = '';

  /* ---------- scenes: twinkle points measured on each illustration ---------- */
  var SC = {
    title: { w: 1920, h: 1080, bg: '#0b3d28', pts: [[1530,507,'#ff333b'],[1550,793,'#5fff93'],[1468,688,'#ff47bd'],[1738,744,'#ff874b'],[1505,743,'#ffaa45'],[1676,783,'#43ffa9'],[1553,367,'#65aaff'],[1712,644,'#ffa33c'],[1612,778,'#ff4ec3'],[1656,708,'#ff9e38'],[1561,724,'#2afff6'],[1587,537,'#34ff9e'],[1565,607,'#ffaa36'],[1432,526,'#5bafff'],[1579,643,'#33ffa1'],[1543,419,'#ffaf37'],[1637,613,'#e4ffa8'],[1438,724,'#5cffb5'],[1739,686,'#ffb05d'],[1489,579,'#ff9e45'],[1598,378,'#59ffa4'],[1529,643,'#ffcd7d'],[1613,347,'#ffa43d'],[1455,780,'#ff9639'],[1523,345,'#ffce41'],[1376,494,'#ff3dad'],[1468,392,'#3cfffb'],[1477,628,'#fffab6'],[1421,774,'#7fddff'],[1549,292,'#ff4fcf'],[1498,436,'#3fffb1'],[1404,411,'#ffcb69'],[1671,439,'#ffbb33'],[1600,308,'#e9ff36']], big: [[1533,92]] },
    village: { w: 1920, h: 1080, bg: '#16155c', pts: [[202,827,'#ffdcd5'],[297,884,'#e7cdff'],[1737,807,'#f4b5ff'],[474,1007,'#ff6944'],[1833,950,'#9fb2ff'],[1253,970,'#a0afff'],[1303,1030,'#ffab4a'],[1209,988,'#ff8676'],[628,939,'#a0abff'],[1332,1026,'#ffb94a'],[248,1006,'#bdbfff'],[1382,999,'#ff6f56'],[509,1004,'#ff6840'],[619,1007,'#ffe070'],[239,944,'#979fff'],[1732,869,'#ffe6d1'],[1712,911,'#9297ff'],[1074,949,'#9b93ff'],[586,1005,'#ffdf66'],[1145,957,'#92aeff'],[152,963,'#ffb9cc'],[316,939,'#90a7ff'],[219,896,'#a3a6ff'],[1168,1020,'#ff6195'],[1355,998,'#ff7563'],[602,939,'#95b3ff'],[210,860,'#999bff'],[1699,952,'#b5b0ff'],[1270,1032,'#ffb646'],[486,947,'#ff986d'],[304,915,'#8aa5ff'],[1131,1018,'#ff549e'],[947,962,'#95adff'],[545,925,'#ff8368']], big: [] },
    hearth: { w: 1920, h: 1080, bg: '#07393c', pts: [[1839,685,'#ff57e9'],[1716,554,'#ffcd26'],[1537,543,'#ffcf1f'],[1829,614,'#ff5c11'],[1498,547,'#ff5ce5'],[1280,608,'#ff60ef'],[1654,561,'#45ff53'],[1355,558,'#fff748'],[1277,692,'#2fff72'],[1842,569,'#65ff7a'],[1646,634,'#ffa483'],[1420,537,'#ffbd52'],[1722,634,'#ffb28b'],[1277,562,'#78ff9d'],[1592,555,'#467cff'],[1776,546,'#ffdbf2'],[1466,629,'#ffaf7c'],[1390,553,'#4dff62'],[1809,560,'#3994ff'],[1683,533,'#ff71ef']], big: [[1553,860],[1553,890],[1368,488],[1738,484]] },
    capsule: { w: 1920, h: 1080, bg: '#16165a', pts: [[1475,804,'#ffc598'],[1659,932,'#ffbc6d'],[1757,603,'#ffb86e'],[1855,878,'#baffd2'],[1228,131,'#ffbe96'],[1859,812,'#77ffcf'],[1344,845,'#65ffd1'],[1684,37,'#b6a7ff'],[1565,321,'#67ffd3'],[1742,417,'#ffba87'],[1807,746,'#befff3'],[1621,1038,'#b5e2ff'],[1838,374,'#55eaff'],[1760,183,'#ffcf90'],[1778,47,'#a0c0ff'],[1165,701,'#f3a1ff'],[1816,264,'#90b0ff'],[1692,833,'#bbfff2']], big: [] }
  };
  Object.keys(SC).forEach(function (k) {
    var s = SC[k], d = document.createElement('div'), h = '';
    s.pts.forEach(function (p, i) { h += '<i class="tw" style="left:' + p[0] / s.w * 100 + '%;top:' + p[1] / s.h * 100 + '%;color:' + p[2] + ';animation-delay:-' + (i * 0.73 % 3).toFixed(2) + 's"></i>'; });
    s.big.forEach(function (p, i) { h += '<i class="tw big" style="left:' + p[0] / s.w * 100 + '%;top:' + p[1] / s.h * 100 + '%;animation-delay:-' + i * 0.5 + 's"></i>'; });
    d.className = 'scene';
    d.innerHTML = '<div class="plate" style="background-image:url(img/' + k + '.jpg?2)">' + h + '</div>';
    scenesEl.appendChild(d); s.el = d; s.plate = d.firstChild;
  });
  function setScene(k) {
    if (k === scene) return;
    scene = k;
    Object.keys(SC).forEach(function (n) { SC[n].el.className = 'scene' + (n === k ? ' on' : ''); });
    scenesEl.style.background = SC[k].bg;
  }

  /* ---------- string lights ---------- */
  var bulbs = [], COL = ['#ffc52e', '#ff2f4e', '#2fd46b', '#ff5fc0', '#2fb4ff'];
  function buildLights() {
    var n = portrait ? 9 : 24, spans = portrait ? 2 : 4, path = '', h = '', i;
    for (i = 0; i <= 120; i++) path += (i ? 'L' : 'M') + (i / 120 * 1000).toFixed(1) + ' ' + sag(i / 120, spans).toFixed(1);
    for (i = 0; i < n; i++) { var x = (i + .5) / n, c = COL[i % 5]; h += '<b class="bulb" style="left:' + x * 100 + '%;top:' + sag(x, spans) + '%;background:' + c + ';color:' + c + '"></b>'; }
    lightsEl.innerHTML = '<svg viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="#07111f" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>' + h;
    bulbs = [].slice.call(lightsEl.querySelectorAll('.bulb'));
  }
  function sag(x, s) { return 4 + Math.abs(Math.sin(x * s * Math.PI)) * 40; }
  function flash(b, ms) { b.classList.add('lit'); setTimeout(function () { b.classList.remove('lit'); }, ms || 420); }
  function ripple(fromX) { bulbs.forEach(function (b, i) { var d = Math.abs((i + .5) / bulbs.length - fromX); setTimeout(function () { flash(b); }, d * 700); }); }
  setInterval(function () { if (bulbs.length && !calm) flash(bulbs[Math.random() * bulbs.length | 0], 900); }, 380);

  /* ---------- snow and confetti ---------- */
  var cv = document.getElementById('snow'), cx = cv.getContext('2d'), Q = .5, fl = [], conf = [], wind = 0, mx = -999, my = -999;
  function size() {
    W = window.innerWidth; H = window.innerHeight; portrait = H > W;
    document.documentElement.style.fontSize = (portrait ? W / 22 : Math.min(W / 96, H / 54)) + 'px';
    Q = W > 1000 ? .75 : 1; cv.width = W * Q; cv.height = H * Q;
    Object.keys(SC).forEach(function (k) {
      var st = SC[k].el.style, h = portrait ? H * .42 : Math.max(H, W * 9 / 16), w = h * 16 / 9;
      st.width = w + 'px'; st.height = h + 'px'; st.right = (portrait ? 0 : (W - w) / 2) + 'px'; st.bottom = portrait ? 0 : (H - h) / 2 + 'px';
      st.webkitMaskImage = st.maskImage = portrait ? 'linear-gradient(transparent, #000 30%)' : 'none';
    });
    fl = []; for (var i = 0; i < (portrait ? 34 : 60); i++) fl.push(flake(Math.random() * H));
    if (lite) fl.length = 22;
    buildLights();
  }
  function flake(y) { var z = .4 + Math.random(); return { x: Math.random() * W, y: y, z: z, r: z * H / 330, p: Math.random() * 6 }; }
  function burst(x, y, n) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = (.2 + Math.random()) * H / 260; conf.push({ s: 1, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - H / 500, r: H / 300 * (.5 + Math.random()), life: 1 }); } }
  function confetti() { if (calm) return; for (var i = 0; i < 110; i++) conf.push({ s: 0, x: W * (.15 + Math.random() * .7), y: -Math.random() * H * .5, vx: (Math.random() - .5) * 3, vy: H / 260 * (.6 + Math.random()), r: H / 90 * (.5 + Math.random() * .6), a: Math.random() * 6, life: 3, c: COL[i % 5] }); }
  var last = 0, slow = 0, lite = false, skip = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    /* Slower TVs: after about 2.5 seconds of sluggish frames, drop the decorative load and draw every third frame. */
    var gap = t - last;
    if (!lite && last && gap < 3000) { slow = gap > 42 ? slow + gap : Math.max(0, slow - gap); if (slow > 2500) { lite = true; document.documentElement.classList.add('lite'); fl.length = 22; } }
    if (lite && skip++ % 3) return;
    var d = Math.min(gap / 16.7, 6); last = t;
    cx.setTransform(Q, 0, 0, Q, 0, 0); cx.clearRect(0, 0, W, H);
    wind *= Math.pow(.97, d);
    var gold = scene === 'title' || scene === 'hearth';
    cx.fillStyle = gold ? '#ffdf94' : '#fff';
    fl.forEach(function (f, i) {
      f.y += f.z * d * H / (gold ? 1500 : 900); f.x += (wind * f.z + Math.sin(t / 1400 + f.p) * .35) * d;
      var dx = f.x - mx, dy = f.y - my, q = dx * dx + dy * dy, R = H * .13;
      if (q < R * R) { q = Math.sqrt(q) || 1; f.x += dx / q * 3 * d; f.y += dy / q * 3 * d; }
      if (f.y > H + 9) { fl[i] = flake(-9); return; }
      if (f.x < -9) f.x = W + 8; if (f.x > W + 9) f.x = -8;
      cx.globalAlpha = gold ? .25 + .4 * Math.abs(Math.sin(t / 700 + f.p)) : .35 + f.z * .35;
      cx.beginPath(); cx.arc(f.x, f.y, gold ? f.r * .6 : f.r, 0, 6.29); cx.fill();
    });
    conf = conf.filter(function (p) { return p.life > 0 && p.y < H + 30; });
    conf.forEach(function (p) {
      p.x += p.vx * d; p.y += p.vy * d; p.life -= .012 * d; cx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
      if (p.s) { p.vy += .06 * d; cx.fillStyle = gold ? '#ffdf94' : '#fff'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.29); cx.fill(); }
      else { p.a += .1 * d; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r * .3 * Math.cos(p.a * 2), p.r, p.r * .6 * Math.cos(p.a * 2)); cx.restore(); }
    });
    cx.globalAlpha = 1;
  }

  /* ---------- reactions ---------- */
  function lean(x, y) { if (!calm && !lite && SC[scene]) SC[scene].plate.style.transform = 'translate(' + ((.5 - x) * 2.6).toFixed(2) + '%,' + ((.5 - y) * 2.6).toFixed(2) + '%)'; }
  function centre(el) { var r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function moved(dir, el) { if (dir === 37) wind = -H / 130; if (dir === 39) wind = H / 130; var c = centre(el); lean(c[0] / W, c[1] / H); if (bulbs.length) flash(bulbs[Math.min(bulbs.length - 1, c[0] / W * bulbs.length | 0)]); }
  function pressed(x, y) { burst(x, y, 16); ripple(x / W); scenesEl.classList.remove('surge'); void scenesEl.offsetWidth; scenesEl.classList.add('surge'); setTimeout(function () { scenesEl.classList.remove('surge'); }, 720); }
  addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; lean(mx / W, my / H); });
  addEventListener('resize', size);
  size(); requestAnimationFrame(frame);

  /* ---------- sound: all synthesised, melodies are traditional ---------- */
  var ac, musG, fxG, timer, song = 0, fxOn = true, musOn = true, quiet = false;
  var N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var SONGS = [
    [.3, 'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4 R4'],
    [.3, 'G1.5 F.5 E1 D1 C1 D1 E1 C1 D.5 E.5 F.5 D.5 E1.5 D.5 C1 b1 C2 G1.5 F.5 E1 D1 C1 D1 E1 C1 D.5 E.5 F.5 D.5 E1.5 D.5 C1 b1 C2 D1.5 E.5 F1 D1 E1.5 F.5 G1 D1 E.5 F#.5 G1 A.5 B.5 +C1 B1 A1 G2 G1.5 F.5 E1 D1 C1 D1 E1 C1 A.5 A.5 A.5 A.5 G1.5 F.5 E1 D1 C2 R4'],
    [.34, 'g1 C1 C.5 D.5 C.5 b.5 a1 a1 a1 D1 D.5 E.5 D.5 C.5 b1 g1 g1 E1 E.5 F.5 E.5 D.5 C1 a1 g.5 g.5 a1 D1 b1 C2 R4']
  ];
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { ac = new A(); } catch (e) { return; }
    musG = ac.createGain(); fxG = ac.createGain(); musG.connect(ac.destination); fxG.connect(ac.destination);
    if (ac.resume) ac.resume();
    levels(); play();
  }
  function levels() { if (!ac) return; musG.gain.setTargetAtTime(musOn && !quiet ? .5 : 0, ac.currentTime, .25); fxG.gain.value = fxOn ? 1 : 0; }
  function tone(f, at, len, vol, type, out) {
    var o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.0005, at + len);
    o.connect(g); g.connect(out || fxG); o.start(at); o.stop(at + len + .05);
  }
  function play() {
    var s = SONGS[song++ % SONGS.length], t = ac.currentTime + .4;
    s[1].split(' ').forEach(function (x) {
      var m = /^(\+?)([A-Ga-gR])(#?)([\d.]+)$/.exec(x), len = parseFloat(m[4]) * s[0];
      if (m[2] !== 'R') {
        var low = m[2] === m[2].toLowerCase(), semi = N[m[2].toUpperCase()] + (m[3] ? 1 : 0) + (low ? -12 : 0) + (m[1] ? 12 : 0), f = 523.25 * Math.pow(2, semi / 12);
        tone(f, t, len + 1, .16, 'sine', musG); tone(f * 2, t, .5, .045, 'triangle', musG);
        if (parseFloat(m[4]) >= 1.5) tone(f / 2, t, len + .8, .07, 'sine', musG);
      }
      t += len;
    });
    clearTimeout(timer); timer = setTimeout(play, (t - ac.currentTime) * 1000);
  }
  var FX = {
    move: function (t) { tone(880, t, .06, .05, 'triangle'); },
    ok: function (t) { tone(784, t, .15, .12, 'triangle'); tone(1175, t + .07, .25, .12, 'triangle'); },
    tick: function (t) { tone(1500, t, .035, .1, 'square'); },
    land: function (t) { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, t + i * .09, .7, .15, 'triangle'); }); },
    beep: function (t) { tone(660, t, .16, .16, 'triangle'); },
    end: function (t) { tone(988, t, .9, .2, 'triangle'); tone(1319, t + .12, .9, .2, 'triangle'); },
    open: function (t) { [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { tone(f, t + i * .07, 1.1, .13, 'triangle'); tone(f * 2, t + i * .07, .5, .04); }); }
  };
  function fx(n) { if (ac && fxOn) FX[n](ac.currentTime); }

  return { setScene: setScene, moved: moved, pressed: pressed, centre: centre, confetti: confetti, init: init, fx: fx, calm: calm,
    sound: function (f, m, q) { fxOn = f; musOn = m; quiet = q; levels(); } };
})();
