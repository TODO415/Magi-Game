// ===== نقوش Amin الخمسة: لو رسمها على رؤوس النجمة يصبح الملعب كله دائرة تحت سيطرته =====
const AMD = {time:840, near:5, spot:0.62, healCap:35, arm:42}; // 14ث سيطرة، دقة المكان، بُعد العلامات، سقف الشفاء، وقت تفعيل النقش العادي (~0.7ث)
// فوق، يمين، تحت يمين، تحت يسار، يسار
const amPts = () => [-90, -18, 54, 126, 198].map(d => ({x:Math.cos(d * Math.PI / 180) * AR * AMD.spot, z:Math.sin(d * Math.PI / 180) * AR * AMD.spot}));

function amDomGain(a, amt) {
  const left = Math.max(0, AMD.healCap - (a.amDomHeal || 0));
  const gain = Math.min(left, amt);
  if (gain <= 0) return 0;
  a.amDomHeal = (a.amDomHeal || 0) + gain;
  a.hp = Math.min(120, a.hp + gain);
  pt(a.x, a.y + 2.5, a.z, 10, '#7dff9a', 0.4, 0.9, 26, 1);
  return gain;
}

const rigD = rig;
rig = function(ch) {
  const o = rigD(ch);
  if (ch != 'Amin') return o;
  const tex = new T.CanvasTexture(amSigil());
  const flat = (size, color, op, y) => {
    const m = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshBasicMaterial({map:tex, color, transparent:true, opacity:op, depthWrite:false, side:2}));
    m.rotation.x = -Math.PI/2; m.position.y = y; m.visible = false; scene.add(m); return m;
  };
  o.amMarks = [0,1,2,3,4].map(() => flat(11, '#ffd66b', 0.9, 0.13));   // النقوش الصحيحة
  o.amStray = [0,1,2,3,4].map(() => flat(7, '#8fa0ff', 0.55, 0.12));   // النقوش العادية (دفاع + انفجار)
  o.amArena = flat(2 * AR * 1024 / 840, '#5a6bff', 0.75, 0.11);        // دائرة الملعب كله
  // علامات الإرشاد الخفيفة (يراها لاعب Amin فقط)
  o.amGuide = [0,1,2,3,4].map(() => {
    const m = new T.Mesh(new T.RingGeometry(AMD.near - 0.45, AMD.near, 40), new T.MeshBasicMaterial({color:'#ffe9a8', transparent:true, opacity:0.25, depthWrite:false, side:2}));
    m.rotation.x = -Math.PI/2; m.position.y = 0.17; m.visible = false; scene.add(m); return m;
  });
  // خطوط النجمة التي تصل بين النقوش عند اكتمالها
  o.amLines = [0,1,2,3,4].map(() => {
    const m = new T.Mesh(new T.BoxGeometry(0.5, 0.08, 1), new T.MeshBasicMaterial({color:'#ffd66b', transparent:true, opacity:0.85, depthWrite:false}));
    m.visible = false; scene.add(m); return m;
  });
  return o;
};

const updD = upd;
upd = function(a, b, i) {
  const px = a.x, pz = a.z;
  updD(a, b, i);
  if (cs) return;
  // إبطاء خفيف للخصم بعد انفجار أحد نقوش أمين العادية
  if (a.amSlowT > 0) {
    a.amSlowT--;
    if (!a.fly && !a.dsh && !a.stun && !a.frz) {
      a.x -= (a.x - px) * 0.32;
      a.z -= (a.z - pz) * 0.32;
    }
    if (a.amSlowT % 10 == 0) pt(a.x + (rnd() - 0.5) * 1.4, a.y + 1, a.z + (rnd() - 0.5) * 1.4, 2, '#a23cff', 0.2, 0.3, 16, 0.8);
  }
  if (a.ch != 'Amin') return;
  if (!a.amSlots) { a.amSlots = [0,0,0,0,0]; a.amStr = []; a.amStrN = 0; a.amDom = 0; a.amDomHeal = 0; a.amStrCd = 0; }
  if (a.amDom > 0) {
    a.burn = 0;
    if (--a.amDom == 0) { a.amSlots = [0,0,0,0,0]; a.amStr = []; a.amDomHeal = 0; }
    return;
  }
  // تحديث النقوش العادية على الأرض: تتفعّل بعد ~0.7ث وتنفجر بـ 5 ضرر + إبطاء خفيف عند دوس الخصم عليها
  if (a.amStrCd > 0) a.amStrCd--;
  for (let idx = 0; idx < 5; idx++) {
    const p = a.amStr[idx];
    if (!p) continue;
    if (p.arm > 0) { p.arm--; continue; }
    if (!over && b && b.hp > 0 && !b.fly && !b.cl && !(b.psT > 0) && b.y < 1.5 && !(a.amStrCd > 0) && Math.hypot(b.x - p.x, b.z - p.z) < 3.4) {
      a.amStr[idx] = null;
      a.amStrCd = 30;
      ring(p.x, 0.35, p.z, '#a23cff');
      pt(p.x, 1, p.z, 18, '#ffd66b', 0.7, 0.7, 24, 1.1);
      shake = Math.max(shake, 0.35);
      if (hurt(b, 5)) b.amSlowT = Math.max(b.amSlowT || 0, 60);
    }
  }
};

function amMark(a) {
  if (!a.amSlots) { a.amSlots = [0,0,0,0,0]; a.amStr = []; a.amStrN = 0; a.amDom = 0; a.amDomHeal = 0; a.amStrCd = 0; }
  if (a.amDom > 0) return;
  ring(a.x, 0.3, a.z, '#ffd66b');
  const k = amPts().findIndex(p => Math.hypot(a.x - p.x, a.z - p.z) <= AMD.near);
  if (k < 0 || a.amSlots[k]) {
    let slot = a.amStr.findIndex(p => p && Math.hypot(a.x - p.x, a.z - p.z) < 3.2);
    if (slot < 0) slot = [0,1,2,3,4].find(j => !a.amStr[j]);
    if (slot === undefined) slot = a.amStrN++ % 5;
    a.amStr[slot] = {x:a.x, z:a.z, arm:AMD.arm};
    return;
  }
  a.amSlots[k] = 1;
  const p = amPts()[k];
  ring(p.x, 0.4, p.z, '#ffd66b'); pt(p.x, 0.5, p.z, 30, '#ffd66b', 1, 1.4, 34, 1.3); shake = 0.6;
  if (a.amSlots.every(Boolean)) {
    a.amDom = AMD.time; a.amDomHeal = 0; a.amStr = [];
    flash = 5; shake = 1.2; hs = Math.max(hs, 20);
    [0.3, 3, 6].forEach(y => ring(0, y, 0, '#ff2a2a'));
    amPts().forEach(q => pt(q.x, 1, q.z, 24, '#ff5a5a', 0.8, 2, 40, 1.4));
  }
};

// داخل الدائرة: أي ضربة يتلقاها Amin لا تؤذيه وتُرجع له 50% منها كشفاء (ضمن سقف +35 HP للنجمة)
const hurtD = hurt;
hurt = function(b, d) {
  if (!b || b.ch != 'Amin' || !(b.amDom > 0)) return hurtD(b, d);
  const hp = b.hp;
  b.hp = hp + 1000; // حتى لا يموت أثناء حساب الضربة
  const r = hurtD(b, d);
  const lost = Math.max(0, hp + 1000 - b.hp);
  b.hp = hp;
  if (lost > 0) amDomGain(b, lost * 0.5);
  return r;
};

// لون الخصم يبهت إلى رمادي ثم يعود
function amGray(f, on) {
  if (!f || !f.r || !f.r.root || !!f.r.amGrayOn === on) return;
  f.r.amGrayOn = on;
  f.r.root.traverse(m => {
    const mat = m.material;
    if (!mat) return;
    if (on) {
      if (!(mat.isMeshLambertMaterial || mat.isMeshPhongMaterial)) return;
      const c = mat.color, l = 0.3 + 0.4 * (c.r * 0.3 + c.g * 0.6 + c.b * 0.1);
      m.userData.amMat = mat;
      m.material = new T.MeshLambertMaterial({color:new T.Color(l, l, l)});
    } else if (m.userData.amMat) { m.material = m.userData.amMat; delete m.userData.amMat; }
  });
}

const poseD = pose;
pose = function(a) {
  poseD(a);
  if (a.ch != 'Amin') return;
  const q = a.r;
  if (!q.amMarks) return;
  const pts = amPts(), dom = a.amDom > 0, slots = a.amSlots || [0,0,0,0,0];
  q.amMarks.forEach((m, k) => {
    m.visible = !!slots[k];
    if (m.visible) { m.position.set(pts[k].x, 0.13, pts[k].z); m.rotation.z = fr * 0.01; }
  });
  q.amStray.forEach((m, k) => {
    const p = a.amStr && a.amStr[k];
    m.visible = !!p;
    if (p) {
      m.position.set(p.x, 0.12, p.z);
      const ready = !(p.arm > 0);
      m.scale.setScalar(ready ? 1 : 0.55 + 0.45 * (1 - p.arm / AMD.arm));
      m.rotation.z = ready ? fr * 0.02 : 0;
      m.material.opacity = ready ? 0.65 + 0.15 * Math.sin(fr * 0.12 + k) : 0.32;
    }
  });
  q.amArena.visible = dom;
  if (dom) {
    q.amArena.rotation.z = fr * 0.004;
    q.amArena.material.opacity = Math.min(0.75, a.amDom / 60) * (0.85 + 0.15 * Math.sin(fr * 0.08));
    if (fr % 3 == 0) { const an = Math.random() * 6.28, r = Math.sqrt(Math.random()) * AR; pt(Math.cos(an) * r, 0.3, Math.sin(an) * r, 1, '#ff2a2a', 0.05, 0.5, 45, 1.3); }
  }
  q.amLines.forEach((m, k) => {
    m.visible = dom;
    if (!dom) return;
    const p = pts[k], n = pts[(k + 2) % 5];
    m.position.set((p.x + n.x) / 2, 0.14, (p.z + n.z) / 2);
    m.scale.z = Math.hypot(n.x - p.x, n.z - p.z);
    m.rotation.y = Math.atan2(n.x - p.x, n.z - p.z);
  });
  amGray(a === g ? s : g, dom);
};

// خريطة صغيرة سرية: تظهر للاعب Amin فقط
const amMap = document.createElement('canvas');
amMap.width = amMap.height = 220;
amMap.style.cssText = 'display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 54px);left:calc(env(safe-area-inset-left,0px) + 12px);width:110px;height:110px;z-index:4;pointer-events:none';
document.body.appendChild(amMap);
function amDrawMap(P) {
  const x = amMap.getContext('2d'), R2 = 104, k = R2 / AR;
  const pos = p => [110 + (p.x * Math.cos(camA) - p.z * Math.sin(camA)) * k, 110 + (p.x * Math.sin(camA) + p.z * Math.cos(camA)) * k];
  const dot = (p, r, fill, stroke) => { const [u, v] = pos(p); x.beginPath(); x.arc(u, v, r, 0, 6.2832); if (fill) { x.fillStyle = fill; x.fill(); } x.lineWidth = 3; x.strokeStyle = stroke; x.stroke(); };
  x.clearRect(0, 0, 220, 220);
  x.beginPath(); x.arc(110, 110, R2, 0, 6.2832); x.fillStyle = 'rgba(10,10,25,.55)'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#ffffff66'; x.stroke();
  const slots = P.amSlots || [0,0,0,0,0];
  const stray = (P.amStr || []).filter(Boolean);
  stray.forEach(p => dot(p, 5, '#a23cff', '#ffd66b'));
  amPts().forEach((p, i) => dot(p, AMD.near * k, slots[i] || P.amDom > 0 ? (P.amDom > 0 ? '#ff4a55' : '#ffd66b') : null, '#ffd66b'));
  dot(P, 7, P.amMode ? '#ffffff' : '#8fa0ff', '#000000');
  x.fillStyle = '#fff'; x.font = 'bold 30px system-ui'; x.textAlign = 'center';
  x.fillText(P.amDom > 0 ? Math.ceil(P.amDom / 60) + 's' : slots.filter(Boolean).length + '/5', 110, 112);
  x.font = 'bold 22px system-ui';
  if (P.amDom > 0) {
    x.fillStyle = '#7dff9a';
    x.fillText('+' + Math.round(P.amDomHeal || 0) + '/' + AMD.healCap, 110, 144);
  } else if (stray.length > 0) {
    x.fillStyle = '#c8a8ff';
    x.fillText('🛡' + (stray.length * 3) + '%', 110, 144);
  }
}

const renderD = render;
render = function() {
  renderD();
  const P = me ? s : g, mine = !!(P && P.ch == 'Amin' && sel.style.display == 'none');
  [g, s].forEach(f => {
    if (!f || f.ch != 'Amin' || !f.r || !f.r.amGuide) return;
    const pts = amPts(), slots = f.amSlots || [0,0,0,0,0];
    f.r.amGuide.forEach((m, k) => {
      m.visible = mine && f === P && !slots[k] && !(f.amDom > 0);
      m.position.set(pts[k].x, 0.17, pts[k].z);
      m.material.opacity = 0.22 + 0.12 * Math.sin(fr * 0.08);
    });
  });
  amMap.style.display = mine && !cs ? 'block' : 'none';
  if (mine) amDrawMap(P);
};

const clearD = clear;
clear = function() {
  [g, s].forEach(f => {
    if (f && f.ch == 'Amin' && f.r && f.r.amMarks) scene.remove(...f.r.amMarks, ...f.r.amStray, ...f.r.amGuide, ...f.r.amLines, f.r.amArena);
  });
  amMap.style.display = 'none';
  clearD();
};
// ===== دوائر الأرض: بنفسجية متوهجة، ودائرة الألتميت الحلزونية الكبيرة =====
const AMV = '#ffffff', AMA = '#a23cff', AMR = '#ff1f2e';

// دائرة الألتميت: شمس حلزونية في الوسط، وثلاثة أذرع ملتوية عليها أقراص حلزونية ورموز
function amSwirl() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const x = c.getContext('2d'); x.translate(512, 512);
  x.strokeStyle = x.fillStyle = '#ffffff'; x.lineCap = x.lineJoin = 'round';
  const line = (pts, w) => { x.lineWidth = w; x.beginPath(); pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](p[0], p[1])); x.stroke(); };
  const circ = (px, py, r, w) => { x.lineWidth = w; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.stroke(); };
  const dot = (px, py, r) => { x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill(); };
  const polar = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  const spiral = (px, py, r, turns, a0, w) => line(Array.from({length:70}, (_, i) => { const u = i / 69, a = a0 + u * turns * 6.2832; return [px + Math.cos(a) * r * u, py + Math.sin(a) * r * u]; }), w);
  const disc = (px, py, r, a0) => {
    x.save(); x.globalCompositeOperation = 'destination-out'; dot(px, py, r); x.restore();
    circ(px, py, r, 7); circ(px, py, r * 0.8, 3);
    [0, 3.1416].forEach(o => spiral(px, py, r * 0.68, 1.3, a0 + o, 4)); dot(px, py, r * 0.13);
  };
  // حلقات متزاحة عن المركز
  circ(0, 0, 492, 5); circ(14, -10, 452, 3); circ(-18, 12, 398, 4); circ(22, 16, 326, 3); circ(-12, -14, 250, 4);
  // أوتار رفيعة
  [0, 1, 2, 3, 4, 5].forEach(k => line([polar(k * 1.0472 + 0.2, 488), polar(k * 1.0472 + 2.3, 470)], 2.5));
  // الأذرع الملتوية الثلاثة
  [0, 1, 2].forEach(k => {
    const base = k * 2.0944 - 1.5708, at = u => polar(base + u * 2.6, 110 + u * 370);
    const arm = off => Array.from({length:50}, (_, i) => { const u = i / 49, p = at(u), a = base + u * 2.6 + 1.5708, d = off * (1 - u * 0.7); return [p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d]; });
    line(arm(17), 6); line(arm(-17), 6);
    // أشواك على ظهر الذراع
    for (let n = 1; n < 9; n++) { const u = n / 9, p = at(u), q = at(u + 0.035), r = Math.hypot(p[0], p[1]); line([p, [q[0] * (1 + 34 / r), q[1] * (1 + 34 / r)]], 3); }
    [[0.28, 50], [0.62, 40], [0.89, 50]].forEach(([u, r], n) => { const p = at(u); disc(p[0], p[1], r, base + n); });
  });
  // الشمس في المركز
  for (let k = 0; k < 16; k++) {
    const a = k * 0.3927;
    line([polar(a, 104), polar(a + 0.1, 135), polar(a + 0.3, k % 2 ? 150 : 172), polar(a + 0.24, 128), polar(a + 0.39, 104)], 4);
  }
  disc(0, 0, 100, 0); spiral(0, 0, 62, 2.2, 1.6, 4);
  // رموز صغيرة وأهلّة ونقاط
  for (let k = 0; k < 24; k++) {
    const a = k * 0.2618 + 0.13, p = polar(a, [424, 362, 288, 215][k % 4]);
    x.save(); x.translate(p[0], p[1]); x.rotate(a + 1.5708);
    if (k % 3 == 0) { circ(0, -12, 9, 3); line([[0, -3], [0, 22]], 3); line([[-10, 10], [10, 10]], 3); }
    else if (k % 3 == 1) { circ(0, 0, 11, 3); dot(0, 0, 4); line([[11, 0], [28, -10]], 3); dot(29, -11, 4); }
    else { x.beginPath(); x.arc(0, 0, 18, 0.5, 5.2); x.arc(7, -2, 13, 4.7, 0.9, true); x.fill(); }
    x.restore();
  }
  return c;
}

// توهج حول الخطوط
function amHalo(src, blur) {
  const c = document.createElement('canvas'); c.width = c.height = src.width;
  const x = c.getContext('2d');
  x.shadowColor = '#ffffff'; x.shadowBlur = blur || 10; x.drawImage(src, 0, 0);
  x.shadowBlur = 5; x.drawImage(src, 0, 0);
  return c;
}

const rigP = rig;
rig = function(ch) {
  const o = rigP(ch);
  if (ch != 'Amin') return o;
  const sig = new T.CanvasTexture(amHalo(amSigil()));
  o.amCircle.geometry = new T.PlaneGeometry(29, 29);
  o.amCircle.material.map = new T.CanvasTexture(amHalo(amSwirl()));
  o.amCircle.material.blending = T.NormalBlending;
  o.amFloor = [o.amSwitch, o.amGround, o.amArena, o.amCircle, ...o.amMarks, ...o.amStray];
  o.amFloor.forEach(m => {
    if (m == o.amArena) m.material.map = new T.CanvasTexture(amHalo(amSigil(), 20));
    else if (m != o.amCircle) m.material.map = sig;
    m.material.color.set(AMV);
    // طبقة ضوء إضافية فوق الدائرة تعطي التوهج
    const g2 = new T.Mesh(m.geometry, new T.MeshBasicMaterial({map:m.material.map, color:AMV, transparent:true, opacity:0.6, depthWrite:false, side:2, blending:T.AdditiveBlending}));
    g2.position.z = 0.02; m.add(g2); m.userData.glow = g2;
  });
  o.amGuide.forEach(m => m.material.color.set('#ffe9a8'));
  return o;
};

const poseP = pose;
pose = function(a) {
  poseP(a);
  if (a.ch != 'Amin') return;
  const q = a.r;
  if (!q.amFloor) return;
  // دائرة الملعب ونجمتها: تبدأ بنفسجية ثم تتحول لحمراء خلال 3 ثوانٍ
  const red = a.amDom > 0 ? Math.min(1, (AMD.time - a.amDom) / 180) : 0;
  const col = new T.Color(AMA).lerp(new T.Color(AMR), red);
  [q.amSwitch, q.amGround].forEach(m => m.material.color.set(a.amMode ? '#ffffff' : AMV));
  q.amArena.material.color.copy(col);
  q.amMarks.forEach(m => { if (a.amDom > 0) m.material.color.copy(col); else m.material.color.set(AMV); });
  q.amLines.forEach(m => m.material.color.copy(col));
  // دائرة الألتميت: تكبر من الوسط وتدور ببطء
  const c = q.amCircle;
  c.visible = a.amCT > 0;
  if (c.visible) {
    c.rotation.z = fr * 0.008;
    c.scale.setScalar(Math.min(1, 0.15 + (120 - a.amCT) / 22));
    c.material.opacity = Math.min(1, a.amCT / 30);
  }
  const pulse = 0.16 + 0.08 * Math.sin(fr * 0.12);
  q.amFloor.forEach(m => {
    const g2 = m.userData.glow;
    g2.material.color.copy(m.material.color);
    g2.material.opacity = m.material.opacity * (m == q.amArena ? 0.55 + 0.25 * Math.sin(fr * 0.12) : pulse);
  });
};
// ===== مظهر الألتميت: دائرة زرقاء متوهجة، أعمدة نور، برق، وظلام حولها =====
const AMU = 14; // نصف قطر الألتميت (نفس مدى الضرر)

// دائرة التحويل: حلقات حافة مزدوجة، أقواس كبيرة متقاطعة، ومثلثان وخطوط محورية
function amTransmute() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const x = c.getContext('2d'); x.translate(512, 512);
  x.strokeStyle = x.fillStyle = '#ffffff';
  const circ = (px, py, r, w) => { x.lineWidth = w; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.stroke(); };
  const line = (pts, w) => { x.lineWidth = w; x.beginPath(); pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](p[0], p[1])); x.stroke(); };
  const P = (deg, r) => [Math.cos(deg * Math.PI / 180) * r, Math.sin(deg * Math.PI / 180) * r];
  circ(0, 0, 490, 14); circ(0, 0, 462, 5); circ(0, 0, 404, 8); circ(0, 0, 388, 3);
  // رموز بين الحلقتين
  const g2 = 'ΔΘΛΞΠΣΦΨΩαβγδλπσφψω';
  x.font = 'bold 40px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let k = 0; k < 56; k++) { x.save(); x.rotate(k / 56 * 6.2832); x.fillText(g2[(k * 7) % g2.length], 0, -433); x.restore(); }
  [-90, 30, 150].forEach(d => { const p = P(d, 212); circ(p[0], p[1], 172, 6); circ(p[0], p[1], 150, 2.5); });
  line([P(-90, 388), P(30, 388), P(150, 388), P(-90, 388)], 7);
  line([P(90, 388), P(210, 388), P(330, 388), P(90, 388)], 4);
  [-90, 0, 90, 180].forEach(d => line([P(d, 60), P(d, 462)], 4));
  [45, 135, 225, 315].forEach(d => { const p = P(d, 322); x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(p[0], p[1], 46, 0, 6.2832); x.fill(); x.restore(); circ(p[0], p[1], 46, 6); circ(p[0], p[1], 24, 4); });
  circ(0, 0, 118, 8); circ(0, 0, 96, 3); circ(0, 0, 58, 6);
  line([P(-90, 96), P(30, 96), P(150, 96), P(-90, 96)], 4);
  return c;
}

// خامة أشعة النور الرأسية
function amRayTex() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const x = c.getContext('2d');
  const fade = a => { const g3 = x.createLinearGradient(0, 256, 0, 0); g3.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g3.addColorStop(0.35, 'rgba(255,255,255,' + a * 0.45 + ')'); g3.addColorStop(1, 'rgba(255,255,255,0)'); return g3; };
  x.fillStyle = fade(0.22); x.fillRect(0, 0, 1024, 256);
  for (let k = 0; k < 90; k++) {
    const w = 2 + Math.random() * 14, h = 90 + Math.random() * 166;
    x.fillStyle = fade(0.25 + Math.random() * 0.6); x.fillRect(Math.random() * 1024, 256 - h, w, h);
  }
  return c;
}

const rigU = rig;
rig = function(ch) {
  const o = rigU(ch);
  if (ch != 'Amin') return o;
  const add = m => { m.visible = false; scene.add(m); return m; };
  const glow = (color, map) => new T.MeshBasicMaterial({color, map, transparent:true, opacity:0, depthWrite:false, side:2, blending:T.AdditiveBlending});
  // الدائرة الجديدة
  const tex = new T.CanvasTexture(amHalo(amTransmute(), 18));
  o.amCircle.geometry = new T.PlaneGeometry(AMU * 2 * 512 / 497, AMU * 2 * 512 / 497);
  o.amCircle.material.map = tex;
  const g3 = o.amCircle.userData.glow;
  g3.geometry = o.amCircle.geometry; g3.material.map = tex;
  // أرضية زرقاء مضيئة تحت الخطوط
  o.amDisc = add(new T.Mesh(new T.CircleGeometry(AMU, 64), new T.MeshBasicMaterial({color:'#0f6bff', transparent:true, opacity:0, depthWrite:false, side:2})));
  o.amDisc.rotation.x = -Math.PI/2; o.amDisc.position.y = 0.12;
  // أعمدة النور: حلقة خارجية وحلقة داخلية
  const rays = new T.CanvasTexture(amRayTex());
  o.amRays = [[AMU, 15, '#2f8dff'], [AMU * 0.97, 9, '#8fe0ff'], [AMU * 0.42, 11, '#3fa9ff']].map(([r, h, col]) => {
    const geo = new T.CylinderGeometry(r * 1.06, r, h, 64, 1, true);
    geo.translate(0, h / 2, 0);
    return add(new T.Mesh(geo, glow(col, rays)));
  });
  // برق
  o.amStrike = [['#ffffff', 0.14], ['#2f8dff', 0.5]].map(([col, w]) => Array.from({length:24}, () =>
    add(new T.Mesh(new T.BoxGeometry(w, w, 1), new T.MeshBasicMaterial({color:col, transparent:true, opacity:w > 0.2 ? 0.45 : 1, depthWrite:false, blending:T.AdditiveBlending})))));
  return o;
};

const poseU = pose;
pose = function(a) {
  poseU(a);
  if (a.ch != 'Amin') return;
  const q = a.r;
  if (!q.amRays) return;
  const on = a.amCT > 0;
  q.amDisc.visible = on;
  q.amRays.forEach(m => m.visible = on);
  q.amStrike.forEach(pool => pool.forEach(m => m.visible = false));
  if (!on) return;
  const age = 120 - a.amCT, k = Math.min(1, age / 14) * Math.min(1, a.amCT / 25);
  const grow = 1 - Math.pow(1 - Math.min(1, age / 18), 3);
  const c = q.amCircle, g3 = c.userData.glow;
  c.position.set(a.amCX, 0.15, a.amCZ);
  c.rotation.z = fr * 0.006;
  c.scale.setScalar(0.15 + 0.85 * grow);
  c.material.color.set('#eafcff'); c.material.opacity = k;
  g3.material.color.set('#2f9bff'); g3.material.opacity = k * (0.85 + 0.15 * Math.sin(fr * 0.35));
  q.amDisc.position.set(a.amCX, 0.12, a.amCZ);
  q.amDisc.scale.setScalar(0.15 + 0.85 * grow);
  q.amDisc.material.opacity = 0.42 * k;
  q.amRays.forEach((m, n) => {
    m.position.set(a.amCX, 0.1, a.amCZ);
    m.rotation.y = fr * (n % 2 ? -0.012 : 0.008);
    m.scale.set(grow, (0.2 + 0.8 * grow) * (1 + 0.08 * Math.sin(fr * 0.2 + n * 2)), grow);
    m.material.opacity = k * [0.75, 0.55, 0.3][n];
  });
  // ضربتا برق تنزلان على نقاط متغيرة من الدائرة
  const beat = Math.floor(a.amCT / 11);
  if (a.amCT % 11 > 3 && a.amCT > 8) {
    [0, 1].forEach(n => {
      const an = beat * 2.4 + n * 2.9, r = AMU * (n ? 0.45 : 0.95);
      const to = [a.amCX + Math.cos(an) * r, 0.2, a.amCZ + Math.sin(an) * r], from = [to[0] + Math.sin(beat + n) * 3, 24, to[2] + Math.cos(beat) * 3];
      q.amStrike.forEach(pool => amZig(pool, n * 12, 12, from, to, 2.4));
      if (a.amCT % 11 == 9) pt(to[0], 0.6, to[2], 8, '#cfefff', 0.8, 0.7, 18, 1.1);
    });
  }
  // شرر يصعد من داخل الدائرة
  const an = Math.random() * 6.28, r = Math.sqrt(Math.random()) * AMU * grow;
  pt(a.amCX + Math.cos(an) * r, 0.3, a.amCZ + Math.sin(an) * r, 1, Math.random() < 0.5 ? '#ffffff' : '#5fd0ff', 0.05, 0.9, 40, 0.9);
  // إظلام المكان حولها ليبرز النور
  const dark = 0.28 * k;
  scene.background.lerp(new T.Color('#030a24'), dark); scene.fog.color.copy(scene.background);
  gm.color.lerp(new T.Color('#0a1438'), dark); cm.color.lerp(new T.Color('#101c48'), dark);
};

const clearU = clear;
clear = function() {
  [g, s].forEach(f => {
    if (f && f.ch == 'Amin' && f.r && f.r.amRays) scene.remove(f.r.amDisc, ...f.r.amRays, ...f.r.amStrike[0], ...f.r.amStrike[1]);
  });
  clearU();
};

