/* ===== هوية TODO الجديدة: وسيط الأرواح (Spirit Medium) =====
   - وضع الإنسان الأساسي: رمح جليدي + موجة الجليد + صليب الصقيع + 3 أرواح مرافقة تتفاعل مع كل مهارة
   - M1: كومبو 3 ضربات بالرمح (6 + 6 + 9 = 21، مدى 6.0)، الضربة الـ 3 تطلق طيفاً يمنح +1 روح و+12% صحوة
   - X: صليب الصقيع + روح حارسة (تستهلك روحاً لتمتص الضربة القادمة؛ ضغطة ثانية تطلقها كهجوم مرتد 10 ضرر)
   - Y: موجة الجليد + روح جانبية منحنية (تستهلك روحاً وتضرب بعد 0.45ث بـ 8 ضرر، أو 12 على المجمّد)
   - Z: نداء الروح / الانتقال (يرسل طيفاً للأمام 7 ضرر + إبطاء؛ ضغطة ثانية تنقلك لمكانه بانفجار 6 ضرر)
   - D: الصحوة الروحية عند 100% (12ث — بلا تبطيء 8×! صدى أرواح +35% ضرر، رموز الذراع تضيء، سرعة +15%، داش أسرع، +12 HP)
*/
{
const TD_AWK_DUR = 720;   // 12 ثانية صحوة روحية
const TD_SH_DUR  = 240;   // 4 ثوانٍ للروح الحارسة (X)
const TD_ORB_DUR = 210;   // 3.5 ثوانٍ لطيف الانتقال (Z)
const TD_Y_CD    = 360;   // 6 ثوانٍ لموجة الجليد (Y)
const TD_Z_CD    = 540;   // 9 ثوانٍ لنداء الروح (Z)
const TD_X_CD    = 300;   // 5 ثوانٍ لصقيع الروح (X)

// تحديث بطاقة TODO في القائمة لشرح هوية «وسيط الأرواح» الجديدة
if (typeof card == 'function' && document.getElementById('abT')) {
  const cBtn = document.getElementById('ct');
  if (cBtn) cBtn.innerHTML = 'TODO<small>Spirit Medium</small>';
  card('abT', [
    ['👻', 'محبوب الأرواح (حتى 3 أطياف)', 'يبدأ بروح واحدة ويكسب الأرواح بإكمال الكومبو أو صدّ الضربات أو إصابة الرمح؛ تتفاعل الأرواح مع كل مهاراته.'],
    ['👊', 'رمح الصقيع (كومبو 3 ضربات)', '6 + 6 + 9 = 21 ضرر بمدى أوسع (6). الضربة الثالثة تطلق طيفاً يشحن +1 روح و+12% صحوة. (الضغط المطوّل يرمي الرمح الجليدي ويجمّد الخصم).'],
    ['X', 'صليب الصقيع / الدرع والاختفاء', 'صليب صقيع (9 ضرر) + ضغطة X ثانية تغلق الحلقة الدفاعية. مع وجود روح، يرتفع جدار جليدي يحجب الرؤية عمّا داخل الدائرة؛ وعند تحطمها (بضربة الخصم أو بضغط X أو انتهاء الوقت) يختفي TODO لـ 5ث (لا يستطيع الضرب، ويتلغي الاختفاء لو أصابته ضربة أو ضغط X). كل 5ث.'],
    ['Y', 'موجة الجليد + صدى الجانب', 'موجة جليد تتبع الخصم وتجمّده (10 ضرر). مع وجود روح، تنطلق روح من زاوية جانبية بعد لحظة لتضربه (8 ضرر، و12 على المجمّد). كل 6ث.'],
    ['Z', 'نداء الروح / الانتقال (Blink)', 'يرسل طيفاً روحيّاً للأمام (7 ضرر + إبطاء). اضغط Z ثانيةً لتنتقل لحظياً إلى مكانه بانفجار روحي (6 ضرر)! كل 9ث.'],
    ['✨', 'الصحوة الروحية (عند 100%)', 'يتحول لهيئة الروح الزرقاء المتوهجة (12ث) بشعر لهبي أزرق وأوشحة روحية: شفاء +12 HP، صدى أرواح يكرر كل إصابة بـ +35% ضرر، سرعة +15%، وداش كل 1.5ث.']
  ], '#2a80b8');
}

// تهيئة حالة TODO عند البداية أو عند أول استخدام
function tdInit(a) {
  if (!a || a.ch != 'TODO' || a.tdReady) return;
  a.tdReady = 1;
  a.tdSp = 1;         // يبدأ بروح واحدة جاهزة
  a.tdSpT = 0;        // عداد استعادة روح تلقائية لو وصلت 0
  a.tdAwk = 0;        // مقياس الصحوة الروحية (0..100)
  a.tdAwkT = 0;       // مدة الصحوة النشطة
  a.tdCmb = 0;        // رقم الضربة في كومبو M1 (0, 1, 2)
  a.tdLast = -99;     // آخر إطار لضربة M1
  a.tdShT = 0;        // مدة الروح الحارسة من X
  a.tdShAge = 0;      // عمر الروح الحارسة (لتجنب الإطلاق الفوري في نفس الضغطة)
  a.tdOrb = null;     // طيف الانتقال النشط من Z
  a.tdSlowT = 0;      // إبطاء روحي مطبق على الخصم (يُخزّن على الخصم)
  a.tdSide = null;    // روح Y الجانبية المنحنية
  a.tdBolts = [];     // قذائف الروح المرتدة من X
  a.tdEcho = [];      // ضربات الصدى الروحي المؤجلة أثناء الصحوة
}

function tdGain(a, sp, awk) {
  if (!a || a.ch != 'TODO') return;
  tdInit(a);
  if (sp) a.tdSp = Math.min(3, (a.tdSp || 0) + sp);
  if (awk && !(a.tdAwkT > 0)) a.tdAwk = Math.min(100, (a.tdAwk || 0) + awk);
}

// ===== كائنات التأثيرات البصرية المشتركة لمهارات الأرواح =====
const TDV = (() => {
  const mkMat = (c, o, add) => new T.MeshBasicMaterial({
    color: c, transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide,
    blending: add ? T.AdditiveBlending : T.NormalBlending
  });
  const mkSpiritBall = (r, c1, c2) => {
    const G = new T.Group();
    const core = new T.Mesh(new T.SphereGeometry(r, 12, 9), mkMat(c1, 0.96, false));
    const rim = new T.Mesh(new T.SphereGeometry(r * 1.45, 12, 9), mkMat(c2, 0.42, true));
    const gl = glowS(c2, 0.7, r * 5.2, r * 5.2);
    G.add(core, rim, gl);
    G.visible = false;
    scene.add(G);
    return G;
  };
  // طيف Z (لكل مقاتل واحد كحد أقصى — نحتفظ باثنين لدعم TODO ضد TODO)
  const orbs = [0, 1].map(() => {
    const G = mkSpiritBall(0.42, '#f5feff', '#6ee8ff');
    const rg = new T.Mesh(new T.RingGeometry(0.75, 0.95, 24), mkMat('#9ef2ff', 0.65, true));
    rg.rotation.x = -Math.PI / 2; rg.position.y = -2.2; G.add(rg);
    [-1, 1].forEach(v => {
      const e = new T.Mesh(new T.SphereGeometry(0.06, 6, 5), mkMat('#12203d', 1, false));
      e.position.set(v * 0.14, 0, 0.37); G.add(e);
    });
    return { g: G, rg };
  });
  // قذيفة X المرتدة وروح Y الجانبية
  const bolts = [0, 1, 2, 3].map(() => mkSpiritBall(0.32, '#ffffff', '#7ceeff'));
  const sides = [0, 1].map(() => mkSpiritBall(0.34, '#eaffff', '#58d8ff'));
  // الروح الحارسة الدائرة حول TODO
  const guards = [0, 1].map(() => {
    const G = mkSpiritBall(0.34, '#ffffff', '#8af0ff');
    const ringM = new T.Mesh(new T.TorusGeometry(2.15, 0.05, 6, 36), mkMat('#8ef0ff', 0.55, true));
    ringM.rotation.x = Math.PI / 2;
    const wrap = new T.Group(); wrap.visible = false; wrap.add(G, ringM); G.visible = true;
    scene.add(wrap);
    return { wrap, orb: G, ring: ringM };
  });
  // هالة الصحوة الروحية تحت TODO
  const auras = [0, 1].map(() => {
    const G = new T.Group();
    const r1 = new T.Mesh(new T.RingGeometry(2.3, 2.75, 40), mkMat('#9ef4ff', 0.65, true));
    r1.rotation.x = -Math.PI / 2; r1.position.y = 0.16;
    const r2 = new T.Mesh(new T.RingGeometry(3.4, 3.65, 40), mkMat('#ffffff', 0.45, true));
    r2.rotation.x = -Math.PI / 2; r2.position.y = 0.18;
    G.add(r1, r2); G.visible = false; scene.add(G);
    return { g: G, r1, r2 };
  });
  // جدار الدرع الجليدي المعزّز بالروح (يحجب الرؤية عن الخصم عما يحدث داخل دائرة صليب الصقيع!)
  const wallGeo = new T.CylinderGeometry(10.1, 10.1, 11.5, 36, 1, true);
  const wallMat = new T.MeshBasicMaterial({
    color: '#b8eeff', transparent: true, opacity: 0.96, side: T.DoubleSide, depthWrite: true
  });
  const wall = new T.Mesh(wallGeo, wallMat);
  wall.visible = false;
  scene.add(wall);
  // مؤشر أرضي شفاف يظهر للاعب TODO فقط أثناء الاختفاء
  const invSelf = new T.Mesh(new T.RingGeometry(1.15, 1.45, 28), mkMat('#9ef4ff', 0.55, true));
  invSelf.rotation.x = -Math.PI / 2;
  invSelf.visible = false;
  scene.add(invSelf);
  return { orbs, bolts, sides, guards, auras, wall, invSelf };
})();
const TD_INV_DUR = 300; // 5 ثوانٍ اختفاء عند تحطم الدرع الجليدي المعزّز بالروح

// بناء «هيئة الروح الزرقاء المتوهجة» لـ TODO (جسد ظل داكن + عيون متوهجة + شعر لهبي أزرق + نجمة ثمانية أماماً وخلفاً + أطراف بتدرج أسود→أزرق→أبيض + أشرطة روحية ملتفة)
let tdPrevRig = null, tdPrevAwk = 0, tdInPrev = 0;
function tdSetSpiritFx(q, on, tm) {
  if (!q) return;
  const active = !!on;
  if (q.tdHuman) q.tdHuman.forEach(g0 => { g0.visible = !active; });
  if (q.tdSpParts) q.tdSpParts.forEach(g0 => { g0.visible = active; });
  if (q.staff && active) q.staff.visible = false;
  if (q.tdSpearGlow) q.tdSpearGlow.visible = false;
  if (active) {
    const t = (tm || 0) * 0.06;
    if (q.tdSpHair) q.tdSpHair.scale.set(1 + Math.sin(t * 1.4) * 0.03, 1 + Math.sin(t * 1.9) * 0.055, 1 + Math.cos(t * 1.3) * 0.03);
    if (q.tdSpEmbers) q.tdSpEmbers.forEach((em, k) => {
      em.position.y = em.userData.by + ((t * 0.35 + k * 0.37) % 1) * 0.85;
      em.position.x = em.userData.bx + Math.sin(t * 1.5 + k * 1.7) * 0.12;
      const f = 1 - ((t * 0.35 + k * 0.37) % 1);
      em.scale.setScalar(0.5 + f * 0.7);
    });
    if (q.tdSpTendrils) q.tdSpTendrils.forEach((td0, k) => {
      td0.rotation.z = Math.sin(t * 0.85 + k * 2.1) * 0.08;
      td0.rotation.x = Math.cos(t * 0.7 + k * 1.4) * 0.06;
      td0.position.y = Math.sin(t * 1.1 + k) * 0.12;
    });
    if (q.tdSpStars) q.tdSpStars.forEach(st0 => {
      const p = 1 + Math.sin(t * 2.2) * 0.08;
      st0.scale.setScalar(p);
    });
    if (q.tdBaseRing) q.tdBaseRing.rotation.z = -t * 0.45;
  }
}

const rigTDSp = rig;
rig = function(ch) {
  const o = rigTDSp(ch);
  if (ch != 'TODO' || !o.aR || !o.body) return o;
  if (tdInPrev) tdPrevRig = o;

  const { body, aL, aR, lL, lR } = o;

  // 1) تجميع قطع الشكل البشري العادي داخل مجموعات فرعية لإخفائها بالكامل عند التحوّل لهيئة الروح (مع الحفاظ على توافق mergeRig)
  const keepBody = new Set([aL, aR, lL, lR, o.fx, o.wa, o.we, ...(o.trails || []), ...(o.wv || [])]);
  const wrapChildren = (par, skipSet) => {
    const grp = new T.Group();
    par.children.slice().forEach(c => { if (!skipSet || !skipSet.has(c)) grp.add(c); });
    par.add(grp);
    return grp;
  };
  const hmBody = wrapChildren(body, keepBody);
  const hmAL = wrapChildren(aL, null);
  const hmAR = wrapChildren(aR, new Set([o.staff]));
  const hmLL = wrapChildren(lL, null);
  const hmLR = wrapChildren(lR, null);
  o.tdHuman = [hmBody, hmAL, hmAR, hmLL, hmLR];

  // أدوات التدرّج الأزرق المضيء (نفس تدرج المرجع تماماً بتدرجات الأزرق بدل البنفسجي)
  const P0 = new T.Color('#090d18'); // ظل أسود كحلي عميق
  const P1 = new T.Color('#1c3c76'); // أزرق داكن انتقالي
  const P2 = new T.Color('#4f94ec'); // أزرق سماوي متوهج
  const P3 = new T.Color('#9cd3ff'); // أزرق جليدي فاتح مضيء
  const P4 = new T.Color('#eff8ff'); // أبيض أزرق نجمي ساطع

  const samplePal = (u, stops) => {
    const t = Math.max(0, Math.min(1, u));
    for (let k = 0; k < stops.length - 1; k++) {
      const [u0, c0] = stops[k], [u1, c1] = stops[k + 1];
      if (t <= u1) return c0.clone().lerp(c1, (t - u0) / (u1 - u0 || 1));
    }
    return stops[stops.length - 1][1].clone();
  };
  const gradY = (geo, stops, invert) => {
    geo.computeBoundingBox();
    const bb = geo.boundingBox, pos = geo.attributes.position, arr = [];
    const span = (bb.max.y - bb.min.y) || 1;
    for (let k = 0; k < pos.count; k++) {
      let u = (bb.max.y - pos.getY(k)) / span;
      if (invert) u = 1 - u;
      const col = samplePal(u, stops);
      arr.push(col.r, col.g, col.b);
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(arr, 3));
    return geo;
  };
  const vMat = (op, add) => new T.MeshBasicMaterial({
    vertexColors: true, transparent: op < 1 || !!add, opacity: op == null ? 1 : op,
    depthWrite: !(op < 1 || add), side: T.DoubleSide,
    blending: add ? T.AdditiveBlending : T.NormalBlending
  });
  const addM = (col, op) => new T.MeshBasicMaterial({
    color: col, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending
  });
  const voidMat = new T.MeshBasicMaterial({ color: '#090d18' });
  const rimMat = new T.MeshBasicMaterial({ color: '#2b59a3', side: T.BackSide, transparent: true, opacity: 0.45 });
  const addRim = (m, geo, s) => { const r = new T.Mesh(geo, rimMat); r.scale.setScalar(s || 1.055); m.add(r); return m; };

  const limbStops = [[0, P0], [0.34, P0], [0.54, P1], [0.74, P2], [0.90, P3], [1, P4]];
  const hairStops = [[0, P2], [0.42, P3], [0.82, P4], [1, new T.Color('#ffffff')]];

  // ===== 2) الجذع والوجه الظلي + العيون المضيئة + الشعر اللهبي الأزرق + النجمة الثمانية أماماً وخلفاً =====
  const spBody = new T.Group(); spBody.visible = false;

  // الجذع الداكن الرشيق (صدر أعرض قليلاً + خصر رشيق + حوض)
  const torsoG = new T.BoxGeometry(1.26, 1.02, 0.72, 1, 2, 1);
  const torsoM = new T.Mesh(torsoG, voidMat); torsoM.position.set(0, 2.88, 0); addRim(torsoM, torsoG, 1.05); spBody.add(torsoM);
  const waistG = new T.BoxGeometry(1.02, 0.72, 0.64, 1, 2, 1);
  const waistM = new T.Mesh(waistG, voidMat); waistM.position.set(0, 2.06, 0); addRim(waistM, waistG, 1.055); spBody.add(waistM);
  const hipG = new T.BoxGeometry(1.16, 0.36, 0.68);
  const hipM = new T.Mesh(hipG, voidMat); hipM.position.set(0, 1.66, 0); spBody.add(hipM);
  // الرقبة والرأس الظلي الأسود الكحلي
  const neckM = new T.Mesh(new T.CylinderGeometry(0.21, 0.24, 0.38, 10), voidMat); neckM.position.set(0, 3.52, -0.02); spBody.add(neckM);
  const headSh = new T.Shape();
  [[-0.48, 4.52], [0.48, 4.52], [0.49, 3.94], [0.36, 3.7], [0.12, 3.55], [-0.12, 3.55], [-0.36, 3.7], [-0.49, 3.94]].forEach(([u, v], k) => k ? headSh.lineTo(u, v) : headSh.moveTo(u, v));
  const hGeo = new T.ExtrudeGeometry(headSh, { depth: 0.92, bevelEnabled: false });
  hGeo.computeBoundingBox();
  const hc = hGeo.boundingBox.getCenter(new T.Vector3());
  hGeo.translate(-hc.x, -hc.y, -hc.z);
  const headM = new T.Mesh(hGeo, voidMat); headM.position.set(hc.x, hc.y, 0); addRim(headM, hGeo, 1.05); spBody.add(headM);

  // العيون المضيئة في الظلام (Ojos brillan en la oscuridad) — واضحة وحادة وسط الظل الأسود
  [-1, 1].forEach(v => {
    const eSh = new T.Shape();
    eSh.moveTo(-0.16, -0.01); eSh.quadraticCurveTo(0, 0.085, 0.15, 0.03);
    eSh.quadraticCurveTo(0.02, -0.075, -0.16, -0.01);
    const eM = new T.Mesh(new T.ShapeGeometry(eSh), new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide }));
    eM.position.set(v * 0.22, 3.99, 0.50);
    if (v < 0) eM.scale.x = -1;
    spBody.add(eM);
    const eg = glowS('#72bcff', 0.9, 0.66, 0.36); eg.position.set(v * 0.22, 3.99, 0.53); spBody.add(eg);
  });

  // الشعر اللهبي الأزرق-الأبيض الصاعد للأعلى (غرة مرفوعة ومفروقة تُظهر العيون بوضوح + ألسنة لهب متموجة)
  const spHair = new T.Group(); spHair.position.set(0, 4.44, -0.02);
  const flameMat = vMat(0.95, false);
  const flameGlowMat = vMat(0.36, true);
  // كتلة الشعر العلوية المتوهجة (فوق الجبهة دون حجب العيون)
  const crownG = gradY(new T.SphereGeometry(0.58, 14, 12), hairStops, true);
  const crownM = new T.Mesh(crownG, flameMat); crownM.scale.set(1.06, 0.78, 1.02); crownM.position.set(0, 0.18, -0.08); spHair.add(crownM);
  // ألسنة شعر لهبية مرتفعة ومتمايلة حول الرأس مع غرة مفروقة لا تغطي العينين
  const hairLocks = [
    // غرة ناعمة مفروقة عند الجبهة والصدغين (تترك العينين المضيئتين مكشوفتين تماماً!)
    [-0.44, -0.16, 0.42, 0.16, 0.54, 0.14, 0.34, Math.PI],
    [-0.16, -0.02, 0.46, 0.14, 0.40, 0.18, 0.18, Math.PI],
    [0.16, -0.02, 0.46, 0.14, 0.40, 0.18, -0.18, Math.PI],
    [0.44, -0.16, 0.42, 0.16, 0.54, 0.14, -0.34, Math.PI],
    // ألسنة اللهب العلوية الصاعدة للأعلى بتموّج غير متماثل ناعم
    [-0.04, 0.72, -0.06, 0.28, 1.12, -0.06, 0.12, 0],
    [-0.32, 0.62, 0.02, 0.25, 0.92, 0.04, 0.42, 0],
    [0.26, 0.66, 0.00, 0.26, 1.02, 0.02, -0.28, 0],
    [-0.56, 0.38, -0.04, 0.24, 0.82, 0.04, 0.78, 0],
    [0.54, 0.42, -0.04, 0.24, 0.86, 0.04, -0.74, 0],
    [-0.48, 0.16, -0.30, 0.26, 0.80, -0.22, 0.58, 0],
    [0.48, 0.16, -0.30, 0.26, 0.80, -0.22, -0.58, 0],
    [-0.18, 0.54, -0.38, 0.28, 0.94, -0.34, 0.22, 0],
    [0.20, 0.52, -0.38, 0.28, 0.90, -0.34, -0.22, 0],
    [0.0, 0.18, -0.52, 0.30, 0.82, -0.55, 0.0, 0],
    // خصلات جانبية سفلية متموجة حول الخد والرقبة
    [-0.58, -0.26, 0.06, 0.20, 0.68, 0.06, 0.46, Math.PI],
    [0.58, -0.26, 0.06, 0.20, 0.68, 0.06, -0.46, Math.PI],
    [-0.44, -0.34, -0.34, 0.24, 0.76, -0.24, 0.24, Math.PI],
    [0.44, -0.34, -0.34, 0.24, 0.76, -0.24, -0.24, Math.PI]
  ];
  hairLocks.forEach(([x, y, z, r, h, rx, rz, flip]) => {
    const cg = gradY(new T.ConeGeometry(r, h, 6, 4), hairStops, !flip);
    const m = new T.Mesh(cg, flameMat);
    m.position.set(x, y, z); m.rotation.set(rx + (flip ? Math.PI : 0), 0, rz);
    spHair.add(m);
    const haloL = new T.Mesh(cg, flameGlowMat);
    haloL.scale.setScalar(1.18); m.add(haloL);
  });
  const hGlow = glowS('#7cc2ff', 0.48, 2.5, 2.2); hGlow.position.set(0, 0.35, -0.08); spHair.add(hGlow);
  spBody.add(spHair);
  o.tdSpHair = spHair;

  // شرر لهبي صغير يرتفع بهدوء فوق الشعر الأزرق
  const embers = [];
  [[-0.55, 5.25, 0.1], [0.58, 5.3, -0.05], [-0.18, 5.55, -0.2], [0.22, 5.45, 0.2], [0.0, 5.65, -0.1], [-0.42, 4.95, -0.35]].forEach(([bx0, by0, bz0]) => {
    const em = new T.Mesh(new T.OctahedronGeometry(0.10, 0), new T.MeshBasicMaterial({ color: '#dff2ff', transparent: true, opacity: 0.85 }));
    em.position.set(bx0, by0, bz0); em.userData = { bx: bx0, by: by0 };
    spBody.add(em); embers.push(em);
  });
  o.tdSpEmbers = embers;

  // شعار النجمة الثمانية المضيئة (على البطن من الأمام وأعلى الظهر من الخلف — مطابقة للرمز في الصورة بالأزرق)
  const mkStarSigil = (sc) => {
    const S = new T.Group(); S.scale.setScalar(sc);
    S.add(new T.Mesh(new T.RingGeometry(0.14, 0.24, 24), new T.MeshBasicMaterial({ color: '#e6f5ff', side: T.DoubleSide })));
    S.add(new T.Mesh(new T.CircleGeometry(0.13, 18), voidMat));
    // 4 أشعة رئيسية طويلة + 4 أشعة قطرية أقصر
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2;
      const major = k % 2 === 0;
      const ray = new T.Mesh(
        new T.ConeGeometry(major ? 0.07 : 0.045, major ? 0.42 : 0.22, 4),
        new T.MeshBasicMaterial({ color: major ? '#f2faff' : '#9ad2ff' })
      );
      const dist = major ? 0.36 : 0.27;
      ray.position.set(Math.sin(ang) * dist, Math.cos(ang) * dist, 0.005);
      ray.rotation.z = -ang;
      S.add(ray);
    }
    const gl = glowS('#6eb8ff', 0.72, 1.45, 1.45); gl.position.z = 0.02; S.add(gl);
    return S;
  };
  const starFront = mkStarSigil(0.72); starFront.position.set(0, 2.26, 0.38); spBody.add(starFront);
  const starBack = mkStarSigil(0.62); starBack.position.set(0, 2.94, -0.39); starBack.rotation.y = Math.PI; spBody.add(starBack);
  o.tdSpStars = [starFront, starBack];

  // ===== 3) الأشرطة الروحية الزرقاء الملتفّة حول الجسد (Tentáculos بتدرجات الأزرق اللهبي) =====
  const mkTendril = (pts, rMax) => {
    const G = new T.Group();
    const curve = new T.CatmullRomCurve3(pts.map(([x, y, z]) => new T.Vector3(x, y, z)));
    const segs = 34, radSeg = 7;
    const gTube = new T.TubeGeometry(curve, segs, rMax, radSeg, false);
    const pos = gTube.attributes.position, uv = gTube.attributes.uv, arr = [];
    const tStops = [[0, P1], [0.25, P2], [0.6, P3], [0.88, P4], [1, new T.Color('#ffffff')]];
    const tmp = new T.Vector3();
    for (let k = 0; k < pos.count; k++) {
      const u = uv ? uv.getX(k) : 0.5;
      // تضييق طبيعي عند البداية والنهاية مع تموّج لهبي
      const taper = Math.sin(u * Math.PI) * 0.85 + 0.15;
      const cPt = curve.getPointAt(Math.max(0, Math.min(1, u)));
      tmp.set(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(cPt).multiplyScalar(taper).add(cPt);
      pos.setXYZ(k, tmp.x, tmp.y, tmp.z);
      const col = samplePal(u, tStops);
      arr.push(col.r, col.g, col.b);
    }
    gTube.setAttribute('color', new T.Float32BufferAttribute(arr, 3));
    G.add(new T.Mesh(gTube, vMat(0.84, false)));
    // هالة خارجية ناعمة وألسنة لهب متطايرة على طول الشريط الروحي
    const gOuter = new T.TubeGeometry(curve, 26, rMax * 1.38, 6, false);
    G.add(new T.Mesh(gOuter, addM('#5ea8ff', 0.28)));
    for (let k = 2; k < 14; k++) {
      const u = k / 15;
      const p0 = curve.getPointAt(u), tg = curve.getTangentAt(u);
      const lick = new T.Mesh(
        gradY(new T.ConeGeometry(rMax * 0.72, 0.52 + (k % 3) * 0.18, 5), hairStops, true),
        vMat(0.75, true)
      );
      lick.position.copy(p0).add(new T.Vector3((k % 2 ? 1 : -1) * 0.12, 0.08, -0.04));
      lick.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tg.clone().add(new T.Vector3((k % 2 ? 0.35 : -0.35), 0.3, 0)).normalize());
      G.add(lick);
    }
    return G;
  };
  const tendril1 = mkTendril([
    [0.35, 3.05, -0.45], [1.45, 3.75, -0.68], [2.25, 3.25, -0.22],
    [1.85, 2.25, -0.48], [1.05, 1.85, -0.58], [1.95, 1.25, 0.15],
    [1.45, 0.55, 0.65], [0.45, 0.65, 0.85]
  ], 0.24);
  const tendril2 = mkTendril([
    [-0.35, 2.75, -0.45], [-1.45, 2.35, -0.62], [-2.15, 1.65, -0.15],
    [-1.95, 0.88, 0.42], [-0.95, 0.52, 0.62], [-0.15, 0.82, -0.55],
    [-1.25, 1.15, -0.82]
  ], 0.22);
  spBody.add(tendril1, tendril2);
  o.tdSpTendrils = [tendril1, tendril2];

  // دائرة ضبابية زرقاء خفيفة أسفل القدمين الطافيتين
  const br = new T.Group(); br.position.set(0, 0.08, 0);
  const rIn = new T.Mesh(new T.RingGeometry(1.35, 1.56, 36), addM('#78c0ff', 0.58));
  rIn.rotation.x = -Math.PI / 2; br.add(rIn);
  const rOut = new T.Mesh(new T.RingGeometry(1.95, 2.08, 36), addM('#d8f0ff', 0.36));
  rOut.rotation.x = -Math.PI / 2; br.add(rOut);
  spBody.add(br);
  o.tdBaseRing = br;
  body.add(spBody);

  // ===== 4) الذراعان بتدرج أسود كحلي → أزرق داكن → أزرق سماوي → كف أبيض-أزرق متوهج مع لهب خفيف =====
  const mkSpArm = (par, side) => {
    const G = new T.Group(); G.visible = false;
    const armGeo = gradY(new T.BoxGeometry(0.42, 1.68, 0.42, 2, 14, 2), limbStops, false);
    const armM = new T.Mesh(armGeo, vMat(1, false));
    armM.position.set(0, -0.92, 0);
    G.add(armM);
    // كف مضيء بأطراف لهبية ناعمة
    const handGeo = gradY(new T.BoxGeometry(0.38, 0.36, 0.36, 1, 4, 1), [[0, P3], [1, P4]], false);
    const handM = new T.Mesh(handGeo, vMat(0.98, false)); handM.position.set(0, -1.74, 0.02); G.add(handM);
    const hg = glowS('#8acaff', 0.62, 1.15, 1.25); hg.position.set(0, -1.58, 0.05); G.add(hg);
    // شرارتان لهبيتان خفيفتان على الساعد المتوهج
    [-1, 1].forEach((k, idx) => {
      const fl = new T.Mesh(gradY(new T.ConeGeometry(0.11, 0.44, 5), hairStops, true), vMat(0.75, true));
      fl.position.set(side * 0.22, -1.18 - idx * 0.26, k * 0.14);
      fl.rotation.set(k * 0.25, 0, -side * 0.48);
      G.add(fl);
    });
    par.add(G);
    return G;
  };
  const spAL = mkSpArm(aL, -1);
  const spAR = mkSpArm(aR, 1);

  // ===== 5) الساقان بتدرج أسود كحلي → أزرق داكن → أزرق سماوي → قدم لهبية متوهجة طافية =====
  const mkSpLeg = (par) => {
    const G = new T.Group(); G.visible = false;
    const legGeo = gradY(new T.CylinderGeometry(0.28, 0.17, 1.56, 8, 14), limbStops, false);
    const legM = new T.Mesh(legGeo, vMat(1, false));
    legM.position.set(0, -0.78, 0);
    G.add(legM);
    // ألسنة لهب روحية عند الكاحل والقدم بدل الحذاء الثقيل
    const tipGeo = gradY(new T.ConeGeometry(0.22, 0.56, 6, 4), [[0, P3], [0.55, P4], [1, new T.Color('#ffffff')]], false);
    const tipM = new T.Mesh(tipGeo, vMat(0.95, false));
    tipM.position.set(0, -1.72, 0.04); tipM.rotation.x = Math.PI;
    G.add(tipM);
    [[-0.14, -1.42, -0.08, 0.32], [0.14, -1.36, -0.10, -0.32]].forEach(([x, y, z, rz]) => {
      const w = new T.Mesh(gradY(new T.ConeGeometry(0.12, 0.46, 5), hairStops, true), vMat(0.75, true));
      w.position.set(x, y, z); w.rotation.set(-0.28, 0, rz); G.add(w);
    });
    const fg = glowS('#8acaff', 0.58, 1.2, 1.5); fg.position.set(0, -1.48, 0.05); G.add(fg);
    par.add(G);
    return G;
  };
  const spLL = mkSpLeg(lL);
  const spLR = mkSpLeg(lR);

  o.tdSpParts = [spBody, spAL, spAR, spLL, spLR];

  // 6) توهّج روحي أزرق حول نصل الرمح الجليدي أثناء هيئة الروح
  if (o.staff) {
    const sg = new T.Group(); sg.visible = false;
    const bladeGlow = glowS('#80c8ff', 0.72, 1.45, 3.4);
    bladeGlow.position.set(0, 2.2, 0);
    sg.add(bladeGlow);
    o.staff.add(sg);
    o.tdSpearGlow = sg;
  }
  return o;
};

// ===== اعتراض hurt: الروح الحارسة + شحن الأرواح عند الصد + صدى الأرواح أثناء الصحوة =====
let tdInEcho = 0;
const hurtTD = hurt;
hurt = function(b, d) {
  if (!b || cs) return hurtTD(b, d);
  const at = b === g ? s : g;
  // 1) الروح الحارسة حول TODO تمتص الضربة القادمة بالكامل وتُحدث صدى دفاعياً
  if (b.ch == 'TODO' && b.tdShT > 0 && d > 0 && !(b.psT > 0)) {
    b.tdShT = 0;
    ring(b.x, b.y + 2.6, b.z, '#9ef2ff'); ring(b.x, b.y + 2.6, b.z, '#ffffff');
    pt(b.x, b.y + 2.6, b.z, 24, '#9ef2ff', 0.9, 0.7, 26, 1.2);
    hs = Math.max(hs, 5); shake = Math.max(shake, 0.45);
    tdGain(b, 0, 14);
    if (at && at !== b && Math.hypot(at.x - b.x, at.z - b.z) < 7.5 && !tdInEcho) {
      tdInEcho = 1;
      const hit = hurtTD(at, 6);
      tdInEcho = 0;
      if (hit) launch(at, at.x - b.x, at.z - b.z, 0.6, 0.2);
    }
    return 0;
  }
  const wasGd = b.ch == 'TODO' && b.gdOn && b.gp > 0;
  const hit = hurtTD(b, d);
  // 2) صدّ ضربة بالدرع العادي يمنح TODO روحاً وطاقة صحوة (بفاصل 0.6ث)
  if (!hit && wasGd && d >= 3 && !(fr - (b.tdGdT || -99) < 36 && fr >= (b.tdGdT || -99))) {
    b.tdGdT = fr;
    tdGain(b, 1, 12);
    pt(b.x, b.y + 3.2, b.z, 10, '#aef4ff', 0.6, 0.5, 20, 1.0);
  }
  // 2.5) إذا أصابت ضربة TODO وهو مختفي، يُلغى الاختفاء فوراً!
  if (hit && b.ch == 'TODO' && b.tdInvT > 0) {
    b.tdInvT = 0;
    ring(b.x, b.y + 2.4, b.z, '#9ef2ff');
    pt(b.x, b.y + 2.4, b.z, 16, '#dff8ff', 0.7, 0.5, 22, 1.0);
  }
  // 3) أثناء الصحوة الروحية: كل إصابة يلحقها TODO تُطلق صدى روحياً مؤجلاً بـ +35% ضرر
  if (hit && !tdInEcho && at && at.ch == 'TODO' && at.tdAwkT > 0 && d >= 4 && b !== at && b.hp > 0) {
    tdInit(at);
    const bonus = Math.max(2, Math.round(d * 0.35));
    at.tdEcho.push({ t: 15, dmg: bonus, tgt: b });
  }
  return hit;
};

// ===== اعتراض fpRing و fpBreak: تعزيز حلقة الجليد بروح + جدار حاجب للرؤية + اختفاء 5ث عند التحطم =====
if (typeof fpRing == 'function') {
  const fpRing0 = fpRing;
  fpRing = function() {
    const a = FP && FP.own;
    fpRing0();
    if (FP && FP.on && FP.ring == 1 && a && a.ch == 'TODO' && !a.water) {
      tdInit(a);
      if (a.tdSp >= 1) {
        a.tdSp--;
        FP.sp = 1; // حلقة جليدية معزّزة بالروح!
        ring(FP.x, 1.5, FP.z, '#ffffff');
        ring(FP.x, 4.5, FP.z, '#9ef2ff');
        pt(FP.x, 3.0, FP.z, 26, '#e8fbff', 1.1, 0.8, 30, 1.2);
      }
    }
  };
}
if (typeof fpBreak == 'function') {
  const fpBreak0 = fpBreak;
  fpBreak = function() {
    const P = FP, a = P && P.own, wasSp = P && P.sp && P.ring == 1;
    fpBreak0();
    if (wasSp && a && a.ch == 'TODO' && !a.water && !over) {
      tdInit(a);
      a.tdInvT = TD_INV_DUR; // اختفاء 5 ثوانٍ عند تحطم الدرع الجليدي!
      a.tdInvAge = 0;
      tdGain(a, 0, 10);
      ring(a.x, a.y + 2.2, a.z, '#ffffff');
      pt(a.x, a.y + 2.2, a.z, 30, '#aef4ff', 1.1, 0.8, 32, 1.3);
    }
  };
}

// ===== اعتراض spHit: الرمح المرمي يمنح روحاً + طاقة صحوة =====
if (typeof spHit == 'function') {
  const spHit0 = spHit;
  spHit = function(p, b) {
    const hp0 = b ? b.hp : 0;
    spHit0(p, b);
    if (p && p.own && p.own.ch == 'TODO' && b && b.hp < hp0) {
      tdGain(p.own, 1, 14);
      ring(b.x, b.y + 2.8, b.z, '#ffffff');
    }
  };
}

// ===== اعتراض fire0: كومبو M1 الجديد (6+6+9 بمدى 6) + صليب الصقيع (X) + روح Y الجانبية =====
const fireTD = fire0;
fire0 = function(a, b, n) {
  if (!a || a.ch != 'TODO' || a.water) return fireTD(a, b, n);
  tdInit(a);

  // M1: كومبو 3 ضربات بالرمح الجليدي (6 / 6 / 9) بمدى 6.0
  if (n == 'punch') {
    const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz) || 0.01;
    const ok = !b.fly && Math.abs(a.y - b.y) < 3.6;
    const fin = a.tdCmb === 2;
    const dmg = fin ? 9 : 6;
    const reach = fin ? 6.6 : 6.0;
    if (fin) {
      const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw);
      ring(a.x + fX * 3.2, a.y + 2.6, a.z + fZ * 3.2, '#9ef2ff');
      pt(a.x + fX * 3.4, a.y + 2.6, a.z + fZ * 3.4, 14, '#ffffff', 0.8, 0.5, 20, 1.1);
    }
    fpP = 1;
    const hit = dist < reach && ok && hurt(b, dmg);
    fpP = 0;
    if (hit) {
      pt(b.x, b.y + 2.5, b.z, fin ? 16 : 8, '#a4f0ff', 0.6, 0.45, 20, 1.0);
      if (fin) {
        launch(b, dx, dz, 0.72, 0.24);
        shake = Math.max(shake, 0.45); hs = Math.max(hs, 6);
        tdGain(a, 1, 12);
      } else {
        b.stun = 13; b.vx = dx / dist * 0.14; b.vz = dz / dist * 0.14;
        tdGain(a, 0, 5);
      }
    }
    return;
  }

  // X: صليب الصقيع (والضغطة الثانية تغلق الحلقة الجليدية الدفاعية المعززة بالروح)
  if (n == 'x') {
    fireTD(a, b, n);
    tdGain(a, 0, 8);
    return;
  }

  // Y: موجة الجليد + إطلاق روح جانبية منحنية (إذا توفرت روح)
  if (n == 'y') {
    fireTD(a, b, n);
    tdGain(a, 0, 10);
    if (a.tdSp >= 1) {
      a.tdSp--;
      const sideSign = (a.tdSideN = (a.tdSideN || 0) + 1) % 2 ? 1 : -1;
      a.tdSide = {
        t: 0, delay: 26, life: 70, side: sideSign,
        x: a.x + Math.cos(a.yaw) * sideSign * 2.4,
        y: a.y + 3.2,
        z: a.z - Math.sin(a.yaw) * sideSign * 2.4,
        hit: 0
      };
    }
    return;
  }

  return fireTD(a, b, n);
};

// ===== اعتراض upd: إدارة المهارات الجديدة (Z، X الحلقة/الاختفاء، D الصحوة الروحية، حركة الأرواح والصدى) =====
const updTD = upd;
upd = function(a, b, i) {
  if (!a) return updTD(a, b, i);

  // تطبيق إبطاء روحي خفيف على الخصم إن وُجد
  if (a.tdSlowT > 0 && !cs && !over) {
    a.tdSlowT--;
    i = Object.assign({}, i, { mx: (i.mx || 0) * 0.65, mz: (i.mz || 0) * 0.65 });
  }

  if (a.ch != 'TODO' || a.water) return updTD(a, b, i);
  tdInit(a);

  const rawX = i.x, rawY = i.y, rawZ = i.z, rawD = i.d, rawP = i.punch, rawH = i.h;
  const free = !a.act && !a.fly && a.stun <= 0 && !a.frz && !a.gdOn && !a.dsh && !cs && !over;

  // استهلاك مدخلات D و Z قبل تمريرها للـ upd الأصلي
  let pass = Object.assign({}, i, { d: 0, z: 0 });

  // حالة الاختفاء (5 ثوانٍ بعد تحطم الحلقة الجليدية المعززة بالروح): لا يستطيع الهجوم، ويمكن إلغاؤه بضغطة X
  if (a.tdInvT > 0 && !cs && !over) {
    a.tdInvT--;
    a.tdInvAge = (a.tdInvAge || 0) + 1;
    pass = Object.assign({}, pass, { punch: 0, ph: 0, x: 0, y: 0, z: 0, d: 0, h: 0 });
    if (rawX && a.tdInvAge >= 25) {
      a.tdInvT = 0;
      ring(a.x, a.y + 2.4, a.z, '#9ef2ff');
      pt(a.x, a.y + 2.4, a.z, 18, '#ffffff', 0.8, 0.5, 22, 1.0);
    }
  }

  // تتبّع رقم ضربة كومبو M1 (0 -> 1 -> 2)
  if (rawP && free && !a.sp && !(a.tdInvT > 0)) {
    a.tdCmb = (fr - a.tdLast < 40 && fr >= a.tdLast) ? (a.tdCmb + 1) % 3 : 0;
    a.tdLast = fr;
  }

  // تعديل تهدئة X و Y عند إطلاقها
  const wasCd0 = a.cd[0], wasCd1 = a.cd[1], wasDcd = a.dcd;
  // زيادة سرعة الحركة +15% أثناء الصحوة الروحية
  if (a.tdAwkT > 0 && !cs && !over) {
    pass.mx = (pass.mx || 0) * 1.15;
    pass.mz = (pass.mz || 0) * 1.15;
  }

  updTD(a, b, pass);

  if (cs || over) return;
  if (a.cd[0] > wasCd0) a.cd[0] = TD_X_CD;
  if (a.cd[1] > wasCd1) a.cd[1] = TD_Y_CD;
  // داش أسرع أثناء الصحوة الروحية (1.5ث بدل 3ث) + أثر روحي
  if (a.tdAwkT > 0 && a.dcd > wasDcd) {
    a.dcd = 90;
    ring(a.x, a.y + 0.5, a.z, '#9ef2ff');
    pt(a.x, a.y + 2.2, a.z, 14, '#ffffff', 0.8, 0.5, 22, 1.1);
  }

  // استعادة روح تلقائية (كل 5ث إذا كان عنده 0، أو كل 2.5ث أثناء الصحوة)
  const spLim = a.tdAwkT > 0 ? 3 : 1;
  const spInt = a.tdAwkT > 0 ? 150 : 300;
  if (a.tdSp < spLim) {
    if (++a.tdSpT >= spInt) { a.tdSpT = 0; a.tdSp++; pt(a.x, a.y + 3.4, a.z, 8, '#a4f2ff', 0.5, 0.4, 18, 0.9); }
  } else a.tdSpT = 0;

  // عمر الروح الحارسة
  if (a.tdShT > 0) { a.tdShT--; a.tdShAge++; }

  // ===== مهارة Z: نداء الروح / الانتقال اللحظي (Spirit Blink) =====
  if (rawZ && !a.fly && a.stun <= 0 && !a.frz) {
    if (a.tdOrb && a.tdOrb.age >= 10) {
      // الضغطة الثانية: انتقال لحظي إلى مكان الطيف!
      const o = a.tdOrb; a.tdOrb = null;
      ring(a.x, a.y + 1.5, a.z, '#9ef2ff');
      pt(a.x, a.y + 2.2, a.z, 18, '#ffffff', 0.8, 0.6, 22, 1.1);
      a.x = o.x; a.z = o.z; a.y = 0; a.vy = 0; a.act = ''; a.t = 0; a.gdOn = 0;
      bnd(a);
      a.yaw = Math.atan2(b.x - a.x, b.z - a.z);
      ring(a.x, 0.5, a.z, '#ffffff'); ring(a.x, 2.4, a.z, '#7ceeff');
      pt(a.x, 2.4, a.z, 24, '#9ef2ff', 1.0, 0.7, 26, 1.2);
      flash = 2; shake = Math.max(shake, 0.45);
      const dd = Math.hypot(b.x - a.x, b.z - a.z);
      if (dd < 5.8 && !b.fly && b.y < 4) {
        if (hurt(b, 6)) { b.stun = Math.max(b.stun, 16); tdGain(a, 0, 8); }
      }
    } else if (!a.tdOrb && !a.cd[2] && free) {
      // الضغطة الأولى: إرسال الطيف للأمام
      a.cd[2] = TD_Z_CD;
      const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw);
      a.tdOrb = { x: a.x + fX * 2.2, z: a.z + fZ * 2.2, vx: fX * 0.78, vz: fZ * 0.78, t: TD_ORB_DUR, age: 0, hit: 0 };
      ring(a.x + fX * 2, a.y + 2.6, a.z + fZ * 2, '#9ef2ff');
      pt(a.x + fX * 2, a.y + 2.6, a.z + fZ * 2, 14, '#ffffff', 0.7, 0.5, 20, 1.0);
    }
  }

  // تحديث حركة طيف Z
  if (a.tdOrb) {
    const o = a.tdOrb; o.age++; o.t--;
    if (!o.hit) {
      // توجيه ناعم نحو الخصم أثناء الطيران
      const dx = b.x - o.x, dz = b.z - o.z, d = Math.hypot(dx, dz) || 1;
      o.vx = o.vx * 0.92 + (dx / d * 0.78) * 0.08;
      o.vz = o.vz * 0.92 + (dz / d * 0.78) * 0.08;
      o.x += o.vx; o.z += o.vz;
      const r = Math.hypot(o.x, o.z);
      if (r > AR - 1.5) { o.x *= (AR - 1.5) / r; o.z *= (AR - 1.5) / r; o.vx = o.vz = 0; }
      if (d < 2.6 && !b.fly && b.y < 4.5) {
        o.hit = 1; o.vx = o.vz = 0;
        ring(o.x, 2.4, o.z, '#9ef2ff');
        pt(o.x, 2.4, o.z, 18, '#ffffff', 0.8, 0.6, 22, 1.1);
        if (hurt(b, 7)) { b.tdSlowT = Math.max(b.tdSlowT || 0, 90); tdGain(a, 0, 12); }
      }
    }
    if (o.t <= 0) a.tdOrb = null;
  }

  // ===== مهارة D: الصحوة الروحية (Spirit Awakening عند 100%) =====
  if (rawD && a.tdAwk >= 100 && !(a.tdAwkT > 0) && free) {
    a.tdAwkT = TD_AWK_DUR;
    a.tdAwk = 100;
    a.tdSp = 3; // تملأ الأرواح الثلاثة فوراً!
    a.hp = Math.min(120, a.hp + 12);
    flash = 4; shake = Math.max(shake, 0.85); hs = Math.max(hs, 10);
    [0.5, 2.5, 4.5].forEach(y => ring(a.x, a.y + y, a.z, y == 2.5 ? '#ffffff' : '#7ceeff'));
    pt(a.x, a.y + 2.6, a.z, 36, '#9ef4ff', 1.3, 1.0, 34, 1.3);
  }
  if (a.tdAwkT > 0) {
    a.tdAwkT--;
    a.tdAwk = (a.tdAwkT / TD_AWK_DUR) * 100;
    if (GQ != 'low' && fr % 4 == 0) {
      pt(a.x + (rnd() - 0.5) * 3.2, a.y + 0.5 + rnd() * 3.8, a.z + (rnd() - 0.5) * 3.2, 1, fr % 8 ? '#9ef4ff' : '#ffffff', 0.08, 0.3, 22, 0.9);
    }
    if (a.tdAwkT <= 0) a.tdAwk = 0;
  }

  // تحديث روح Y الجانبية المنحنية
  if (a.tdSide) {
    const S = a.tdSide; S.t++;
    if (S.t >= S.delay) {
      const dx = b.x - S.x, dz = b.z - S.z, d = Math.hypot(dx, dz) || 1;
      const spd = 0.86;
      // انحناء جانبي لطيف ثم التفاف مباشر على الخصم
      const curve = Math.max(0, 1 - (S.t - S.delay) / 18) * S.side * 0.45;
      S.x += (dx / d - dz / d * curve) * spd;
      S.z += (dz / d + dx / d * curve) * spd;
      if (d < 2.5 && !b.fly && b.y < 5) {
        S.hit = 1;
        ring(b.x, b.y + 2.6, b.z, '#7ceeff');
        pt(b.x, b.y + 2.6, b.z, 18, '#ffffff', 0.8, 0.6, 22, 1.1);
        if (hurt(b, 8)) { b.stun = Math.max(b.stun, 14); tdGain(a, 0, 10); }
        a.tdSide = null;
      } else if (S.t >= S.delay + S.life) a.tdSide = null;
    }
  }

  // تحديث قذائف X المرتدة
  for (let k = a.tdBolts.length - 1; k >= 0; k--) {
    const bl = a.tdBolts[k]; bl.l--;
    const dx = b.x - bl.x, dz = b.z - bl.z, d = Math.hypot(dx, dz) || 1;
    bl.vx = bl.vx * 0.88 + (dx / d * 1.15) * 0.12;
    bl.vz = bl.vz * 0.88 + (dz / d * 1.15) * 0.12;
    bl.x += bl.vx; bl.z += bl.vz;
    if (d < 2.4 && !b.fly && b.y < 5) {
      ring(b.x, b.y + 2.6, b.z, '#ffffff');
      pt(b.x, b.y + 2.6, b.z, 18, '#8eeeff', 0.9, 0.6, 24, 1.1);
      if (hurt(b, 10)) { launch(b, bl.vx, bl.vz, 0.65, 0.25); tdGain(a, 0, 10); }
      a.tdBolts.splice(k, 1);
    } else if (bl.l <= 0 || Math.hypot(bl.x, bl.z) > AR + 2) a.tdBolts.splice(k, 1);
  }

  // تنفيذ ضربات «صدى الأرواح» المؤجلة أثناء الصحوة
  for (let k = a.tdEcho.length - 1; k >= 0; k--) {
    const ec = a.tdEcho[k];
    if (--ec.t <= 0) {
      a.tdEcho.splice(k, 1);
      const tgt = ec.tgt;
      if (tgt && tgt.hp > 0 && !over) {
        tdInEcho = 1;
        const ok = hurt(tgt, ec.dmg);
        tdInEcho = 0;
        if (ok) {
          ring(tgt.x, tgt.y + 2.8, tgt.z, '#ffffff');
          pt(tgt.x, tgt.y + 2.8, tgt.z, 14, '#8cf0ff', 0.8, 0.6, 20, 1.0);
        }
      }
    }
  }
};

// ===== تحديث الذكاء الاصطناعي (بوت TODO يستخدم الأرواح و Z و الصحوة D) =====
const aiTD = ai;
ai = function() {
  const i = aiTD();
  if (!s || s.ch != 'TODO' || s.water) return i;
  tdInit(s);
  const d = Math.hypot(g.x - s.x, g.z - s.z);
  i.d = (s.tdAwk >= 100 && !(s.tdAwkT > 0)) ? 1 : 0;
  if (s.tdOrb && s.tdOrb.age > 16 && (s.tdOrb.hit || Math.hypot(g.x - s.tdOrb.x, g.z - s.tdOrb.z) < 5)) i.z = 1;
  else if (!s.tdOrb && !s.cd[2] && d > 9 && aiA > 0.68) i.z = 1;
  if (s.tdShT > 0 && s.tdShAge > 35 && d > 6 && d < 18 && aiA > 0.55) i.x = 1;
  return i;
};

// ===== تحريك المظهر البصري للأرواح وهيئة الصحوة الروحية =====
const poseTD2 = pose;
pose = function(a) {
  poseTD2(a);
  const q = a && a.r;
  if (!a || a.ch != 'TODO' || !q) return;
  tdInit(a);
  const awk = a.tdAwkT > 0;
  // إظهار الرموز البيضاء المخبّأة وهالة الصحوة الروحية وتوهج العيون والرمح فقط أثناء الصحوة!
  tdSetSpiritFx(q, awk, fr);
  // ربط الأرواح الثلاثة حول TODO بعدد أرواحه الفعلي (a.tdSp)
  if (q.tdWisps) {
    q.tdWisps.forEach((w, idx) => {
      const has = idx < (a.tdSp || 0);
      const sc = w.sc * (awk ? 1.25 : has ? 1.0 : 0.42);
      w.g.scale.setScalar(sc);
      w.g.traverse(m => { if (m.material && m.material.transparent) m.material.opacity = has ? (awk ? 0.96 : 0.75) : 0.2; });
    });
  }
};

// زر معاينة «✨ هيئة الروح» داخل نافذة عرض شخصية TODO
if (typeof window.openInfo == 'function' && document.getElementById('infs')) {
  const tdPrevBtn = document.createElement('button');
  tdPrevBtn.id = 'tdPrevBtn';
  tdPrevBtn.style.cssText = 'display:none;background:#1d5f8a;border-color:#9ef2ff;direction:rtl';
  tdPrevBtn.textContent = '✨ هيئة الروح';
  const infsBtn = document.getElementById('infs');
  infsBtn.parentNode.insertBefore(tdPrevBtn, infsBtn);
  let tdPrevRaf = 0, tdPrevT = 0;
  const applyPrev = on => {
    tdPrevAwk = on ? 1 : 0;
    tdPrevBtn.textContent = on ? '👤 الشكل العادي' : '✨ هيئة الروح';
    tdPrevBtn.style.background = on ? '#2b88b8' : '#1d5f8a';
    if (!tdPrevRig) return;
    if (tdPrevRig.staff) tdPrevRig.staff.visible = !on;
    tdSetSpiritFx(tdPrevRig, on, tdPrevT);
    if (tdPrevRig.tdWisps) {
      tdPrevRig.tdWisps.forEach(w => {
        w.g.scale.setScalar(w.sc * (on ? 1.28 : 1.0));
        w.g.traverse(m => { if (m.material && m.material.transparent) m.material.opacity = on ? 0.96 : 0.78; });
      });
    }
  };
  const tickPrev = () => {
    const box = document.getElementById('inf');
    if (!box || box.style.display == 'none') { tdPrevRaf = 0; return; }
    tdPrevT++;
    if (tdPrevRig && tdPrevAwk) tdSetSpiritFx(tdPrevRig, 1, tdPrevT);
    tdPrevRaf = requestAnimationFrame(tickPrev);
  };
  tdPrevBtn.onclick = () => {
    applyPrev(!tdPrevAwk);
    if (tdPrevAwk && !tdPrevRaf) tickPrev();
  };
  const openInfo0 = window.openInfo;
  window.openInfo = function(ch, id, name) {
    tdInPrev = ch == 'TODO' ? 1 : 0;
    const res = openInfo0(ch, id, name);
    tdInPrev = 0;
    tdPrevBtn.style.display = ch == 'TODO' ? '' : 'none';
    if (ch == 'TODO') applyPrev(0);
    return res;
  };
  const ctBtn = document.getElementById('ct');
  if (ctBtn) ctBtn.onclick = () => window.openInfo('TODO', 'abT', 'TODO — Spirit Medium');
}

// ===== واجهة الـ HUD والأزرار ورسم تأثيرات الأرواح =====
const tdHud = document.createElement('div');
tdHud.style.cssText = 'display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 52px);left:50%;transform:translateX(-50%);z-index:5;pointer-events:none;color:#d8f8ff;font:800 15px system-ui;text-shadow:0 0 8px #30b8ff,0 0 3px #000;white-space:nowrap;direction:rtl';
document.body.appendChild(tdHud);

const renderTD = render;
render = function() {
  renderTD();
  // إخفاء كائنات الأرواح أولاً ثم إظهار النشط منها
  TDV.orbs.forEach(o => o.g.visible = false);
  TDV.bolts.forEach(m => m.visible = false);
  TDV.sides.forEach(m => m.visible = false);
  TDV.guards.forEach(o => o.wrap.visible = false);
  TDV.auras.forEach(o => o.g.visible = false);
  if (TDV.wall) TDV.wall.visible = false;
  if (TDV.invSelf) TDV.invSelf.visible = false;

  if (!g || !s || sel.style.display != 'none') { tdHud.style.display = 'none'; return; }

  const P = me ? s : g;
  // عرض جدار الدرع الجليدي المعزّز بالروح (معتم للخصم لحجب الرؤية، وشفاف خفيف للاعب TODO نفسه)
  if (TDV.wall && FP && FP.on && FP.ring == 1 && FP.sp) {
    TDV.wall.visible = true;
    TDV.wall.position.set(FP.x, 5.75, FP.z);
    TDV.wall.material.opacity = (P === FP.own) ? 0.24 : 0.96;
  }

  let bi = 0;
  [g, s].forEach((f, idx) => {
    const bar = document.getElementById(idx ? 'lvs' : 'lvb');
    if (!f || f.ch != 'TODO' || f.water) {
      if (bar) bar.style.background = '';
      return;
    }
    tdInit(f);
    // شريط الصحوة الروحية (يعيد استخدام شريط lvb / lvs بلون فيروزي سماوي)
    if (bar) {
      if (bar.parentNode) bar.parentNode.style.visibility = 'visible';
      bar.style.width = Math.min(100, f.tdAwk || 0) + '%';
      bar.style.background = f.tdAwkT > 0 ? '#ffffff' : (f.tdAwk >= 100 ? '#7ef4ff' : '#35b8ff');
    }
    // حالة الاختفاء (5 ثوانٍ بعد تحطم الدرع الجليدي): مخفي تماماً عن الخصم، وظل أرضي للاعب نفسه
    const isInv = f.tdInvT > 0;
    const isMine = f === P;
    if (f.r && f.r.root) {
      f.r.root.visible = isInv ? false : true;
      if (f.r.sh) f.r.sh.visible = isInv ? false : true;
    }
    if (isInv && isMine && TDV.invSelf) {
      TDV.invSelf.visible = true;
      TDV.invSelf.position.set(f.x, 0.14, f.z);
    }
    // طيف الانتقال Z
    if (f.tdOrb) {
      const ob = TDV.orbs[idx];
      ob.g.visible = true;
      ob.g.position.set(f.tdOrb.x, 2.4 + Math.sin(fr * 0.14) * 0.35, f.tdOrb.z);
      ob.g.rotation.y = fr * 0.08;
      ob.rg.rotation.z = -fr * 0.06;
    }
    // الروح الحارسة X
    if (f.tdShT > 0 && !isInv) {
      const gd = TDV.guards[idx];
      gd.wrap.visible = true;
      gd.wrap.position.set(f.x, f.y + 2.6, f.z);
      const an = fr * 0.14;
      gd.orb.position.set(Math.cos(an) * 2.15, Math.sin(an * 2) * 0.25, Math.sin(an) * 2.15);
      gd.ring.rotation.z = fr * 0.05;
    }
    // روح Y الجانبية
    if (f.tdSide) {
      const sm = TDV.sides[idx];
      sm.visible = true;
      sm.position.set(f.tdSide.x, f.tdSide.y, f.tdSide.z);
      sm.scale.setScalar(f.tdSide.t < f.tdSide.delay ? 0.6 + 0.4 * (f.tdSide.t / f.tdSide.delay) : 1.15);
    }
    // قذائف X المرتدة
    (f.tdBolts || []).forEach(bl => {
      if (bi >= TDV.bolts.length) return;
      const bm2 = TDV.bolts[bi++];
      bm2.visible = true; bm2.position.set(bl.x, bl.y, bl.z);
    });
    // هالة الصحوة الروحية
    if (f.tdAwkT > 0 && !isInv) {
      const au = TDV.auras[idx];
      au.g.visible = true; au.g.position.set(f.x, f.y, f.z);
      au.r1.rotation.z = fr * 0.04; au.r2.rotation.z = -fr * 0.03;
      const p = 1 + Math.sin(fr * 0.18) * 0.06;
      au.g.scale.setScalar(p);
    }
  });

  // تحديث أزرار وعدادات لاعب TODO
  if (P && P.ch == 'TODO' && !P.water) {
    const bz = $('bz'), bx = $('bx'), by = $('by');
    if (bz) {
      bz.style.display = ''; delete bz.dataset.hid;
      bz.textContent = P.tdOrb ? '⚡ انتقال' : '👻 روح';
      bz.classList.add('w');
      bz.style.opacity = (!P.tdOrb && P.cd[2]) ? 0.4 : 1;
    }
    if (bx) {
      if (P.tdInvT > 0) bx.textContent = '👁 كشف';
      else if (FP && FP.on && FP.own === P && FP.ring == 1) bx.textContent = FP.sp ? '💨 اختفِ' : 'كسر';
      else if (FP && FP.on && FP.own === P && !FP.ring) bx.textContent = '🛡 حلقة';
      else bx.textContent = 'صقيع';
      bx.classList.add('w');
      bx.style.opacity = (P.tdInvT > 0 || (FP && FP.on && FP.own === P)) ? 1 : (P.cd[0] ? 0.4 : 1);
    }
    if (by) by.textContent = '❄';
    if (bd) {
      bd.style.display = 'flex';
      bd.textContent = P.tdAwkT > 0 ? '✨' : (P.tdAwk >= 100 ? '✨!' : Math.floor(P.tdAwk || 0) + '%');
      bd.style.opacity = (P.tdAwk >= 100 || P.tdAwkT > 0) ? 1 : 0.55;
    }
    const c = P.tdSp || 0;
    tdHud.style.display = 'block';
    const invTxt = P.tdInvT > 0 ? '💨 اختفاء ' + Math.ceil(P.tdInvT / 60) + 'ث  |  ' : '';
    tdHud.textContent = invTxt + (P.tdAwkT > 0 ? '✨ صحوة روحية ' + Math.ceil(P.tdAwkT / 60) + 'ث  |  ' : '') + '👻 الأرواح ' + '◆'.repeat(c) + '◇'.repeat(3 - c);
  } else {
    tdHud.style.display = 'none';
  }
};

const clearTD = clear;
clear = function() {
  TDV.orbs.forEach(o => o.g.visible = false);
  TDV.bolts.forEach(m => m.visible = false);
  TDV.sides.forEach(m => m.visible = false);
  TDV.guards.forEach(o => o.wrap.visible = false);
  TDV.auras.forEach(o => o.g.visible = false);
  if (TDV.wall) TDV.wall.visible = false;
  if (TDV.invSelf) TDV.invSelf.visible = false;
  tdHud.style.display = 'none';
  clearTD();
};
}
