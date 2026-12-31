/* ---------- Ayano: Soul Protector (halo swordsman: galaxy blade, armor, soft aura) ---------- */
{const hc=document.getElementById('cH').closest('.card'),nc=document.createElement('div');nc.className='card';nc.innerHTML="<button id='cY' style='background:#5b6fb0'>Ayano<small>Soul Protector</small></button><div class='ab' id='abY'></div>";hc.after(nc);
card('abY',[['👊','Flowing Blade','كومبو سيف خفيف وسلس من 4 ضربات سريعة متصلة: قطع قطري، قطع معاكس، دورة رشيقة بالسيف تضرب من كل الجهات، ثم شقلبة خلفية رشيقة بالهواء تنتهي بتلويحة بالسيف تطلق موجة تدفع الخصم للأمام بدون ضرر. ينزلق نحو الخصم أثناء الضرب.'],
['💨','Dash','اندفاع سريع في اتجاه الحركة.'],['🛡','Halo Guard','درع هالة فضي يمتص الضرر.'],['⤒','Jump','قفزة.']],'#5b6fb0');
document.getElementById('cY').onclick=()=>start('Ayano')}
A.ay1={d:12,h:4};A.ay2={d:12,h:4};A.ay3={d:18,h:7};A.ay4={d:34,h:24};['t','b'].forEach(p=>[1,2,3,4].forEach(n=>PZ[p+'ay'+n]=PZ.punch));
const rigY=rig;rig=function(ch){const o=rigY(ch);if(ch!='Ayano')return o;
 if(o.staff){o.aR.remove(o.staff);o.staff=null}if(o.ish){scene.remove(o.ish);o.ish=null}if(o.gsp){scene.remove(o.gsp);o.gsp=null}if(o.wsh){scene.remove(o.wsh);o.wsh=null}
 const keep=new Set();[o.shield,o.ice].forEach(g2=>g2&&g2.traverse(m=>keep.add(m)));o.root.traverse(m=>{if(!keep.has(m))m.layers.disable(0)});if(o.sp)o.sp.traverse(m=>m.layers.disable(0));
 const ad=(w,h,d,c,x,y,z,par,rz)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(rz)m.rotation.z=rz;m.castShadow=true;(par||o.body).add(m);return m};
 const pv=(x,y,z,par)=>{const g=new T.Group();g.position.set(x,y,z);(par||o.body).add(g);return g};
 const sk='#f3d0b4',ar='#c9cfdc',a2='#9aa3b8',dk='#15161f',hr='#8e4540',wh='#f4f6fb',au='#d9b24a';
 ad(1.5,1.8,.8,dk,0,2.55,0);ad(1.62,1.3,.92,ar,0,2.8,0);ad(1.64,.34,.94,a2,0,2.0,0);ad(1.72,.14,.98,au,0,1.8,0);ad(1.05,.5,1,ar,0,3.5,0);ad(.5,.3,.06,a2,0,2.55,.48);
 const m1=new T.Mesh(new T.TorusGeometry(.26,.05,6,16,4.6),new T.MeshLambertMaterial({color:'#e6eaf2'}));m1.position.set(0,3.2,.52);o.body.add(m1);
 const cu=pv(0,3.35,-.46),cl=pv(0,-2.5,0,cu);ad(1.9,2.5,.12,wh,0,-1.25,0,cu);ad(2.1,1.5,.12,wh,0,-.75,0,cl);o.ayc={cu,cl};
 ad(1,1.1,1,sk,0,4,0);ad(.1,.16,.06,'#e4b48a',0,3.88,.53);ad(.26,.05,.03,'#8a4a40',.06,3.68,.51);
 [-.23,.23].forEach(x=>{ad(.25,.15,.04,'#fff',x,4.02,.51);ad(.14,.15,.04,'#e0a53a',x,4.02,.535);ad(.05,.1,.03,'#2a1608',x,4.02,.56);ad(.34,.07,.05,'#3a1a18',x,4.2,.52,0,x>0?.12:-.12)});
 ad(1.2,.4,1.2,hr,0,4.62,-.05);ad(1.2,.95,.4,hr,0,4.1,-.55);[-.58,.58].forEach(x=>ad(.16,.85,.9,hr,x,4.05,-.05));
 [-.4,0,.4].forEach((x,k)=>ad(.32,.6,.12,hr,x,4.4,.57,0,(k-1)*.3));[-.5,-.17,.17,.5].forEach(x=>ad(.3,.55,.3,hr,x,5.0,-.1,0,x*.5));
 [o.aL,o.aR].forEach(q=>{ad(.82,.4,.86,ar,0,-.02,0,q);ad(.5,.9,.5,dk,0,-.5,0,q);ad(.56,.75,.56,a2,0,-1.3,0,q);ad(.46,.45,.46,'#2a2a34',0,-1.8,0,q)});
 [o.lL,o.lR].forEach(q=>{ad(.7,1,.7,dk,0,-.5,0,q);ad(.78,.9,.8,a2,0,-1.4,.02,q);ad(.8,.25,1.05,'#0c0c12',0,-1.85,.12,q)});
 const SG=pv(0,-1.85,0,o.aR);o.ays=SG;
 const tx=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#0b1030');gr.addColorStop(.5,'#101a45');gr.addColorStop(1,'#080b22');x.fillStyle=gr;x.fillRect(0,0,128,128);for(let k=0;k<26;k++){x.fillStyle=['#ffffff','#ffd66b','#ff9ac8','#9fc4ff'][k%4];x.globalAlpha=.4+rnd()*.5;x.fillRect(rnd()*128|0,rnd()*128|0,1,1)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.45,.3);return t})();
 const PT=[[395,0],[408,150],[440,300],[465,450],[482,600],[478,700],[505,790],[522,840],[487,815],[468,858],[560,866],[602,866],[480,895],[420,908],[392,935],[386,1000],[380,1200],[372,1262],[356,1266],[336,1200],[334,1000],[322,950],[300,925],[250,912],[130,942],[236,899],[221,889],[262,812],[298,776],[300,700],[318,560],[336,420],[356,260],[372,120],[385,0]];
 const sh=new T.Shape();PT.forEach(([px,y],k)=>{const x=(px-360)*.005,z=(900-y)*.005+.95;k?sh.lineTo(x,z):sh.moveTo(x,z)});
 const bg=new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});bg.translate(0,0,-.05);bg.rotateX(Math.PI/2);
 const bl=new T.Mesh(bg,new T.MeshBasicMaterial({map:tx,side:2}));SG.add(bl);
 const gs=pts=>{const s=new T.Shape();pts.forEach(([x,z],k)=>k?s.lineTo(x,z):s.moveTo(x,z));const g2=new T.ShapeGeometry(s);g2.rotateX(Math.PI/2);return g2};
 [[[[0,2.9],[.07,2.2],[.1,1],[.07,-.3],[0,-.6],[-.07,-.3],[-.1,1],[-.07,2.2]],'#ffd66b'],[[[-.014,5.2],[.014,5.2],[.014,2.9],[-.014,2.9]],'#e8d9a0'],[[[-.32,1.0],[.32,1.0],[.32,.92],[-.32,.92]],'#ffd66b']].forEach(([pts,c])=>{const g2=gs(pts);[1,-1].forEach(v=>{const m=new T.Mesh(g2,new T.MeshBasicMaterial({color:c,side:2}));m.position.y=v*.056;SG.add(m)})});
 const yg=[[[-.14,2.95],[.14,2.95],[.14,-.65],[-.14,-.65]],[[-.4,1.06],[.4,1.06],[.4,.86],[-.4,.86]]].map(pts=>{const g3=gs(pts);const m=new T.Mesh(g3,new T.MeshBasicMaterial({color:'#ffd66b',transparent:true,opacity:.5,blending:T.AdditiveBlending,side:2,depthWrite:false}));SG.add(m);return m});
 const ys=[[0,.96,1.1,2.4],[0,.96,1.9,2.2],[0,.96,2.7,1.6]].map(([x,y,z,w])=>{const m=glowS('#ffd66b',.55,w,w);m.position.set(x,y,z);SG.add(m);return m});o.ayYg={m:yg,s:ys};
 const core=glowS('#ffffff',.95,1.5,1.5);core.position.z=.95;SG.add(core);o.ayk=core;
 const tp=new T.Object3D();tp.position.z=5.45;SG.add(tp);o.ayt=tp;
 const al=glowS('#cfe0ff',.3,7.5,10.5);al.position.set(0,2.7,0);o.body.add(al);o.ayA=al;
 const P=new T.Group();o.body.add(P);o.ayP=P;for(let k=0;k<12;k++){const m=new T.Mesh(new T.OctahedronGeometry(.09,0),new T.MeshBasicMaterial({color:k%2?'#ffd66b':'#dfeaff'}));m.userData={an:k/12*6.28,h:rnd()*4.8,r:1.5+rnd()*.5,sp:.015+rnd()*.02};P.add(m)}
 const arcG=(()=>{const N=18,P=[],I=[];for(let i=0;i<=N;i++){const u=i/N,t=1.2-u*1.7,w=Math.sin(Math.PI*u)*.55+.02,c=Math.cos(t),sn=Math.sin(t);P.push(0,(3.4-w)*sn,(3.4-w)*c,0,(3.4+w)*sn,(3.4+w)*c);if(i<N){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(P,3));g2.setIndex(I);return g2})();
 const fxm=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:T.AdditiveBlending,side:2,depthWrite:false});
 const lnG=new T.BufferGeometry();lnG.setAttribute('position',new T.Float32BufferAttribute([0,0,.5,0,.35,2.5,0,0,9,0,-.35,2.5],3));lnG.setIndex([0,1,3,1,2,3]);
 const ac1=new T.Mesh(arcG,fxm('#8fc4ff'));ac1.position.set(0,2.9,.4);ac1.visible=false;o.body.add(ac1);o.ayArc=ac1;
 const ln1=new T.Mesh(lnG,fxm('#ffffff'));ln1.position.set(0,2.8,.6);ln1.visible=false;o.body.add(ln1);o.ayLn=ln1;
 const sp1=new T.Mesh(new T.RingGeometry(2.2,4.2,40,1,0,5),fxm('#dfeaff'));sp1.rotation.x=-Math.PI/2;sp1.position.y=2.7;sp1.visible=false;o.body.add(sp1);o.ayHr=sp1;
 o.root.rotation.order='YXZ';
 {const NT=36,tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(new Float32Array(NT*6),3));tg.setAttribute('color',new T.BufferAttribute(new Float32Array(NT*6),3));const ti=[];for(let i=0;i<NT-1;i++){const k=i*2;ti.push(k,k+1,k+2,k+1,k+3,k+2)}tg.setIndex(ti);
 const tm=new T.Mesh(tg,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,side:2,depthWrite:false}));tm.frustumCulled=false;tm.visible=false;scene.add(tm);o.ayTr={m:tm,S:[],pp:null,pq:null,NT}}
 const pwg=new T.RingGeometry(1.5,2.5,36,1,-1.15,2.3);pwg.rotateZ(-Math.PI/2);pwg.rotateX(-Math.PI/2);
 const pwg2=new T.RingGeometry(1,1.5,36,1,-1,2);pwg2.rotateZ(-Math.PI/2);pwg2.rotateX(-Math.PI/2);
 const pw1=new T.Mesh(pwg,fxm('#ffffff')),pw2=new T.Mesh(pwg2,fxm('#ffffff'));pw1.visible=pw2.visible=false;scene.add(pw1);scene.add(pw2);o.ayPw=[pw1,pw2];
 o.shield.material.color.set('#cfd8ff');
 return o};
const poseY=pose;pose=function(a){poseY(a);if(a.ch!='Ayano')return;const q=a.r,sw=q.ays;if(!sw)return;
 if(a===(me?s:g))['bx','by','bz'].forEach(n=>{const m=document.getElementById(n);m.style.display='none';m.dataset.ayh=1});
 q.shield.visible=false;let aR=-.6,sx=-1,sy=0,tw=0,spin=null,gd=!!a.gdOn&&!a.fly&&!a.frz&&a.stun<=0,busy=!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn&&a.act,d=busy?D(a):null;
 if(busy){const w=a.t<d.h;if(a.act=='ay1'){aR=w?-2.3:-.6;sx=w?-.2:.5;sy=w?.7:-.8;tw=w?.5:-.5}else if(a.act=='ay2'){aR=w?-.5:-2.1;sx=w?.4:-.2;sy=w?-.9:.8;tw=w?-.5:.5}else if(a.act=='x'){aR=w?-2.8:-1.5;sx=w?.2:-.1;tw=w?.6:-.6}else if(a.act=='y'){aR=-1.55;sx=0;tw=w?-.8:1}else if(a.act=='z'){aR=-2.8;sx=-.2}else if(a.act=='ay3'){aR=-1.2;sx=1.2;spin=(a.t/d.d*6.283)%6.283}else if(a.act=='ay4'){if(w){aR=-2.8;sx=-.2;sy=.8;tw=-.4}else if(a.t<d.h+8){aR=-1.45;sx=.3;sy=-1.1;tw=.7}else{aR=-.9;sx=.1;sy=-.3;tw=.2}}q.body.rotation.y+=(tw-q.body.rotation.y)*.5;if(spin!==null)q.body.rotation.y=spin}
 if(gd){aR=-1.25;sx=-.45;q.aL.rotation.x=-1.3}
 if(!a.fly&&!a.frz&&a.stun<=0){const rt=busy?.65:.5;q.aR.rotation.x+=(aR-q.aR.rotation.x)*rt;sw.rotation.x+=(sx-sw.rotation.x)*rt;sw.rotation.y+=((gd?-1.35:sy)-sw.rotation.y)*rt}
 if(busy&&a.act=='ay4'){const u=Math.min(1,Math.max(0,(a.t-1)/21)),e=u*u*(3-2*u),sm2=(o,v)=>o+(v-o)*.5;q.root.rotation.order='YXZ';q.root.rotation.x=-6.2832*e;q.root.position.y=a.y+2.5*a.sz;q.body.position.y=-2.5;if(a.t<23){q.lL.rotation.x=sm2(q.lL.rotation.x,-1.1);q.lR.rotation.x=sm2(q.lR.rotation.x,-.8);q.aL.rotation.x=sm2(q.aL.rotation.x,-1.3)}}
 if(a.ayF>0){a.ayF--;const v=new T.Vector3();q.ayt.getWorldPosition(v);const w=new T.Vector3();q.ays.getWorldPosition(w);v.lerp(w,.5);pt(v.x,v.y,v.z,3,fr%2?'#ffd66b':'#ffffff',.25,.2,14,.8)}
 {const r=a.ayAr,A1=q.ayArc,L1=q.ayLn,H1=q.ayHr;A1.visible=L1.visible=H1.visible=false;if(r){r.t++;if(r.t>10)a.ayAr=null;else{const f=1-r.t/10;if(r.k==4){H1.material.color.set(r.c||'#ffffff');H1.visible=true;H1.material.opacity=.9*f;H1.scale.setScalar(1+r.t*.05);H1.rotation.z-=.5}else if(r.k==2||r.k==3){L1.visible=true;L1.material.opacity=.95*f;L1.scale.set(1,1,1+r.t*.05);L1.material.color.set(r.k==3?'#ffd66b':'#ffffff')}else{const big=r.k==5;A1.visible=true;A1.material.opacity=.95*f;A1.scale.set(big?1.3:1,r.k?-1:1,(big?1.35:1)+r.t*.03);A1.rotation.z=big?.15:r.k?.35:-.35;A1.material.color.set(r.k?'#ffd66b':'#8fc4ff')}}}}
 if(busy&&a.act=='ay4'&&a.t>1&&a.t<23){const A1=q.ayArc;A1.visible=true;A1.material.opacity=.5;A1.material.color.set('#ffffff');A1.scale.set(1.15,-1,1.1);A1.rotation.z=.1;if(a.t%2==0)pt(a.x,a.y+2.6,a.z,2,'#ffffff',.2,.1,14,.7)}
 {const pw=a.ayPW,P2=q.ayPw;P2[0].visible=P2[1].visible=false;if(pw){pw.t++;if(pw.t>18)a.ayPW=null;else{const f=1-pw.t/18,m=pw.t*.75,x=pw.x+Math.sin(pw.yaw)*m,z=pw.z+Math.cos(pw.yaw)*m,sc=1+pw.t*.22;P2.forEach((mm,k)=>{mm.visible=true;mm.position.set(x-Math.sin(pw.yaw)*k*.9,1.6,z-Math.cos(pw.yaw)*k*.9);mm.rotation.y=pw.yaw;mm.scale.set(sc,1,sc);mm.material.opacity=(k?.75:.9)*f});if(pw.t%2==0)pt(x+(rnd()-.5)*4,.8+rnd()*2.6,z+(rnd()-.5)*4,2,'#ffffff',.15,.15,14,.7)}}}
 const cv=q.ayc;cv.cu.rotation.x=.12+Math.min(.5,(a.mv||0)*.35)+.05*Math.sin(fr*.08);cv.cl.rotation.x=.08+.1*Math.sin(fr*.08+1)+(busy?.3:0);
 const on=a.ayS>0,k=1+(on?.5:0)+(busy?.25:0)+.08*Math.sin(fr*.06);q.ayA.scale.set(7.5*k,10.5*k,1);q.ayA.material.opacity=.22+.08*Math.sin(fr*.05)+(on?.25:0)+(busy?.12:0);q.ayA.material.color.set(on?'#ffe39a':'#cfe0ff');
 {const Y=q.ayYg,pl=.5+.2*Math.sin(fr*.15)+(busy?.3:0)+(on?.15:0);Y.m.forEach(m=>{m.material.opacity=Math.min(1,pl)});Y.s.forEach((m,k)=>{m.material.opacity=Math.min(1,pl*.9);const z=1+.15*Math.sin(fr*.15+k);m.scale.set(m.userData.w=m.userData.w||m.scale.x,m.userData.w,1);m.scale.multiplyScalar(z)})}
 q.ayk.scale.setScalar(1.5*(1+(busy?.8:0)+(a.ayF>0?2.2:0)+.15*Math.sin(fr*.2)));
 q.ayP.children.forEach(m=>{const u=m.userData;u.an+=u.sp*(on?2.5:1);m.position.set(Math.cos(u.an)*u.r,1+(u.h+fr*.012)%4.8,Math.sin(u.an)*u.r)});
 if(busy&&d&&(/^ay[1-4]$/.test(a.act)||a.act=='x'||a.act=='y')&&a.t>=d.h-2&&a.t<=d.h+6){const v=new T.Vector3();q.ayt.getWorldPosition(v);pt(v.x,v.y,v.z,2,a.act=='ay4'?'#ffffff':'#ffd66b',.05,.1,16,.6)}
 {const Tr=q.ayTr,em=!!(busy&&d&&(a.act=='ay1'&&a.t<=10||a.act=='ay2'&&a.t<=10||a.act=='ay3'&&a.t<=17||a.act=='ay4'&&a.t>=2&&a.t<=33));
  sw.updateWorldMatrix(true,false);const cp=new T.Vector3(),cq=new T.Quaternion(),sc=new T.Vector3();sw.matrixWorld.decompose(cp,cq,sc);
  if(Tr.pp&&em){const col=a.act=='ay4'?[1,1,1]:[1,.84,.38];for(let k=1;k<=3;k++){const u=k/3,p=Tr.pp.clone().lerp(cp,u),qq=Tr.pq.clone().slerp(cq,u);Tr.S.push([p.clone().add(new T.Vector3(0,0,2.2*sc.x).applyQuaternion(qq)),p.clone().add(new T.Vector3(0,0,6.9*sc.x).applyQuaternion(qq)),col])}}
  Tr.pp=cp;Tr.pq=cq;if(Tr.S.length>Tr.NT)Tr.S.splice(0,Tr.S.length-Tr.NT);if(!em)Tr.S.splice(0,4);
  const n=Tr.S.length,g3=Tr.m.geometry,P3=g3.attributes.position.array,C3=g3.attributes.color.array;Tr.m.visible=n>=2;
  if(n>=2){const fd=Math.min(1,n/14);for(let i=0;i<n;i++){const [pi,po,col]=Tr.S[i],f=Math.pow((i+1)/n,1.4)*fd,o6=i*6;P3[o6]=pi.x;P3[o6+1]=pi.y;P3[o6+2]=pi.z;P3[o6+3]=po.x;P3[o6+4]=po.y;P3[o6+5]=po.z;for(let c=0;c<3;c++){C3[o6+c]=col[c]*f*.2;C3[o6+3+c]=col[c]*f}}
   g3.attributes.position.needsUpdate=g3.attributes.color.needsUpdate=true;g3.setDrawRange(0,(n-1)*6)}}};
const updY=upd;upd=function(a,b,i){if(a.ch!='Ayano')return updY(a,b,i);i=Object.assign({},i,{x:0,y:0,z:0,c:0});const was=a.act;updY(a,b,i);
 if(a.act=='punch'&&was!='punch'){a.ac=fr-(a.last||-99)<44?((a.ac||0)+1)%4:0;a.act='ay'+(a.ac+1);if(a.ac==3){a.vy=.42;a.jp=1;a.ayPW=null}}
 if(/^ay[1-4]$/.test(a.act)){a.last=fr;const dd=Math.hypot(b.x-a.x,b.z-a.z);if(a.act!='ay4'&&dd>3&&a.t<D(a).h+2){a.x+=Math.sin(a.yaw)*.4;a.z+=Math.cos(a.yaw)*.4;bnd(a)}}
 if(a.act=='ay4'&&a.t>0&&a.t<22){a.x-=Math.sin(a.yaw)*.2;a.z-=Math.cos(a.yaw)*.2;bnd(a)}
 if(a.pwB){const p=a.pwB;p.t++;if(b.fly||b.frz||p.t>22)a.pwB=null;else{b.x+=p.vx;b.z+=p.vz;p.vx*=.86;p.vz*=.86;bnd(b);if(p.t%3==0)dust(b.x,b.z,2)}}
 if(a.ayS>0){a.ayS--;if(fr%20==0&&a.hp<120)a.hp=Math.min(120,a.hp+1)}
 if(a.cw){const w=a.cw;w.t++;w.x+=w.dx*.95;w.z+=w.dz*.95;pt(w.x,1.6+rnd()*1.6,w.z,2,w.t%2?'#8fc4ff':'#ffd66b',.1,.1,14,.7);if(w.t%3==0)ring(w.x,2.4,w.z,'#cfe0ff');
  if(!w.h&&!b.fly&&Math.hypot(b.x-w.x,b.z-w.z)<2.8&&hurt(b,7)){w.h=1;launch(b,w.dx,w.dz,.3,.4);shake=.4;pt(b.x,b.y+2.5,b.z,14,'#ffd66b',.6,.4,22,1.1)}
  if(w.t>36||Math.hypot(w.x,w.z)>AR)a.cw=null}};
const fireY=fire0;fire0=function(a,b,n){if(a.ch!='Ayano')return fireY(a,b,n);
 const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,front=(dx*fX+dz*fZ)/d,ok=!b.fly&&Math.abs(a.y-b.y)<3.5;
 if(n=='ay1'||n=='ay2'){if(!ok||d>7||front<.35)return;if(hurt(b,3)){b.stun=Math.max(b.stun,8);pt(b.x,b.y+2.5,b.z,7,'#ffd66b',.5,.4,18,.9)}return}
 if(n=='ay3'){a.ayAr={t:0,k:4,c:'#ffd66b'};ring(a.x,a.y+2.5,a.z,'#ffd66b');ring(a.x,a.y+1.2,a.z,'#fff0a8');for(let k=0;k<10;k++){const an=k*.628;pt(a.x+Math.cos(an)*3.2,a.y+2.5,a.z+Math.sin(an)*3.2,1,k%2?'#fff0a8':'#ffd66b',.1,.1,16,.7)}
  if(ok&&d<8&&hurt(b,4)){b.stun=Math.max(b.stun,10);pt(b.x,b.y+2.5,b.z,10,'#ffd66b',.5,.4,20,1)}return}
 if(n=='ay4'){a.ayAr={t:0,k:4,c:'#ffffff'};a.ayPW={t:0,x:a.x+fX*2.5,z:a.z+fZ*2.5,yaw:a.yaw};ring(a.x+fX*3,1.2,a.z+fZ*3,'#ffffff');ring(a.x+fX*5,1.2,a.z+fZ*5,'#ffffff');shake=.3;
  const prot=b.cl||(b.act=='c'&&b.cB&&b.t<112)||(b.act=='tf'&&b.ch=='BODY');
  if(!b.fly&&!b.frz&&!prot&&Math.abs(a.y-b.y)<8&&d<15&&front>.1){const g2=!!b.gdOn,k=g2?.55:1;a.pwB={t:0,vx:fX*.95*k,vz:fZ*.95*k};if(!g2){b.stun=Math.max(b.stun,12);b.vx=0;b.vz=0;b.act='';b.t=0}ring(b.x,b.y+2.5,b.z,'#ffffff');ring(b.x,b.y+1.2,b.z,'#ffffff');pt(b.x,b.y+2.5,b.z,14,'#ffffff',.9,.3,22,1);shake=.4}
  return}
 if(n=='x'){a.ayAr={t:0,k:0};a.cw={x:a.x+fX*2,z:a.z+fZ*2,dx:fX,dz:fZ,t:0};ring(a.x+fX*2,2.4,a.z+fZ*2,'#ffd66b');shake=.3;return}
 if(n=='y'){const m=Math.max(0,Math.min(d-2.6,7));a.x+=fX*m;a.z+=fZ*m;bnd(a);flash=2;shake=.6;ring(a.x,.3,a.z,'#ffd66b');ring(a.x,2.5,a.z,'#8fc4ff');
  if(ok&&d<10&&front>.2&&hurt(b,11)){launch(b,fX,fZ,.3,.7);pt(b.x,b.y+2.5,b.z,20,'#cfe0ff',.7,.5,26,1.2);pt(b.x,b.y+2.5,b.z,10,'#ffd66b',.6,.5,24,1)}return}
 if(n=='z'){a.ayS=300;a.hp=Math.min(120,a.hp+10);flash=3;ring(a.x,.3,a.z,'#ffd66b');ring(a.x,2.5,a.z,'#dfeaff');ring(a.x,4.5,a.z,'#fff');pt(a.x,a.y+2.5,a.z,16,'#ffd66b',.6,.5,30,1);
  if(ok&&d<8&&hurt(b,5))launch(b,fX,fZ,.5,.3);return}};
const hurtY=hurt;hurt=function(b,d){if(b&&b.ch=='Ayano'){if(b.ayS>0)d*=.5;if(b.gdOn)b.ayF=10}return hurtY(b,d)};
const startY=start;start=function(ch,o2){startY(ch,o2);const e=id=>document.getElementById(id);if(ch=='Ayano'){bd.textContent='🌙'}else['bx','by','bz'].forEach(n=>{const m=e(n);if(m.dataset.ayh){m.style.display='';delete m.dataset.ayh}})};
