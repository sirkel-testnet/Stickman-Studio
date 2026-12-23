// Acorn parses a deliberately small drawing language. No model text is evaluated as JS.
window.MotionAgent = (() => {
  'use strict';
  const ops = new Map(
    Object.entries({
      '+': (a, b) => a + b,
      '-': (a, b) => a - b,
      '*': (a, b) => a * b,
      '/': (a, b) => (b ? a / b : 0),
      '%': (a, b) => (b ? a % b : 0),
      '<': (a, b) => +(a < b),
      '>': (a, b) => +(a > b),
      '<=': (a, b) => +(a <= b),
      '>=': (a, b) => +(a >= b),
    }),
  );
  const ease = (x) => Math.max(0, Math.min(1, x)) ** 2 * (3 - 2 * Math.max(0, Math.min(1, x)));
  const math = new Map(
    Object.entries({
      sin: Math.sin,
      cos: Math.cos,
      abs: Math.abs,
      min: Math.min,
      max: Math.max,
      round: Math.round,
      floor: Math.floor,
      sqrt: Math.sqrt,
      ease,
      lerp: (a, b, v) => a + (b - a) * v,
    }),
  );
  // n=number, s=string, c=hex color. Lower arity explicitly permitted for trailing defaults.
  const spec = new Map(
    Object.entries({
      bg: ['c'],
      set: ['s'],
      rect: ['nnnncnn', 5],
      circle: ['nnncn', 4],
      oval: ['nnnncn', 5],
      line: ['nnnncn', 5],
      triangle: ['nnnnnnc'],
      text: ['snnnc', 4],
      star: ['nnnc', 3],
      actor: ['nnnssnns', 3],
      push: ['nnnn', 2],
      pop: [''],
      bubble: ['nnsn', 3],
    }),
  );
  const limit = (n) => (Number.isFinite(n) ? Math.max(-10000, Math.min(10000, n)) : 0);
  function compile(code) {
    if (typeof code !== 'string' || code.length > 7000) throw Error('Kode kosong atau terlalu panjang');
    const body = acorn.parse(code, { ecmaVersion: 2020 }).body;
    const variables = new Set(['u', 't', 'PI']);
    let budget = 1700,
      depth = 0,
      animated = false,
      draws = 0;
    function expression(node, level = 0) {
      if (--budget < 0 || level > 24 || !node) throw Error('Ekspresi terlalu rumit');
      const walk = (x) => expression(x, level + 1);
      if (node.type === 'Literal' && Number.isFinite(node.value)) return () => limit(node.value);
      if (node.type === 'Identifier' && variables.has(node.name)) {
        if (node.name === 'u' || node.name === 't') animated = true;
        return (env) => env.get(node.name);
      }
      if (node.type === 'UnaryExpression' && ['-', '+'].includes(node.operator)) {
        const a = walk(node.argument);
        return (env) => (node.operator === '-' ? -a(env) : a(env));
      }
      if (node.type === 'BinaryExpression' && ops.has(node.operator)) {
        const f = ops.get(node.operator),
          a = walk(node.left),
          b = walk(node.right);
        return (env) => limit(f(a(env), b(env)));
      }
      if (node.type === 'ConditionalExpression') {
        const cond = walk(node.test),
          a = walk(node.consequent),
          b = walk(node.alternate);
        return (env) => (cond(env) ? a(env) : b(env));
      }
      if (
        node.type === 'CallExpression' &&
        node.callee.type === 'Identifier' &&
        math.has(node.callee.name) &&
        node.arguments.length <= 4
      ) {
        const fn = math.get(node.callee.name),
          args = node.arguments.map(walk);
        return (env) => limit(fn(...args.map((a) => a(env))));
      }
      throw Error('Ekspresi di luar bahasa animasi pada karakter ' + node.start);
    }
    const program = [];
    if (body.length > 130) throw Error('Terlalu banyak perintah');
    for (const stmt of body) {
      if (stmt.type === 'EmptyStatement') continue;
      if (stmt.type === 'VariableDeclaration' && ['let', 'const'].includes(stmt.kind)) {
        for (const d of stmt.declarations) {
          if (d.id.type !== 'Identifier' || variables.has(d.id.name))
            throw Error('Nama variabel tidak valid');
          const val = expression(d.init);
          variables.add(d.id.name);
          program.push((env) => env.set(d.id.name, val(env)));
        }
        continue;
      }
      const call = stmt.expression;
      if (
        stmt.type !== 'ExpressionStatement' ||
        call.type !== 'CallExpression' ||
        call.callee.type !== 'Identifier' ||
        !spec.has(call.callee.name)
      )
        throw Error('Perintah tidak diizinkan pada karakter ' + stmt.start);
      const name = call.callee.name;
      const [signature, min = signature.length] = spec.get(name);
      if (call.arguments.length < min || call.arguments.length > signature.length)
        throw Error('Jumlah parameter ' + name + ' salah');
      if (name === 'push' && ++depth > 5) throw Error('Maksimal lima grup');
      if (name === 'pop' && --depth < 0) throw Error('pop tanpa push');
      if (!['bg', 'set', 'push', 'pop', 'text', 'bubble'].includes(name)) draws++;
      const args = call.arguments.map((a, i) => {
        if (signature[i] === 'n') return expression(a);
        if (a.type !== 'Literal' || typeof a.value !== 'string' || a.value.length > 80)
          throw Error('Gunakan string literal pendek pada ' + name);
        if (signature[i] === 'c' && !/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(a.value))
          throw Error('Gunakan warna hex');
        return () => a.value;
      });
      program.push((env, pen) => pen[name](...args.map((a) => a(env))));
    }
    if (depth || !draws || !animated)
      throw Error('Lengkapi gambar, gerak berbasis u atau t, dan pasangan push/pop');
    return (pen, u, t) => {
      const env = new Map([
        ['PI', Math.PI],
        ['u', u],
        ['t', t],
      ]);
      for (const run of program) run(env, pen);
    };
  }
  function prepare(data) {
    if (
      data.scene !== 'agent' ||
      !Number.isInteger(data.seconds) ||
      data.seconds < 1 ||
      data.seconds > 120 ||
      !Array.isArray(data.shots) ||
      !data.shots.length ||
      data.shots.length > 32
    )
      throw Error('Periksa scene, seconds, dan shots');
    const shots = data.shots.map(({ caption, code }, i) => {
      try {
        if (typeof caption !== 'string' || caption.length > 72 || /[\r\n]/.test(caption))
          throw Error('Subtitle maksimal 72 karakter');
        if (Array.isArray(code) && code.every((x) => typeof x === 'string')) code = code.join('\n');
        return { caption, code, run: compile(code) };
      } catch (e) {
        throw Error('Adegan ' + (i + 1) + ' — ' + e.message);
      }
    });
    return { scene: 'agent', seconds: data.seconds, shots };
  }
  const demo = prepare({
    scene: 'agent',
    seconds: 12,
    shots: [
      {
        caption: 'Gajian! Dompet langsung tebal.',
        code: `
      set('city');text('GAJIAN!',270,148,64,'#142036');
      actor(132+43*ease(u),710,1.62,'hero','smile',t*12,1,'none');
      push(382,470-65*sin(PI*u),1,0.15*sin(t*3));
      rect(-82,-60,164,120,'#BA6033',19);
      rect(-73,-82,145,57,'#83DBB1',8);
      text('Rp',0,-55,30,'#124633');
      rect(-82,-30,164,90,'#EF8750',15);
      rect(21,-8,65,40,'#C0663A',9);
      circle(44,12,8,'#FFCD23');pop();
      star(435,282,18+8*sin(t*8));`,
      },
      {
        caption: 'Terus, tagihan datang barengan.',
        code: `
      bg('#FFE993');text('TAGIHAN',270,136,55);
      actor(258,721,1.41,'hero','shock',0,1,'none');
      const dx=380*ease(u);
      rect(32,224+dx,144,75,'#FF7859',13);text('KOS',104,261+dx,28);
      rect(339,205+dx,170,75,'#68DFC2',13);text('LISTRIK',424,243+dx,26);
      rect(155,195+160*ease(u),211,75,'#FFFFFF',12);text('INTERNET',260,232+160*ease(u),28);`,
      },
      {
        caption: 'Sisa saldo? Cukup buat cek saldo.',
        code: `
      set('park');actor(165,718,1.6,'hero','sad',0,1,'phone');
      push(369,409,0.35+0.65*ease(u*3),0.09*cos(t*3));
      rect(-97,-155,194,310,'#132034',23);
      rect(-85,-134,170,254,'#FFFFFF',16);
      text('SALDO',0,-42,25);text('Rp 0',0,14,49,'#FA4E32');circle(0,137,8,'#FFFFFF');pop();`,
      },
    ],
  });
  function prompt(seconds) {
    const n = Math.min(18, Math.max(2, Math.round(seconds / 3)));
    return `Create an original Indonesian Modern Pop stickman short. Return only JSON {"scene":"agent","seconds":${seconds},"shots":[{"caption":"...","code":"..."}]}. Make ${n} equal shots, strong hook, cause-and-effect and memorable visual payoff. Each caption 1-44 characters. Each code string is JavaScript drawing statements for ONE FRAME, single quotes for inner strings, semicolons, no markdown. Draw an original location or relevant prop with primitives in every shot, maintain recurring character and animate meaningful motion. Use layered depth and different shot sizes. Do not retell the sample.
Canvas 540x960, origin top left, y increases down. Keep subjects at x=60..480 y=130..730. Captions automatically drawn at y=815. Time u from 0 to 1 per shot, t elapsed seconds, PI. Only numeric const/let declarations, arithmetic + - * / %, numeric comparisons, numeric ternaries, sin cos abs min max sqrt round floor ease(x) lerp(a,b,u) as bare functions. Every shot MUST animate using u or t. No Math., ctx, arrays, loops, assignments, functions, return, objects or member access. At most 72 calls per shot. Literal strings only, colors '#RRGGBB'. Draw back to front. Supported statements, trailing ? means optional:
bg(color); set('city'|'desk'|'race'|'park'|'shop'|'comic'); rect(x,y,w,h,color,radius?,strokeWidth?); circle(x,y,r,color,strokeWidth?); oval(x,y,rx,ry,color,strokeWidth?); line(x1,y1,x2,y2,color,width?); triangle(x1,y1,x2,y2,x3,y3,color); text('short label',x,y,fontSize,color?); bubble(x,y,'short text',size?); star(x,y,r,color?); push(x,y,scale?,radians?); pop(); actor(feetX,feetY,scale,'hero'|'green'|'orange'|'bun'|'specs'|'staff','normal'|'smile'|'shock'|'mad'|'sad'|'wave',walkPhase,dir,'none'|'bag'|'ice'|'phone'); height 200*scale, use scale 1.2-2.0, walkPhase=0 or t*12, dir=1 or -1. Example: bg('#FFDA57');actor(160,670,1.6,'hero','shock',0,1,'none');const y=250+300*u;circle(365,y,50,'#FF5133');line(315,y,415,y,'#122334',5);`;
  }
  return { prepare, demo, prompt };
})();
