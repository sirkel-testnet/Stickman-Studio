window.ModernPop = (() => {
  'use strict';
  const C = document.querySelector('canvas'),
    c = C.getContext('2d', { alpha: false }),
    P = Math.PI,
    s = Math.sin,
    co = Math.cos,
    cl = (x) => Math.max(0, Math.min(1, x)),
    e = (x) => cl(x) ** 2 * (3 - 2 * cl(x)),
    mix = (a, b, u) => a + (b - a) * u,
    hop = (x) => s(P * cl(x)),
    pop = (x) => 1 - (1 - cl(x)) ** 3 * co(5 * cl(x));
  const K = '#152032',
    N = '#fff5db',
    W = '#fffdf7',
    B = '#2555eb',
    Y = '#ffce37',
    A = '#95e5d3',
    G = '#008777',
    R = '#fa4e32',
    O = '#ff9443',
    pink = '#ff8aa4',
    sand = '#ebd8b8',
    br = '#713928';
  let t = 0,
    ink = 4,
    prop = 'ice';
  function push(x = 0, y = 0, z = 1, r = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(z, z);
  }
  function end() {
    c.restore();
  }
  function paint(fill, stroke, w) {
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke && w) {
      c.lineWidth = w;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function box(x, y, w, h, f, r = 0, st = K, l = ink) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    paint(f, st, l);
  }
  function oval(x, y, rx, ry, f, st = K, l = ink) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, 2 * P);
    paint(f, st, l);
  }
  function line(color, width, ...v) {
    c.beginPath();
    c.moveTo(...v[0]);
    for (let a of v.slice(1)) a.length == 2 ? c.lineTo(...a) : c.quadraticCurveTo(...a);
    paint(null, color, width);
  }
  function poly(f, ...v) {
    c.beginPath();
    c.moveTo(...v[0]);
    for (let a of v.slice(1)) a.length == 2 ? c.lineTo(...a) : c.quadraticCurveTo(...a);
    c.closePath();
    paint(f, K, ink);
  }
  function txt(v, x, y, size, col = K, limit = 492, font = 'Poppins', stroke = 0) {
    c.font = 'bold ' + size + 'px "' + font + '", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (stroke) {
      c.strokeStyle = K;
      c.lineWidth = stroke;
      c.strokeText(v, x, y, limit);
    }
    c.fillStyle = col;
    c.fillText(v, x, y, limit);
  }
  function big(v, x, y, size, col = K, m = 482) {
    txt(v, x, y, size, col, m, 'Barlow Condensed');
  }
  function star(x, y, r, f = Y) {
    push(x, y, r / 20);
    let a = ink;
    ink = 2;
    poly(f, [0, -22], [4, -5], [17, 0], [4, 4], [0, 22], [-4, 4], [-17, 0], [-4, -5]);
    ink = a;
    end();
  }
  function rays(x, y, r = 1, col = K) {
    push(x, y, r);
    for (let i = -1; i <= 1; i++) line(col, 5, [i * 13, -18], [i * 27, -38 + Math.abs(i) * 6]);
    end();
  }
  function floorShadow(x, y, w) {
    oval(x, y, w, 9, '#16203628', null);
  }
  function panel(w, h, f = N) {
    box(-60, -60, 660, 1080, f, 0, null);
    for (let y = 0; y < 960; y += 13)
      for (let x = (y % 2) * 6; x < 540; x += 13)
        if (x < 80 || x > 460) oval(x, y, 1.45, 1.45, '#14203515', null);
  }
  function ice(x, y, z = 1, melt = 0, r = 0) {
    push(x, y, z, r);
    box(-4, -18, 8, 52, '#d79d56', 4, K, 2.7);
    let h = 62 * (1 - cl(melt));
    if (h > 2) {
      box(-20, -h, 40, h + 3, br, [Math.min(h * 0.4, 19), Math.min(h * 0.4, 19), 6, 6], K, 3);
      if (h > 21) line('#cc8050', 4, [-12, -h + 18], [-11, -h + 9, -4, -h + 8]);
      for (let j = 0; j < 6; j++)
        if (h > 14 + j * 6)
          line('#ffd89f', 2, [(j % 2) * 15 - 8, -h + 14 + j * 6], [(j % 2) * 15 - 5, -h + 12 + j * 6]);
    }
    if (melt > 0.1) {
      for (let i = 0; i < 3; i++) {
        let u = (t * 1.52 + i * 0.32) % 1;
        box(-17 + 12 * i, -3, 8, 7 + cl(melt * 3) * (8 + 6 * s(4 * t + i)), br, 4, null);
        oval(-13 + 12 * i, 8 + u * u * 106, 3.3 * (1 - u * 0.6), 6, br, null);
      }
    }
    end();
  }
  function bag(x, y, z = 1) {
    push(x, y, z);
    box(-17, -47, 14, 54, O, 8, K, 2.6);
    box(1, -37, 19, 40, A, 5, K, 2.6);
    oval(13, -20, 10, 12, R, K, 2);
    poly('#e9a761', [-27, -14], [27, -14], [22, 33], [-22, 33]);
    line(K, 3, [-10, -6], [-9, 15, 0, 13], [9, 15, 10, -6]);
    end();
  }
  function person(x, y, z, kind = 'hero', mood = 'normal', walk = 0, dir = 1, melt = 0, angle = 0) {
    let hero = kind === 'hero',
      bob = walk ? Math.abs(s(walk)) * 6 : 1.7 * s(3.8 * t + x * 0.003),
      happy = mood === 'smile',
      shocked = mood === 'shock',
      angry = mood === 'mad',
      sad = mood === 'sad',
      wave = mood === 'wave';
    push(x, y, z);
    c.scale(dir, 1);
    let lean = angry ? 10 : shocked ? -8 : sad ? 6 : 0;
    for (let j of [-1, 1]) {
      let dx = j * 17 + j * s(walk) * 21,
        dy = walk ? Math.min(0, j * co(walk) * 13) : 0;
      line(K, 9, [0, -61 - bob], [dx * 0.62 + 6, -32 + dy], [dx, -9 + dy]);
      box(dx - 7, -13 + dy, 24, 12, hero ? B : K, 6, K, 3);
      line(W, 2, [dx - 4, dy - 3], [dx + 12, dy - 3]);
    }
    push(0, -bob);
    line(K, 10, [0, -59], [lean, -113]);
    if (hero) {
      box(-21 + lean / 2, -100, 26, 34, B, 7, K, 3);
      line(Y, 3, [-16 + lean / 2, -89], [-6 + lean / 2, -89]);
    }
    let ax = lean,
      ay = -104,
      aw = s(walk) * 16;
    let hand = hero ? [55 + lean, -103 + aw * 0.35 + 5 * s(t * 4) + (sad ? -22 : 0)] : [46, -61 + aw];
    let left = wave
      ? [-62, -177 + 8 * s(18 * t)]
      : shocked
        ? [-74, -123]
        : angry
          ? [-17, -74]
          : [-32 - aw, -63 + aw];
    line(K, 7, [ax, ay], [-34 - aw, -89 - (wave ? 48 : 0)], left);
    oval(...left, 6, 6, W, K, 3);
    line(K, 7, [ax, ay], [23 + lean, -73], hand);
    if (hero && prop === 'phone') {
      push(hand[0] + 4, hand[1] - 16, 1, 0.24);
      box(-10, -20, 22, 37, K, 4);
      box(-7, -16, 16, 27, A, 2, null);
      end();
    } else if (hero && prop === 'none') {
    } else if (hero && prop === 'ice') ice(hand[0] + 9, hand[1] - 22, 0.86, melt, 0.26 + 0.09 * s(t * 4));
    else if (kind != 'staff') bag(hand[0], hand[1] + 20, 0.73);
    oval(...hand, 7, 7, W, K, 3);
    push(
      lean,
      -147 + (sad ? 6 : 0),
      1,
      angle + (walk ? 0.06 * s(walk) : 0.024 * s(4 * t)) + (sad ? 0.16 : 0),
    );
    if (kind === 'bun') oval(-29, -35, 19, 18, K);
    oval(0, 0, 42, 41, W, K, 4.6);
    if (hero) {
      push(-6, -24, 1, -0.07);
      poly(B, [-37, 10], [-38, -26, -7, -29], [24, -32, 41, 1], [7, -6, -37, 10]);
      poly(B, [-32, 0], [-62, 5, -55, 13], [-47, 18, -16, 5]);
      line('#8aa7fa', 3, [-28, -6], [-21, -19, -8, -21]);
      oval(-6, -29, 6, 3, Y, K, 2);
      box(9, -13, 22, 9, Y, 4, K, 2);
      for (let j = 0; j < 3; j++) oval(14 + j * 5, -8.5, 1, 1, K, null);
      end();
    } else if (kind === 'staff' || kind === 'green') {
      let color = kind === 'staff' ? R : G;
      poly(color, [-42, -10], [-40, -47, -3, -47], [31, -46, 38, -19], [55, -18], [55, -11], [-42, -10]);
      txt('★', -10, -27, 15, W);
    } else if (kind === 'bun') {
      poly(K, [-42, 2], [-50, -43, 0, -43], [29, -43, 40, -15], [10, -12, 2, -23], [-20, 2, -42, 2]);
    } else if (kind === 'orange') {
      box(-40, -31, 78, 15, O, 7, K, 3);
      line(K, 3, [-33, -25], [31, -25]);
    }
    if (kind === 'specs') {
      for (let j of [-1, 1]) oval(10 + j * 14, 0, 13, 12, '#dbf8fe', K, 2.5);
    }
    let blink = Math.pow(Math.max(0, co(t * 2.43 + z + kind.length)), 125);
    for (let j of [-1, 1]) {
      let ex = 10 + j * 13;
      if (shocked) oval(ex, 1, 11, 13, W, K, 2);
      if (happy || wave) line(K, 3.7, [ex - 5, 3], [ex, -6, ex + 5, 3]);
      else oval(ex + 1, 2, shocked ? 3.6 : 3.4, (sad ? 3 : 7) * (1 - 0.95 * blink), K, null);
      if (hero)
        line(
          K,
          3.3,
          [ex - 6, -10 + (angry ? -j * 4 : sad ? j * 4 : 0)],
          [ex + 5, -11 + (angry ? j * 4 : sad ? -j * 4 : 0)],
        );
    }
    if (shocked) oval(11, 22, 6, 8, K);
    else line(K, 3, [3, 19], [12, happy || wave ? 31 : angry || sad ? 11 : 22, 21, 18]);
    if (hero) {
      line('#ffaf86', 3, [-18, 12], [-10, 12]);
      if (sad || angry) oval(-26, 2 + 11 * ((t * 1.3) % 1), 3, 6, '#62c5f2', null);
    }
    end();
    end();
    end();
  }
  function shelves() {
    box(-100, -40, 820, 1000, '#f6dfae', 0, null);
    for (let i = 0; i < 4; i++) {
      let y = 199 + i * 76;
      for (let j = -3; j < 22; j++) {
        let x = j * 34 + 6,
          h = 32 + ((i * 19 + j * j) % 26);
        box(
          x,
          y - h,
          29,
          h,
          ['#e37958', '#339f93', '#ffc758', '#5c7aab', '#eab98a'][(i * 3 + j + 10) % 5],
          4,
          K,
          1.6,
        );
        box(x + 5, y - h * 0.73, 19, 12, N, 3, null);
      }
      box(-100, y, 820, 11, '#cf9269', 0, K, 1.7);
    }
    box(-100, 435, 800, 600, '#fff0ca', 0, null);
    for (let i = -9; i < 10; i++) line('#dfc896', 2, [270 + i * 68, 435], [270 + i * 135, 960]);
    for (let i = 0; i < 8; i++)
      line('#dfc896', 2, [-120, 435 + i * 55 + i * i * 6], [660, 435 + i * 55 + i * i * 6]);
    box(-120, 45, 800, 70, G, 0, null);
    box(-120, 112, 800, 9, Y, 0, null);
    for (let i = -1; i < 5; i++) box(-24 + 181 * i, 18, 140, 12, W, 5, null);
  }
  function register(x, y, id, lit = true) {
    push(x, y);
    let color = id === 1 ? R : G;
    line(K, 3, [-17, -228], [-17, -125]);
    line(K, 3, [17, -228], [17, -125]);
    box(-49, -183, 98, 66, color, 12);
    big('0' + id, 0, -153, 52, W);
    person(-36, 32, 0.74, 'staff', lit ? 'smile' : 'normal', 0, 1);
    box(-103, -28, 206, 105, color, 10);
    box(-109, -37, 218, 20, N, 6);
    box(25, -80, 69, 45, K, 7);
    box(31, -74, 57, 29, lit ? A : Y, 3, null);
    txt(lit ? 'BUKA' : '…', 59, -59, 15, K);
    for (let i = 0; i < 4; i++) line(N, 3, [-83 + i * 8, 4], [-83 + i * 8, 29]);
    txt('KASIR', 36, 24, 21, W);
    end();
  }
  function bubble(x, y, str, size = 23, color = W) {
    push(x, y);
    let w = Math.min(460, str.length * size * 0.59 + 50);
    box(-w / 2 + 4, -26, w, 62, K, 23);
    box(-w / 2, -31, w, 62, color, 23);
    poly(color, [-24, 29], [-33, 49], [2, 29]);
    line(color, 6, [-23, 28], [2, 28]);
    txt(str, 0, 2, size, K, w - 20);
    end();
  }
  let lines = [
    [0, 2, 'Kenapa antrean sebelah'],
    [2, 3.8, 'selalu lebih cepat?'],
    [3.8, 6, 'Gue cuma beli es krim.'],
    [6, 8.1, 'Di depan gue dua orang.'],
    [8.1, 10, 'Eh, kanan udah maju tiga!'],
    [10, 11.8, 'Ya udah, pindah.'],
    [11.8, 13.5, 'Baru juga nyampe…'],
    [13.5, 16, '“Sebentar, cek harga dulu.”'],
    [16, 18.5, 'Satu barang tanpa label harga'],
    [18.5, 21, 'bisa bikin satu baris nunggu.'],
    [21, 23, 'Yang kelihatan cuma orangnya.'],
    [23, 25, 'Lama transaksinya? Mana tahu.'],
    [25, 27, 'Bayangin ada tiga antrean.'],
    [27, 29, 'Peluangnya sama.'],
    [29, 31.5, 'Kalau nggak ada yang seri,'],
    [31.5, 34, 'cuma satu yang paling cepat.'],
    [34, 36.5, 'Dua lainnya kalah cepat.'],
    [36.5, 38.4, 'Dan yang bikin nyesek…'],
    [38.4, 40.4, 'Yang tadi di belakang gue'],
    [40.4, 41.95, 'udah pulang.'],
    [41.95, 43.4, 'Es krim gue?'],
    [43.4, 45, 'Udah jadi minuman.'],
  ];
  function stripe(y, color) {
    box(-5, y, 550, 9, color, 0, null);
    for (let i = 0; i < 16; i++) line(K, 4, [36 * i, y + 1], [36 * i - 5, y + 8]);
  }
  function title(a, b, sz = 64) {
    big(a, 270, 124, sz, K);
    big(b, 270, 124 + sz * 0.95, sz, R);
  }
  function flash(x, y, z, col = Y) {
    push(x, y, z, 0.1 * s(5 * t));
    let v = [];
    for (let i = 0; i < 30; i++) {
      let a = (i * P) / 15,
        r = i % 2 ? 0.72 : 1;
      v.push([r * 96 * co(a), r * 90 * s(a)]);
    }
    poly(col, ...v);
    end();
  }
  function backshop() {
    shelves();
    c.fillStyle = '#fff5dd7c';
    c.fillRect(-100, 0, 800, 560);
  }
  function checkout() {
    let pass = e((t - 4.55) / 0.5) + e((t - 5.88) / 0.54) + e((t - 7.9) / 0.63),
      sw = e((t - 10) / 1.43),
      left = e((t - 11.8) / 0.68) + e((t - 12.71) / 0.56);
    let a = 125,
      b = 393;
    backshop();
    for (let i of [a, b]) {
      for (let j = 0; j < 6; j++)
        line(i === a ? '#dbb078' : '#9accc0', 6, [i - 88, 437 + j * 75], [i - 88, 469 + j * 75]);
    }
    register(a, 307, 1, t > 11.7);
    register(b, 307, 2, t < 11.75);
    let types = ['bun', 'specs', 'orange', 'bun'];
    for (let j = 0; j < 4; j++) {
      let u = pass - j;
      if (u >= 1) continue;
      let x = b + 218 * e(u),
        y = 475 + Math.max(0, -u) * 97 - 40 * e(u);
      floorShadow(x, y, 45);
      person(x, y, 0.61, types[j], u > 0 ? 'smile' : 'normal', pass % 1 > 0.01 ? pass * P * 3 : 0, 1);
    }
    for (let j = 0; j < 2; j++) {
      let u = left - j;
      if (u >= 1) continue;
      let x = a - 226 * e(u),
        y = 475 + Math.max(0, -u) * 105;
      floorShadow(x, y, 44);
      person(x, y, 0.61, types[j + 1], u > 0 ? 'smile' : 'normal', left % 1 ? left * P * 3 : 0, -1);
    }
    let gx = a - 48,
      gy = 792 - 316 * e((t - 11.23) / 2.1);
    floorShadow(gx, gy, 48);
    person(gx, gy, 0.67, 'green', 'smile', t > 11.2 ? t * 15 : 0);
    let hx = mix(a, b - 24, sw),
      hy = mix(703, 641, sw) - 25 * hop(sw);
    floorShadow(hx, hy, 60);
    if (t > 10 && t < 11.34)
      for (let k = 0; k < 4; k++) line(R, 4, [hx - 89, hy - 85 + k * 15], [hx - 52, hy - 85 + k * 15]);
    person(
      hx,
      hy,
      0.83,
      'hero',
      t < 6 ? 'smile' : t < 9 ? 'mad' : t < 11.8 ? 'smile' : 'shock',
      sw > 0 && sw < 1 ? sw * P * 6 : 0,
      1,
      cl(t / 49),
    );
    if (t > 4.28 && t < 9.95) {
      push(270, 133, 0.97 + 0.045 * s(pass * P * 2));
      box(-178, -31, 356, 62, N, 16);
      txt('Kanan maju  ' + Math.floor(pass + 0.12) + ' orang', 0, 1, 25);
      end();
    }
    if (t > 8.45 && t < 9.94) rays(hx - 13, hy - 176, 1, R);
    if (t >= 10 && t < 11.7) bubble(259, 101, 'GAS PINDAH!', 28, Y);
    if (t >= 11.77) {
      push(270, 141, pop((t - 11.77) / 0.28));
      box(-156, -37, 312, 74, R, 18);
      big('KOK BERHENTI?', 0, -2, 39, W);
      end();
      rays(hx, hy - 174, 0.82, R);
    }
  }
  function scanner() {
    backshop();
    person(191, 752, 2.05, 'staff', t < 14.26 ? 'normal' : 'shock', 0, 1);
    box(-10, 608, 570, 323, G, 2);
    box(-10, 583, 560, 43, N, 9);
    let dx = 351 + 31 * s(8 * t),
      dy = 487 + 14 * s(9 * t);
    push(dx, dy, 1.32, 0.16 * s(9 * t));
    box(-44, -81, 88, 162, Y, 13);
    box(-36, -45, 72, 86, R, 10);
    txt('KOPI', 0, -1, 26, W);
    box(-33, 47, 67, 19, N, 2);
    big('?', 0, 55, 18, K);
    end();
    if (t > 14) rays(dx, dy - 117, 1, R);
    bubble(268, 209, t < 14.2 ? 'Hmm…' : 'Cek harga dulu, ya!', 26);
    for (let i = 0; i < 5; i++) line(N, 7, [39 + 14 * i, 664], [39 + 14 * i, 710]);
    big('KASIR 02', 345, 684, 55, W);
  }
  function delay() {
    panel(0, 0, '#ffe6ac');
    if (t < 18.5) {
      title('SATU BARANG,', 'BERAPA LAMA?', 61);
      push(269, 458, 1 + 0.06 * s(t * 3), -0.16 + 0.09 * s(t * 5));
      box(-107, -146, 214, 292, Y, 20);
      box(-91, -95, 182, 144, R, 11);
      big('KOPI', 0, -21, 77, W);
      box(-77, 64, 154, 50, W, 4);
      txt('Rp ???', 0, 90, 33);
      line(K, 6, [-86, -120], [86, -120]);
      end();
      push(291 + 90 * s((t - 16) * 3), 510 + (1 - e((t - 16) / 1.4)) * 100, 1, 0.17);
      line(K, 30, [52, 57], [119, 143]);
      line(G, 16, [52, 57], [119, 143]);
      oval(0, 0, 74, 74, '#d1f8ff78', K, 10);
      txt('?', 0, 7, 94, R, 100, 'Poppins', 4);
      end();
    } else {
      title('SATU BARIS', 'IKUT NUNGGU.', 62);
      let clock = (t - 18.5) * 3.6;
      oval(270, 393, 126, 126, K);
      oval(264, 384, 124, 124, W);
      for (let i = 0; i < 12; i++) {
        let u = (i * P) / 6;
        line(K, 5, [264 + 99 * s(u), 384 - 99 * co(u)], [264 + 110 * s(u), 384 - 110 * co(u)]);
      }
      line(K, 11, [264, 384], [264 + 53 * s(clock / 5), 384 - 53 * co(clock / 5)]);
      line(R, 6, [264, 384], [264 + 88 * s(clock), 384 - 88 * co(clock)]);
      oval(264, 384, 9, 9, R);
      for (let i = 0; i < 4; i++) {
        floorShadow(62 + 126 * i, 719, 40);
        person(
          62 + 126 * i,
          719,
          0.8,
          ['green', 'orange', 'specs', 'hero'][i],
          i === 3 ? 'sad' : 'normal',
          0,
          -1,
          t / 54,
        );
      }
    }
  }
  function split() {
    panel(0, 0, N);
    big('SAMA-SAMA DUA ORANG', 270, 130, 47);
    big('WAKTUNYA?', 270, 194, 68, B);
    for (let j = 0; j < 2; j++) {
      let y = 260 + j * 233;
      box(34, y, 472, 206, j ? Y : A, 20);
      for (let i = 0; i < 2; i++) person(106 + i * 88, y + 132, 0.54, i ? 'orange' : 'bun', 'normal', 0, 1);
      let progress = e((t - 21.6) / (j ? 3.35 : 1.15));
      let v = Math.round((j ? 85 : 20) * progress);
      big(v + ' DETIK', 385, y + 81, 42);
      box(67, y + 149, 406, 30, W, 14);
      if (progress > 0.003) box(68, y + 151, Math.max(3, 404 * progress), 26, j ? R : G, 12, null);
      if (progress >= 1) txt('✓', 293, y + 83, 33, K, 42, 'DejaVu Sans');
    }
    txt('Contoh waktu transaksi', 270, 742, 19);
  }
  function lanes() {
    panel(0, 0, '#162239');
    let progress = cl((t - 28) / 3.3),
      p = e((t - 31.42) / 0.35);
    big(t < 29 ? 'TIGA ANTREAN' : t < 31.5 ? 'SIAPA DULUAN?' : 'PALING CEPAT', 270, 132, 62, W);
    txt(t < 31.5 ? 'Peluang sama • tanpa seri' : '1 dari 3 antrean', 270, 198, 27, Y);
    for (let j = 0; j < 3; j++) {
      let x = 111 + j * 159,
        k = [0.61, 1, 0.8][j],
        u = progress * k,
        win = j === 1 && p > 0;
      push(x, 0);
      box(-64, 266, 128, 453, win ? Y : '#2c415a', 27, '#536983', 2);
      if (win) star(57, 285, 20);
      big(['A', 'B', 'C'][j], 0, 308, 44, win ? K : W);
      for (let q = 0; q < 7; q++) line('#668590', 3, [0, 358 + q * 44], [0, 374 + q * 44]);
      box(-51, 345, 102, 11, win ? G : N, 2, null);
      let yy = 673 - u * 211;
      if (win) flash(0, yy - 67, 0.7, W);
      person(
        -8,
        yy,
        0.66,
        ['green', 'orange', 'bun'][j],
        win ? 'smile' : p ? 'sad' : 'normal',
        u > 0 && progress < 1 ? t * 18 : 0,
        1,
        0.35,
      );
      if (t < 28.8) txt('⅓', 0, 421, 40, A, 80, 'DejaVu Sans');
      if (t > 31.5) {
        big(win ? '#1' : j ? '#2' : '#3', 0, 652, 60, win ? K : N);
      }
      end();
    }
  }
  function regret() {
    backshop();
    register(142, 310, 1, true);
    register(408, 310, 2, false);
    let u = e((t - 36.45) / 4.7);
    let x = 133 + 97 * s(P * u) - 393 * e((u - 0.48) / 0.52),
      y = 498 + 255 * u;
    floorShadow(x, y, 64);
    person(x, y, 0.7 + 0.48 * u, 'green', u > 0.21 ? 'wave' : 'smile', t * 12, 1);
    floorShadow(367, 688, 66);
    person(368, 688, 1.16, 'hero', t > 38 ? 'shock' : 'mad', 0, -1, cl(0.57 + (t - 36) * 0.058));
    if (t > 37.94 && t < 40.4) bubble(167, 301, 'Duluan, ya!', 24, Y);
    if (t > 40.4) rays(376, 443, 1.25, R);
    if (t < 38) bubble(270, 105, 'Ingat si topi hijau?', 24, Y);
  }
  function queue(time, subtitles) {
    prop = 'ice';
    t = time;
    c.setTransform(C.width / 540, 0, 0, C.width / 540, 0, 0);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.fillStyle = N;
    c.fillRect(0, 0, 540, 960);
    let zoom = 1,
      fx = 270,
      fy = 480;
    if (t >= 3.8 && t < 13.5) {
      zoom = 1 + 0.14 * hop((t - 5.1) / 4.84) + 0.12 * hop((t - 11.78) / 1.72);
      fx = t < 10 ? 171 : 374;
      fy = 575;
    } else if (t >= 13.5 && t < 16) {
      zoom = 1 + 0.16 * e((t - 13.5) / 2.4);
      fy = 395;
    } else if (t >= 16 && t < 21) zoom = 1 + 0.064 * hop((t - 16) / 5);
    else if (t >= 36.5 && t < 41.95) {
      zoom = 1 + 0.56 * e((t - 39.75) / 1.35);
      fx = 341;
      fy = 540;
    } else if (t >= 41.95) zoom = 1 + 0.09 * hop((t - 41.95) / 3);
    push(fx, fy, zoom);
    c.translate(-fx, -fy);
    if (t < 3.8) {
      backshop();
      box(0, 0, 540, 314, Y, 0, null);
      stripe(311, R);
      big('KENAPA ANTREAN', 270, 106, 56);
      big('SEBELAH LEBIH', 270, 177, 68);
      big('CEPAT?', 270, 259, 92, R);
      for (let j = 0; j < 3; j++) {
        let x = 610 - ((t * 230 + j * 246) % 800);
        person(x, 603, 0.96, ['specs', 'green', 'orange'][j], 'smile', 15 * t, -1);
      }
      floorShadow(224, 749, 123);
      person(216, 748, 1.86 + 0.04 * s(t * 3), 'hero', t < 1.36 ? 'normal' : 'shock', 0, 1, 0.02);
      if (t > 1.36) rays(187, 370, 1, R);
    } else if (t < 13.5) checkout();
    else if (t < 16) scanner();
    else if (t < 21) delay();
    else if (t < 25) split();
    else if (t < 34) lanes();
    else if (t < 36.5) {
      panel(0, 0, A);
      title('YANG KALAH', 'ADA DUA.', 74);
      for (let j = 0; j < 2; j++) {
        let x = 148 + j * 238 + 9 * s(t * 4 + j);
        floorShadow(x, 688, 74);
        person(x, 685, 1.49, j ? 'bun' : 'green', 'sad', 0, j ? -1 : 1, 0.69);
        big(j ? '#3' : '#2', x, 321 + 9 * s(t * 5 + j), 55, R);
      }
    } else if (t < 41.95) regret();
    else {
      panel(0, 0, Y);
      let a = e((t - 43.24) / 0.23);
      big(a ? 'SUSU COKELAT.' : 'ES KRIM GUE?', 270, 143, 68, K);
      if (a) flash(372, 540, 1.25 * pop((t - 43.3) / 0.37), W);
      person(165, 725, 2.05, 'hero', a ? 'sad' : 'shock', 0, 1, 1, 0.05);
      if (a) {
        push(347, 609, 1.1 * pop((t - 43.31) / 0.31));
        poly(W, [-55, -81], [54, -81], [41, 56], [-43, 56]);
        poly(br, [-46, -50], [45, -50], [37, 49], [-37, 49]);
        oval(0, -50, 45, 8, '#b87846');
        line(K, 7, [21, -20], [31, -99], [59, -119]);
        line(R, 4, [21, -20], [31, -99], [59, -119]);
        end();
        star(430, 576, 19, W);
        star(246, 624, 13, W);
      }
    }
    end();
    for (let q of [3.8, 13.5, 16, 21, 25, 34, 36.5, 41.95]) {
      let v = (t - q + 0.135) / 0.27;
      if (v > 0 && v < 1) {
        push(-406 + 1380 * e(v), 480, 1, 0.15);
        box(-364, -600, 728, 1200, B, 0, null);
        box(-364, -600, 30, 1200, Y, 0, null);
        end();
      }
    }
    let [start, stop, cap] = lines.find((l) => t >= l[0] && t < l[1]) || lines.at(-1);
    const index = lines.findIndex((l) => l[0] === start);
    caption(subtitles[index] || '', (t - start) / (stop - start), t - start);
  }
  function caption(cap, progress, elapsed) {
    if (!cap.trim()) return;
    let words = cap.trim().split(/\s+/),
      k = Math.floor(progress * words.length);
    c.font = 'bold 26px Poppins';
    let ww = words.map((v) => c.measureText(v).width),
      width = ww.reduce((a, b) => a + b) + 8 * (words.length - 1);
    push(270, 815 + 10 * (1 - e(elapsed / 0.12)), Math.min(1, 455 / width));
    box(-width / 2 - 23, -31, width + 46, 62, K, 23, null);
    let x = -width / 2;
    words.forEach((v, i) => {
      txt(v, x + ww[i] / 2, 2, 26, i === k ? Y : W);
      x += ww[i] + 8;
    });
    end();
  }
  const sets = ['shop', 'city', 'park', 'desk', 'comic', 'race'];
  const moods = ['normal', 'smile', 'shock', 'mad', 'sad', 'wave'];
  const props = ['bag', 'ice', 'none', 'phone'];
  const moves = ['enter', 'walk', 'jump', 'talk', 'dash', 'react'];
  const example = [
    ['city', 'smile', 'walk', 'bag', 'Senin pagi', 'Gue berangkat lebih awal.'],
    ['park', 'shock', 'react', 'phone', '08.59', 'Eh, rapat semenit lagi!'],
    ['city', 'mad', 'dash', 'none', 'LARI!', 'Gue lari sekenceng mungkin.'],
    ['desk', 'sad', 'enter', 'phone', '09.00', 'Pas sampai kantor…'],
    ['comic', 'shock', 'jump', 'phone', 'Rapat daring', 'Ternyata rapatnya online.'],
  ];
  function background(set, u) {
    if (set === 'shop') {
      backshop();
      register(409, 433, 2);
      return;
    }
    if (set === 'comic') {
      panel(0, 0, Y);
      push(270, 474, 1, u * 0.22);
      for (let i = 0; i < 20; i++) {
        c.rotate(P / 10);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(-64, 720);
        c.lineTo(64, 720);
        paint('#ffac34', null, 0);
      }
      end();
      return;
    }
    if (set === 'desk') {
      panel(0, 0, '#c8e6ef');
      for (let i = 0; i < 3; i++) {
        box(31 + i * 167, 246, 144, 215, A, 7);
        line(K, 3, [103 + i * 167, 246], [103 + i * 167, 461]);
        line(W, 7, [55 + i * 167, 318], [87 + i * 167, 277]);
      }
      box(-10, 574, 568, 390, '#dcaa72', 0, null);
      box(278, 491, 198, 92, K, 11);
      box(287, 500, 180, 73, B, 6);
      txt('09:00', 376, 536, 29, W);
      box(234, 581, 330, 23, N, 6);
      box(249, 604, 311, 111, O, 5);
      return;
    }
    panel(0, 0, set === 'race' ? Y : '#9ce3ec');
    oval(423, 286, 55, 55, Y);
    for (let j = 0; j < 3; j++) {
      let x = 645 - ((t * 21 + j * 237) % 760);
      box(x - 55, 308 + 46 * (j % 2), 110, 27, W, 14, null);
      oval(x, 305 + 46 * (j % 2), 28, 21, W, null);
    }
    for (let i = 0; i < 9; i++) {
      let x = i * 104 - ((u * 120) % 104) - 55;
      if (set === 'park') {
        box(x - 9, 450, 18, 150, br, 4);
        oval(x, 424 + 24 * s(i), 63, 88, i % 2 ? G : '#70c574');
      } else {
        let y = 358 + 39 * s(i * 23);
        box(x, y, 106, 280, [A, W, O][i % 3], 4);
        for (let j = 0; j < 6; j++)
          box(x + 14 + (j % 2) * 44, y + 21 + Math.floor(j / 2) * 49, 27, 30, B, 2, K, 2);
      }
    }
    box(-25, 587, 590, 410, set === 'park' ? '#acd65d' : set === 'race' ? R : N, 0);
    for (let j = 0; j < 9; j++)
      line(
        set === 'park' ? G : set === 'race' ? W : sand,
        6,
        [j * 100 - u * 310, 744],
        [j * 100 + 57 - u * 310, 744],
      );
  }

  function stage(data, u) {
    let [set, mood, move, item, headline] = data;
    prop = item;
    const moving = ['enter', 'walk', 'dash'].includes(move);
    const x =
      move === 'enter'
        ? mix(-104, 238, e(u * 2.6))
        : move === 'walk'
          ? 100 + 284 * u
          : move === 'dash'
            ? -60 + 660 * u
            : set === 'desk'
              ? 172
              : 239;
    const y = 715 - (move === 'jump' ? 132 * hop(u) : 0);
    const step = moving && (move !== 'enter' || u < 0.39) ? t * (move === 'dash' ? 25 : 13) : 0;
    push(270, 484, 1 + 0.043 * hop(u));
    c.translate(-270, -484);
    background(set, u);
    if (set === 'race') person(488 - u * 396, 581, 0.89, 'green', 'smile', t * 16, -1);
    if (move === 'dash')
      for (let i = 0; i < 7; i++)
        line(K, 4, [x - 211 + (i % 2) * 49, y - 55 - i * 31], [x - 91, y - 55 - i * 31]);
    floorShadow(x, 719, 91 - 29 * hop(u));
    let scale = 1.86 + (move === 'react' ? 0.38 * e(u * 3) : 0);
    person(
      x,
      y,
      scale,
      'hero',
      move === 'react' && u < 0.21 ? 'normal' : mood,
      step,
      1,
      0,
      move === 'talk' ? 0.11 * s(t * 11) : 0,
    );
    if (mood === 'shock' && u > 0.21) rays(x - 17, y - 201 * scale, 1.4, R);
    if (mood === 'smile') star(x - 112, y - 310, 16 + 3 * s(t * 11));
    end();
    push(270, 153, Math.max(0.1, pop(0.35 + u * 4)), 0.022 * s(t * 4));
    box(-225, -45, 450, 90, K, 22);
    big(headline, 0, -3, 51, Y, 412);
    end();
  }
  function story(time, shots, text) {
    t = time;
    const n = shots.length,
      progress = Math.min(0.999999, time) * n,
      i = Math.floor(progress),
      u = progress - i;
    c.setTransform(C.width / 540, 0, 0, C.width / 540, 0, 0);
    c.lineCap = c.lineJoin = 'round';
    stage(shots[i], u);
    if (i && u < 0.11) {
      push(mix(0, 970, e(u / 0.11)), 480, 1, 0.17);
      box(-220, -600, 920, 1200, B, 0, null);
      box(-220, -600, 31, 1200, Y, 0, null);
      end();
    }
    caption(text[i] || '', u, u * 3);
  }
  function agent(time, movie, subtitles, seconds) {
    const progress = Math.min(time, 0.999999) * movie.shots.length;
    const i = Math.floor(progress),
      u = progress - i;
    t = time * seconds;
    c.setTransform(C.width / 540, 0, 0, C.width / 540, 0, 0);
    c.lineCap = c.lineJoin = 'round';
    const bound = (n, max) => Math.min(max, Math.max(0, n));
    const pen = {
      bg: (color) => box(0, 0, 540, 960, color, 0, null),
      set: (name) => background(name, u),
      rect: (x, y, w, h, f, r = 0, l = 4) => box(x, y, w, h, f, bound(r, 400), K, bound(l, 32)),
      circle: (x, y, r, f, l = 4) => oval(x, y, r, r, f, K, bound(l, 32)),
      oval: (x, y, a, b, f, l = 4) => oval(x, y, a, b, f, K, bound(l, 32)),
      line: (x, y, a, b, f, l = 5) => line(f, Math.max(1, bound(l, 100)), [x, y], [a, b]),
      triangle: (x, y, a, b, h, k, f) => poly(f, [x, y], [a, b], [h, k]),
      text: (v, x, y, size, color = K) => txt(v, x, y, Math.max(8, bound(size, 108)), color),
      bubble: (x, y, v, size = 23) => bubble(x, y, v, Math.max(10, bound(size, 38))),
      star: (x, y, r, f = Y) => star(x, y, bound(r, 200), f),
      push: (x, y, z = 1, r = 0) => push(x, y, bound(z, 4), r),
      pop: end,
      actor: (x, y, z, kind = 'hero', mood = 'normal', phase = 0, dir = 1, item = 'none') => {
        prop = item;
        floorShadow(x, y, bound(z, 4) * 48);
        person(x, y, bound(z, 4), kind, mood, phase, dir < 0 ? -1 : 1);
      },
    };
    pen.bg(N);
    movie.shots[i].run(pen, u, t);
    if (i && u < 0.07) box(-540 * e(u / 0.07), 0, 540, 960, B, 0, null);
    caption(subtitles[i] || '', u, (u * seconds) / movie.shots.length);
  }
  function valid(rows) {
    return (
      Array.isArray(rows) &&
      rows.length > 0 &&
      rows.length <= 40 &&
      rows.every(
        (row) =>
          Array.isArray(row) &&
          row.length === 6 &&
          [sets, moods, moves, props].every((choices, i) => choices.includes(row[i])) &&
          row
            .slice(4)
            .every(
              (str, j) =>
                typeof str === 'string' && str.trim() && str.length <= (j ? 64 : 30) && !/[\r\n]/.test(str),
            ),
      )
    );
  }
  function prompt(seconds) {
    const count = Math.max(3, Math.min(32, Math.round(seconds / 2.3)));
    return (
      'Tulis komedi pendek stickman Indonesia sesuai topik. Balas JSON saja dengan scene="pop", seconds=' +
      seconds +
      ', shots berisi ' +
      count +
      ' array. Setiap shot terdiri dari enam string berurutan. Pilih latar ' +
      sets.join('|') +
      ', ekspresi ' +
      moods.join('|') +
      ', aksi ' +
      moves.join('|') +
      ', benda ' +
      props.join('|') +
      ', judul layar maks 24 karakter, lalu dialog subtitle maks 44 karakter. Variasikan lokasi, aksi dan emosi sesuai alur. Akhiri dengan punchline. Contoh format satu shot: ' +
      JSON.stringify(example[1])
    );
  }
  return {
    agent,
    queue,
    story,
    valid,
    prompt,
    example,
    lines,
    options: { set: sets, mood: moods, action: moves, prop: props },
  };
})();
