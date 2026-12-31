/* ---------- pose ---------- */
function pose(a){const q=a&&a.r;if(!q||!q.body)return;const B=a.ch=='BODY';let aL=0,aR=0,lL=0,lR=0,lean=0;
 const d=a.act?D(a):0,t=d?a.t/d.d:0;
 if(a.fly){aL=aR=-2.6;lL=-.5;lR=.4}
 else if(a.frz>0){aL=aR=-.3}
 else if(a.gdOn){aL=aR=-1.4;lean=.1}
 else if(a.stun>0){lean=-.4;aL=aR=-2.4}
 else if(a.act=='tf'){const u=tfE(tfC(a.t/34,0,1));aR=-.4-2.65*u+Math.sin(fr*1.1)*.025*u;aL=.35*u+Math.sin(fr*.9)*.04;lean=-.28*u;lL=-.1*u;lR=.1*u}
 else if(a.act){const p=PZ[a.act=='punch'?'punch':(B?'b':'t')+a.act][t<.45?0:1];aL=p[0];aR=p[1];lean=p[2];if(a.act=='z'&&B)aR=aL=-1.2-Math.sin(a.t)*.35}
 else if(a.y>0){lL=-.6;lR=.4;aL=aR=-.8}
 else if(a.mv>.05){const w=Math.sin(fr*(a.back?-.27:.35))*(a.back?.6:.9);if(a.back)lean=-.12;lL=w;lR=-w;aL=-w*.7;aR=w*.7}
 else aL=aR=Math.sin(fr*.1)*.05;
 if(B){const ok0=!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn,tt=a.act?a.t/D(a).d:0;
  if(ok0&&!a.act&&a.y<=0)aR=-.4+Math.sin(fr*.1)*.05;
  else if(ok0&&a.act=='punch'){aR=tt<.3?-1.8:.7;aL=tt<.3?.3:-.3;lean=tt<.3?-.3:.4}
  else if(ok0&&a.act=='x'){aR=-1.25;aL=-.5;lean=-.2}
  else if(ok0&&a.act=='y'){aR=.35;aL=-1.2;lean=.5}
  else if(ok0&&a.act=='c'&&!a.cB){const tq=a.t;aR=tq<12?-2.4:tq<30?-1.45:-.5;aL=tq<12?-.6:-.3;lean=tq<12?-.25:tq<30?.35:.1}
  else if(ok0&&a.act=='c'&&a.cB){const e0=a.t<110;aR=e0?-2.9:-.35;aL=e0?-2.7:-.5;lean=e0?-.2:.15;lL=e0?-.3:0;lR=e0?.3:0}
  if(a.beast&&a.act=='z'&&a.t<D(a).h+8)aL=aR=-2.9}
 /* TODO fights with the staff: 3-hit combo (sweep, overhead, thrust). th = staff angle (0 upright, 1.57 forward) */
 let th=0,tw=0,roll=0,spin=0,tr=-1;
 if(!B){const ok=!a.fly&&!a.frz&&a.stun<=0;
  if(a.act=='punch'&&(q.pAct!='punch'||a.t<q.pT))q.cmb=((q.cmb??-1)+1)%4;q.pAct=a.act;q.pT=a.t;
  if(!ok)th=.5;
  else if(a.gdOn){aR=aL=-1.45;th=1.57}
  else if(a.act){const h=D(a).h/D(a).d,u=a.t/D(a).d,w=u<h*.7,sw=!w&&u<h+.3;
   if(a.act=='punch'){
    /* spear combo: 1) straight jab 2) wide horizontal sweep 3) rising diagonal cut 4) spin then deep lunge */
    if(q.cmb==0){/* long lunge thrust: draw back, then drive the spear forward from a deep stance */
     aR=w?-.5:-1.7;aL=w?-1:-1.5;th=1.57;tw=w?-.7:.35;lean=w?-.15:.55;lL=w?.3:-.75;lR=w?-.3:.6;if(sw)tr=0}
    else if(q.cmb==1){/* waist-level twisting one-hand thrust */
     aR=w?-.9:-1.5;aL=w?.5:.7;th=1.5;tw=w?-1.1:1.0;lean=w?-.1:.25;lL=w?.25:-.45;lR=w?-.25:.4;if(sw)tr=0}
    else if(q.cmb==2){/* low-to-high sweeping cut */
     aR=w?-.2:-1.7;aL=w?-.4:-1.2;th=w?2.6:-.4;tw=w?.9:-1.0;lean=w?.3:-.1;lL=w?-.5:-.25;lR=w?.4:.25;if(sw)tr=2}
    else{/* spin, then dash thrust */
     aR=w?-2.6:-1.7;aL=w?-2.6:-1.4;spin=w?.9:0;th=w?0:1.55;tw=w?0:.45;lean=w?-.3:.6;lL=w?-.3:-.85;lR=w?.3:.7;if(sw)tr=0}}
   else if(a.act=='spc'){const c=Math.min(1,a.t/40);aR=-1.9;aL=-1.0;th=1.57;tw=.6+c*.7;lean=-.2-c*.1;lL=.4;lR=-.5}
   else if(a.act=='spt'){if(a.t<8){aR=-2.0;aL=-1.0;th=1.45;tw=1.3;lean=-.3;lL=.4;lR=-.5}else{aR=-2.8;aL=-.5;th=1.57;tw=-.7;lean=.55;lL=-.6;lR=.5}}
   else if(a.act=='x'){if(a.water){aR=aL=w?-.2:-1.75;th=w?-1.15:1.55;lean=w?-.3:.45;if(!w&&u<h+.3)tr=1}else{aR=aL=w?-2.7:-.9;th=0;lean=w?-.2:.35}}
   else if(a.act=='y'){if(w){aR=-1.5;aL=-1.3;spin=.65}else{aR=-1.6;aL=-.4;th=1.57;lean=.4;if(sw)tr=2}}
   else if(a.act=='drain'){aR=-1.4;aL=-.3;lean=.12;th=1.3;tw=-.2}else{aR=aL=-2.7;spin=.4}}
  else if(a.sp==3){aR=-2.6;aL=-1.2;lean=.2}
  else if(a.y>0)th=.9;
  else if(a.mv>.05){aR=-.5+aR*.25;th=1.7}
  else{aR=-.25+Math.sin(fr*.1)*.03;th=2.0;roll=.12}}
 const k=.45;q.aL.rotation.x+=(aL-q.aL.rotation.x)*k;q.aR.rotation.x+=(aR-q.aR.rotation.x)*k;
 q.lL.rotation.x+=(lL-q.lL.rotation.x)*k;q.lR.rotation.x+=(lR-q.lR.rotation.x)*k;q.body.rotation.x+=(lean-q.body.rotation.x)*k;
 q.body.rotation.y+=(tw-q.body.rotation.y)*k;
 if(q.staff){q.th=spin?(q.th||0)+spin:Math.atan2(Math.sin(q.th||0),Math.cos(q.th||0))+(th-Math.atan2(Math.sin(q.th||0),Math.cos(q.th||0)))*.5;
  q.staff.rotation.x=q.th-q.aR.rotation.x;q.staff.rotation.z+=(roll-q.staff.rotation.z)*k;q.trails.forEach((m,i)=>{m.visible=tr==i&&!a.water;m.material.color.set('#bfeaff')});
  q.staff.visible=!a.water&&!a.gdOn&&!(a.sp>0);
  q.wv.forEach((w,i)=>{const U=w.userData,L=i==2?18:15;if(a.water&&tr==i&&!U.t&&a.act!='punch')U.t=1;else if(U.t)U.t++;if(U.t>L||!a.water)U.t=0;w.visible=U.t>0;if(!U.t)return;const k=U.t/L,fo=k<.7?1:1-(k-.7)/.3;
   w.traverse(m=>{if(m.material)m.material.opacity=m.userData.op*fo});
   if(i==0){w.rotation.y=-1.4+k*3.6;w.scale.setScalar(.8+k*.5)}
   else if(i==1){w.userData.in.rotation.z=1.9-k*3.4;w.scale.setScalar(.85+k*.35)}
   else{w.position.z=1+k*7;w.scale.set(1+k*.8,1+k*.5,1+k*.6);w.rotation.y=Math.sin(k*6)*.08}
   if(GQ!='low'&&U.t%3==0){const v=new T.Vector3(i==2?0:2.8,i==2?0:0,i==2?0:0);w.children[w.children.length-1].localToWorld(v);pt(v.x,v.y,v.z,2,U.t%2?'#ffffff':'#5fc8ff',.25,.25,18,.7)}})}
 a.sz+=(a.size-a.sz)*.1;q.root.scale.setScalar(a.sz);
 q.root.position.x=a.x;q.root.position.z=a.z;q.root.rotation.y=a.yaw;
 if(a.fly){q.root.position.y=a.y+2.5*a.sz;q.body.position.y=-2.5;q.root.rotation.x=a.spin}else{q.root.position.y=a.y;q.body.position.y=0;q.root.rotation.x=0}
 q.sh.position.x=a.x;q.sh.position.z=a.z;q.sh.scale.setScalar(clamp(1-a.y*.08,.4,1)*a.sz);
 q.ice.visible=a.frz>0&&!a.wtrap;if(q.wtb){const wv=a.frz>0&&!!a.wtrap;q.wtb.visible=wv;if(wv){const p2=1+.05*Math.sin(fr*.25);q.wtb.scale.set(p2,2-p2,p2);q.wtb.rotation.y+=.02;if(GQ!='low'&&fr%5==0)pt(a.x+(rnd()-.5)*4,a.y+1+rnd()*4,a.z+(rnd()-.5)*4,1,'#d4f4ff',.03,.15,20,.5)}}{const fz=a.frz>0&&!a.wtrap,cp=!fz&&a.creep>0;if(cp)q.ice.visible=true;const ky=cp?Math.max(.05,a.creep):1;q.ice.scale.y=ky;q.ice.position.set(a.x,a.y+2.9*ky,a.z)}q.shield.visible=!!a.gdOn;q.shield.position.set(a.x,a.y+2.8*a.sz,a.z);q.shield.scale.setScalar(a.sz);q.shield.material.color.set(a.gp<20?'#ff7a7a':'#8fd0ff');if(q.gsh){q.shield.visible=false;a.gdA=(a.gdA||0)+((a.gdOn?1:0)-(a.gdA||0))*(a.gdOn?.14:.2);const A=a.gdA,on=A>.02,lo=a.gp<20;q.gsh.visible=on;if(on){const e=A*A*(3-2*A);q.gsh.position.set(a.x,a.y+2.8*a.sz,a.z);q.gsh.scale.setScalar(a.sz*(.3+.7*e));q.gsh.rotation.y+=.01;q.gshR.forEach((r,n)=>{r.rotation.z+=(n%2?.025:-.02);r.scale.setScalar(.2+.8*e)});q.gshL.forEach((l,n)=>{const U=l.userData;l.position.copy(U.P).multiplyScalar(.2+.8*e+.03*Math.sin(fr*.1+n));l.scale.setScalar(e)});q.gshB.material.opacity=.2*e;q.gshB.material.color.set(lo?'#c8a040':'#4fae3a');if(GQ!='low'&&a.gdOn&&fr%4==0)pt(a.x+(rnd()-.5)*7,a.y+1+rnd()*4,a.z+(rnd()-.5)*7,1,rnd()<.5?'#6fbf3a':'#b8ff6a',.04,.05,22,.6)}}if(q.nk){const on=false,dd=on?D(a):0,h=on?dd.h:0,av=on&&a.t<h+14;q.aura.visible=q.aura2.visible=av;
  if(av){const k=clamp(a.t/h,0,1),fl2=1+.08*Math.sin(fr*.6),fo=a.t>h?1-(a.t-h)/14:1;q.aura.position.set(a.x,a.y+3,a.z);q.aura.scale.set((5+k*15)*fl2,(7+k*19)*fl2,1);q.aura.material.opacity=(.35+.4*k)*fo;q.aura2.position.copy(q.aura.position);q.aura2.scale.set((2.5+k*7)*fl2,(4+k*10)*fl2,1);q.aura2.material.opacity=(.3+.4*k)*fo}
  const ne=on&&a.t>=h;q.nk.visible=ne;if(ne){const N=q.nkP,u=(a.t-h)/(dd.d-h),e=clamp(u*7,0,1),fd=clamp((1-u)*2.4,0,1),pw=1+.12*Math.sin(fr*.7);q.nk.position.set(a.nx,0,a.nz);
   N.pil.scale.set((.7+e*.7)*pw,36*e,(.7+e*.7)*pw);N.pil.material.opacity=.7*fd;N.core.scale.set(pw,36*e,pw);N.core.material.opacity=.95*fd;
   N.rings.forEach((m,k)=>{const r=(2+k*1.4+u*(9+k*4))*e;m.scale.set(r,r,1+u*2);m.position.y=m.userData.y*e+u*3;m.rotation.z+=.03;m.material.opacity=.85*fd});
   N.cap.position.y=36*e+u*3;N.cap.scale.set((4+u*12)*e,(2+u*4)*e,(4+u*12)*e);N.cap.material.opacity=.6*fd;N.cl.position.y=N.cap.position.y-.5;N.cl.scale.set((5+u*14)*e,(5+u*14)*e,1+u*3);N.cl.material.opacity=.75*fd;
   N.cr.forEach((m,k)=>{m.scale.x=(2+u*(12+k%4*2))*e;m.material.opacity=.9*fd});N.bg.material.opacity=.7*fd;N.bg.scale.set(30+u*20,40+u*20,1);N.lt.intensity=GQ!='low'?4*fd:0}}
 if(q.ish){a.gdA=(a.gdA||0)+((a.gdOn?1:0)-(a.gdA||0))*(a.gdOn?.12:.18);const A=a.gdA,on=A>.02,lo=a.gp<20;q.shield.visible=false;
  q.ish.visible=false;q.wsh.visible=on&&!!a.water;
  if(q.gsp){const sv=on&&!a.water;q.gsp.visible=sv;if(sv){const e=A*A*(3-2*A);q.gsp.position.set(a.x+Math.sin(a.yaw)*1.8*a.sz,a.y+3*a.sz,a.z+Math.cos(a.yaw)*1.8*a.sz);q.gsp.rotation.y=a.yaw;q.gsp.scale.setScalar(a.sz*(.35+.65*e));
   q.gspS.rotation.z-=.55*(.4+.6*e)}}
  if(q.ish.visible){const e=A*A*(3-2*A);q.ish.position.set(a.x,a.y+2.8*a.sz,a.z);q.ish.scale.setScalar(a.sz);q.ish.rotation.y+=.012;q.fl.forEach(f=>{const U=f.userData;f.position.lerpVectors(U.S,U.P,e);f.lookAt(0,0,0);f.rotateZ(fr*U.sp*3);f.scale.setScalar(.4+.6*e)});q.ishB.material.opacity=.22*clamp((A-.6)/.4,0,1);q.ishB.material.color.set(lo?'#ff9a9a':'#bfeeff');q.ishW.material.opacity=.25*clamp((A-.7)/.3,0,1);if(GQ!='low'&&a.gdOn&&fr%4==0)pt(a.x+(rnd()-.5)*7,a.y+1+rnd()*4,a.z+(rnd()-.5)*7,1,'#e8fbff',.04,.05,22,.5)}
  if(q.wsh.visible){q.wsh.position.set(a.x,a.y+2.8*a.sz,a.z);const w2=1+.04*Math.sin(fr*.2);q.wsh.scale.set(a.sz*A*w2,a.sz*A*(2-w2),a.sz*A*w2);q.wshS.forEach((m,n)=>{m.material.opacity=m.userData.op*A;m.material.color.set(lo?(n?'#ff9a9a':'#d04a4a'):(n?'#4fbfff':'#1c6fd6'));m.rotation.y+=.01*(n?-1:1)});q.wshR.forEach((g2,n)=>{g2.children[0].rotation.z+=.06+n*.015;g2.children[1].rotation.z-=.04+n*.01});if(GQ!='low'&&a.gdOn&&fr%3==0)pt(a.x+(rnd()-.5)*7,a.y+.5+rnd()*5,a.z+(rnd()-.5)*7,1,rnd()<.5?'#ffffff':'#5fc8ff',.08,.12,18,.6)}}
 if(q.vsh){const vo=!!a.gdOn;q.vsh.visible=vo;if(vo){q.shield.material.color.set(a.gp<20?'#ffd23c':'#ff4a10');q.vsh.position.set(a.x,a.y+2.8*a.sz,a.z);q.vsh.scale.setScalar(a.sz);q.vshR.forEach((r,n)=>{const an=r.an+fr*(n%2?.06:-.05);r.m.position.set(Math.sin(an)*3.5,r.y+Math.sin(fr*.1+n)*.25,Math.cos(an)*3.5);r.m.rotation.set(fr*.05+n,fr*.04,0)});if(GQ!='low'&&fr%3==0)pt(a.x+(rnd()-.5)*7,a.y+.5+rnd()*5,a.z+(rnd()-.5)*7,1,rnd()<.5?'#ff4a10':'#ffd23c',.05,.12,16,.7)}}
 {const it=a.iceT>0?1:0;a.iceA+=(it-a.iceA)*.06;if(Math.abs(it-a.iceA)<.002)a.iceA=it}if(!a.water&&q.lastIA!==a.iceA){q.lastIA=a.iceA;q.mats.forEach(m=>m.m.color.lerpColors(m.o,m.i,a.iceA))}
 if(q.sword){q.sword.rotation.x+=((a.act=='c'||a.act=='tf'?0:-1.9)-q.sword.rotation.x)*.35;if(a.act=='c'&&a.t>=D(a).h*.95&&!a.fly){q.body.position.y=-.35}if(a.act=='tf'&&!a.fly){const t=a.t;q.body.position.y=1.5*tfE(tfC((t-96)/30,0,1))*(1-tfE(tfC((t-TFN+22)/22,0,1)))}q.sword.visible=a.act!='z';q.core.scale.x=q.core.scale.z=1+(a.beast?4:a.act=='tf'?1+3*tfC(a.t/44,0,1):a.lst)*.3+(a.act=='x'?.8:0)}
 if(q.hairs){const up=a.iceA>.5||!!a.water;q.hairs[0].g.visible=!up;q.hairs[1].g.visible=up;q.fx.visible=a.iceA>.5&&!a.water;q.wa.visible=!!a.water&&!a.cl;
  if(q.tor){q.tor.visible=false;q.lL.visible=q.lR.visible=true;waterArms(a,q);const on=false;if(on){TOR.tex.offset.x=-(fr*.02)%1;q.torC.rotation.y=fr*.05;q.torR.forEach((r,n)=>r.h.rotation.set(Math.sin(fr*.07+n)*.06,fr*r.s,Math.cos(fr*.06+n*1.3)*.06));q.tor.rotation.x+=((a.mv>.05&&!a.act?.2:0)-q.tor.rotation.x)*.15;q.tor.rotation.z=Math.sin(fr*.05)*.04}}
 
  const base=a.fly?1.1:a.y>0?.7:a.mv>.05||a.dsh>0?.5:.1;q.hairs.forEach(c=>c.js.forEach((j,n)=>{const to=(n?base*.12:base)+Math.sin(fr*(a.water?.14:.09)-n*1.3)*(a.water?.14:.05)-(n?0:q.body.rotation.x*.8);j.rotation.x+=(Math.max(n?-.2:.1,to)-j.rotation.x)*.2}));
  if(!a.water&&q.lastEA!==a.iceA){q.lastEA=a.iceA;q.mats.forEach(m=>m.m.emissive.setRGB(.1*a.iceA,.18*a.iceA,.26*a.iceA))}
  if(a.water){q.bub.forEach((m,n)=>{const an=fr*.05+n*1.05,up2=((fr*.03+n*.9)%5);m.position.set(Math.sin(an)*1.35,.3+up2,Math.cos(an)*1.35)});
   if(GQ!='low'&&!a.cl&&fr%6==0&&q.lastW!=fr){q.lastW=fr;pt(a.x+(rnd()-.5)*1.6,a.y+1+rnd()*3,a.z+(rnd()-.5)*1.6,1,rnd()<.5?'#5fc8ff':'#d4f4ff',.05,.08,22,.7)}}}
 {const hi=GQ!='low',solid=hi&&!a.cl;q.ink.forEach(m=>{m.visible=solid;m.material=a.water?WINK:INK});q.fine.forEach(m=>m.visible=hi);q.sh.material.opacity=GQ=='high'?.38:.55}
 if(q.cape){const base=a.fly?1.1:a.y>0?.75:a.mv>.05||a.dsh>0?.6:.1;q.cape.forEach((j,k)=>{const to=(k?base*.18:base)+Math.sin(fr*(a.mv>.05?.3:.08)-k*1.1)*(a.mv>.05?.12:.04)-(k?0:q.body.rotation.x*.8);j.rotation.x+=(Math.max(k?-.2:.04,to)-j.rotation.x)*.18})}
 if(q.glow){const pw=a.beast?4:a.act=='tf'?1+3*tfC(a.t/44,0,1):a.lst,pl=1+.16*Math.sin(fr*.18)+(a.act=='x'?.5:0),on=q.sword.visible=a.act!='z';
  q.glow.forEach(w=>{w.m.material.opacity=Math.min(.6,w.op*pl*(1+pw*.35));w.m.scale.x=w.m.scale.z=1+pw*.12});q.halo.scale.set(3+pw*.4,7.5+pw*.5,1);q.halo.material.opacity=Math.min(.8,(.3+pw*.1)*pl);
  q.sl.intensity=on&&GQ!='low'?(.7+pw*.25)*pl:0;
  if(on&&GQ!='low'&&!a.clone&&fr%(14-pw*2)==0&&q.lastE!=fr){q.lastE=fr;const v=new T.Vector3(0,-1-rnd()*4,0);q.sword.localToWorld(v);pt(v.x,v.y,v.z,1,rnd()<.5?'#ff7a1a':'#ffd23c',.06,.14,18,.55)}}
 if(q.tfx)tfxUp(a,q);
 if(q.bst){const el0=a.beast?900-a.beastT:-1,bo=!!a.beast&&el0>62;if(q.tf)tfUp(a,q,el0);
  /* 1) magma rises from the ground and spirals in onto the body */
  const gu=a.beast?clamp(el0/55,0,1):1,gon=a.beast&&el0<60;q.magB.forEach((b2,n)=>{b2.m.visible=gon;if(!gon)return;const u=gu*gu,an=b2.a0+u*5,rr=b2.r*(1-u)+.7;b2.m.position.set(Math.sin(an)*rr,b2.h*u+(1-u)*.2+Math.sin(fr*.3+n)*.15*(1-u),Math.cos(an)*rr);b2.m.scale.setScalar(1.2-u*.6)});
  if(gon&&GQ!='low'&&fr%2==0)pt(a.x+(rnd()-.5)*5*(1-gu),a.y+.3,a.z+(rnd()-.5)*5*(1-gu),2,rnd()<.5?'#ff4a10':'#ffd23c',.1,.25,20,.8);
  q.dcore.visible=bo;q.dcore.material.opacity=.5+.2*Math.sin(fr*.2);
if(bo){const air=a.fly||a.y>0||a.dsh>0,burst=el0<152;
    if(GQ!='low'&&(air||burst)&&fr%7==0&&q.lastW!=fr){q.lastW=fr;pt(a.x+(rnd()-.5)*6,a.y+3.5+rnd()*2,a.z+(rnd()-.5)*6,1,rnd()<.5?'#ff7a1a':'#ffd23c',.2,.2,18,.8)}}}
 if(B){if(a.beast){const el=900-a.beastT,cv=el<30?0:el<60?(el-30)/30:el<125?1-(el-60)/65:a.beastT<30?(30-a.beastT)/30*.6:0;q.lvm.forEach((arr,k)=>arr.forEach(m=>{m.visible=cv>.02;m.material.opacity=.8*cv*(.85+.15*Math.sin(fr*.3+k))}))}
  else{const ls=a.lst;q.lvm.forEach((arr,k)=>arr.forEach(m=>{m.visible=ls>k;m.material.opacity=.4+.15*Math.sin(fr*.2+k)}))}
  if(q.pony){const base=a.fly?1.1:a.y>0?.7:a.mv>.05||a.dsh>0?.45:.08;q.pony.forEach((j,n)=>{const to=(n?base*.15:base)+Math.sin(fr*.09-n*1.2)*.06-(n?0:q.body.rotation.x*.8);j.rotation.x+=(Math.max(n?-.2:.05,to)-j.rotation.x)*.2;j.rotation.z=Math.sin(fr*.07-n)*.05})}}
 {const cz=B&&a.act=='z'&&a.t<D(a).h;q.orb.visible=cz;if(cz){const os=a.orbS||.5,f=Math.sin(a.yaw),f2=Math.cos(a.yaw),bs=a.beast;q.orb.scale.setScalar(os);q.orb.position.set(bs?a.x:a.x+f*(3+os*.4)*a.sz,a.y+(bs?6+os*.7:3.4)*a.sz,bs?a.z:a.z+f2*(3+os*.4)*a.sz)}}
 q.ball.visible=a.ball>0;q.ball.position.set(a.x,a.y+(a.fly?2.5:2.8)*a.sz,a.z);q.ball.scale.setScalar(a.sz);
 if(q.sp){const dn=dom.on&&dom.t>40;a.em+=((dn?1:0)-a.em)*.12;a.ep+=clamp((dn?1:0)-a.ep,-.035,.035);
  const cs=Math.cos(a.yaw),sn=Math.sin(a.yaw),W=(lx,ly,lz)=>[a.x+(lx*cs+lz*sn)*a.sz,a.y+ly*a.sz,a.z+(-lx*sn+lz*cs)*a.sz],bob=Math.sin(fr*.12)*.3,fv=-Math.sin(camA),fw2=-Math.cos(camA),rx=Math.cos(camA),rz=-Math.sin(camA),e2=a.ep*a.ep*(3-2*a.ep);
  const hc=W(-1.7,4.7+bob,-.9);q.cat.position.set(hc[0],hc[1],hc[2]);q.flk.forEach((m,n)=>{const an=fr*.09+n*.785;m.position.set(Math.sin(an)*.95,.2+Math.sin(an*1.6+n)*.6,Math.cos(an)*.95)});q.cat.scale.setScalar(Math.max(.01,1-a.em*2)*a.sz*.9*(1+.05*Math.sin(fr*.17)));
  {const sw=!!a.water;q.spForm[0].visible=!sw;q.spForm[1].visible=sw;q.cat.rotation.set(.12,a.yaw+Math.sin(fr*.04)*.25,Math.sin(fr*.05)*.06);q.spTail.forEach(t=>t.rotation.y=Math.sin(fr*.09)*.45);q.spFl.forEach((f,n)=>f.scale.set(1,1+.1*Math.sin(fr*.28+n*2.4)*(sw?1.5:.5),1))}
  q.cat.visible=a.em<.5&&a.iceA<.5;q.cw.forEach((w,k2)=>w.rotation.z=(k2?1:-1)*Math.sin(fr*.5)*.7);
  q.se.forEach((e,k2)=>{const sd=k2?1:-1,h=W(0,5.7+bob*.5,-1.9);h[0]+=sd*1.5*rx;h[2]+=sd*1.5*rz;const tx=cam.position.x+fv*130+sd*16*rx,ty=cam.position.y+32,tz=cam.position.z+fw2*130+sd*16*rz;e.position.set(h[0]+(tx-h[0])*e2,h[1]+(ty-h[1])*e2,h[2]+(tz-h[2])*e2);e.scale.setScalar(Math.max(.01,a.em*2-1)*(1+e2*9)*(1+.1*Math.sin(fr*.2))*(a.sz>1?a.sz:1));e.visible=a.em>.5&&!(e2>.97&&skyOp>.3);e.lookAt(cam.position)})}
}
/* ---------- input ---------- */
const K={mx:0,my:0},zl=document.getElementById('zl'),st=document.getElementById('st'),kb=document.getElementById('kb');let sid=null,ox=0,oy=0;
zl.addEventListener('pointerdown',e=>{e.preventDefault();sid=e.pointerId;ox=e.clientX;oy=e.clientY;st.style.display='block';st.style.left=ox+'px';st.style.top=oy+'px'});
addEventListener('pointermove',e=>{if(e.pointerId!=sid)return;let dx=e.clientX-ox,dy=e.clientY-oy;const l=Math.hypot(dx,dy),m=50;if(l>m){dx*=m/l;dy*=m/l}K.mx=dx/m;K.my=dy/m;kb.style.transform='translate('+dx+'px,'+dy+'px)'});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(e.pointerId!=sid)return;sid=null;K.mx=K.my=0;st.style.display='none';kb.style.transform=''}));
[['bj','jump'],['bp','punch'],['bx','x'],['by','y'],['bz','z'],['bc','c'],['bd','d'],['bh','h']].forEach(([id,k])=>document.getElementById(id).addEventListener('pointerdown',e=>{e.preventDefault();K[k]=1}));
const bpb=document.getElementById('bp');bpb.addEventListener('pointerdown',()=>K.ph=1);['pointerup','pointercancel','pointerleave'].forEach(n=>bpb.addEventListener(n,()=>K.ph=0));
const bjb=document.getElementById('bj');bjb.addEventListener('pointerdown',()=>K.jh=1);['pointerup','pointercancel','pointerleave'].forEach(n=>bjb.addEventListener(n,()=>K.jh=0));

const bgb=document.getElementById('bg');bgb.addEventListener('pointerdown',e=>{e.preventDefault();K.guard=1});['pointerup','pointercancel','pointerleave'].forEach(n=>bgb.addEventListener(n,()=>K.guard=0));
const KD={},KM={h:'h',' ':'jump',j:'punch',u:'x',i:'y',o:'z',p:'d',k:'v',l:'c'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();KD[k]=1;if(KM[k])K[KM[k]]=1});addEventListener('keyup',e=>KD[e.key.toLowerCase()]=0);
const msg=document.getElementById('msg'),fl=document.getElementById('fl'),sel=document.getElementById('sel'),bd=document.getElementById('bd');
document.addEventListener('pointerdown',()=>{if(over>70&&!net){TR=0;$('tx').style.display='none';netEnd();clear();sel.style.display='flex';msg.innerHTML=''}});
const AB={
B:[['👊','Sword Slash','كومبو سيّاف من أربع ضربات (اضغط بالتتابع): قطع مائل من الأعلى، ثم قطع صاعد معاكس، ثم دوران كامل بالسيف، ثم قفزة وشقّ من الأعلى يشق الأرض ويطيّر الخصم. وفي وضع التحول تصير الرابعة نصل لهب عملاقاً يطلق قطعاً بركانياً طائراً.'],
['X','LAVA SWORD','شحن السيف بالحمم (وليس هجوماً). كل ضغطة تنقل الحمم إلى جزء من جسمه بالترتيب: القدمان ← الذراعان ← الجسم ← الرأس. عند اكتمال الأجزاء الأربعة يصبح زر التحول جاهزاً.'],
['Y','Magma Rush','يسحب سيفه إلى خاصرته ثم يندفع طاعناً للأمام برمح من الحمم، فيغرز الخصم على النصل ويدفعه معه، ثم يفجّره داخل كرة بركانية ويقذفه بعيداً. إذا دافع الخصم ارتدّ للخلف فقط.'],
['Z','Volcano Beam','يطلق فوراً (بدون وقت شحن) شعاعاً أحمر بركانياً بمدى الملعب كله يحرق كل ما أمامه. في هيئة الوحش: مرة واحدة فقط (إذا قوطع أثناء الشحن لا تُحتسب)، يجمع الشعاع بيديه فوق رأسه ويضرب الملعب بأكمله بالنار (مع وقت شحن في هيئة الوحش).'],
['☄️','Comet Barrage','(زر ☄️ أو حرف L في الهيئة العادية) يرفع عبد الله يده ويطلق سبع كرات نارية بشكل المذنّبات بذيول طويلة، تنفتح من يده كالمروحة ثم تنحني نحو الخصم وتنفجر عليه. في هيئة الوحش يتحول الزر إلى مهارة التنين الأسود.'],['🐉','Red Dragon','(زر 🐉 أو حرف L في هيئة الوحش) يصعد عبد الله ويطفو في السماء وتحيط به هالة سوداء، ثم يتحول إلى مذنّب ناري عملاق يسقط من السماء بزاوية على الخصم. عند ارتطامه بالأرض ينفجر انفجاراً واسع المساحة يضرر الخصم ويشعل فيه النار، ويترك أرضاً مشتعلة تحرق كل من يقف عليها. لا يتأثر عبد الله بالضرر أثناء المهارة.'],
['🛡','Sword Guard','عند الدفاع يرفع سيفه بالعرض أمام جسمه ويسند النصل بيده الأخرى، وكل ضربة يصدّها تطلق شرراً وتدفع ذراعيه للخلف.'],
['👹','Volcanic Beast','يعمل بعد شحن الحمم في الأجزاء الأربعة: تنفجر الحمم حوله ويزداد هجومه ودفاعه لمدة 15 ثانية تقريباً.'],
['💨','Dash','اندفاع سريع في اتجاه الحركة (أو نحو الخصم إن لم تتحرك). كل 3 ثوانٍ.'],['🛡','Guard','درع يمتص الضرر لكنه ينكسر إذا فرغ شريطه الأزرق.'],['⤒','Double Jump','قفزة مزدوجة.']],
T:[['👊','Frost Spear Combo','أربع ضربات بأسلوب الرمح: طعنة اندفاع طويلة، ثم طعنة ملتوية من الخصر، ثم قطع صاعد منخفض، ثم دوران وطعنة اندفاع. اضغط مطولاً على الضرب لشحن رمي الرمح ثم أفلت: يرمي الرمح فيجمّد منطقة الإصابة ويغرس في الأرض، واضغط الضرب مرة أخرى ليعود إلى يده (لا ضرب بدون الرمح).'],
['⏩','Frost Cross','ينفجر الجليد من تحته في أربعة اتجاهات ثابتة على شكل أذرع من البلورات فوق نقش ندفة ثلج، ويدفع الخصم بعيداً إذا أصابه. اضغط مرة أخرى وهي قائمة: تمد الأذرع الأربعة الجليد إلى بعضها فتتشكل دائرة من البلورات تحميه؛ لا يستطيع الخصم دخولها وكل الضربات الموجهة لتودو داخلها تصيب الجليد حتى يحطمه الخصم بالضربات (أو تذوب بعد 15 ثانية). التحميل 4 ثوانٍ.'],
['❄','Glacier Wave','تخرج من تودو موجة من بلورات الجليد تزحف على الأرض نحو الخصم وتلاحقه، وإذا لمسته جمّدته. إن لم تلمسه تتحول نقطة نهايتها إلى بقعة جليدية لعدة ثوانٍ، وإذا اقترب منها الخصم يزحف الجليد على جسمه حتى يتجمد؛ وإن لم يتجمد تذوب البقعة وتصبح بركة ماء تبقى في الملعب طوال المباراة. التحميل 5 ثوانٍ.'],
['❄','Frost Awakening','تحول تلقائي (بدون زر): عندما ينزل دم تودو إلى 50% أو أقل يتحول فوراً ويستمر في هذه الهيئة حتى موته: كل ضربة تصيب الخصم تجعله أبطأ.'],
['👁','Heart Of Frost','مرتان فقط في المباراة (يظهر العدد على الزر، و15 ثانية على الأقل بين كل مرة): تعتم السماء كليل أزرق قاتم وتظهر فيها عينان كرويتان بلا جسد تنظران إلى الخصم، سوادهما عميق كالفضاء وبياضهما هادئ يتحرك ببطء، وينتشر الصقيع من تودو على الملعب كله كزجاج متشظٍّ وتتساقط رقاقات ثلج صغيرة فيصبح الخصم أبطأ بـ 8 مرات في الحركة والهجوم (دون أي انزلاق)، وتقفلان على الخصم وتجمّدانه مرتين. عند انتهائه (8 ثوانٍ) تعود العينان قطاً عائماً.'],

['💨','Dash','اندفاع سريع في اتجاه الحركة (أو نحو الخصم إن لم تتحرك). كل 3 ثوانٍ.'],['🛡','Guard','يدوّر رمحه الجليدي أمامه بسرعة فيصدّ الضرر، وفي طور الماء يصبح درعاً مائياً تدور حوله الأمواج. ينكسر إذا فرغ شريطه الأزرق.'],['⤒','Jump','قفزة.']]};
const card=(id,l,c)=>document.getElementById(id).innerHTML=l.map(([k,n,d])=>`<div><b style="background:${c}">${k}</b><span><u>${n}</u><br>${d}</span></div>`).join('');
card('abB',AB.B,'#c0392b');card('abT',AB.T,'#2a6fa8');
card('abA',[['👊','Nature Whip','كومبو من 4 ضربات بالكرمة؛ الثالثة تسحب الخصم والرابعة تقذفه. أثناء التحول: كرمتان شوكيتان متوهجتان بنمط جديد: ضربة متقاطعة، ثم دوامة حولها، ثم جذب الخصم، ثم الإمساك به وتدويره ورميه مسافة قصيرة.'],
['X','Binding Vines','كرمة تتحرك تحت الأرض كالموجة وتقيّد الخصم. المرة الرابعة تُخرج 3 كروم بمجال أكبر بـ30%. كل 4 ثوانٍ. أثناء التحول تصبح Thorn Lash: كروم شوكية تمسك بالخصم وتلتف حوله ثم تقذفه إلى طرف الملعب. كل 10 ثوانٍ.'],
['Y','Thorn Plant','يستدعي نبتة يتتبع رأسها الخصم وتقذف 7 أشواك. أثناء Woods Fury تتطور إلى Thorn Cannon: زهرة عملاقة تنمو من الأرض وتطلق شعاعا أخضر. كل 10 ثوانٍ.'],
['Z','Falcon Traps','الصقر يرمي 4 فخاخ تراها أنت فقط وتنفجر بالنباتات عند لمسها بضرر متوسط. كل 20 ثانية. أثناء التحول يصبح الصقر عملاقا: سبع مناطق أقفاص لا يراها الخصم، ثم يقف عند طرف الملعب ويرفرف فتسحب الرياح الخصم تدريجيا نحوه عبر الأقفاص.'],
['🌰','Falcon Seeds','4 بذور كل 10 ثوانٍ: كل رابع بذرة تجمعها تعيد 25% من الدم، والخصم إذا داس عليها لا يتضرر ولا يتأثر.'],
['🌳','Woods Fury','تحول لمدة 15 ثانية: كروم تجتاح الملعب وتثبّت من تلمسه، سرعة +10%، استعادة 10% من الدم، ودرع كرمي عند الدفاع. بعد استخدامه تجمع 4 بذور لتستعمله مجدداً.'],['💨','Dash','اندفاع سريع في اتجاه الحركة. كل 3 ثوانٍ.'],['🛡','Vine Guard','درع عشبي من الكروم والأوراق المتشابكة يلتف حوله ويمتص الضرر، وينكسر إذا فرغ شريطه الأزرق.'],['⤒','Jump','قفزة.']],'#3d6b2a');
