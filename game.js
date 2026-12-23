/* The Christmas Gift Wheel: game rules, screens, remote control. */
(function () {
  var app = document.getElementById('app'), wheel = document.getElementById('wheel'), pointer = document.getElementById('pointer');
  var now = new Date(), Y = now.getMonth() < 6 ? now.getFullYear() - 1 : now.getFullYear();
  var START_PASSES = 2, MIN = 2, MAX = 100, BIG = 8, NAME = 16;

  var CAT = {
    unwrap:   { g: 'gift',     bg: '#0b8f47', fg: '#ffffff', n: ['Unwrap it', 'Déballage'] },
    fetch:    { g: 'gift',     bg: '#0b8f47', fg: '#ffffff', n: ['Fetch it', 'Va chercher'] },
    guess:    { g: 'gift',     bg: '#0b8f47', fg: '#ffffff', n: ['Guess it', 'Devine'] },
    twist:    { g: 'gift',     bg: '#0b8f47', fg: '#ffffff', n: ['Gift twist', 'Rebondissement'] },
    funny:    { g: 'funny',    bg: '#dc1734', fg: '#ffffff', n: ['Funny', 'Drôle'] },
    likely:   { g: 'family',   bg: '#ff74b4', fg: '#3a0420', n: ['Most likely', 'Qui de nous ?'] },
    group:    { g: 'family',   bg: '#ff8a1c', fg: '#2e1000', n: ['Together', 'Ensemble'] },
    question: { g: 'family', bg: '#1fcbd0', fg: '#04282f', n: ['Question', 'Question'] },
    heart:    { g: 'heart',    bg: '#8a1cb4', fg: '#ffffff', n: ['Heartwarming', 'Touchant'] },
    newyear:  { g: 'heart',    bg: '#1f4fe0', fg: '#ffffff', n: ['' + (Y + 1), '' + (Y + 1)] },
    surprise: { g: 'surprise', bg: '#ffc926', fg: '#2c1d02', n: ['Surprise', 'Surprise'] }
  };
  /* 20 equal slices: 8 gift challenges (40%), 4 funny (20%), 4 questions and family games (20%), 2 resolutions and emotions (10%), 2 passes and surprises (10%). */
  var SL = 'unwrap funny question fetch likely guess funny heart twist surprise unwrap funny question fetch group guess funny newyear twist surprise'.split(' ');

  var T = {
    title: ['The Christmas Gift Wheel', 'La roulette de Noël'],
    ed: ['{n} Edition', 'Édition {n}'], and: ['&', '&'],
    start: ['Start the game', 'Commencer'], cont: ['Continue the game', 'Continuer la partie'], fresh: ['New game', 'Nouvelle partie'],
    how: ['How to play', 'Règles du jeu'], players: ['Players', 'Joueurs'], lang: ['Language: English', 'Langue : français'], both: ['Language: English + français', 'Language: English + français'],
    remote: ['Use the remote’s arrows and OK, or just tap.', 'Utilise les flèches et OK, ou touche l’écran.'],
    tagline: ['A game for opening presents together', 'Un jeu pour ouvrir les cadeaux ensemble'], count2: ['{n} players', '{n} joueurs'],
    need: ['Add at least two players to begin.', 'Ajoute au moins deux joueurs pour commencer.'], newp: ['Player {n}: type a name', 'Joueur {n} : écris un prénom'], another: ['Next player', 'Joueur suivant'],
    pick: ['{n}, pick a gift from under the tree.', '{n}, choisis un cadeau sous le sapin.'], who: ['Who is it for? Leave it under the tree for now.', 'Pour qui est-il ? Laisse-le sous le sapin pour l’instant.'], whose: ['Who is that gift for?', 'Pour qui est ce cadeau ?'],
    got: ['I have the gift', 'J’ai le cadeau'], flip: ['Flip the coin', 'Lancer la pièce'], coin0: ['Heads! Open the first gift first.', 'Pile ! Ouvre d’abord le premier cadeau.'], coin1: ['Tails! Open the second gift first.', 'Face ! Ouvre d’abord le deuxième cadeau.'], coinw: ['The other one goes back under the tree.', 'L’autre retourne sous le sapin.'],
    allopen: ['All presents are open', 'Tous les cadeaux sont ouverts'],
    spinT: ['{n}, spin for your gift.', '{n}, fais tourner la roulette.'], spin: ['Spin the wheel', 'Tourner la roulette'],
    first: ['First pick: {c} Now spin again.', 'Premier défi : {c} Encore un tour.'],
    twice0: ['Two spins. Keep the one you like best.', 'Deux tours. Garde ton défi préféré.'],
    withP: ['{p} will do this challenge with you.', '{p} fera ce défi avec toi.'], swapP: ['{p} will do this challenge for you.', '{p} fera ce défi à ta place.'],
    done: ['Challenge done', 'Défi réussi'], usep: ['Use a free pass ({n} left)', 'Utiliser un joker (reste : {n})'],
    openit: ['Open the gift', 'Ouvrir le cadeau'], takep: ['Take the extra pass', 'Prendre le joker'],
    timer: ['Start {n} seconds', 'Lancer {n} secondes'], count: ['Count to three', 'Compter jusqu’à trois'],
    point: ['Point now', 'Pointez du doigt'], voted: ['Who got the most fingers?', 'Qui a été le plus désigné ?'], tie: ['It’s a tie', 'Égalité'],
    time: ['Time’s up', 'Temps écoulé'], again2: ['Again', 'Encore'],
    rps: ['Who won? They pick the next gift.', 'Qui a gagné ? Cette personne choisit le prochain cadeau.'], rpsb: ['We have a winner', 'On a un gagnant'],
    spintwo: ['Spin twice', 'Tourner deux fois'], favq: ['{n}, which one do you want?', '{n}, lequel veux-tu ?'],
    partner: ['Choose a partner', 'Choisir un partenaire'], partq: ['Who joins you?', 'Qui joue avec toi ?'],
    swap: ['Find a volunteer', 'Trouver un volontaire'], swapq: ['Who will take your challenge?', 'Qui prend ton défi ?'], nobody: ['Nobody, I’ll do it myself', 'Personne, je le fais'],
    open: ['Open your gift, {n}!', 'Ouvre ton cadeau, {n} !'], passed: ['Free pass used. No challenge this time.', 'Joker utilisé. Pas de défi cette fois.'],
    next: ['Next gift', 'Cadeau suivant'], robot: ['{n} is still a robot', '{n} est encore un robot'],
    menu: ['Menu', 'Menu'], resume: ['Back to the game', 'Retour au jeu'], undo: ['Undo last step', 'Annuler la dernière étape'],
    muson: ['Music: on', 'Musique : oui'], musoff: ['Music: off', 'Musique : non'], fxon: ['Sounds: on', 'Sons : oui'], fxoff: ['Sounds: off', 'Sons : non'], quit: ['Title screen', 'Écran titre'],
    who2: ['Who is playing?', 'Qui joue ?'], edit: ['Choose a name to change it.', 'Choisis un nom pour le modifier.'], add: ['Add a player', 'Ajouter un joueur'],
    pet: ['Pet: {n}', 'Animal : {n}'], nopet: ['none', 'aucun'], ok: ['Done', 'Terminé'], rem: ['Remove', 'Retirer'], space: ['Space', 'Espace'], del: ['Delete', 'Effacer'],
    caps: ['One last thing: the time capsule', 'Une dernière chose : la capsule temporelle'],
    capsub: ['On a piece of paper, each person secretly writes:', 'Chacun écrit secrètement trois choses sur un papier :'],
    cap1: ['A personal wish for {y1}', 'Un souhait personnel pour {y1}'], cap2: ['A wish for our family', 'Un souhait pour notre famille'], capn: ['Seal all {n} answers in an envelope until Christmas {y1}.', 'Placez les {n} réponses dans une enveloppe fermée, à ouvrir à Noël {y1}.'], cap3: ['A prediction about our future', 'Une prédiction sur notre avenir'],
    seal: ['The envelope is sealed', 'L’enveloppe est scellée'], more: ['Wait, more gifts', 'Attends, encore des cadeaux'],
    see: ['Open it together on Christmas Day {y1}.', 'À ouvrir ensemble le jour de Noël {y1}.'],
    stats: ['{g} gifts opened, {d} challenges completed.', '{g} cadeaux ouverts, {d} défis réussis.'], again: ['Back to the title', 'Retour au titre']
  };
  var RULES = [
    ['Take turns choosing a gift from under the tree. It can be for anyone.', 'Chacun choisit à tour de rôle un cadeau sous le sapin, peu importe son destinataire.'],
    ['Whoever the gift is for spins the wheel before opening it.', 'Le destinataire fait tourner la roulette avant de pouvoir ouvrir son cadeau.'],
    ['Do the challenge, then open the gift. Some challenges are for everyone.', 'Il doit réaliser le défi indiqué. Certaines cases impliquent tous les participants.'],
    ['Each player has two free passes for the whole game.', 'Chacun dispose de deux jokers pour toute la partie.'],
    ['Completed challenges leave the wheel. Skipped ones can come back.', 'Les défis réussis quittent la roulette. Les défis passés peuvent revenir.']
  ];

  /* ---------- state ---------- */
  function fresh(old) {
    return { v: 1, pl: (old ? old.pl.map(function (p) { return p.n; }) : []).map(function (n) { return { n: n, p: START_PASSES }; }),
      pet: old ? old.pet : '', lang: old ? old.lang : 'en', mus: old ? old.mus : 1, fx: old ? old.fx : 1,
      ph: '', turn: 0, ov: -1, ch: 0, rec: 0, used: [], gifts: 0, done: 0, robot: -1, aw: [], cur: -1, mode: '', opts: [], who: -1, pend: -1, last: -1, skip: 0 };
  }
  var S = load() || fresh(), view = 'title', sub = null, menu = false, spinning = false, hist = [], lock = 0, rot = 0, edit = -1, buf = '', keys = false, tm;

  /* The game is kept in the page address, so a refresh or a TV going to sleep does not lose it. */
  function save() { try { history.replaceState(null, '', '#g=' + btoa(unescape(encodeURIComponent(JSON.stringify(S))))); } catch (e) {} }
  function load() {
    try {
      var s = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3)))));
      var num = ['turn', 'ov', 'ch', 'rec', 'gifts', 'done', 'robot', 'cur', 'who', 'pend', 'last'].every(function (k) { return typeof s[k] === 'number'; });
      /* A link can be edited by anyone, so every value is checked before it is used. */
      var int = function (x, lo, hi) { return typeof x === 'number' && x % 1 === 0 && x >= lo && x < hi; }, N = s.pl.length, C = CHALLENGES.length;
      var ids = function (a) { return Array.isArray(a) && a.length <= C && a.every(function (x) { return int(x, 0, C); }); };
      var safe = Array.isArray(s.pl) && s.pl.every(function (p) { return p && typeof p.n === 'string' && p.n.length <= NAME && int(p.p, 0, 100); }) &&
        typeof s.pet === 'string' && s.pet.length <= NAME && ['en', 'both', 'fr'].indexOf(s.lang) >= 0 && ['', 'twice', 'with', 'swap', 'self'].indexOf(s.mode) >= 0 &&
        ids(s.used) && ids(s.opts) && Array.isArray(s.aw) && s.aw.every(function (a) { return Array.isArray(a) && int(a[0], 0, C) && !!CHALLENGES[a[0]].a && int(a[1], 0, N); }) &&
        int(s.cur, ['card', 'open'].indexOf(s.ph) >= 0 ? 0 : -1, C) && int(s.last, -1, C) && int(s.gifts, 0, 1e5) && int(s.done, 0, 1e5) &&
        (!s.ph || int(s.turn, 0, N) && int(s.ch, 0, N) && int(s.rec, 0, N)) && ['ov', 'who', 'pend', 'robot'].every(function (k) { return int(s[k], -1, N); }) &&
        (['with', 'swap'].indexOf(s.mode) < 0 || s.who >= 0);
      return safe && s.v === 1 && num && s.pl.length >= (s.ph ? MIN : 0) && s.pl.length <= MAX && ['', 'choose', 'wheel', 'card', 'fav', 'open', 'caps', 'end'].indexOf(s.ph) >= 0 && s.used.length >= 0 && s.aw.length >= 0 ? s : null;
    } catch (e) { return null; }
  }
  function go(fn) { hist.push(JSON.stringify(S)); if (hist.length > 60) hist.shift(); sub = null; fn(); save(); render(); }

  /* ---------- text ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function L() { return S.lang === 'fr' ? 1 : 0; }
  function sp(s) { return s.replace(/ ([?!:])/g, '\u00a0$1'); }
  function t(k, v) { var s = T[k][L()]; v = v || {}; v.y = Y; v.y1 = Y + 1; return sp(s.replace(/\{(\w+)\}/g, function (m, x) { return esc(v[x]); })); }
  function dn(n) { return L() && n === 'Mom' ? 'Maman' : n; }
  function nm(i) { return dn(S.pl[i].n); }
  function ctext(id, l) {
    var c = CHALLENGES[id], three = S.pl.length === 3;
    var v = { y: Y, y1: Y + 1, pet: S.pet || ['a hungry dog', 'un chien affamé'][l], pets: ['the pets', 'les animaux'][l] };
    return esc(sp((l ? c.fr : c.en).replace(/\[([^|\]]*)\|([^|\]]*)(?:\|([^\]]*))?\]/g, function (m, a, b, c) { return three ? a : c !== undefined && S.pl.length > BIG ? c : b; }).replace(/\{(\w+)\}/g, function (m, x) { return v[x]; })));
  }
  function cname(c) { return CAT[c].n[L()]; }
  function tag(id) { var c = CAT[CHALLENGES[id].c]; return '<span class="tag" style="background:' + c.bg + ';color:' + c.fg + '">' + cname(CHALLENGES[id].c) + '</span>'; }
  function both(id) { return '<p class="big">' + ctext(id, L()) + '</p>' + (S.lang === 'both' ? '<p class="fr" lang="fr">' + ctext(id, 1) + '</p>' : ''); }
  function b(act, label, cls, x) { return '<button class="b ' + (cls || '') + '" data-a="' + act + '"' + (x === undefined ? '' : ' data-x="' + x + '"') + '>' + label + '</button>'; }
  /* A few players get big buttons. A crowd gets a scrolling grid, with any extra choices above it so they stay close. */
  function people(act, skip, extra) {
    var big = S.pl.length > BIG, h = S.pl.map(function (p, i) { return i === skip ? '' : b(act, esc(dn(p.n)), big ? 'nm' : 'lg', i); }).join('');
    extra = extra || '';
    return big ? (extra ? '<div class="row">' + extra + '</div>' : '') + '<div class="names">' + h + '</div>' : '<div class="row">' + h + extra + '</div>';
  }

  /* ---------- drawing challenges ---------- */
  function same(i, list) { return list.some(function (j) { return j === i || CHALLENGES[i].tw && CHALLENGES[i].tw === CHALLENGES[j].tw; }); }
  function pool(cat) { var r = []; CHALLENGES.forEach(function (c, i) { if (c.c === cat && !same(i, S.used) && !same(i, S.opts) && i !== S.last && !(c.c === 'likely' && c.pet && !S.pet)) r.push(i); }); return r; }
  /* What each slice currently offers. An empty category borrows from its own group; if the whole group is empty the slice goes dark. */
  function slices() {
    var have = {}; Object.keys(CAT).forEach(function (k) { have[k] = pool(k).length; });
    return SL.map(function (c) {
      if (S.mode && c === 'surprise') return null;
      if (have[c]) return c;
      return Object.keys(CAT).filter(function (k) { return CAT[k].g === CAT[c].g && have[k]; })[0] || null;
    });
  }
  function live() {
    var s = slices();
    if (!s.some(Boolean)) { S.used = S.opts.slice(); S.last = -1; s = slices(); }
    return s;
  }

  function drawWheel() {
    var c = wheel.getContext('2d'), R = 600, s = live(), st = Math.PI / 10;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1200, 1200); c.translate(R, R);
    c.beginPath(); c.arc(0, 0, R - 2, 0, 7); var rim = c.createRadialGradient(0, 0, R - 26, 0, 0, R); rim.addColorStop(0, '#c87400'); rim.addColorStop(.45, '#ffe48a'); rim.addColorStop(1, '#d98200'); c.fillStyle = rim; c.fill();
    /* Light falls off toward the centre and the rim, so each slice looks curved and glossy. */
    var sh = c.createRadialGradient(0, 0, 60, 0, 0, R - 24); sh.addColorStop(0, 'rgba(25,0,50,.42)'); sh.addColorStop(.42, 'rgba(25,0,50,0)'); sh.addColorStop(.78, 'rgba(255,255,255,.1)'); sh.addColorStop(.93, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(25,0,50,.28)');
    s.forEach(function (k, i) {
      var m = k ? CAT[k] : { bg: '#2b2a63', fg: '#6a69a8' };
      c.save(); c.rotate(i * st);
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 24, Math.PI - st / 2, Math.PI + st / 2); c.closePath();
      c.fillStyle = m.bg; c.fill(); c.fillStyle = sh; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff1c9'; c.stroke();
      if (k) { c.fillStyle = m.fg; c.font = '700 47px Switzer, sans-serif'; c.textBaseline = 'middle'; c.fillText(cname(k), -R + 62, 3, 330); }
      c.beginPath(); c.arc((-R + 13) * Math.cos(st / 2), (-R + 13) * Math.sin(st / 2), 8, 0, 7); c.fillStyle = '#fffbe6'; c.shadowColor = '#fff2a8'; c.shadowBlur = 12; c.fill();
      c.restore();
    });
  }
  function turnTo(r) { wheel.style.transform = 'rotate(' + r + 'deg)'; }

  function spin() {
    if (spinning) return;
    var s = live(), ok = []; s.forEach(function (k, i) { if (k) ok.push(i); });
    var i = ok[Math.random() * ok.length | 0], p = pool(s[i]), id = p[Math.random() * p.length | 0];
    var from = rot % 360, to = -i * 18 + (Math.random() * 13 - 6.5);
    while (to < from + 360 * (Amb.calm ? 1 : 3)) to += 360;
    var dur = Amb.calm ? 4000 : 6000, el = 0, prev = 0, lastT = Math.floor((from + 9) / 18), kick = 0;
    spinning = true; sub = null; Amb.sound(!!S.fx, !!S.mus, true);
    app.querySelector('.act').style.visibility = 'hidden';
    var hb = app.querySelector('.hud .b'); if (hb) hb.style.visibility = 'hidden';
    requestAnimationFrame(function step(n) {
      /* A stalled TV frame advances the spin by at most 0.2 s, so turns are never skipped. */
      if (prev) el += Math.min(n - prev, 200); prev = n;
      var k = Math.min(el / dur, 1), e = 1 - Math.pow(1 - k, 2.4);
      rot = from + (to - from) * e; turnTo(rot);
      var q = Math.floor((rot + 9) / 18); if (q !== lastT) { lastT = q; kick = -16; Amb.fx('tick'); }
      kick *= .8; pointer.style.transform = 'rotate(' + kick.toFixed(1) + 'deg)';
      if (k < 1) return requestAnimationFrame(step);
      pointer.style.transform = ''; Amb.fx('land');
      setTimeout(function () { spinning = false; go(function () { landed(id); }); }, 900);
    });
  }
  function landed(id) {
    if (S.mode === 'twice') { S.opts.push(id); S.ph = S.opts.length < 2 ? 'wheel' : 'fav'; return; }
    S.cur = id; S.ph = 'card';
  }
  function use(id) { if (S.used.indexOf(id) < 0) S.used.push(id); }
  function finish(skip) {
    if (skip) { S.pl[S.rec].p--; S.last = S.cur; } else { use(S.cur); S.done++; S.last = -1; }
    S.skip = skip ? 1 : 0; S.ph = 'open'; S.gifts++;
    S.robot = !skip && CHALLENGES[S.cur].k === 'robot' ? (S.mode === 'swap' ? S.who : S.rec) : -1;
  }

  /* ---------- actions ---------- */
  var A = {
    setup: function () { S = fresh(S); hist = []; save(); view = 'setup'; render(); },
    start: function () { if (S.pl.length < MIN) return; var n = fresh(S); hist = []; S = n; view = 'game'; go(function () { S.ph = 'choose'; }); hist = []; },
    cont: function () { view = 'game'; render(); },
    how: function () { view = 'rules'; render(); }, title: function () { view = 'title'; menu = false; render(); },
    players: function () { menu = false; view = 'setup'; render(); },
    lang: function () { S.lang = { en: 'both', both: 'fr', fr: 'en' }[S.lang]; save(); render('lang'); },
    mus: function () { S.mus = S.mus ? 0 : 1; save(); render('mus'); }, fx: function () { S.fx = S.fx ? 0 : 1; save(); render('fx'); },
    menu: function () { clearInterval(tm); sub = null; menu = true; render(); }, resume: function () { menu = false; render(); },
    undo: function () { if (hist.length) S = JSON.parse(hist.pop()); menu = false; sub = null; save(); render(); },
    rec: function (x) { go(function () { S.rec = x; S.mode = ''; S.opts = []; S.who = -1; S.pend = -1; S.ph = 'wheel'; }); },
    caps: function () { go(function () { S.ph = 'caps'; }); }, more: function () { go(function () { S.ph = 'choose'; }); },
    seal: function () { go(function () { S.ph = 'end'; }); Amb.fx('open'); Amb.confetti(); },
    over: function () { S = fresh(S); hist = []; save(); view = 'title'; render(); },
    spin: spin,
    done: function () { go(function () { finish(false); }); reveal(); },
    pass: function () { go(function () { finish(true); }); reveal(); },
    extra: function () { go(function () { S.pl[S.rec].p++; finish(false); }); reveal(); },
    nextpick: function () { go(function () { S.pend = S.rec; finish(false); }); reveal(); },
    rps: function () { sub = { k: 'rps' }; render(); },
    rpsw: function (x) { go(function () { S.pend = x; finish(false); }); reveal(); },
    twice: function () { go(function () { use(S.cur); S.mode = 'twice'; S.opts = []; S.ph = 'wheel'; }); },
    fav: function (x) { go(function () { S.cur = x; S.opts = []; S.ph = 'card'; }); },
    partner: function () { sub = { k: 'partner' }; render(); }, swap: function () { sub = { k: 'swap' }; render(); },
    withp: function (x) { go(function () { use(S.cur); S.mode = 'with'; S.who = x; S.ph = 'wheel'; }); },
    swapp: function (x) { go(function () { use(S.cur); S.mode = x < 0 ? 'self' : 'swap'; S.who = x; S.ph = 'wheel'; }); },
    size: function () { sub = { k: 'whose' }; render(); },
    whose: function (x) { go(function () { S.rec = x; finish(false); }); reveal(); },
    coin: function () { sub = { k: 'flip' }; render(); Amb.fx('tick'); setTimeout(function () { if (sub && sub.k === 'flip') { sub = { k: 'coin', r: Math.random() < .5 ? 0 : 1 }; Amb.fx('land'); render(); } }, 1700); },
    timer: function () { run(CHALLENGES[S.cur].t, function () { sub = { k: 'time' }; Amb.fx('end'); render(); }); },
    count: function () { run(3, function () { sub = { k: 'point' }; Amb.fx('end'); render(); setTimeout(function () { if (sub && sub.k === 'point') { sub = { k: 'vote' }; render(); } }, 2200); }); },
    vote: function (x) { go(function () { if (x >= 0) S.aw.push([S.cur, x]); finish(false); }); reveal(); },
    next: function () { go(function () {
      if (S.ov < 0) S.turn = (S.turn + 1) % S.pl.length;
      S.ov = S.pend; S.pend = -1; S.ch = S.ov >= 0 ? S.ov : S.turn; S.mode = ''; S.cur = -1; S.ph = 'choose'; }); },
    /* players */
    name: function (x) { edit = x; buf = S.pl[x].n; view = 'kb'; render(); }, pet: function () { edit = -2; buf = S.pet; view = 'kb'; render(); },
    add: function () { if (S.pl.length >= MAX) return A.players(); edit = S.pl.length; buf = ''; view = 'kb'; render(keys ? 'another' : ''); },
    another: function () { if (!buf.trim()) return A.players(); keepName(); A.add(); },
    rem: function () { S.pl.splice(edit, 1); save(); view = 'setup'; render(); },
    key: function (x) { type(x); }, del: function () { buf = buf.slice(0, -1); showName(); },
    kbok: function () { keepName(); view = 'setup'; render(); }
  };
  function keepName() {
    var v = buf.trim();
    if (S.ph) hist.push(JSON.stringify(S));
    if (edit === -2) S.pet = v; else if (v) { if (edit < S.pl.length) S.pl[edit].n = v; else S.pl.push({ n: v, p: START_PASSES }); }
    save();
  }
  function reveal() { Amb.fx('open'); Amb.confetti(); }
  function type(ch) { if (buf.length < NAME) { buf += !buf || /[\s-]$/.test(buf) ? ch : ch.toLowerCase(); showName(); } }
  function showName() { app.querySelector('.kbname').textContent = buf || '\u00a0'; }
  function run(n, end) {
    clearInterval(tm); sub = { k: 'run', n: n }; render(); Amb.fx('beep');
    tm = setInterval(function () { n--; if (n <= 0) { clearInterval(tm); return end(); } sub.n = n; var e = app.querySelector('.count'); if (e) e.textContent = n; if (n <= 5) Amb.fx('beep'); }, 1000);
  }

  /* ---------- screens ---------- */
  function hud(me) {
    var big = S.pl.length > 4;
    return '<header class="hud">' + S.pl.map(function (p, i) {
      if (big && i !== me) return '';
      var k = '', j; for (j = 0; j < Math.max(START_PASSES, p.p); j++) k += '<i class="tick' + (j < p.p ? '' : ' off') + '"></i>';
      return '<div class="pl' + (i === me ? ' me' : '') + '" aria-label="' + esc(dn(p.n)) + ': ' + esc(p.p) + '">' + esc(dn(p.n)) + k + '</div>';
    }).join('') + (big ? '<div class="pl">' + t('count2', { n: S.pl.length }) + '</div>' : '') + (S.robot >= 0 && S.ph !== 'open' ? '<div class="robot">' + t('robot', { n: nm(S.robot) }) + '</div>' : '') + b('menu', t('menu'), 'sm') + '</header>';
  }
  function wrap(inner, me) { return '<section class="screen">' + (me === undefined ? '' : hud(me)) + '<div class="mid">' + inner + '</div></section>'; }

  var V = {
    title: function () {
      var n = S.pl.map(function (p) { return dn(p.n); }), on = !!S.ph;
      var ed = !n.length ? t('tagline') : n.length > 4 ? t('count2', { n: n.length }) : t('ed', { n: n.length > 1 ? n.slice(0, -1).join(', ') + ' & ' + n[n.length - 1] : n[0] });
      return wrap('<h1>' + t('title') + '</h1><p class="sub">' + ed + '</p><div class="row">' + (on ? b('cont', t('cont'), 'lg') + b('setup', t('fresh'), 'lg') : b('players', t('start'), 'lg')) + '</div><div class="row" style="margin-top:.4rem">' +
        b('how', t('how'), 'sm') + (on ? b('players', t('players'), 'sm') : '') + b('lang', t(S.lang === 'both' ? 'both' : 'lang'), 'sm') + '</div><p class="hint">' + t('remote') + '</p>');
    },
    rules: function () { return wrap('<h2>' + t('how') + '</h2><ol class="rules">' + RULES.map(function (r) { return '<li>' + r[L()] + '</li>'; }).join('') + '</ol><div class="row">' + b('title', t('ok'), 'lg') + '</div>'); },
    setup: function () {
      var n = S.pl.length, ready = n >= MIN;
      return wrap('<h2>' + t('who2') + '</h2><p class="sub">' + (ready ? (n > BIG ? t('count2', { n: n }) + '. ' : '') + t('edit') : t('need')) + '</p><div class="row">' +
        (S.ph ? b('cont', t('resume')) : ready ? b('start', t('start')) : '') + (n < MAX ? b('add', t('add')) : '') + b('pet', t('pet', { n: S.pet || T.nopet[L()] })) + (S.ph ? '' : b('title', t('quit'))) + '</div>' + (n ? people('name') : ''));
    },
    kb: function () {
      var k = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÉÈÇ-'.split('').map(function (c) { return b('key', c, '', c); }).join('');
      var neu = edit >= S.pl.length;
      return wrap((neu ? '<p class="kbl">' + t('newp', { n: edit + 1 }) + '</p>' : '') + '<div class="kbname">' + (esc(buf) || '&nbsp;') + '</div><div class="kb">' + k + b('key', t('space'), 'w sm', ' ') + b('del', t('del'), 'w sm') +
        (edit >= 0 && edit < S.pl.length && !S.ph ? b('rem', t('rem'), 'w sm') : '') + (neu && edit < MAX - 1 ? b('another', t('another'), 'w sm') : '') + b('kbok', t('ok'), 'w sm') + '</div>');
    },
    choose: function () { return wrap('<h2>' + t('pick', { n: nm(S.ch) }) + '</h2><p class="sub">' + t('who') + '</p>' + (S.pl.length > BIG ? people('rec', -1, S.gifts ? b('caps', t('allopen'), 'sm') : '') : people('rec') + (S.gifts ? '<div class="row" style="margin-top:.6rem">' + b('caps', t('allopen'), 'sm') + '</div>' : '')), S.ch).replace('class="mid"', 'class="mid pick"'); },
    wheel: function () {
      var m = S.mode, s = m === 'twice' ? (S.opts.length ? t('first', { c: '~' }).replace('~', ctext(S.opts[0], L())) : t('twice0')) : m === 'with' ? t('withP', { p: nm(S.who) }) : m === 'swap' ? t('swapP', { p: nm(S.who) }) : '';
      return wrap('<div class="narrow"><h2>' + t('spinT', { n: nm(S.rec) }) + '</h2>' + (s ? '<p class="sub">' + s + '</p>' : '') + '<div class="row act">' + b('spin', t('spin'), 'lg') + '</div></div>', S.rec);
    },
    card: function () {
      var c = CHALLENGES[S.cur], k = sub && sub.k, h = '<div class="card">' + tag(S.cur), f = '';
      if (k === 'run') h += '<div class="count">' + sub.n + '</div><p class="fr">' + ctext(S.cur, L()) + '</p>';
      else if (k === 'point') h += '<p class="count" style="font-size:8rem">' + t('point') + '</p>';
      else if (k === 'flip') h += '<div class="coin"></div>';
      else if (k === 'coin') h += '<p class="big">' + t('coin' + sub.r) + '</p><p class="fr">' + t('coinw') + '</p>';
      else if (k === 'time') h += '<p class="big">' + t('time') + '</p><p class="fr">' + ctext(S.cur, L()) + '</p>';
      else if (k) h += '<p class="big">' + t({ vote: 'voted', rps: 'rps', partner: 'partq', swap: 'swapq', whose: 'whose' }[k]) + '</p>';
      else h += both(S.cur) + (S.mode === 'with' ? '<p class="fr">' + t('withP', { p: nm(S.who) }) + '</p>' : S.mode === 'swap' ? '<p class="fr">' + t('swapP', { p: nm(S.who) }) + '</p>' : '');
      h += '</div>';
      if (k === 'vote') f = people('vote', -1, b('vote', t('tie'), 'lg', -1));
      else if (k === 'rps') f = people('rpsw');
      else if (k === 'whose') f = people('whose');
      else if (k === 'coin') f = b('done', t('openit'), 'lg');
      else if (k === 'partner') f = people('withp', S.rec);
      else if (k === 'swap') f = people('swapp', S.rec, b('swapp', t('nobody'), 'lg', -1));
      else if (k === 'time') f = b('done', t('done'), 'lg') + b('timer', t('again2'), 'lg');
      else if (k !== 'run' && k !== 'point' && k !== 'flip') {
        f = c.t ? b('timer', t('timer', { n: c.t }), 'lg') + b('done', t('done'), 'lg') : c.a ? b('count', t('count'), 'lg') :
          { size: b('size', t('got'), 'lg'), coin: b('coin', t('flip'), 'lg'), free: b('done', t('openit'), 'lg'), pass: b('extra', t('takep'), 'lg'), next: b('nextpick', t('openit'), 'lg'), rps: b('rps', t('rpsb'), 'lg'), twice: b('twice', t('spintwo'), 'lg'), partner: b('partner', t('partner'), 'lg'), swap: b('swap', t('swap'), 'lg') }[c.k] || b('done', t(c.o ? 'openit' : c.c === 'fetch' ? 'got' : 'done'), 'lg');
        if (S.pl[S.rec].p > 0 && ['free', 'pass', 'next'].indexOf(c.k) < 0) f += b('pass', t('usep', { n: S.pl[S.rec].p }), 'lg');
      }
      return wrap(h + (/^(vote|rps|whose|partner|swap)$/.test(k) ? f : '<div class="row">' + f + '</div>'), S.rec);
    },
    fav: function () { return wrap('<h2>' + t('favq', { n: nm(S.rec) }) + '</h2><div class="row pair">' + S.opts.map(function (id) { return b('fav', tag(id) + '<span>' + ctext(id, L()) + '</span>', '', id); }).join('') + '</div>', S.rec); },
    open: function () {
      var c = CHALLENGES[S.cur], s = S.skip ? t('passed') : c.o ? ctext(S.cur, L()) : '';
      return wrap('<div style="max-width:44rem"><h1 style="width:auto">' + t('open', { n: nm(S.rec) }) + '</h1>' + (s ? '<p class="sub">' + s + '</p>' + (!S.skip && S.lang === 'both' ? '<p class="hint" lang="fr">' + ctext(S.cur, 1) + '</p>' : '') : '') + '<div class="row">' + b('next', t('next'), 'lg') + '</div></div>', S.rec);
    },
    caps: function () { return wrap('<div style="max-width:46rem"><h2>' + t('caps') + '</h2><p class="sub">' + t('capsub') + '</p><ol class="rules"><li>' + t('cap1') + '</li><li>' + t('cap2') + '</li><li>' + t('cap3') + '</li></ol><p class="hint" style="margin-top:.8rem">' + t('capn', { n: S.pl.length * 3 }) + '</p><div class="row">' + b('seal', t('seal')) + b('more', t('more')) + '</div></div>'); },
    end: function () {
      return wrap('<div style="max-width:50rem"><h2>' + t('see') + '</h2><p class="sub">' + t('stats', { g: S.gifts, d: S.done }) + '</p><div class="awards">' + S.aw.slice(-12).map(function (a) { return '<div>' + CHALLENGES[a[0]].a[L()] + (L() ? '\u00a0: ' : ': ') + '<b>' + esc(nm(a[1])) + '</b></div>'; }).join('') + '</div><div class="row">' + b('over', t('again'), 'lg') + '</div></div>');
    }
  };
  function menuHtml() {
    return '<div class="over" role="dialog" aria-label="Menu"><div class="col">' + b('resume', t('resume')) + (hist.length ? b('undo', t('undo')) : '') + b('players', t('players')) + b('lang', t(S.lang === 'both' ? 'both' : 'lang')) +
      b('mus', t(S.mus ? 'muson' : 'musoff')) + b('fx', t(S.fx ? 'fxon' : 'fxoff')) + b('title', t('quit')) + '</div></div>';
  }

  function render(keep) {
    var k = view === 'game' ? S.ph : view;
    document.documentElement.lang = L() ? 'fr' : 'en';
    app.innerHTML = V[k]() + (menu ? menuHtml() : '');
    Amb.setScene({ title: 'title', open: 'title', choose: 'hearth', caps: 'capsule', end: 'capsule', fav: 'village' }[k] || 'village');
    document.body.className = k === 'wheel' ? 'w-spin' : k === 'card' ? 'w-side' : '';
    if (k === 'wheel' || k === 'card') drawWheel();
    Amb.sound(!!S.fx, !!S.mus, k === 'wheel' || k === 'card');
    lock = Date.now() + 250;
    var f = keep && root().querySelector('[data-a="' + keep + '"]') || !menu && k !== 'setup' && root().querySelector('.names .b') || root().querySelector('.mid .b, .col .b'); if (f) f.focus();
  }

  /* ---------- remote control: arrow keys, or the pointer some TV browsers use ---------- */
  function root() { return app.querySelector('.over') || app; }
  function move(dir) {
    var list = [].slice.call(root().querySelectorAll('.b')), cur = document.activeElement;
    if (list.indexOf(cur) < 0) { if (list[0]) list[0].focus(); return; }
    /* Inside a scrolling name grid, stay in it until its edge; from outside, only the names in view count. */
    var box = cur.parentNode.className === 'names' ? cur.parentNode : null;
    var inside = box && list.filter(function (el) { return el.parentNode === box; });
    var best = inside && nearest(inside, cur, dir) || nearest(list.filter(function (el) {
      var p = el.parentNode; if (p === box) return false; if (p.className !== 'names') return true;
      var a = el.getBoundingClientRect(), z = p.getBoundingClientRect(); return a.top >= z.top - 4 && a.bottom <= z.bottom + 4;
    }), cur, dir);
    if (best) { best.focus(); Amb.fx('move'); }
    Amb.moved(dir, best || cur);
  }
  function nearest(list, cur, dir) {
    var r = cur.getBoundingClientRect(), best = null, bs = 1e9, horiz = dir === 37 || dir === 39, sgn = dir > 38 ? 1 : -1;
    list.forEach(function (el) {
      if (el === cur || el.style.visibility === 'hidden') return;
      var q = el.getBoundingClientRect(), main, side;
      if (horiz) { main = sgn * ((q.left + q.right) - (r.left + r.right)) / 2; side = Math.max(0, q.top - r.bottom, r.top - q.bottom) * 4 + Math.abs(q.top - r.top); if (q.top >= r.bottom || q.bottom <= r.top) return; }
      else { main = sgn > 0 ? q.top - r.bottom : r.top - q.bottom; side = Math.abs((q.left + q.right) - (r.left + r.right)) / 2 * .5; if (main < -r.height * .3) return; main = Math.max(main, 0) * 2; }
      if (horiz && main <= 0) return;
      if (main + side < bs) { bs = main + side; best = el; }
    });
    return best;
  }
  function press(el) {
    if (spinning || Date.now() < lock) return;
    Amb.init(); var c = Amb.centre(el), x = el.getAttribute('data-x'); Amb.pressed(c[0], c[1]); Amb.fx('ok');
    var a = el.getAttribute('data-a'); A[a](x === null || a === 'key' ? x : +x);
  }
  function back() {
    if (spinning) return;
    if (menu) return A.resume();
    if (view === 'kb') return A.players();
    if (view === 'setup' && S.ph) return A.cont();
    if (view === 'rules' || view === 'setup') return A.title();
    if (view === 'game') { if (sub && sub.k !== 'run') { sub = null; return render(); } A.menu(); }
  }
  addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (view === 'kb' && k === 8) { e.preventDefault(); return A.del(); }
    if (view === 'kb' && k === 32) { e.preventDefault(); return type(' '); }
    if (k >= 37 && k <= 40) { e.preventDefault(); if (!spinning) move(k); }
    else if (k === 13 || k === 32 || k === 23) { e.preventDefault(); if (e.repeat) return; var f = document.activeElement; if (f && f.classList.contains('b')) press(f); else move(40); }
    else if (k === 461 || k === 10009 || k === 27 || k === 8) { e.preventDefault(); back(); }
    else if (view === 'kb' && e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && /[^\d<>&"]/.test(e.key)) { keys = true; type(e.key.toUpperCase()); var nx = app.querySelector('[data-a="another"]') || app.querySelector('[data-a="kbok"]'); if (nx) nx.focus(); }
  });
  function hit(e) { var n = e.target; while (n && n !== document) { if (n.classList && n.classList.contains('b')) return n; n = n.parentNode; } }
  addEventListener('click', function (e) {
    var el = hit(e); if (el) return press(el);
    if (e.target.id === 'wheel' || e.target.id === 'hub') { var sb = app.querySelector('[data-a="spin"]'); if (sb && !menu) return press(sb); }
    Amb.init(); Amb.pressed(e.clientX, e.clientY);
  });
  addEventListener('mouseover', function (e) { var el = hit(e); if (el && el !== document.activeElement && !spinning) el.focus({ preventScroll: true }); });

  window.render_game_to_text = function () { return JSON.stringify({ view: view, menu: menu, sub: sub, spinning: spinning, focus: (document.activeElement.textContent || '').slice(0, 40), S: S }); };
  render();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 47px Switzer'), document.fonts.load('900 60px Boska')]).then(drawWheel, function () {});
})();
