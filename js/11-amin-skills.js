// حركة Amin وتنفيذ المهارات
const poseAM = pose;
pose = function(a) {
  poseAM(a);
  if (a.ch != 'Amin') return;
  const q = a.r;
  if (!q.amBlade) return;
  const atk = /^am[1-4]$/.test(a.act);
  const bare = atk && a.amDom > 0;
  q.amBlade.visible = atk && !bare;
  if (atk) {
    const w = a.t < D(a).h, k = +a.act[2];
    if (bare) {
      const alt = k % 2 == 0;
      (alt ? q.aL : q.aR).rotation.x = w ? -2.0 : -1.45;
      (alt ? q.aR : q.aL).rotation.x = w ? -0.35 : -0.65;
      q.body.rotation.y = (alt ? -1 : 1) * (w ? -0.45 : 0.55);
    } else {
      q.aR.rotation.x = w ? -2.2 : -0.4;
      q.body.rotation.y = w ? -0.5 : 0.6;
    }
  }

  const cast = a.act == 'amZ' && !a.amCast && a.t >= AMG && !a.fly && !a.frz && a.stun <= 0;
  const on = a.amBT > 0;
  q.amSeal.visible = cast || on;
  q.amBeam.visible = on;
  q.amArcs.forEach(m => m.visible = on);
  if (!cast && !on) return;
  if (cast) { q.aR.rotation.set(-1.57, 0, 0); q.body.rotation.y = 0; }

  const o = amHand(a);
  q.amSeal.position.set(o.x, o.y, o.z);
  q.amSeal.rotation.set(0, a.yaw, fr * 0.12);
  const grow = cast && !on ? Math.min(1, (a.t - AMG) / 14) : 1;
  q.amSeal.scale.setScalar(grow * (on ? 1.15 + 0.08 * Math.sin(fr * 0.8) : 1));
  if (!on) {
    if (a.t % 3 == 0) pt(o.x, o.y, o.z, 2, '#5fd0ff', 0.5, 0.3, 14, 0.8);
    return;
  }

  const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw);
  const w = Math.min(1, a.amBT / 8) * (1 + 0.15 * Math.sin(fr * 1.7));
  q.amBeam.position.set(o.x, o.y, o.z);
  q.amBeam.rotation.set(0, a.yaw, 0);
  q.amBeam.scale.set(w, w, a.amLen);
  // برق متعرج حول الشعاع
  for (let s2 = 0; s2 < 3; s2++) {
    let p0 = new T.Vector3(o.x, o.y, o.z);
    for (let k = 0; k < 10; k++) {
      const u = a.amLen * (k + 1) / 10, side = (Math.random() - 0.5) * 2.2, up = (Math.random() - 0.5) * 2.2;
      const p1 = new T.Vector3(o.x + fX * u + fZ * side, o.y + up, o.z + fZ * u - fX * side);
      const m = q.amArcs[s2 * 10 + k];
      m.position.copy(p0).add(p1).multiplyScalar(0.5);
      m.scale.z = p0.distanceTo(p1);
      m.lookAt(p1);
      p0 = p1;
    }
  }
};

// مكان دائرة المدفع: أمام اليد السوداء الممدودة
function amHand(a) {
  const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw), side = a.r.aR.position.x * a.sz;
  return {x: a.x + fZ * side + fX * 2.5 * a.sz, y: a.y + a.r.aR.position.y * a.sz, z: a.z - fX * side + fZ * 2.5 * a.sz};
}

const updAM = upd;
upd = function(a, b, i) {
  if (a.ch != 'Amin') return updAM(a, b, i);
  const was = a.act;
  updAM(a, b, Object.assign({}, i, {x:0, y:0, z:0, d:0, c:0}));
  if (cs) return;

  if (a.act == 'punch' && was != 'punch') {
    a.amc = fr - (a.last || -99) < 42 ? ((a.amc || 0) + 1) % 4 : 0;
    a.act = 'am' + (a.amc + 1);
    a.last = fr;
  }
  const free = () => !a.act && !a.fly && a.y <= 0 && a.stun <= 0 && !a.frz && !a.gdOn && !a.dsh;
  if (i.x && !a.cd[0] && free()) { a.act = 'amX'; a.t = 0; a.cd[0] = 90; }
  if (i.y && !a.cd[1] && free()) { a.act = 'amY'; a.t = 0; a.cd[1] = 480; }
  if (i.z && !a.cd[2] && free()) { a.act = 'amZ'; a.t = 0; a.cd[2] = 720; }
  if (i.c && !a.cd[3] && free()) { a.act = 'amC'; a.t = 0; a.cd[3] = 1500; }

  // الشعاع: يدوم لحظات ويصعق من يلمسه مرة واحدة
  if (a.amBT > 0) {
    a.amBT--;
    if (a.fly || a.frz > 0 || a.stun > 0) a.amBT = 0;
    else if (!a.amHit) amZap(a, b);
  }
  if (a.amSh > 0) {
    a.amSh--;
    if (a.amSh % 4 == 0) pt(b.x + (rnd() - 0.5) * 2, b.y + 1 + rnd() * 3.5, b.z + (rnd() - 0.5) * 2, 4, a.amSh % 8 ? '#5fd0ff' : '#ffffff', 0.7, 0.5, 12, 0.9);
  }
  // تحديث أعمدة الصخر
  if (a.amPT > 0) {
    a.amPT--;
    a.r.amPillars.forEach((m, k) => {
      const e = Math.min(1, (45 - a.amPT) / 8) * Math.min(1, a.amPT / 10);
      m.visible = a.amPT > 0;
      m.position.y = -2 + e * 4.5;
    });
  }
  // تحديث الجدار الصخري
  if (a.amWT > 0) {
    a.amWT--;
    a.r.amWall.visible = a.amWT > 0;
    if (a.amWT > 0) a.r.amWall.position.y = Math.min(5.5, -5.5 + (240 - a.amWT) * 1.4);
  }
  // تحديث دائرة الخيمياء
  if (a.amCT > 0) {
    a.amCT--;
    const c = a.r.amCircle;
    c.visible = true;
    c.rotation.z += 0.04;
    // ثلاث نبضات × 8: دفعتان خفيفتان ثم رفعة قوية
    const last = a.amCT == 25;
    if (a.amCT == 95 || a.amCT == 60 || last) {
      const dx = b.x - a.amCX, dz = b.z - a.amCZ, d = Math.hypot(dx, dz) || 1;
      ring(a.amCX, 0.4, a.amCZ, last ? '#ffffff' : '#5fd0ff'); shake = Math.max(shake, last ? 0.9 : 0.4);
      if (d < 14 && hurt(b, 8)) {
        if (last) launch(b, dx, dz, 0.55, 0.65);
        else { b.stun = 18; b.vx = dx / d * 0.12; b.vz = dz / d * 0.12; b.act = ''; b.t = 0; }
        pt(b.x, b.y + 2, b.z, last ? 20 : 10, '#5fd0ff', 0.6, 0.8, 20, 1.1);
      }
    }
    if (a.amCT <= 0) c.visible = false;
  }
};

const fireAM = fire0;
fire0 = function(a, b, n) {
  if (a.ch != 'Amin') return fireAM(a, b, n);
  const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw);
  const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 0.01;
  const ok = !b.fly && Math.abs(a.y - b.y) < 3.5;

  if (/^am[1-4]$/.test(n)) {
    const k = +n[2];
    if (a.amDom > 0) {
      if (ok && d < 6.2 && !b.psT && !b.cl) {
        if (b.gdOn) {
          ring(b.x, b.y + 2.5, b.z, '#8fd0ff'); spark(b.x, b.y + 2.5, b.z, 6, '#8fd0ff');
        } else {
          hs = Math.max(hs, 3);
          pt(b.x, b.y + 2.5, b.z, 8, '#7dff9a', 0.5, 0.5, 18, 0.9);
          if (k == 4) launch(b, dx, dz, 0.9, 0.22); else b.stun = 10;
          amDomGain(a, 3);
        }
      }
      return;
    }
    if (ok && d < 7.5 && hurt(b, k == 4 ? 8 : 4)) {
      pt(b.x, b.y + 2.5, b.z, 8, '#5fd0ff', 0.5, 0.4, 18, 0.9);
      if (k == 4) { launch(b, dx, dz, 1.05, 0.25); ring(b.x, b.y + 2, b.z, '#ffffff'); dust(b.x, b.z, 14); shake = Math.max(shake, 0.6); hs = Math.max(hs, 6); } else b.stun = 14;
    }
    return;
  }
  if (n == 'amX') {
    a.amPT = 45;
    ring(a.x, 0.3, a.z, '#5fd0ff'); shake = 0.6;
    a.r.amPillars.forEach((m, k) => {
      const px = a.x + fX * (3 + k * 3.2), pz = a.z + fZ * (3 + k * 3.2);
      m.position.set(px, -2, pz); m.visible = true;
      if (Math.hypot(b.x - px, b.z - pz) < 2.8 && hurt(b, 4)) launch(b, fX, fZ, 0.4, 0.65);
    });
    return;
  }
  if (n == 'amY') {
    a.amWT = 240; a.amWHP = 45;
    const wx = a.x + fX * 4, wz = a.z + fZ * 4;
    a.r.amWall.position.set(wx, 0, wz); a.r.amWall.rotation.y = a.yaw; a.r.amWall.visible = true;
    ring(wx, 0.3, wz, '#5fd0ff'); dust(wx, wz, 12);
    if (Math.hypot(b.x - wx, b.z - wz) < 8 && hurt(b, 6)) launch(b, fX, fZ, 0.6, 0.2);
    return;
  }
  if (n == 'amZ') {
    a.amBT = 24; a.amHit = 0; a.amLen = 30;
    const o = amHand(a);
    ring(o.x, o.y, o.z, '#5fd0ff');
    pt(o.x, o.y, o.z, 16, '#ffffff', 0.8, 0.5, 18, 1.1);
    flash = 2; shake = 0.6;
    amZap(a, b);
    return;
  }
  if (n == 'amC') {
    a.amCT = 120; a.amCX = a.x; a.amCZ = a.z;
    a.r.amCircle.position.set(a.x, 0.14, a.z);
    a.r.amCircle.visible = true;
    flash = 3; shake = 0.9;
    ring(a.x, 0.3, a.z, '#5fd0ff');
    pt(a.x, 1, a.z, 30, '#5fd0ff', 1.2, 1, 30, 1.3);
    return;
  }
};

// إصابة الشعاع: ضرر + صعقة تشلّ الخصم (الدرع يصدّها)
function amZap(a, b) {
  const fX = Math.sin(a.yaw), fZ = Math.cos(a.yaw), dx = b.x - a.x, dz = b.z - a.z;
  const along = dx * fX + dz * fZ;
  if (b.fly || Math.abs(a.y - b.y) > 4 || along < 0 || along > a.amLen || Math.abs(dx * fZ - dz * fX) > 2.6) return;
  a.amHit = 1; // محاولة واحدة لكل شعاع، حتى لو صدّه الدرع
  mult = a.beast ? 1.5 : 1;
  const hit = hurt(b, 10);
  mult = 1;
  if (!hit) return;
  hs = Math.max(hs, 6); shake = 0.7;
  ring(b.x, b.y + 2.5, b.z, '#ffffff');
  if (a.amCast) { launch(b, fX, fZ, 0.8, 0.4); return; } // الهالة: دفع بلا شلل
  b.stun = 55; b.vx = b.vz = 0; b.act = ''; b.t = 0;
  a.amSh = 55;
}

const renderAM = render;
render = function() {
  renderAM();
  const P = me ? s : g;
  if (P && P.ch == 'Amin' && sel.style.display == 'none') {
    $('bx').textContent = 'Seal'; $('by').textContent = 'Wall'; $('bz').textContent = 'Cannon';
    ['bx','by','bz'].forEach(n => $(n).classList.add('w'));
    $('bc').style.display = 'flex'; $('bc').textContent = '⭕';
    bd.style.display = 'none';
    $('bc').style.opacity = P.cd[3] ? .4 : 1;
  } else if ($('bc').textContent == '⭕') { $('bc').textContent = '☄️'; $('bc').style.opacity = 1; }
};

const clearAM = clear;
clear = function() {
  [g, s].forEach(f => {
    if (f && f.ch == 'Amin' && f.r && f.r.amPillars) {
      scene.remove(...f.r.amPillars, f.r.amWall, f.r.amCircle, f.r.amSeal, f.r.amBeam, ...f.r.amArcs);
    }
  });
  clearAM();
};
// ===== مودات Amin: 0 = كهربائي (Fulgurai)، 1 = الهالة (Aurai) =====
const AMG = 22; // مدة حركة التصفيق ثم لمس الأرض قبل أي مهارة
[['amX',28,12],['amY',24,10],['amZ',52,22],['amC',55,24]].forEach(([k,d,h]) => A[k] = {d:d + AMG, h:h + AMG});

// رسم دائرة التحويل الكبيرة (مثلثات متداخلة وحلقات ودوائر صغيرة على المحيط)
function amSigil() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const x = c.getContext('2d'); x.translate(512, 512);
  x.strokeStyle = x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const ring2 = (px, py, r, w) => { x.lineWidth = w || 5; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.stroke(); };
  const poly = (px, py, r, n, a0, step, w) => {
    x.lineWidth = w || 5; x.beginPath();
    for (let k = 0; k <= n; k++) { const a = a0 + k * 6.2832 * (step || 1) / n; x[k ? 'lineTo' : 'moveTo'](px + Math.cos(a) * r, py + Math.sin(a) * r); }
    x.stroke();
  };
  const text = (r, n, size) => {
    const g2 = 'ΑΒΓΔΘΛΞΠΣΦΨΩαβγδλπσφψω';
    x.font = 'bold ' + size + 'px serif';
    for (let k = 0; k < n; k++) { x.save(); x.rotate(k / n * 6.2832); x.fillText(g2[(k * 7) % g2.length], 0, -r); x.restore(); }
  };
  ring2(0, 0, 420, 4); ring2(0, 0, 372, 6); ring2(0, 0, 338, 3); ring2(0, 0, 292, 5); ring2(0, 0, 252, 3);
  text(355, 64, 26); text(272, 48, 26); text(470, 40, 24);
  poly(0, 0, 250, 3, -1.9, 1, 7); poly(0, 0, 200, 3, -0.85, 1, 5);
  ring2(0, 0, 138, 7); ring2(0, 0, 104, 4); text(121, 20, 22);
  poly(0, 0, 100, 3, 1.57, 1, 4); ring2(0, 0, 42, 5); poly(0, 0, 40, 3, -1.57, 1, 3);
  [0, 1, 2].forEach(k => { const a = -1.9 + k * 2.0944, px = Math.cos(a) * 150, py = Math.sin(a) * 150;
    x.clearRect(px - 30, py - 30, 60, 60); ring2(px, py, 34, 5); poly(px, py, 22, 6, 0, 1, 3); });
  // الدوائر الصغيرة على المحيط: [الزاوية، البعد، نصف القطر، عدد رؤوس النجمة]
  [[-1.35,372,100,8],[0.75,368,118,3],[2.95,370,104,6],[-0.25,412,62,5],[2.25,405,66,7],[-2.35,412,52,4],[1.55,430,44,6],[-0.8,440,40,8],[3.65,436,46,5]]
  .forEach(([a, d, r, n]) => {
    const px = Math.cos(a) * d, py = Math.sin(a) * d;
    x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill(); x.restore();
    ring2(px, py, r, 6); ring2(px, py, r * 0.78, 3); poly(px, py, r * 0.78, n, -1.57, n > 4 ? Math.floor((n - 1) / 2) : 1, 4); ring2(px, py, r * 0.3, 4);
  });
  return c;
}

const rigM = rig;
rig = function(ch) {
  const o = rigM(ch);
  if (ch != 'Amin') return o;
  const tex = new T.CanvasTexture(amSigil());
  const floor = size => {
    const m = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshBasicMaterial({map:tex, color:'#5a6bff', transparent:true, depthWrite:false, side:2}));
    m.rotation.x = -Math.PI/2; m.visible = false; scene.add(m); return m;
  };
  o.amSwitch = floor(20);   // تظهر عند تبديل المود
  o.amGround = floor(9);    // تظهر عند لمس الأرض
  const seg = (n, color) => Array.from({length:n}, () => {
    const m = new T.Mesh(new T.BoxGeometry(0.16, 0.16, 1), new T.MeshBasicMaterial({color, transparent:true, opacity:0.95, depthWrite:false, blending:T.AdditiveBlending}));
    m.visible = false; scene.add(m); return m;
  });
  o.amBolts = seg(40, '#b9c8ff');
  o.amDome = seg(48, '#8fa0ff');
  // هالة اليدين: شرارات للمود الكهربائي، وضوء أبيض لمود الهالة
  o.amSpk = []; o.amGlow = [];
  [o.aL, o.aR].forEach(arm => {
    for (let k = 0; k < 5; k++) {
      const m = new T.Mesh(new T.BoxGeometry(0.05, 0.75, 0.05), new T.MeshBasicMaterial({color:k % 2 ? '#ffffff' : '#8fa0ff'}));
      arm.add(m); o.amSpk.push(m);
    }
    const g2 = glowS('#ffffff', 0.55, 1.7, 2.3); g2.position.set(0, -1.7, 0); arm.add(g2); o.amGlow.push(g2);
  });
  return o;
};

// خط برق متعرج من p0 إلى p1 باستخدام قطع صغيرة
function amZig(pool, start, n, p0, p1, jit) {
  let prev = new T.Vector3(p0[0], p0[1], p0[2]);
  for (let k = 1; k <= n; k++) {
    const u = k / n, j = k == n ? 0 : jit;
    const next = new T.Vector3(p0[0] + (p1[0] - p0[0]) * u + (Math.random() - 0.5) * j, p0[1] + (p1[1] - p0[1]) * u + (Math.random() - 0.5) * j * 0.5, p0[2] + (p1[2] - p0[2]) * u + (Math.random() - 0.5) * j);
    const m = pool[start + k - 1];
    m.visible = true; m.position.copy(prev).add(next).multiplyScalar(0.5); m.scale.z = prev.distanceTo(next); m.lookAt(next);
    prev = next;
  }
}

// صعقة مشتركة: ضرر ثم شلل (الدرع يمنع الشلل)
function amShock(a, b, dmg, stun) {
  mult = a.beast ? 1.5 : 1;
  const hit = hurt(b, dmg);
  mult = 1;
  if (!hit) return false;
  hs = Math.max(hs, 4); shake = Math.max(shake, 0.5);
  pt(b.x, b.y + 2.5, b.z, 14, '#8fa0ff', 0.8, 0.6, 20, 1.1);
  b.stun = stun; b.vx = b.vz = 0; b.act = ''; b.t = 0;
  a.amSh = stun;
  return true;
}

// مهارتا المود الكهربائي (بدل الأعمدة والجدار)
function amElectric(a, b, n) {
  if (n == 'amX') { a.amST = 0; a.amSX = a.x; a.amSZ = a.z; a.amSYaw = a.yaw; a.amSOn = 1; a.amSHit = 0; flash = 2; return; }
  a.amDT = 180; a.amDCd = 0;
  ring(a.x, 0.4, a.z, '#8fa0ff'); ring(a.x, 2.5, a.z, '#ffffff'); flash = 2; shake = 0.6;
}

const updM = upd;
upd = function(a, b, i) {
  if (a.ch != 'Amin') return updM(a, b, i);
  const was = a.act;
  updM(a, b, i);
  if (cs) return;
  // مهارة جديدة: نحفظ المود الذي بدأت به
  if (a.act != was && /^am[XYZC]$/.test(a.act)) a.amCast = a.amMode || 0;
  if (a.amSw > 0) a.amSw--;
  if (i.d && !a.amSw && !a.act && !a.fly && !a.frz && a.stun <= 0 && !a.gdOn) {
    a.amMode = a.amMode ? 0 : 1; a.amSw = 45; a.amSwT = 90; flash = 2; shake = 0.4;
    const col = a.amMode ? '#ffffff' : '#8fa0ff';
    ring(a.x, 0.3, a.z, col); pt(a.x, 0.5, a.z, 30, col, 1.1, 1, 30, 1.1);
  }
  if (a.amSwT > 0) a.amSwT--;
  // ضربات الصواعق المتتالية
  if (a.amSOn) {
    const k = Math.floor(a.amST / 7);
    if (a.amST % 7 == 0 && k < 5) {
      const u = 4 + k * 4, px = a.amSX + Math.sin(a.amSYaw) * u, pz = a.amSZ + Math.cos(a.amSYaw) * u;
      ring(px, 0.3, pz, '#8fa0ff'); pt(px, 0.5, pz, 14, '#ffffff', 0.7, 0.9, 20, 1.1); shake = Math.max(shake, 0.45);
      if (!a.amSHit && !b.fly && b.y < 5 && Math.hypot(b.x - px, b.z - pz) < 3) { a.amSHit = 1; amShock(a, b, 10, 35); }
    }
    if (++a.amST >= 46) a.amSOn = 0;
  }
  // قبة البرق حول Amin
  if (a.amDT > 0) {
    a.amDT--;
    if (a.amDCd > 0) a.amDCd--;
    const dx = b.x - a.x, dz = b.z - a.z;
    if (!a.amDCd && !b.fly && Math.abs(a.y - b.y) < 5 && Math.hypot(dx, dz) < 8) {
      a.amDCd = 60;
      mult = a.beast ? 1.5 : 1;
      const hit = hurt(b, 6);
      mult = 1;
      if (hit) { launch(b, dx, dz, 0.55, 0.3); pt(b.x, b.y + 2.5, b.z, 16, '#8fa0ff', 0.9, 0.6, 20, 1.1); shake = 0.5; }
    }
  }
};

const poseM = pose;
pose = function(a) {
  poseM(a);
  if (a.ch != 'Amin') return;
  const q = a.r;
  if (!q.amSwitch) return;
  const el = !a.amMode, s2 = a.sz;
  const skill = /^am[XYZC]$/.test(a.act) && !a.fly && !a.frz && a.stun <= 0;
  const gest = skill && a.t < AMG;

  if (q.amPosed) { q.aL.rotation.z = q.aR.rotation.z = 0; q.amPosed = 0; }
  if (gest) {
    q.amPosed = 1;
    const arms = [q.aL, q.aR];
    if (a.t < 10) { // تلامس اليدين
      const k = Math.min(1, a.t / 6);
      arms.forEach(m => { m.rotation.x = -1.45 * k; m.rotation.z = -Math.sign(m.position.x) * 0.62 * k; });
      q.body.rotation.set(0, 0, 0);
      if (a.t >= 6 && a.t <= 7) pt(a.x + Math.sin(a.yaw) * 1.9, a.y + 3.2 * s2, a.z + Math.cos(a.yaw) * 1.9, 8, el ? '#8fa0ff' : '#ffffff', 0.5, 0.3, 14, 0.9);
    } else { // لمس الأرض
      const k = Math.min(1, (a.t - 9) / 5);
      q.body.rotation.set(0.75 * k, 0, 0); q.body.position.y = -1.25 * k;
      arms.forEach(m => { m.rotation.x = -1.15; m.rotation.z = -Math.sign(m.position.x) * 0.15; });
      q.lL.rotation.x = -0.9 * k; q.lR.rotation.x = 0.6 * k;
    }
  }
  // حركة المدفع تبدأ بعد لمس الأرض
  if (a.act == 'amZ' && gest) q.amSeal.visible = false;

  // دائرة لمس الأرض
  const gr = skill && a.t >= 12 && a.t < AMG + 16;
  q.amGround.visible = gr;
  if (gr) {
    q.amGround.position.set(a.x + Math.sin(a.yaw) * 1.2, 0.16, a.z + Math.cos(a.yaw) * 1.2);
    q.amGround.rotation.z = fr * 0.05;
    q.amGround.scale.setScalar(Math.min(1, (a.t - 11) / 6));
    q.amGround.material.color.set(el ? '#5a6bff' : '#ffffff');
    q.amGround.material.opacity = Math.min(1, (AMG + 16 - a.t) / 8);
  }
  // دائرة تبديل المود تحت Amin
  q.amSwitch.visible = a.amSwT > 0;
  if (a.amSwT > 0) {
    q.amSwitch.position.set(a.x, 0.15, a.z);
    q.amSwitch.rotation.z = fr * 0.025;
    q.amSwitch.scale.setScalar(Math.min(1, (90 - a.amSwT) / 14 + 0.1));
    q.amSwitch.material.color.set(el ? '#5a6bff' : '#ffffff');
    q.amSwitch.material.opacity = Math.min(1, a.amSwT / 25);
  }
  // هالة اليدين حسب المود
  q.amSpk.forEach((m, k) => {
    m.visible = el;
    if (fr % 4 < 1 || !m.userData.set) {
      m.userData.set = 1;
      m.position.set((Math.random() - 0.5) * 1.1, -1.7 + (Math.random() - 0.5) * 1.1, (Math.random() - 0.5) * 1.1);
      m.rotation.set(Math.random() * 3.14, Math.random() * 3.14, Math.random() * 3.14);
    }
  });
  q.amGlow.forEach(m => { m.visible = !el; m.material.opacity = 0.45 + 0.15 * Math.sin(fr * 0.2); });
  // الصواعق
  q.amBolts.forEach(m => m.visible = false);
  if (a.amSOn) {
    for (let k = 0; k < 5; k++) {
      const age = a.amST - k * 7;
      if (age < 0 || age > 12) continue;
      const u = 4 + k * 4, px = a.amSX + Math.sin(a.amSYaw) * u, pz = a.amSZ + Math.cos(a.amSYaw) * u;
      amZig(q.amBolts, k * 8, 8, [px + 2, 16, pz - 1], [px, 0.2, pz], 2.2);
    }
  }
  // القبة
  q.amDome.forEach(m => m.visible = false);
  if (a.amDT > 0) {
    const R2 = 7.5;
    [0.5, 4].forEach((y, row) => {
      for (let k = 0; k < 4; k++) {
        const t0 = fr * (row ? -0.07 : 0.07) + k * 1.5708, t1 = t0 + 1.2;
        amZig(q.amDome, (row * 4 + k) * 4, 4, [a.x + Math.cos(t0) * R2, y, a.z + Math.sin(t0) * R2], [a.x + Math.cos(t1) * R2, y + 0.6, a.z + Math.sin(t1) * R2], 1.1);
      }
    });
    for (let k = 0; k < 4; k++) {
      const t0 = fr * 0.05 + k * 1.5708;
      amZig(q.amDome, 32 + k * 4, 4, [a.x + Math.cos(t0) * R2, 0.2, a.z + Math.sin(t0) * R2], [a.x, 10, a.z], 1.3);
    }
  }
};

const fireM = fire0;
fire0 = function(a, b, n) {
  if (a.ch == 'Amin' && !a.amCast && (n == 'amX' || n == 'amY')) return amElectric(a, b, n);
  return fireM(a, b, n);
};

const renderMd = render;
render = function() {
  renderMd();
  const P = me ? s : g;
  if (P && P.ch == 'Amin' && sel.style.display == 'none') {
    const el = !P.amMode;
    $('bx').textContent = 'Seal';
    $('by').textContent = el ? 'Shock' : 'Wall';
    bd.style.display = 'flex'; bd.textContent = el ? '⚡' : '🌫'; bd.style.opacity = P.amSw ? .4 : 1;
  }
};

const clearM = clear;
clear = function() {
  [g, s].forEach(f => {
    if (f && f.ch == 'Amin' && f.r && f.r.amSwitch) scene.remove(f.r.amSwitch, f.r.amGround, ...f.r.amBolts, ...f.r.amDome);
  });
  clearM();
};
