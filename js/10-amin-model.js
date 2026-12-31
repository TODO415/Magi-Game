/* ---------- Amin: Alchemy Fighter (Edward Elric inspired, design from 58779.jpg) ---------- */
{
  const ac = document.getElementById('cY').closest('.card');
  const nc = document.createElement('div');
  nc.className = 'card';
  nc.innerHTML = "<button id='cAM' style='background:#2b2b33;border-color:#ffd66b'>Amin<small>State Alchemist</small></button><div class='ab' id='abAM'></div>";
  ac.after(nc);

  card('abAM', [
    ['⚡/🌫', 'تبديل المود', '(زر المود أو حرف P) يبدّل بين المود الكهربائي ومود الهالة، وتظهر دائرة كبيرة تحت Amin.'],
    ['⭐', 'نقوش النجمة الخمسة', 'ارسم النقوش في الأماكن الخمسة (تظهر لك أنت فقط) فيصبح الملعب كله دائرتك لمدة 14 ثانية: يبهت الخصم، لا تؤذيه ضرباتك بل تضربه بيديك العاريتين لتشفى (+3 HP لكل ضربة)، وضربات الخصم لا تؤذيك وتشفيك بنصف قيمتها (حتى +35 HP كحد أقصى في النجمة).'],
    ['👏', 'طريقة التفعيل', 'قبل أي مهارة يلمس يديه ببعضهما ثم يلمس الأرض فتظهر الدائرة وتنطلق المهارة.'],
    ['👊', 'Alchemy Blade', 'كومبو من 4 ضربات سريعة بنصل ينبثق من ذراعه السوداء، الضربة الرابعة تدفع الخصم بعيداً. (وأثناء دائرة النجمة يضرب بيديه العاريتين للشفاء فقط بدون ضرر).'],
    ['X', 'نقش الخيمياء', 'يرسم نقشاً مكانه لإكمال النجمة الخماسية. وخارج رؤوس النجمة تبقى حتى 5 نقوش مرئية: كل نقش يعطي +3% دفاع (حتى 15%)، وإذا داس الخصم عليه بعد تفعيله ينفجر بـ 5 ضرر وإبطاء خفيف ويُستهلك النقش.'],
    ['Y', 'Shock ⚡ / Wall 🌫', 'الكهربائي: قبة برق كبيرة تصد الضربات الجسدية وتخفف السحرية للنصف. كل ضربة تصدها تشحنها (حتى 3)، وعند انتهائها تنفجر وتقذف الخصم. الصخري: جدار صخري أمام Amin يدفع الخصم القريب ويصد الهجمات القادمة من جهته حتى يتحطم. كل 8 ثوانٍ.'],
    ['Z', 'Alchemy Cannon ⚡ / عين 🌫', 'الكهربائي: شعاع يصعق الخصم ويشلّه. الصخري: دائرة سحرية بعين طائرة تحدق بالخصم وترفعه 3 ثوانٍ بلا مهارات، ولا يستطيع Amin إيذاءه أثناءها. كل 12 ثانية.'],
    ['💎', 'حجر الفيلسوف', 'أثناء دائرة الملعب تتسرب طاقة إلى الحجر الأحمر ليمتلئ 100% فيفتح مجال العين (15 ثانية، دم العين 130). أثناءه لا يُصاب Amin وتخرج أيادٍ ساحبة (30 HP) يمكن للخصم تدميرها لترتاح 3 ثوانٍ. إذا دمر الخصم العين يمكن لأمين إعادة فتح المجال بنجمة جديدة، ويُقفل نهائياً فقط بعد مصادرة مهارة واحدة.'],
  ['⭕', 'Transmutation Circle', '(زر C أو حرف L) دائرة زرقاء متوهجة كبيرة حوله بأعمدة نور وبرق، تنبض ثلاث مرات: دفعتان ثم رفعة قوية. كل 25 ثانية.'],
    ['💨', 'Dash', 'اندفاع سريع في اتجاه الحركة.'],
    ['🛡', 'Alchemy Guard', 'يرفع قبضتيه أمام وجهه ويصنع دائرة سحرية تمتص الضرر، وتتحطم عند كسر الدفاع.'],
    ['⤒', 'Jump', 'قفزة.']
  ], '#c98a32');

  document.getElementById('cAM').onclick = () => openInfo('Amin', 'abAM', 'Amin — State Alchemist');
}

// توقيتات حركات Amin
A.am1 = {d:16, h:7}; A.am2 = {d:16, h:7}; A.am3 = {d:22, h:11}; A.am4 = {d:26, h:12};
A.amX = {d:28, h:12}; A.amY = {d:24, h:10}; A.amZ = {d:52, h:22}; A.amC = {d:55, h:24};
['t','b'].forEach(p => {
  [1,2,3,4].forEach(n => PZ[p+'am'+n] = PZ.punch);
  PZ[p+'amX'] = PZ.bx; PZ[p+'amY'] = PZ.by; PZ[p+'amZ'] = PZ.bz; PZ[p+'amC'] = PZ.bc;
});

// بناء شكل Amin (مطابق لتصميم Amin Preview والمرجع)
const rigAM = rig;
rig = function(ch) {
  const o = rigAM(ch);
  if (ch != 'Amin') return o;

  if (o.staff) { o.aR.remove(o.staff); o.staff = null; }
  if (o.ish) { scene.remove(o.ish); o.ish = null; }
  if (o.gsp) { scene.remove(o.gsp); o.gsp = null; }
  if (o.wsh) { scene.remove(o.wsh); o.wsh = null; }

  const keep = new Set();
  [o.shield, o.ice].forEach(g2 => g2 && g2.traverse(m => keep.add(m)));
  o.root.traverse(m => { if (!keep.has(m)) m.layers.disable(0); });
  if (o.sp) o.sp.traverse(m => m.layers.disable(0));

  // تظليل ناعم وفاتح (بدون إسوداد قوي عند الحواف السفلية)
  const softShade = g => {
    g.computeBoundingBox();
    const p = g.attributes.position, a = g.boundingBox.min.y, h = g.boundingBox.max.y - a || 1;
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const v = 0.87 + 0.16 * (p.getY(i) - a) / h;
      c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = v;
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    return g;
  };
  const mt = (col, map) => {
    const m = new T.MeshLambertMaterial(map ? {color: col, map, vertexColors: true} : {color: col, vertexColors: true});
    o.mats.push({m, o: C(col), i: C('#cfeeff').lerp(C(col), .2)});
    return m;
  };
  const ol = (m, geo, sc) => {
    const l = new T.Mesh(geo, INK);
    if (sc) l.scale.setScalar(sc);
    m.add(l);
    o.ink.push(l);
    return m;
  };
  const bx = (w, h, d, col, x, y, z, par, rx, ry, rz, pad, matOverride) => {
    const k = 'amb_' + w + ',' + h + ',' + d;
    const geo = GEO[k] || (GEO[k] = softShade(new T.BoxGeometry(w, h, d)));
    const m = new T.Mesh(geo, matOverride || mt(col));
    m.position.set(x, y, z);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    m.castShadow = true;
    (par || o.body).add(m);
    if (pad !== false) {
      const p = pad || 0.075;
      const ik = 'ami_' + w + ',' + h + ',' + d + ',' + p;
      const og = GEO[ik] || (GEO[ik] = new T.BoxGeometry(w + p, h + p, d + p));
      ol(m, og);
    }
    return m;
  };
  const spk = (r, h, col, x, y, z, par, rx, ry, rz, seg, sc) => {
    const geo = softShade(new T.ConeGeometry(r, h, seg || 4));
    const m = new T.Mesh(geo, mt(col));
    m.position.set(x, y, z);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    m.castShadow = true;
    (par || o.body).add(m);
    if (sc !== false) ol(m, geo, sc || 1.13);
    return m;
  };
  const tex2d = (w, h, fn) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    fn(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  };

  const wh = '#eceff5', wh2 = '#dde1ea', bk = '#141418', go = '#d48636', gr = '#adb3c2', dk = '#2b2e38', sk = '#e6ddd8', sk2 = '#cfc3bd';

  // عروق ذهبية خفيفة وبسيطة (غير مزدحمة)
  const drawVeins = (x, segs, w) => {
    x.strokeStyle = go; x.lineCap = 'round'; x.lineJoin = 'round';
    segs.forEach(pts => {
      x.lineWidth = w || 3.2;
      x.beginPath();
      pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
      x.stroke();
    });
  };

  // خامة الصدر: أيدٍ سوداء واضحة ومتباعدة بأصابع حادة وخطوط ذهبية خفيفة
  const chestFrontTex = tex2d(512, 512, (x, W, H) => {
    x.fillStyle = sk; x.fillRect(0, 0, W, H);
    // عضلات الصدر والبطن بأسلوب البكسل
    x.fillStyle = '#b9a9a3';
    [[70,150,160,16],[240,150,100,16],[228,70,14,80],[228,190,14,290],[150,245,170,14],[155,320,165,14],[165,395,150,14],[140,190,14,240]].forEach(r => x.fillRect(...r));
    // الجزء الأسود الممتد من الكتف والجانب الأيمن (+X)
    x.fillStyle = bk;
    x.beginPath();
    x.moveTo(W, 0); x.lineTo(348, 0);
    x.bezierCurveTo(350, 120, 365, 250, 390, 370);
    x.lineTo(W, 430); x.closePath(); x.fill();
    // ثلاث أيادٍ بكسلية بأصابع سميكة تمسك الصدر
    const HAND = ['XXXXXXXX........','.....XXXXXX.....','..XXXXXXXXXXXXXX','.......XXXXXXXXX','XXXXXXXXXXXXXXXX','.......XXXXXXXXX','..XXXXXXXXXXXXXX','.....XXXXXX.....','...XXXX.........'];
    [[196, 26], [176, 186], [206, 346]].forEach(([px, py]) => {
      x.fillStyle = bk;
      HAND.forEach((row, j) => [...row].forEach((ch2, i) => { if (ch2 == 'X') x.fillRect(px + i * 16, py + j * 16, 17, 17); }));
      x.fillRect(px + 250, py + 32, W - px - 250, 82);
      x.fillStyle = go;
      [[96,66],[112,66],[128,58],[144,58],[160,66],[176,66]].forEach(([i, j]) => x.fillRect(px + i, py + j, 16, 8));
    });
    // خطوط ذهبية خفيفة جداً على الكتف الأسود
    drawVeins(x, [
      [[496, 48], [442, 68], [408, 46]],
      [[500, 185], [452, 206], [426, 232]]
    ], 3.0);
  });

  const chestBackTex = tex2d(512, 512, (x, W, H) => {
    x.fillStyle = sk; x.fillRect(0, 0, W, H);
    x.fillStyle = bk;
    x.beginPath();
    x.moveTo(0, 0); x.lineTo(180, 0);
    x.bezierCurveTo(175, 130, 145, 255, 92, 365);
    x.lineTo(0, 395); x.closePath(); x.fill();
    drawVeins(x, [
      [[20, 68], [78, 92], [116, 68]],
      [[18, 210], [82, 228], [112, 202]]
    ], 3.0);
  });

  // الذراع السوداء: أسود نقي أنيق مع بضعة خطوط ذهبية دقيقة + شريط أبيض رفيع مائل أسفل الساعد
  const armBlackTex = tex2d(512, 512, (x, W, H) => {
    x.fillStyle = bk; x.fillRect(0, 0, W, H);
    drawVeins(x, [
      [[48, 66], [142, 108], [218, 74]],
      [[278, 120], [362, 152], [446, 118]],
      [[72, 212], [164, 246], [254, 214]],
      [[164, 246], [142, 294]],
      [[312, 272], [412, 302]],
      [[96, 442], [198, 466], [286, 446]],
      [[0, 150], [80, 140], [130, 180], [220, 160], [300, 200], [400, 170], [512, 190]],
      [[0, 330], [60, 350], [130, 320], [230, 370], [330, 340], [440, 380], [512, 350]],
      [[362, 152], [380, 230], [430, 260]]
    ], 3.4);
    // شريط أبيض رفيع وحاد مائل أسفل الساعد
    x.strokeStyle = wh; x.lineWidth = 14; x.lineCap = 'butt';
    x.beginPath(); x.moveTo(-20, 398); x.lineTo(W + 20, 356); x.stroke();
  });

  // الجذع
  const torsoMats = [
    mt('#ffffff', armBlackTex),   // +X جانب الذراع السوداء
    mt(sk),                       // -X الجانب الأبيض
    mt(sk),                       // +Y أعلى الكتف
    mt(sk2),                      // -Y أسفل
    mt('#ffffff', chestFrontTex), // +Z الصدر الأمامي
    mt('#ffffff', chestBackTex)   // -Z الظهر
  ];
  bx(1.46, 1.84, 0.80, wh, 0, 2.58, 0, o.body, 0, 0, 0, 0.08, torsoMats);
  // الرقبة
  bx(0.46, 0.34, 0.46, sk, 0, 3.55, 0, o.body, 0, 0, 0, 0.06);

  // الحزام + الإبزيم الفضي + الربطة المتدلية + المعطف الأبيض المنتفخ المربوط حول الخصر
  bx(1.56, 0.30, 0.88, wh2, 0, 1.76, 0, o.body, 0, 0, 0, 0.07);
  // إبزيم الحزام الفضي (إطار على شكل E)
  bx(0.34, 0.30, 0.09, gr, 0, 1.76, 0.45, o.body, 0, 0, 0, 0.05);
  bx(0.16, 0.16, 0.11, dk, 0.02, 1.76, 0.46, o.body, 0, 0, 0, false);
  bx(0.14, 0.045, 0.12, gr, 0.03, 1.76, 0.47, o.body, 0, 0, 0, false);
  // الربطة السوداء المتدلية من تحت الإبزيم
  const tieTex = tex2d(128, 256, (x, W, H) => {
    x.fillStyle = dk; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#14151c'; x.lineWidth = 8;
    x.beginPath(); x.moveTo(20, 36); x.lineTo(108, 114); x.moveTo(108, 36); x.lineTo(20, 114);
    x.moveTo(20, 120); x.lineTo(108, 198); x.moveTo(108, 120); x.lineTo(20, 198); x.stroke();
  });
  bx(0.20, 0.56, 0.08, '#ffffff', 0, 1.32, 0.46, o.body, 0, 0, 0, 0.05, mt('#ffffff', tieTex));
  spk(0.12, 0.22, dk, 0, 0.94, 0.46, o.body, Math.PI, 0, 0, 4, 1.22);

  // الرداء المربوط حول الوركين: طبقات متدرجة تتسع للخارج
  [-1, 1].forEach(v => {
    bx(0.58, 0.46, 0.30, wh, v * 0.46, 1.54, 0.38, o.body, -0.10, 0, v * 0.12, 0.07);
    bx(0.66, 0.34, 0.34, wh2, v * 0.58, 1.20, 0.42, o.body, -0.14, 0, v * 0.30, 0.065);
    bx(0.40, 0.60, 0.98, wh, v * 0.82, 1.42, 0, o.body, 0, 0, v * 0.30, 0.07);
    bx(0.34, 0.50, 0.90, wh2, v * 1.02, 1.04, 0, o.body, 0, 0, v * 0.42, 0.065);
  });
  bx(1.62, 0.70, 0.40, wh, 0, 1.40, -0.42, o.body, -0.10, 0, 0, 0.075);
  bx(1.78, 0.46, 0.34, wh2, 0, 0.98, -0.52, o.body, -0.20, 0, 0, 0.065);

  // الرأس: قناع أبيض مكعب بشقوق ذهبية وحافة سفلية مسننة
  const maskTex = tex2d(256, 256, (x, W, H) => {
    x.fillStyle = '#f4f5f8'; x.fillRect(0, 0, W, H);
    x.fillStyle = go;
    [[58,0,10,30],[48,30,10,28],[38,58,10,16],[58,48,22,9],[160,150,10,26],[170,176,10,26],[180,202,10,34],[190,236,10,20]].forEach(r => x.fillRect(...r));
  });
  const side = mt('#f4f5f8');
  bx(1.38, 1.08, 1.10, wh, 0, 4.26, 0, o.body, 0, 0, 0, 0.07, [side, side, side, side, mt('#ffffff', maskTex), side]);
  const jaw = new T.Shape();
  [[-0.54,0.08],[0.54,0.08],[0.54,-0.08],[0.40,-0.24],[0.30,-0.10],[0.16,-0.32],[0.02,-0.14],[-0.12,-0.32],[-0.28,-0.10],[-0.40,-0.24],[-0.54,-0.08]]
    .forEach((p, i) => jaw[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
  const jg = new T.ExtrudeGeometry(jaw, {depth: 0.14, bevelEnabled: false});
  jg.setAttribute('color', new T.BufferAttribute(new Float32Array(jg.attributes.position.count * 3).fill(1), 3));
  const jm = new T.Mesh(jg, mt('#f4f5f8'));
  jm.position.set(0, 3.71, 0.46);
  jm.scale.set(1.13, 1.25, 1);
  jm.add(new T.LineSegments(new T.EdgesGeometry(jg), new T.LineBasicMaterial({color: '#20212a'})));
  o.body.add(jm);

  // القرون المكعبة المدرجة
  [-1, 1].forEach(v => {
    bx(0.32, 0.36, 0.34, wh, v * 0.48, 4.92, -0.10, o.body, -0.15, 0, -v * 0.2, 0.05);
    bx(0.24, 0.34, 0.26, wh, v * 0.60, 5.22, -0.16, o.body, -0.25, 0, -v * 0.35, 0.045);
    bx(0.15, 0.30, 0.18, wh, v * 0.72, 5.46, -0.22, o.body, -0.3, 0, -v * 0.5, 0.04);
    bx(0.16, 0.22, 0.18, wh, v * 0.82, 4.62, -0.28, o.body, -0.4, 0, -v * 0.9, 0.04);
  });

  // الشعر الأسود المدبب خلف القناع (أكثر على جانب الذراع السوداء)
  bx(1.10, 0.90, 0.34, bk, 0, 4.18, -0.62, o.body, 0, 0, 0, 0.04);
  [[0.70,4.62],[0.78,4.34],[0.72,4.06],[0.62,3.78],[0.10,4.86]].forEach(([x, y], i) =>
    bx(0.30, 0.24, 0.34, bk, x, y, -0.40 - (i % 2) * 0.08, o.body, 0, 0, 0.35, 0.04));
  // ذيل الشعر المنسدل خلف الكتف مع خصلة بيضاء
  bx(0.30, 1.50, 0.16, bk, 0.66, 3.20, -0.56, o.body, 0.14, 0, 0.55, 0.05);
  bx(0.13, 1.10, 0.14, wh, 0.90, 3.14, -0.54, o.body, 0.14, 0, 0.55, 0.04);
  bx(0.18, 0.18, 0.16, '#c8651e', 0.40, 3.72, -0.52, o.body, 0, 0, 0.55, 0.04);

  // الذراع اليمنى (بيضاء ونحيفة بحدود كرتونية رفيعة)
  bx(0.52, 1.56, 0.52, sk, 0, -0.78, 0, o.aL, 0, 0, 0, 0.075);
  bx(0.54, 0.12, 0.54, sk2, 0, -1.44, 0, o.aL, 0, 0, 0, 0.06);
  bx(0.48, 0.42, 0.48, sk, 0, -1.72, 0, o.aL, 0, 0, 0, 0.07);

  // الذراع اليسرى (سوداء ناعمة بعروق ذهبية قليلة + شريط أبيض مائل رفيع + مخالب بيضاء)
  const armMat = mt('#ffffff', armBlackTex);
  bx(0.54, 1.60, 0.54, bk, 0, -0.80, 0, o.aR, 0, 0, 0, 0.075, armMat);
  bx(0.50, 0.42, 0.50, bk, 0, -1.74, 0, o.aR, 0, 0, 0, 0.07);
  // مخالب بيضاء رفيعة
  [-0.15, 0, 0.15].forEach((x, k) => spk(0.048, k == 1 ? 0.38 : 0.32, wh, x, -2.06, 0.10, o.aR, Math.PI - 0.12, 0, 0, 4, 1.16));

  // الساقان: رداء طويل حتى الكاحل وأقدام حافية
  [o.lL, o.lR].forEach((q, i) => {
    const v = i ? 1 : -1;
    bx(0.68, 1.36, 0.74, wh, v * 0.03, -0.68, 0, q, 0, 0, 0, 0.075);
    bx(0.18, 1.10, 0.06, wh2, v * 0.14, -0.70, 0.40, q, 0, 0, 0, 0.03);
    bx(0.80, 0.26, 0.88, wh2, v * 0.06, -0.74, 0, q, 0, 0, v * 0.09, 0.06);
    bx(0.86, 0.46, 0.92, wh, v * 0.08, -1.14, 0, q, 0, 0, v * 0.07, 0.065);
    bx(0.56, 0.28, 0.58, sk, v * 0.03, -1.50, 0, q, 0, 0, 0, 0.06);
    bx(0.68, 0.30, 0.94, sk, v * 0.03, -1.74, 0.10, q, 0, 0, 0, 0.065);
  });

  // السيف الذهبي المتوهج في اليد السوداء
  const sw = new T.Group();
  sw.position.set(0.02, -1.76, 0.16);
  const sy = new T.Vector3(0.80, -0.45, 0.40).normalize();
  const sz = new T.Vector3(0, 0, 1).addScaledVector(sy, -sy.z).normalize();
  sw.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(sy, sz), sy, sz));
  o.aR.add(sw); o.amSword = sw;
  const lit = c => new T.MeshBasicMaterial({color: c});
  const iron = '#5a5048', bone = '#d8c8a8';
  bx(0.16, 0.56, 0.16, '#6b2a22', 0, -0.02, 0, sw, 0, 0, 0, 0.04);
  bx(0.30, 0.22, 0.24, iron, 0, -0.40, 0, sw, 0, 0, 0, 0.04);
  bx(1.20, 0.24, 0.26, iron, 0, 0.36, 0, sw, 0, 0, 0, 0.05);
  [-1, 1].forEach(v => bx(0.22, 0.34, 0.28, iron, v * 0.60, 0.40, 0, sw, 0, 0, 0, 0.045));
  bx(0.46, 0.46, 0.30, iron, 0, 0.42, 0, sw, 0, 0, Math.PI / 4, 0.045);
  bx(0.56, 1.60, 0.10, bone, 0, 1.34, 0, sw, 0, 0, 0, 0.05);
  [0.8, 1.2, 1.6, 2.0].forEach(y => [-1, 1].forEach(v => bx(0.12, 0.18, 0.09, bone, v * 0.32, y, 0, sw, 0, 0, 0, 0.035)));
  bx(0.42, 0.22, 0.10, bone, 0, 2.24, 0, sw, 0, 0, 0, 0.045);
  bx(0.26, 0.20, 0.10, bone, 0, 2.44, 0, sw, 0, 0, 0, 0.04);
  bx(0.12, 0.18, 0.10, bone, 0, 2.62, 0, sw, 0, 0, 0, 0.035);
  bx(0.22, 1.50, 0.12, iron, 0, 1.34, 0, sw, 0, 0, 0, false);
  bx(0.10, 1.45, 0.14, '#ffc04a', 0, 1.30, 0, sw, 0, 0, 0, false, lit('#ffc04a'));
  bx(0.20, 0.20, 0.34, '#ffd36a', 0, 0.42, 0, sw, 0, 0, Math.PI / 4, false, lit('#ffd36a'));
  const halo = new T.Mesh(new T.BoxGeometry(0.30, 1.60, 0.20), new T.MeshBasicMaterial({color: '#ff9a20', transparent: true, opacity: 0.25, depthWrite: false, blending: T.AdditiveBlending}));
  halo.position.y = 1.30;
  sw.add(halo);

  // نصل الخيمياء (يظهر من الذراع السوداء أثناء الهجوم)
  const blade = new T.Group();
  blade.position.copy(sw.position);
  blade.quaternion.copy(sw.quaternion);
  const bm = new T.Mesh(new T.BoxGeometry(0.14, 3.6, 0.45), new T.MeshBasicMaterial({color:'#ffe9b0', transparent:true, opacity:0.55, depthWrite:false}));
  bm.position.y = 1.8;
  const bGlow = new T.Mesh(new T.BoxGeometry(0.18, 3.7, 0.52), new T.MeshBasicMaterial({color:'#ffa62b', transparent:true, opacity:0.3, depthWrite:false}));
  bGlow.position.y = 1.8;
  blade.add(bm, bGlow);
  blade.visible = false;
  o.aR.add(blade);
  o.amBlade = blade;

  // كائنات المهارات (أعمدة صخرية، جدار، دائرة خيمياء)
  o.amPillars = Array.from({length: 5}, () => {
    const m = new T.Mesh(new T.ConeGeometry(1.1, 6, 5), new T.MeshLambertMaterial({color:'#8c8070'}));
    m.visible = false; scene.add(m); return m;
  });
  o.amWall = new T.Mesh(new T.BoxGeometry(16, 11, 1.6), new T.MeshLambertMaterial({color:'#7a7266'}));
  o.amWall.visible = false; scene.add(o.amWall);

  // دائرة الخيمياء المتوهجة
  const cc = document.createElement('canvas'); cc.width = cc.height = 512;
  const ctx = cc.getContext('2d'); ctx.translate(256,256);
  ctx.strokeStyle = '#5fd0ff'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(0,0,220,0,6.283); ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,170,0,6.283); ctx.stroke();
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = k * 2.094 + i * 1.047;
      ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a)*210, Math.sin(a)*210);
    }
    ctx.closePath(); ctx.stroke();
  }
  o.amCircle = new T.Mesh(
    new T.PlaneGeometry(24, 24),
    new T.MeshBasicMaterial({map:new T.CanvasTexture(cc), transparent:true, opacity:0.9, depthWrite:false, blending:T.AdditiveBlending, side:2})
  );
  o.amCircle.rotation.x = -Math.PI/2;
  o.amCircle.position.y = 0.14;
  o.amCircle.visible = false;
  scene.add(o.amCircle);

  // دائرة المدفع السحرية + الشعاع
  const glow = (c, op) => new T.MeshBasicMaterial({color:c, transparent:true, opacity:op, depthWrite:false, blending:T.AdditiveBlending, side:2});
  o.amSeal = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshBasicMaterial({map:new T.CanvasTexture(cc), transparent:true, depthWrite:false, blending:T.AdditiveBlending, side:2}));
  o.amSeal.visible = false; scene.add(o.amSeal);
  const bar = (r, c, op) => {
    const geo = new T.CylinderGeometry(r, r, 1, 12, 1, true);
    geo.rotateX(Math.PI/2); geo.translate(0, 0, 0.5);
    return new T.Mesh(geo, glow(c, op));
  };
  o.amBeam = new T.Group();
  o.amBeam.add(bar(0.28, '#ffffff', 1), bar(0.65, '#5fd0ff', 0.6), bar(1.1, '#2a6bff', 0.25));
  o.amBeam.visible = false; scene.add(o.amBeam);
  o.amArcs = Array.from({length: 30}, () => {
    const m = new T.Mesh(new T.BoxGeometry(0.1, 0.1, 1), glow('#cfefff', 0.95));
    m.visible = false; scene.add(m); return m;
  });

  o.shield.material.color.set('#5fd0ff');
  return o;
};

