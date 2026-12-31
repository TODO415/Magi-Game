/* ===== تصميم موديل TODO الجديد: الشعر الرمادي الطويل + المعطف الكحلي الروحي + السيف الأبيض القصير + القطة الروحية + الأرواح الثلاثة ===== */
{
const rigTD = rig;
rig = function(ch) {
  const o = rigTD(ch);
  if (ch != 'TODO') return o;

  const { root, body, aL, aR, lL, lR, mats, ink, fine } = o;

  // إزالة القطع القديمة من الجسم والأطراف مع الإبقاء على المجموعات المؤثرة (fx, wa, we, wv, trails, staff)
  const keepBody = new Set([aL, aR, lL, lR, o.fx, o.wa, o.we, ...(o.trails || []), ...(o.wv || [])]);
  body.children.slice().forEach(c => { if (!keepBody.has(c)) body.remove(c); });
  aL.children.slice().forEach(c => aL.remove(c));
  aR.children.slice().forEach(c => { if (c !== o.staff) aR.remove(c); });
  lL.children.slice().forEach(c => lL.remove(c));
  lR.children.slice().forEach(c => lR.remove(c));
  if (o.cat) o.cat.visible = false;
  mats.length = 0; ink.length = 0; fine.length = 0;

  // أدوات بناء متناسقة مع أسلوب اللعبة (تظليل خفيف + خط تحديد كرتوني)
  const mt = (col, hair, keep) => {
    const m = new T.MeshLambertMaterial({ color: col, vertexColors: true });
    mats.push({ m, o: C(col), i: keep ? C(col) : hair ? C('#eef6ff') : C('#cfeeff').lerp(C(col), 0.25) });
    return m;
  };
  const lit = (col, op = 1, add = false) => new T.MeshBasicMaterial({
    color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add),
    side: T.DoubleSide, blending: add ? T.AdditiveBlending : T.NormalBlending
  });
  const line = (m, geo, sc) => { const l = new T.Mesh(geo, INK); if (sc) l.scale.setScalar(sc); m.add(l); ink.push(l); return m; };
  const mesh = (geo, mat, p, par) => { const m = new T.Mesh(geo, mat); m.position.set(...p); m.castShadow = true; (par || body).add(m); return m; };
  const bx = (w, h, d, col, p, par, hair, keep) => line(mesh(boxG(w, h, d), mt(col, hair, keep), p, par), inkG(w, h, d));
  const dt = (w, h, d, col, p, par, rz, keep) => {
    const m = mesh(boxG(w, h, d), mt(col, 0, keep), p, par);
    m.castShadow = false; if (rz) m.rotation.z = rz; fine.push(m); return m;
  };
  const poly = (pts, depth, col, z, hair, ry, x, edge, par) => {
    const sh = new T.Shape();
    pts.forEach(([u, v], i) => i ? sh.lineTo(u, v) : sh.moveTo(u, v));
    const g0 = new T.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
    g0.computeBoundingBox();
    const c = g0.boundingBox.getCenter(new T.Vector3());
    const geo = shade(g0.translate(-c.x, -c.y, -c.z));
    const m = mesh(geo, mt(col, hair), [ry ? x : c.x, c.y, ry ? z - c.x * Math.sin(ry) : z], par || body);
    if (ry) m.rotation.y = ry;
    if (edge) line(m, geo, edge);
    return m;
  };
  const spk = (r, h, col, p, rx, rz, hair, par) => {
    const geo = shade(new T.ConeGeometry(r, h, 4));
    const m = line(mesh(geo, mt(col, hair), p, par), geo, 1.12);
    m.rotation.set(rx, 0, rz);
    return m;
  };

  // لوحة الألوان (الأزرق الروحي + الأسود + الأبيض + الرمادي الفضي + عيون روكيا)
  const SK = '#f2cfb4', SK2 = '#d7ad8f';
  const HA = '#b8c0ce', HY = '#d9dfe9', HD = '#8b95a6';
  const WH = '#eef2f8', WH2 = '#d6dfec';
  const BK = '#151721', BK2 = '#232838';
  const NV = '#25355c', NV2 = '#192442', NV3 = '#34497a';

  // ===== 1. الجذع والملابس (قميص داخلي أسود + قميص أبيض بياقة عالية + معطف كحلي روحي مفتوح + حزام قماشي أسود) =====
  bx(1.42, 1.72, 0.78, BK, [0, 2.58, 0]);                                      // القميص الداخلي الأسود
  bx(0.46, 0.38, 0.48, BK, [0, 3.52, -0.02]);                                  // رقبة القميص الأسود (Turtleneck)

  // القميص الأبيض المفتوح من الأمام على شكل V + الياقة البيضاء العالية
  [-1, 1].forEach(v => {
    bx(0.48, 1.48, 0.84, WH, [v * 0.44, 2.56, 0.02]);                          // جانبا القميص الأبيض
    dt(0.24, 1.15, 0.06, WH, [v * 0.2, 2.38, 0.43], 0, -v * 0.16, 1);          // فتحة V البيضاء
    dt(0.05, 1.18, 0.07, WH2, [v * 0.13, 2.4, 0.445], 0, -v * 0.16, 1);        // ظل طية القميص
    // الياقة البيضاء العالية المفتوحة
    const col = bx(0.38, 0.44, 0.14, WH, [v * 0.36, 3.58, 0.24]);
    col.rotation.set(0.14, -v * 0.35, -v * 0.22);
    bx(0.12, 0.44, 0.56, WH, [v * 0.44, 3.58, -0.06]).rotation.z = -v * 0.14;
  });
  bx(0.92, 0.42, 0.14, WH, [0, 3.58, -0.34]);                                  // خلفية الياقة العالية
  // طرف القميص الأبيض أسفل الحزام
  [-1, 1].forEach(v => bx(0.42, 0.42, 0.12, WH, [v * 0.26, 1.54, 0.40]).rotation.z = v * 0.08);

  // المعطف الكحلي الروحي الطويل المفتوح بدون أكمام مع شريط أبيض ناعم
  [-1, 1].forEach(v => {
    bx(0.36, 1.54, 0.88, NV, [v * 0.58, 2.6, -0.02]);                          // أكتاف وصدر المعطف الكحلي
    dt(0.09, 1.54, 0.05, WH, [v * 0.41, 2.6, 0.435], 0, 0, 1);                 // خط التحديد الأبيض للمعطف
    dt(0.06, 1.54, 0.05, NV3, [v * 0.49, 2.6, 0.43], 0, 0, 1);                 // لمعة زرقاء هادئة
  });
  bx(1.48, 1.56, 0.2, NV, [0, 2.58, -0.38]);                                   // ظهر المعطف الكحلي

  // الحزام القماشي الأسود الملفوف + طرفان متدليان على الجهة اليسرى
  bx(1.62, 0.4, 0.94, BK, [0, 1.86, 0]);
  [1.98, 1.86, 1.74].forEach((y, k) => dt(1.65, 0.05, 0.96, k == 1 ? BK2 : '#0d0f16', [0, y, 0], 0, k == 0 ? 0.03 : -0.02, 1));
  // عقدة وشريطا الحزام المتدليان يساراً
  bx(0.24, 0.24, 0.18, BK2, [-0.36, 1.84, 0.48]);
  bx(0.18, 0.82, 0.08, BK, [-0.42, 1.34, 0.47]).rotation.z = -0.14;
  bx(0.16, 0.66, 0.08, BK2, [-0.26, 1.42, 0.46]).rotation.z = 0.08;

  // ذيل المعطف الكحلي الطويل المنسدل (من الجانبين والخلف، مفتوح من الأمام)
  const coatTail = [];
  [-1, 1].forEach(v => {
    const pv = new T.Group(); pv.position.set(v * 0.72, 1.72, -0.02); body.add(pv);
    const panel = bx(0.16, 1.46, 0.92, NV, [v * 0.1, -0.72, 0], pv);
    panel.rotation.z = v * 0.2;
    dt(0.06, 1.46, 0.08, WH, [v * 0.12, -0.72, 0.44], pv, v * 0.2, 1);
    const frontFlap = bx(0.38, 1.42, 0.12, NV, [v * -0.16, -0.7, 0.42], pv);
    frontFlap.rotation.set(-0.08, -v * 0.2, v * 0.16);
    dt(0.06, 1.42, 0.14, WH, [v * -0.32, -0.7, 0.43], pv, v * 0.16, 1);
    coatTail.push({ g: pv, s: v });
  });
  const backPv = new T.Group(); backPv.position.set(0, 1.72, -0.44); body.add(backPv);
  bx(1.48, 1.46, 0.14, NV, [0, -0.72, -0.08], backPv).rotation.x = -0.16;
  dt(1.48, 0.07, 0.16, NV3, [0, -1.42, -0.18], backPv, 0, 1);
  o.tdCoat = { sides: coatTail, back: backPv };

  // ===== 2. الوجه الصافي وعيون روكيا الحادة الهادئة (أزرق بنفسجي جليدي) =====
  poly([[-0.5, 4.54], [0.5, 4.54], [0.51, 3.92], [0.4, 3.7], [0.14, 3.53], [-0.14, 3.53], [-0.4, 3.7], [-0.51, 3.92]], 0.98, SK, 0, 0, 0, 0, 1.06);
  [-1, 1].forEach(v => {
    const x = v * 0.24, ey = 4.02;
    // شكل عين روكيا اللوزية الضيقة الحادة
    mesh(boxG(0.28, 0.13, 0.04), mt('#f3f6ff', 0, 1), [x, ey, 0.495]);                 // بياض العين
    mesh(boxG(0.14, 0.125, 0.04), mt('#4656b0', 0, 1), [x - v * 0.015, ey, 0.512]);    // قزحية زرقاء-بنفسجية عليا
    mesh(boxG(0.12, 0.055, 0.04), mt('#9eb8ff', 0, 1), [x - v * 0.015, ey - 0.032, 0.518]); // إضاءة سفلية لافندر
    mesh(boxG(0.052, 0.068, 0.03), mt('#141838', 0, 1), [x - v * 0.015, ey, 0.526]);   // بؤبؤ واضح
    dt(0.032, 0.032, 0.02, '#ffffff', [x + 0.025, ey + 0.03, 0.538], 0, 0, 1);         // لمعة العين
    // الجفن العلوي الحادّ الهادئ (ستايل Bleach)
    const lid = mesh(boxG(0.32, 0.046, 0.05), mt('#161826', 0, 1), [x + v * 0.01, ey + 0.075, 0.518]);
    lid.rotation.z = v * 0.08;
    dt(0.2, 0.018, 0.04, '#6d7594', [x, ey - 0.072, 0.505], 0, -v * 0.04, 1);          // خط جفن سفلي خفيف
    dt(0.26, 0.032, 0.04, HD, [x, 4.21, 0.505], 0, v * 0.06, 1);                       // حاجب رمادي رفيع هادئ
    bx(0.1, 0.24, 0.18, SK, [v * 0.54, 3.96, -0.02]);                                  // الأذنان
  });
  dt(0.038, 0.1, 0.03, SK2, [0.01, 3.86, 0.505], 0, 0, 1);                             // أنف رقيق
  dt(0.15, 0.024, 0.03, '#a87868', [0, 3.69, 0.505], 0, 0, 1);                         // ابتسامة هادئة لطيفة

  // ===== 3. الشعر الرمادي الفضي الطويل الناعم + ذيل حصان منسدل خلف الكتف =====
  bx(1.16, 0.36, 1.12, HA, [0, 4.62, -0.03], 0, 1);
  {
    const crown = shade(new T.SphereGeometry(0.67, 10, 5, 0, 6.2832, 0, 1.5708));
    const cm = line(mesh(crown, mt(HA, 1), [0, 4.68, -0.04]), crown, 1.045);
    cm.scale.set(1.02, 0.62, 1.0);
  }
  bx(1.18, 1.02, 0.24, HD, [0, 4.08, -0.54], 0, 1);
  // خصل الغُرّة الناعمة الطويلة حول الجبهة والعينين
  [
    [[[-0.06, 4.95], [-0.48, 4.78], [-0.58, 4.35], [-0.66, 3.88], [-0.4, 4.28], [-0.2, 4.65]], HY, 0.54],
    [[[-0.02, 4.94], [-0.28, 4.64], [-0.36, 4.26], [-0.32, 3.96], [-0.14, 4.38], [0.06, 4.72]], HA, 0.565],
    [[[0.04, 4.94], [-0.06, 4.58], [-0.04, 4.2], [0.05, 3.88], [0.12, 4.34], [0.22, 4.7]], HY, 0.59],
    [[[0.08, 4.93], [0.24, 4.56], [0.28, 4.2], [0.38, 4.0], [0.42, 4.55]], HA, 0.56],
    [[[0.12, 4.94], [0.5, 4.75], [0.58, 4.36], [0.66, 3.88], [0.44, 4.28], [0.3, 4.65]], HY, 0.545]
  ].forEach(([p, c, z]) => poly(p, 0.04, c, z, 1, 0, 0, 1.045));
  // خصل جانبية ناعمة تحيط بالرقبة والفك
  [-1, 1].forEach(v => {
    [
      [[[-0.5, 4.68], [-0.08, 4.68], [-0.22, 4.0], [-0.44, 3.36], [-0.34, 4.06]], HY, 0.56],
      [[[-0.1, 4.62], [0.44, 4.62], [0.4, 3.95], [0.62, 3.42], [0.18, 3.84]], HA, 0.585],
      [[[-0.28, 4.58], [0.18, 4.58], [0.04, 3.92], [0.12, 3.32], [-0.14, 3.88]], HD, 0.555]
    ].forEach(([p, c, x]) => poly(p, 0.045, c, 0, 1, v * 1.5708, v * x, 1.045));
  });
  // خصل هوائية ناعمة أعلى الرأس
  [
    [-0.18, 5.04, -0.04, 0.6], [0.2, 5.02, -0.08, -0.65], [-0.58, 4.78, -0.08, 1.05], [0.6, 4.76, -0.08, -1.1]
  ].forEach(([x, y, z, r], k) => spk(0.085, 0.42, k % 2 ? HA : HY, [x, y, z], -0.18, r, 1));

  // ذيل الحصان الرمادي الطويل المربوط برباط داكن والمنسدل بنعومة وانسيابية خلف الرقبة والكتف
  const ponyG = new T.Group(); ponyG.position.set(0.08, 3.68, -0.58); body.add(ponyG);
  bx(0.32, 0.16, 0.24, BK2, [0, 0.04, 0], ponyG);                              // ربطة الشعر الداكنة
  const ponyJs = [];
  let pPar = ponyG;
  [[0.52, 0.64, 0.26, HA], [0.46, 0.66, 0.22, HY], [0.34, 0.6, 0.18, HA]].forEach(([w, h, d, col], idx) => {
    const j = new T.Group(); j.position.set(idx ? 0.03 : 0.02, idx ? -0.56 : -0.02, idx ? -0.02 : -0.04);
    j.rotation.set(0.28 - idx * 0.06, 0, 0.12 - idx * 0.03);
    pPar.add(j);
    bx(w, h, d, col, [0, -h / 2, 0], j, 1);
    dt(w * 0.22, h * 0.88, d + 0.03, idx % 2 ? HD : HY, [0.08, -h / 2, 0], j, 0, 1);
    ponyJs.push(j); pPar = j;
  });
  spk(0.18, 0.52, HY, [0, -0.78, 0], Math.PI, 0.08, 1, pPar);
  spk(0.12, 0.4, HD, [0.12, -0.68, 0.02], Math.PI, 0.26, 1, pPar);
  o.tdPony = { g: ponyG, js: ponyJs };
  // دمى فارغة للحفاظ على توافق 04-pose-input.js دون ظهور الشعر القديم
  const d0 = new T.Group(), d1 = new T.Group(); d0.visible = d1.visible = false;
  o.hairs = [{ g: d0, js: [] }, { g: d1, js: [] }];

  // ===== 4. الذراعان المغطّاتان بالكامل (أكمام بيضاء + معاصم سوداء على اليدين، بدون أي رموز مكشوفة) =====
  [aL, aR].forEach(p => {
    bx(0.54, 0.92, 0.56, WH, [0, -0.46, 0], p);                                // كمّ القميص الأبيض العلوي
    bx(0.58, 0.14, 0.6, WH2, [0, -0.88, 0], p);                                // طية الكمّ عند المرفق
    bx(0.46, 0.66, 0.48, BK, [0, -1.24, 0], p);                                // معصم الساعد الأسود الأنيق
    dt(0.49, 0.05, 0.51, BK2, [0, -0.96, 0], p, 0, 1);                         // حافة المعصم العلوية
    bx(0.42, 0.4, 0.42, SK, [0, -1.68, 0], p);                                 // الكف
  });

  // ===== 5. الساقان والأحذية السوداء الكحلية الطويلة =====
  [lL, lR].forEach(p => {
    bx(0.6, 0.96, 0.62, BK, [0, -0.48, 0], p);                                 // البنطال الأسود الضيق
    bx(0.64, 0.88, 0.66, '#1c202e', [0, -1.32, 0], p);                         // الحذاء الطويل
    bx(0.68, 0.16, 0.72, '#2a334a', [0, -0.9, 0.02], p);                       // حافة الحذاء العلوية عند الركبة
    dt(0.24, 0.14, 0.05, '#12151f', [0, -0.88, 0.37], p, 0.785, 1);            // قصة V أنيقة عند الركبة
    bx(0.66, 0.34, 1.06, '#181c28', [0, -1.68, 0.18], p);                      // مقدمة الحذاء
    dt(0.68, 0.09, 1.08, '#0d0f16', [0, -1.82, 0.18], p, 0, 1);                // النعل
  });

  // ===== 6. الرمح الجليدي الأصلي يبقى كما هو من 02-rigs.js (في اليد وفي درع الدوران) =====

  // ===== 7. الأرواح الثلاثة الصغيرة المضيئة التي تطفو حول TODO =====
  const wisps = [];
  const wSpec = [
    { bx: 1.75, by: 4.25, bz: -0.05, sc: 0.92, ph: 0 },
    { bx: -1.85, by: 3.85, bz: 0.05, sc: 0.86, ph: 2.1 },
    { bx: 1.95, by: 2.15, bz: 0.15, sc: 0.8, ph: 4.2 }
  ];
  const wTailGeo = new T.TubeGeometry(new T.CatmullRomCurve3([
    new T.Vector3(0, 0, 0), new T.Vector3(0.08, -0.22, -0.14),
    new T.Vector3(-0.08, -0.46, -0.26), new T.Vector3(0.06, -0.7, -0.32)
  ]), 12, 0.11, 6, false);
  wSpec.forEach(sp => {
    const W = new T.Group();
    W.position.set(sp.bx, sp.by, sp.bz);
    W.scale.setScalar(sp.sc);
    const hd = new T.Mesh(new T.SphereGeometry(0.28, 12, 9), lit('#f2fcff', 0.95));
    hd.scale.set(1.05, 0.96, 0.98); W.add(hd);
    const rim = new T.Mesh(new T.SphereGeometry(0.35, 12, 9), lit('#8ce6ff', 0.34, true));
    W.add(rim);
    [-1, 1].forEach(v => {
      const e = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), lit('#16213d'));
      e.position.set(v * 0.1, -0.02, 0.25); W.add(e);
    });
    const tl = new T.Mesh(wTailGeo, lit('#b8f0ff', 0.65, true));
    W.add(tl);
    const gl = glowS('#8be6ff', 0.55, 1.55, 1.55); W.add(gl);
    root.add(W);
    wisps.push({ g: W, tl, ...sp });
  });
  o.tdWisps = wisps;

  return o;
};

// حركة ناعمة لذيل الحصان وشريط السيف وذيل المعطف والأرواح الثلاثة والقطة أثناء القتال
const poseTD = pose;
pose = function(a) {
  poseTD(a);
  const q = a && a.r;
  if (!a || a.ch != 'TODO' || !q || !q.tdWisps) return;
  if (q.cat) q.cat.visible = false; // إخفاء القطة الطائرة القديمة

  const sp = a.fly ? 1.1 : a.y > 0 ? 0.7 : (a.mv > 0.05 || a.dsh > 0) ? 0.55 : 0.08;

  // حركة ذيل الحصان الرمادي
  if (q.tdPony) {
    q.tdPony.js.forEach((j, n) => {
      const toX = (0.28 - n * 0.06) + (n ? sp * 0.14 : sp * 0.4) + Math.sin(fr * 0.09 - n * 1.1) * 0.06;
      j.rotation.x += (toX - j.rotation.x) * 0.2;
      j.rotation.z = 0.12 - n * 0.03 + Math.sin(fr * 0.07 - n * 0.9) * 0.05;
    });
  }

  // حركة ذيل المعطف الكحلي
  if (q.tdCoat) {
    q.tdCoat.sides.forEach(({ g: pv, s }) => {
      pv.rotation.z = s * (0.04 + sp * 0.14 + Math.sin(fr * 0.1 + s) * 0.03);
      pv.rotation.x = -sp * 0.22;
    });
    q.tdCoat.back.rotation.x = -sp * 0.32 - Math.sin(fr * 0.1) * 0.04;
  }

  // سباحة الأرواح الثلاثة حول TODO
  q.tdWisps.forEach((w, idx) => {
    const t = fr * 0.045 + w.ph;
    w.g.position.set(
      w.bx + Math.sin(t) * 0.28,
      w.by + Math.sin(t * 1.4 + idx) * 0.24,
      w.bz + Math.cos(t * 0.9) * 0.22
    );
    w.g.rotation.y = Math.sin(t * 0.7) * 0.35;
    w.tl.rotation.z = Math.sin(fr * 0.12 + w.ph) * 0.2;
  });
};
}
