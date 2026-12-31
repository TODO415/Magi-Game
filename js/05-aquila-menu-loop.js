/* ---------- Aquila: elf, living vine whip ---------- */
const rig0=rig;rig=function(ch){const o=rig0(ch);if(ch!='Aquila')return o;
 /* the ice/water guard belongs to TODO only: Aquila keeps just her own vine guard */
 if(o.ish){scene.remove(o.ish);o.ish=null}if(o.gsp){scene.remove(o.gsp);o.gsp=null}if(o.wsh){scene.remove(o.wsh);o.wsh=null}
 /* hide the base model, keep guard shield and ice */
 const keep=new Set();[o.shield,o.ice].forEach(g2=>g2&&g2.traverse(m=>keep.add(m)));o.root.traverse(m=>{if(!keep.has(m))m.layers.disable(0)});
 const add=(geo,c,x,y,z,par,rz,rx)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);m.castShadow=true;(par||o.body).add(m);return m};
 const b=(w,h,d,c,x,y,z,par,rz)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,par,rz);
 const sk='#e8b996',hr='#8c3420',hl='#b1512c',g1='#3f7a2c',g2='#5c9c36',g3='#2c5a22',bark='#6a4528',leaf='#6fbf3a';
 const lf=(x,y,z,c,par,rz,rx,k)=>{const m=add(new T.ConeGeometry(.3*(k||1),.8*(k||1),4),c,x,y,z,par,Math.PI+(rz||0),rx);m.scale.z=.3;return m};
 b(1.46,1.8,.76,g3,0,2.55,0);
 /* layered leaf clothing */
 for(let r=0;r<4;r++)for(let k=0;k<4;k++){const x=-.55+k*.367+(r%2?.08:-.08),y=3.2-r*.4;[.44,-.44].forEach(z=>lf(x,y,z+(z>0?r:-r)*.012,[g1,g2][(r+k)%2],0,(k-1.5)*.12))}
 for(let k=0;k<12;k++){const t=k*Math.PI/6;lf(Math.sin(t)*.82,1.45,Math.cos(t)*.52,[g1,g2,g3][k%3],0,Math.sin(t)*.35,-Math.cos(t)*.3,1.15)}
 b(1.6,.26,.98,bark,0,1.85,0);b(.34,.34,.1,'#a8773f',0,1.85,.52);b(.2,1.9,.06,bark,0,2.7,.55,0,.65);
 b(1,1.1,1,sk,0,4,0);
 [-.23,.23].forEach(x=>{b(.25,.15,.04,'#f6fff4',x,4.02,.51);b(.12,.14,.04,'#2fae4a',x,4.02,.535);b(.05,.08,.03,'#0f3d1a',x,4.02,.56);b(.36,.09,.05,hr,x,4.2,.52,0,x>0?.18:-.18)});
 [-1,1].forEach(v=>add(new T.ConeGeometry(.16,.95,4),sk,v*.86,4.1,.02,0,-v*1.15));
 /* copper hair: loose to the shoulders, half tied in a knot, long fringe */
 b(1.14,.36,1.14,hr,0,4.65,-.03);b(1.14,.9,.24,hr,0,4.05,-.55);b(1.2,1.15,.2,hr,0,3.1,-.63);[-.35,0,.35].forEach((x,k)=>add(new T.ConeGeometry(.2,.55,4),k==1?hl:hr,x,2.3,-.63,0,Math.PI));
 [-.55,.55].forEach(x=>{b(.14,.7,.5,hr,x,4.25,-.3);b(.2,1.3,.3,hr,x*1.05,3.2,-.42,0,x*.12)});
 [[-.4,4.45,.5],[-.14,4.42,.3],[.14,4.5,-.25],[.4,4.42,-.45]].forEach(([x,y,r],k)=>b(.3,k<2?.52:.34,.1,k%2?hl:hr,x,y,.57,0,r));
 b(.46,.42,.4,hr,0,4.5,-.8);b(.5,.1,.44,'#241410',0,4.35,-.78);
 [-.14,.12].forEach((x,k)=>add(new T.ConeGeometry(.17,.65,4),k?hl:hr,x,4.08,-.95,0,Math.PI+x,.45));
 [-1,1].forEach(v=>[0,1,2].forEach(k=>lf(v*(.92+k*.12),3.4-k*.18,0,k%2?g2:g1,0,v*(1.5+k*.2))));
 [o.aL,o.aR].forEach(p=>{b(.46,.8,.46,sk,0,-.4,0,p);lf(0,-.3,.27,g2,p);lf(0,-.3,-.27,g1,p);b(.56,.7,.56,bark,0,-1.12,0,p);b(.43,.4,.43,sk,0,-1.62,0,p)});
 [o.lL,o.lR].forEach(p=>{b(.6,1,.6,g3,0,-.5,0,p);lf(0,-.55,.34,g1,p);b(.72,.8,.78,bark,0,-1.4,.04,p)});
 /* falcon companion (replaces the blue spirit) */
 if(o.sp){o.sp.traverse(m=>m.layers.disable(0));
  const F=new T.Group(),br='#5a3c26',dk='#33241a',cr='#e8dcc0';o.sp.add(F);o.bird=F;
  b(.55,.5,1.25,br,0,0,0,F);b(.45,.2,.9,cr,0,-.24,.1,F);b(.6,.1,.75,dk,0,0,-.9,F);
  const h=new T.Group();h.position.set(0,.22,.7);F.add(h);o.bh=h;
  b(.42,.4,.42,br,0,.05,.05,h);b(.3,.18,.1,cr,0,-.06,.27,h);add(new T.ConeGeometry(.1,.3,4),'#e0a82a',0,.02,.4,h,0,2);
  [-.22,.22].forEach(x=>b(.04,.1,.1,'#ffd23c',x,.12,.14,h));
  o.wg=[-1,1].map(v=>{const w=new T.Group();w.position.set(v*.25,.12,.1);F.add(w);b(1,.09,.8,br,v*.5,0,0,w);
   const e=new T.Group();e.position.x=v;w.add(e);b(1.1,.07,.6,dk,v*.55,0,-.08,e);b(.45,.05,.3,dk,v*1.25,0,-.2,e);return[w,e,v]});
  F.scale.setScalar(1.15);F.position.set(0,6,0)}
 /* twin vines, one per hand */
 const seg=(i,par)=>{const m=add(new T.BoxGeometry(.2,.2,1),i%2?'#2f7d32':'#46a03a',0,0,0,par);if(i%3==2){const l=add(new T.ConeGeometry(.14,.45,4),leaf,0,.18,0,m,i%2?.8:-.8);l.scale.z=.35}return m};
 o.vines=[1].map(v=>({v,segs:Array.from({length:18},(_,i)=>{const m=seg(i);m.scale.x=m.scale.y=1-i*.03;return m}),tip:add(new T.OctahedronGeometry(.24,0),'#b8ff6a',0,0,0)}));
 if(o.sp){o.ground=[0,1,2].map(()=>Array.from({length:22},(_,i)=>{const m=seg(i,o.sp);m.scale.set(1.8,1.8,1);m.visible=false;return m}));
  o.cuffs=[.8,1.8,2.8].map((y,k)=>{const m=add(new T.TorusGeometry(1.15,.17,5,14),k%2?'#2f7d32':'#46a03a',0,0,0,o.sp);m.userData.y=y;m.visible=false;return m})}
 /* herbal guard: woven vine rings and leaves instead of the blue bubble */
 {const G=new T.Group();G.visible=false;scene.add(G);o.gsh=G;const lm=(c,op)=>new T.MeshLambertMaterial({color:c,transparent:op<1,opacity:op});
  o.gshB=new T.Mesh(new T.IcosahedronGeometry(3.3,1),new T.MeshBasicMaterial({color:'#4fae3a',transparent:true,opacity:0,depthWrite:false}));G.add(o.gshB);
  o.gshR=[0,1,2,3,4].map(n=>{const r=new T.Group();r.rotation.set(n*.63,n*1.1,0);const t=new T.Mesh(new T.TorusGeometry(3.4,.16,5,22),lm(n%2?'#2f7d32':'#46a03a',1));r.add(t);for(let k=0;k<6;k++){const an=k*1.047+n*.3,l=new T.Mesh(new T.ConeGeometry(.28,.8,4),lm('#6fbf3a',1));l.position.set(Math.cos(an)*3.4,Math.sin(an)*3.4,0);l.rotation.z=an;l.scale.z=.3;r.add(l)}G.add(r);return r});
  o.gshL=[];for(let k=0;k<30;k++){const y=1-2*(k+.5)/30,rr=Math.sqrt(1-y*y),an=k*2.39996,P=new T.Vector3(Math.cos(an)*rr,y,Math.sin(an)*rr).multiplyScalar(3.5);const l=new T.Mesh(new T.ConeGeometry(.42,1.1,4),lm(['#3f7a2c','#5c9c36','#6fbf3a'][k%3],1));l.scale.z=.3;l.userData.P=P;l.position.copy(P);l.lookAt(0,0,0);l.rotateX(Math.PI/2);G.add(l);o.gshL.push(l)}}
 if(o.sp){buildPlant(o);buildSeeds(o)}return o};
const aqV=new T.Vector3(),aqF=new T.Vector3(0,0,1);
/* falcon: circles the arena watching the opponent, sometimes returns to Aquila */
function falcon(a){const q=a.r,F=q.bird;if(!F)return;const o=a===g?s:g,perch=fr%900>700,an=fr*.011;
 const tx=perch?a.x-Math.cos(a.yaw)*2.4:Math.sin(an)*AR*.65,ty=perch?a.y+5.6+Math.sin(fr*.1)*.3:10.5+Math.sin(fr*.025)*1.2,tz=perch?a.z+Math.sin(a.yaw)*2.4:Math.cos(an)*AR*.65;
 const p=F.position,ox=p.x,oz=p.z,k=perch?.07:.03;p.x+=(tx-p.x)*k;p.y+=(ty-p.y)*k;p.z+=(tz-p.z)*k;
 const vx=p.x-ox,vz=p.z-oz,look=Math.atan2(o.x-p.x,o.z-p.z),head=Math.hypot(vx,vz)>.04?Math.atan2(vx,vz):look;
 F.rotation.set(0,head,perch?0:-.2,'YXZ');
 q.bh.rotation.set(clamp(Math.atan2(p.y-o.y-3,Math.hypot(o.x-p.x,o.z-p.z)),-.2,1),clamp(Math.atan2(Math.sin(look-head),Math.cos(look-head)),-2.4,2.4),0,'YXZ');
 const glide=!perch&&fr%240>150,w=glide?.12:Math.sin(fr*(perch?.45:.28))*.75;
 q.wg.forEach(([r,e,v])=>{r.rotation.z=v*w;e.rotation.z=v*(glide?-.05:Math.sin(fr*(perch?.45:.28)-.9)*.55)})}
const pose0=pose;pose=function(a){pose0(a);if(a.ch!='Aquila')return;falcon(a);const q=a.r,ok=!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn,atk=ok&&a.act=='punch';
 const t=atk?a.t/26:0,w=clamp((t-.2)/.4,0,1),c=q.cmb2||0;let ar=-.35,al=.1,ln=0,tw=0;
 if(atk){const wind=t<.25;
  if(c==0){ar=-1.45;tw=wind?-.9:-.9+w*1.7;al=.5}
  if(c==1){ar=-1.45;tw=wind?.9:.9-w*1.7;al=-.4}
  if(c==2){ar=wind?-2.9:-2.9+w*2;ln=wind?-.25:w*.45;al=-.8}
  if(c==3){ar=-1.55;al=-1.55;tw=w*Math.PI*2;ln=.15}}
 if(ok){q.aR.rotation.x=atk||a.y>0?ar:a.mv>.05?-.5+Math.sin(fr*.35)*.3:-.35;if(atk)q.aL.rotation.x=al}
 q.body.rotation.set(atk?ln:q.body.rotation.x,tw,0);
 const sl=ok&&a.act=='x',ts=sl?a.t/36:0,big=sl&&a.bv%4==0,up=ts<.3;
 if(ok&&a.act=='y'){const e=a.t<18;q.aL.rotation.x=e?-2.6:-1.4;q.body.rotation.set(e?-.15:.2,0,0)}
 if(ok&&a.act=='z'){q.aL.rotation.x=-3;q.body.rotation.set(-.2,0,0)}
 if(sl){q.aR.rotation.x=up?-2.9:-.45;q.aL.rotation.x=.4;q.body.rotation.set(up?-.2:.55,0,0)}
 else if(ok&&a.act!='y'&&a.act!='z'){q.aL.rotation.x=atk?al:a.y>0?-.35:a.mv>.05?-.5-Math.sin(fr*.35)*.3:-.35}
 const ext=atk?Math.sin(clamp((t-.15)/.75,0,1)*Math.PI):0;
 q.vines.forEach(({v,segs,tip})=>{const arm=v>0?q.aR:q.aL,rx=arm.rotation.x,hx=arm.position.x,hy=arm.position.y-1.65*Math.cos(rx),hz=-1.65*Math.sin(rx),N=segs.length;
  const P=u=>{const sway=Math.sin(fr*.12-u*5)*.25*u;
   let x=hx+v*Math.sin(u*9)*u*.9,y=Math.max(.15,hy-u*3.4)+Math.abs(sway)*.3,z=hz+u*.8+sway;
   if(sl&&(v>0||big)){x=hx+v*u*(big?1.5:0);y=up?hy+u*2.5:Math.max(-.4,hy-u*(hy+2));z=up?hz-u*4:hz+u*4}
   if(ext){const L=(c==3?7:8.5)*u,arc=Math.sin(u*Math.PI),wav=v*Math.sin(u*7-a.t*.8)*(1-ext)*1.2;let X=hx*(1-u),Y=hy+(2.6-hy)*u+wav*.4,Z=hz+L;
    if(c<2)X+=(c?1:-1)*arc*(1-w)*4;
    if(c==2)Y=hy*(1-u)+.3*u+arc*(1-w)*5;         /* double slam */
    x+=(X-x)*ext;y+=(Y-y)*ext;z+=(Z-z)*ext}
   return new T.Vector3(x,y,z)};
  let p0=P(0);segs.forEach((m,i)=>{const p1=P((i+1)/N);aqV.subVectors(p1,p0);const len=aqV.length()||.01;m.position.copy(p0).addScaledVector(aqV,.5);m.quaternion.setFromUnitVectors(aqF,aqV.normalize());m.scale.z=len*1.12;p0=p1});
  tip.position.copy(p0);tip.rotation.y=fr*.2})};
/* summoned thorn plant: head follows the opponent, spits 7 thorns */
function buildPlant(r){const mk=(geo,c,x,y,z,par,rx,rz)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);m.castShadow=true;par.add(m);return m};
 const G=new T.Group(),H=new T.Group();r.sp.add(G);G.add(H);H.position.y=3.4;
 [0,1,2,3].forEach(k=>mk(new T.BoxGeometry(.5-k*.05,.95,.5-k*.05),k%2?'#2f7d32':'#46a03a',Math.sin(k*1.8)*.18,.45+k*.8,0,G,0,Math.cos(k*1.8)*.2));
 [0,1,2,3,4].forEach(k=>{const t=k*1.256;mk(new T.ConeGeometry(.45,1.7,4),'#3f7a2c',Math.sin(t)*.9,.15,Math.cos(t)*.9,G,Math.cos(t)*1.5,-Math.sin(t)*1.5).scale.z=.35});
 const jaw=v=>{const J=new T.Group();J.position.z=-.5;H.add(J);mk(new T.BoxGeometry(1.5,.55,1.7),'#8e2f5a',0,v*.3,.85,J);mk(new T.BoxGeometry(1.3,.1,1.5),'#3a0d1e',0,v*.03,.9,J);
  [-.55,-.2,.2,.55].forEach(x=>mk(new T.ConeGeometry(.1,.35,4),'#f1ead0',x,-v*.08,1.6,J,v>0?Math.PI:0));[-.4,.4].forEach(x=>mk(new T.BoxGeometry(.22,.12,.22),'#e9d36a',x,v*.6,.7,J));return J};
 r.jaws=[jaw(1),jaw(-1)];r.plant=G;r.head=H;G.visible=false;buildEvo(r);
 r.thorns=Array.from({length:7},()=>{const g2=new T.Group();r.sp.add(g2);mk(new T.ConeGeometry(.2,1.2,5),'#d8e88a',0,0,0,g2,Math.PI/2);g2.visible=false;return{m:g2,v:new T.Vector3(),on:0}})}
/* evolved thorn cannon (Woods Fury): vines burst from the ground, the bloom opens, gathers light and fires a green beam */
function buildEvo(r){const G=new T.Group();r.sp.add(G);G.visible=false;
 const lam=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e,side:T.DoubleSide});
 const lit=(c,op)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,fog:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 const add=(geo,m,par,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x||0,y||0,z||0);par.add(q);return q};
 const V=(x,y,z)=>new T.Vector3(x,y,z),spine=new T.CatmullRomCurve3([V(0,-.3,-.6),V(0,1.5,.7),V(0,3.6,-.5),V(0,6,-2),V(0,8.2,-1.6),V(0,8.6,0),V(0,7.8,.9)]);
 const col=[['#5fd32f','#1d5a10'],['#3fa82a','#123f0c'],['#8ae83a','#2c6a12']].map(([c,e])=>lam(c,e));
 /* braided stalk */
 const stems=[];for(let k=0;k<9;k++){const pts=[];for(let i=0;i<=28;i++){const u=i/28,p=spine.getPointAt(u),an=k*.698+u*(k%2?9:-7),R=(1.25-u*.8)*(.55+(k%3)*.25);pts.push(p.add(V(Math.cos(an)*R,0,Math.sin(an)*R*.7)))}
  const m=add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),56,.09+(k%3)*.035,5,false),col[k%3],G);m.castShadow=true;stems.push(m)}
 /* loose whipping roots, cracked rocks */
 const roots=Array.from({length:7},(_,k)=>{const an=k*.898,H=new T.Group();H.rotation.y=an;G.add(H);
  add(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,.6),V(.3,1.1+(k%3)*.5,1.6),V(-.2,.3,2.7),V(.2,.9,3.5+(k%2)*.8)]),24,.1,5,false),col[k%3],H);return H});
 const rocks=Array.from({length:10},(_,k)=>{const an=k*.628,m=add(new T.DodecahedronGeometry(.35+(k%3)*.18,0),lam(k%2?'#5a4a30':'#7a6a44','#000000'),G,Math.sin(an)*2,0,Math.cos(an)*2);m.rotation.set(k,k*2,k*3);return m});
 /* bloom: faces local +z */
 const H=new T.Group();G.add(H);H.position.copy(spine.getPointAt(1));
 const bulbM=lam('#e8481c','#5a1404');[-.42,.42].forEach(x=>add(new T.SphereGeometry(.95,14,10),bulbM,H,x,0,.55).scale.set(.85,1.08,1));
 const petal=(len,w,c,e,n,off,z)=>Array.from({length:n},(_,i)=>{const A=new T.Group();A.rotation.z=i*6.283/n+off;A.position.z=z;H.add(A);const J=new T.Group();J.position.y=.55;A.add(J);
  const m=add(new T.ConeGeometry(w,len,4),lam(c,e),J,0,len/2,0);m.scale.z=.22;return J});
 const petals=[petal(1.5,.55,'#ffd93a','#6a4a00',12,0,.25),petal(1.8,.5,'#e9f06a','#4a5a00',12,.26,0),petal(1.6,.45,'#3f9a2a','#103a08',8,.13,-.3)];
 const core=add(new T.SphereGeometry(.7,12,10),lit('#fff6d8',0),H,0,0,1.55);
 const orbs=Array.from({length:22},(_,i)=>add(new T.SphereGeometry(.13+(i%4)*.05,6,5),lit(i%3?'#d8ff5a':'#fffbd0',.95),H));
 /* beam: pale core + two green glows, unit length along +z */
 const beam=new T.Group();r.sp.add(beam);beam.visible=false;
 [[.55,'#f4ffe0',1],[.85,'#7dff5a',.6],[1.25,'#1fbf3a',.3]].forEach(([w,c,op])=>{const geo=new T.CylinderGeometry(w,w*.75,1,14,1,true);geo.rotateX(Math.PI/2);geo.translate(0,0,.5);add(geo,lit(c,op),beam)});
 const rings=[0,1].map(()=>{const m=add(new T.TorusGeometry(1,.035,5,48),lit('#ffffff',0),r.sp);m.visible=false;return m});
 r.evo={G,H,stems,roots,rocks,petals,core,orbs,beam,rings,bulbM,dir:V(0,0,1),mouth:V(0,0,0),tmp:V(0,0,0)}}
function evoStop(E){E.G.visible=E.beam.visible=false;E.rings.forEach(m=>m.visible=false)}
function evoStep(a,b){const E=a.r.evo,S=a.plant,t=++S.t,c01=v=>clamp(v,0,1),SC=1.1;
 const grow=c01(t/50)*c01((222-t)/34),open=c01((t-38)/24)*c01((206-t)/22),charge=c01((t-55)/45),firing=t>=100&&t<164;
 E.G.visible=true;E.G.position.set(S.x,0,S.z);E.G.scale.setScalar(SC);
 E.stems.forEach((m,k)=>{const g=c01(grow*1.25-(k%3)*.1);m.geometry.setDrawRange(0,Math.floor(g*56)*30);m.visible=g>0});
 E.roots.forEach((m,k)=>{const g=c01(grow*1.6-k*.06);m.visible=g>0;m.scale.setScalar(Math.max(.01,g));m.rotation.x=Math.sin(t*.09+k*2)*.07});
 E.rocks.forEach((m,k)=>m.position.y=-.5+c01(t/14-k*.05)*(.65+(t<30?Math.sin(t/30*Math.PI)*(1+k%3*.5):0))-c01((t-200)/20)*.9);
 /* aim: follows freely while charging, only creeps while firing so it can be dodged */
 const H=E.H,hy=H.position.y*SC,hz=H.position.z*SC,face=Math.atan2(b.x-S.x,b.z-S.z);
 const turn=(from,to,max)=>from+clamp(Math.atan2(Math.sin(to-from),Math.cos(to-from)),-max,max);
 S.yaw=turn(S.yaw===undefined?face:S.yaw,face,t<94?.12:firing?.007:.03);
 const mx=S.x+Math.sin(S.yaw)*(hz+1.7),mz=S.z+Math.cos(S.yaw)*(hz+1.7),dist=Math.max(1,Math.hypot(b.x-mx,b.z-mz)),want=Math.atan2(b.y+2.5-hy,dist);
 S.pitch=turn(S.pitch===undefined?want:S.pitch,want,t<94?.08:firing?.008:.02);
 E.G.rotation.y=S.yaw;
 const bud=c01((grow-.75)*4),kick=firing?Math.max(0,1-(t-100)/10):0,breathe=1+Math.sin(t*.2)*.025;
 H.visible=bud>0;H.scale.setScalar(Math.max(.01,bud*breathe*(1+kick*.18)));H.rotation.set(-S.pitch-kick*.25,Math.sin(t*.05)*.04*(1-charge),0);
 E.petals.forEach((list,n)=>list.forEach((J,i)=>J.rotation.x=1.35-open*(1.2-n*.12)+Math.sin(t*.18+i+n)*.05*open));
 E.bulbM.emissive.set('#5a1404').lerp(C('#ffe0a0'),charge*c01((184-t)/20));
 const glow=charge*c01((176-t)/12);E.core.material.opacity=glow;E.core.scale.setScalar(.2+glow*(1+Math.sin(t*.7)*.08)+(firing?.35:0));
 E.orbs.forEach((m,i)=>{m.visible=t>45&&t<100;if(!m.visible)return;const u=((t-45)/32+hsh(i))%1,an=i*2.4+t*.03,R=(1-u)*(2.5+hsh(i+9)*3.5);
  m.position.set(Math.cos(an)*R,Math.sin(an*1.3)*R*.7,1.6+Math.sin(an*.7)*R*.6+(1-u)*1.5)});
 const cp=Math.cos(S.pitch),D=E.dir.set(Math.sin(S.yaw)*cp,Math.sin(S.pitch),Math.cos(S.yaw)*cp),M=E.mouth.set(S.x+Math.sin(S.yaw)*hz,hy,S.z+Math.cos(S.yaw)*hz).addScaledVector(D,1.7);
 const len=D.y<-.02?Math.min(90,(M.y-.2)/-D.y):90,w=c01((t-99)/6)*c01((172-t)/14);
 E.beam.visible=w>0;if(w>0){E.beam.position.copy(M);E.beam.lookAt(E.tmp.copy(M).add(D));const p=w*(1+Math.sin(t*1.6)*.09);E.beam.scale.set(p,p,len)}
 E.rings.forEach((m,k)=>{const q=(t-100-k*14)/30;m.visible=q>0&&q<1;if(!m.visible)return;m.position.copy(M).addScaledVector(D,1+q*5);m.lookAt(E.tmp.copy(m.position).add(D));m.scale.setScalar(.6+q*(5-k));m.material.opacity=(1-q)*.8});
 if(t==1){ring(S.x,.3,S.z,'#7dff6a');pt(S.x,.3,S.z,36,'#7a5a30',.8,.8,34,1.6)}
 if(t<46&&t%5==0)pt(S.x,.3,S.z,4,t%10?'#7a5a30':'#8ae83a',.6,.5,22,1.2);
 if(t==100){shake=Math.max(shake,.7);flash=Math.max(flash,3);ring(M.x,M.y,M.z,'#d8ffb0');pt(M.x,M.y,M.z,30,'#d8ff5a',1,.6,28,1.4)}
 if(firing){shake=Math.max(shake,.18);
  if(len<90&&t%3==0)pt(M.x+D.x*len,.3,M.z+D.z*len,4,'#7dff6a',.8,.7,24,1.4);
  if((t-100)%10==0){const px=b.x-M.x,py=b.y+2.5-M.y,pz=b.z-M.z,u=px*D.x+py*D.y+pz*D.z;
   if(u>0&&u<len+1&&Math.hypot(px-D.x*u,py-D.y*u,pz-D.z*u)<2&&hurt(b,4)){b.stun=Math.max(b.stun,8);pt(b.x,b.y+2.5,b.z,12,'#b8ff6a',.6,.5,22,1.2)}}}
 if(t>=222){a.plant=null;evoStop(E)}}
function plantStep(a,b){const r=a.r,S=a.plant;if(!r.plant)return;
 r.thorns.forEach(q=>{if(!q.on)return;q.m.position.add(q.v);const p=q.m.position;
  if(Math.hypot(p.x-b.x,p.z-b.z)<1.5&&p.y>b.y&&p.y<b.y+5){q.on=0;if(hurt(b,3)){b.stun=Math.max(b.stun,5);pt(p.x,p.y,p.z,8,'#d8e88a',.4,.3,16,.8)}}
  else if(++q.on>60||p.y<0)q.on=0;q.m.visible=!!q.on});
 if(!S)return;if(S.evo)return evoStep(a,b);S.t++;const G=r.plant,H=r.head,grow=Math.min(1,S.t/25,(220-S.t)/20);
 G.visible=grow>0;G.position.set(S.x,0,S.z);G.scale.setScalar(Math.max(.01,grow));
 const dx=b.x-S.x,dz=b.z-S.z,dy=b.y+2.5-3.4;H.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0,'YXZ');
 const k=S.t-40,spit=k>=0&&k<7*18,open=spit&&k%18<7?.55:.12+Math.sin(S.t*.15)*.05;r.jaws[0].rotation.x=-open;r.jaws[1].rotation.x=open;
 if(spit&&k%18==0){const q=r.thorns[k/18];q.m.position.set(S.x,3.4,S.z);q.v.set(dx,dy,dz).normalize().multiplyScalar(1);q.m.quaternion.setFromUnitVectors(aqF,q.v);q.on=1;q.m.visible=true}
 if(S.t>=220){a.plant=null;G.visible=false}}
/* enchanted night arena */
const nightDeco=new T.Group();scene.add(nightDeco);
{const mk=(geo,c,x,y,z,glow)=>{const m=new T.Mesh(geo,glow?new T.MeshBasicMaterial({color:c,fog:false}):new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);nightDeco.add(m);return m};
 [10,22,34,AR+1].forEach((d,k)=>{const m=mk(new T.RingGeometry(d-.25,d+.25,64),k==3?'#7ff0d0':'#4fae98',0,.03,0,1);m.rotation.x=-Math.PI/2});
 for(let i=0;i<14;i++){const t=i*Math.PI/7,x=Math.sin(t)*(AR+5),z=Math.cos(t)*(AR+5);
  if(i%2){const h=4+i%3*1.5,c=['#b06cff','#4fe0ff','#ff7ac0'][i%3];mk(new T.CylinderGeometry(.5,.8,h,8),'#d8d2c0',x,h/2,z);mk(new T.SphereGeometry(2.6,12,6,0,6.283,0,1.5708),c,x,h-.3,z,1)}
  else{const m=mk(new T.BoxGeometry(2.4,9,1.4),'#6c7488',x,4.2,z);m.rotation.set(0,t,(i%4-1)*.07);mk(new T.OctahedronGeometry(.8,0),'#7ff0d0',x,10,z,1)}}
 scene.add(mk(new T.SphereGeometry(7,20,14),'#f1f5ff',-55,38,-95,1))}
/* falcon seeds (every 7s) and invisible traps */
function buildSeeds(r){const mk=(geo,c,par)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.25}));m.visible=false;par.add(m);return m};
 r.seeds=[0,1,2,3].map(()=>{const m=mk(new T.SphereGeometry(.7,8,6),'#ffe14a',r.sp);m.scale.y=1.25;
  const add=(geo,c,op,y)=>{const e=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide,fog:false}));e.position.y=y;m.add(e);return e};
  add(new T.RingGeometry(1.1,1.5,20),'#fff27a',.9,-.3).rotation.x=-Math.PI/2;add(new T.CylinderGeometry(.18,.45,4,8,1,true),'#fff27a',.35,2);add(new T.ConeGeometry(.3,.8,5),'#6fdc3a',1,.9);return m});
 r.drops=Array.from({length:4},()=>{const m=mk(new T.IcosahedronGeometry(.6,0),'#7a2a6a',r.sp);m.visible=true;
  [[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]].forEach(d=>{const c=new T.Mesh(new T.ConeGeometry(.18,.8,4),new T.MeshBasicMaterial({color:'#ff5a7a'}));c.position.set(...d).multiplyScalar(.8);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d));m.add(c)});m.visible=false;return m});
 r.grab=Array.from({length:10},(_,i)=>mk(new T.BoxGeometry(.4,.4,1),i%2?'#2f7d32':'#46a03a',r.sp));
 r.boom=Array.from({length:24},(_,i)=>mk(new T.ConeGeometry(.45,5,5),i%2?'#2f7d32':'#5cb83a',r.sp))}
const hsh=n=>(Math.imul(n+1,2654435761)>>>0)/4294967296,spot=n=>{const t=hsh(n)*6.283,d=4+hsh(n*31+7)*(AR*.7-4);return{x:Math.sin(t)*d,z:Math.cos(t)*d}};
const fall=(m,q,from)=>{const k=Math.min(1,++q.t/40);m.position.set(from.x+(q.x-from.x)*k,from.y*(1-k*k)+.5*k*k,from.z+(q.z-from.z)*k);m.rotation.y=q.t*.1;return k>=1};
function seedStep(a,b){const r=a.r;if(!r.seeds)return;const from=()=>r.bird.position.clone();
 a.st=(a.st||0)+1;
 if(a.st%600==0){a.seeds=[0,1,2,3].map((_,i)=>Object.assign(spot(a.st+i*97),{t:0,on:1,from:from()}))}
 (a.seeds||[]).forEach((q,i)=>{const m=r.seeds[i];m.visible=!!q.on;if(!q.on||!fall(m,q,q.from))return;
  if(a.y<1.5&&Math.hypot(a.x-q.x,a.z-q.z)<2){q.on=0;m.visible=false;pt(q.x,1,q.z,10,'#c9e85a',.3,.5,22,1);
   a.got=((a.got||0)+1)%4;if(a.fused&&++a.fseed>=4)a.fused=0;if(!a.got){a.hp=Math.min(120,a.hp+15);ring(a.x,1,a.z,'#7dff6a');pt(a.x,2,a.z,30,'#7dff6a',.4,.8,34,1.2)}}
  });
 const G=a.grabFx;r.grab.forEach((m,i)=>{m.visible=!!G;if(!G)return;const h=Math.sin(Math.min(1,G.t/30)*Math.PI)*5,u=i/10,an=u*9+G.t*.2;
  m.position.set(G.x+Math.sin(an)*.7*(1-u*.4),u*h,G.z+Math.cos(an)*.7*(1-u*.4));m.rotation.set(-1.2,an+1.57,0,'YXZ');m.scale.z=.9});
 if(G&&++G.t>30)a.grabFx=null;
 (a.traps||[]).forEach((q,i)=>{if(!q.on)return;const m=r.drops[i];
  if(q.t<40){m.visible=!fall(m,q,q.from);return}
  if(b.y<.8&&!b.fly&&Math.hypot(b.x-q.x,b.z-q.z)<2.2){q.on=0;a.boomFx={x:q.x,z:q.z,t:0};shake=.8;flash=3;ring(q.x,.4,q.z,'#7dff6a');pt(q.x,1.5,q.z,40,'#7dff6a',1,.8,34,1.4);
   if(hurt(b,10))launch(b,b.x-q.x||1,b.z-q.z,.5,.4)}});
 const B=a.boomFx;r.boom.forEach((m,i)=>{m.visible=!!B;if(!B)return;const an=i*Math.PI/4+(i/8|0)*.4,el=[.05,.6,1.15][i/8|0],k=Math.min(1,B.t/12),fade=Math.min(1,(44-B.t)/12);
  const d=new T.Vector3(Math.sin(an)*Math.cos(el),Math.sin(el),Math.cos(an)*Math.cos(el)),R=9-6.5*k;
  m.position.set(B.x+d.x*R,1.8+d.y*R,B.z+d.z*R);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.negate());m.scale.setScalar(Math.max(.05,fade))});
 if(B&&++B.t>44)a.boomFx=null}
/* underground wave: surfaces and dives until it reaches the opponent */
function waveStep(a,b){const W=a.wave;if(!W||!a.r.ground)return;W.d+=.65;const L=W.big?23.4:18,wid=W.big?2.08:1.6;
 a.r.ground.forEach((list,n)=>{const ang=W.yaw+(W.big?(n-1)*.3:0),fx=Math.sin(ang),fz=Math.cos(ang),on=W.big||n==0;
  const at=u=>new T.Vector3(W.x+fx*u,Math.sin(u*1.25+n)*1-.2,W.z+fz*u);
  list.forEach((m,i)=>{const u=W.d-i*.55;m.visible=on&&u>1&&u<L;if(!m.visible)return;const p=at(u),p1=at(u+.55);aqV.subVectors(p1,p);m.scale.z=aqV.length()*1.15;m.position.copy(p).add(p1).multiplyScalar(.5);m.quaternion.setFromUnitVectors(aqF,aqV.normalize())});
  if(!on)return;if(W.d<L&&fr%3==0)pt(W.x+fx*W.d,.2,W.z+fz*W.d,2,'#7a5a30',.2,.25,16,.9);
  const along=(b.x-W.x)*fx+(b.z-W.z)*fz,side=Math.abs((b.x-W.x)*fz-(b.z-W.z)*fx);
  if(!W.hit&&W.d<L&&Math.abs(along-W.d)<1.4&&side<wid&&b.y<1.5&&!b.fly){W.hit=1;
   if(hurt(b,W.big?14:9)){b.bind=W.big?150:100;b.act='';b.vx=b.vz=0;ring(b.x,.4,b.z,'#7dff6a');pt(b.x,1,b.z,18,'#46a03a',.5,.5,26,1.1)}}});
 if(W.d>L+13){a.wave=null;a.r.ground.forEach(l=>l.forEach(m=>m.visible=false))}}
const fire00=fire0;fire0=function(a,b,n){if(a.ch!='Aquila')return fire00(a,b,n);if(n=='punch'){fpP=1;try{return fireAq(a,b,n)}finally{fpP=0}}return fireAq(a,b,n)};function fireAq(a,b,n){
 if(n=='x'&&a.fury>0){castLash(a,b);return}
 if(n=='x'){const big=a.bv%4==0,fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);a.wave={x:a.x,z:a.z,yaw:a.yaw,d:1,big,hit:0};shake=big?.7:.35;ring(a.x+fX*3,.3,a.z+fZ*3,'#7dff6a');pt(a.x+fX*3,.3,a.z+fZ*3,big?24:12,'#7a5a30',.6,.6,24,1.2);return}
 if(n=='z'&&a.fury>0){castStorm(a,b);return}
 if(n=='z'){a.traps=Array.from({length:4},(_,i)=>Object.assign(spot(fr*13+i*101),{t:0,on:1,from:a.r.bird.position.clone()}));flash=2;ring(a.x,.3,a.z,'#7dff6a');return}
 if(n=='y'){const x=a.x+Math.cos(a.yaw)*3.5,z=a.z-Math.sin(a.yaw)*3.5;a.plant={x,z,t:0,evo:a.fury>0?1:0};if(a.r.evo)evoStop(a.r.evo);ring(x,.3,z,'#7dff6a');pt(x,.3,z,18,'#7a5a30',.5,.6,24,1.2);return}
 if(n!='punch')return;
 if(a.fury>0){furyPunch(a,b);return}
 const c=a.r.cmb2||0,fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,front=(dx*fX+dz*fZ)/d;
 for(let k=2;k<=8;k+=2)pt(a.x+fX*k,a.y+2.4,a.z+fZ*k,3,k%4?'#7dff6a':'#2f9d3a',.25,.2,18,.8);
 if(c==3){ring(a.x,1,a.z,'#7dff6a');shake=.35}
 if(!b.fly&&Math.abs(a.y-b.y)<3.5&&d<9.5&&(c==3||front>(c<2?.35:.7))&&hurt(b,[4,4,6,8][c])){
  pt(b.x,b.y+2.5,b.z,10,'#b8ff6a',.5,.4,20,1);
  if(c==3)launch(b,dx,dz,.7,.3);else{b.stun=16;const pull=c==2?-.18:.05;b.vx=dx/d*pull;b.vz=dz/d*pull}}};
const upd0=upd;upd=function(a,b,i){
 if(a.bind>0){if(a.fly)a.bind=0;else{a.bind--;a.act='';a.vx=a.vz=0;i={mx:0,mz:0}}}
 if(a.ch!='Aquila')return upd0(a,b,i);
 const was=a.act;upd0(a,b,Object.assign({},i,{d:0}));if(a.act=='z'&&was!='z')a.cd[2]=1200;if(a.act=='y'&&was!='y')a.cd[1]=600;
 if(a.act=='punch'&&was!='punch'){a.r.cmb2=fr-(a.last||-99)<45?((a.r.cmb2||0)+1)%4:0}if(a.act=='punch')a.last=fr;
 if(a.act=='x'&&was!='x')a.bv=(a.bv||0)+1;
 waveStep(a,b);plantStep(a,b);seedStep(a,b);
 if(a.r.cuffs)a.r.cuffs.forEach((m,k)=>{m.visible=b.bind>0;m.position.set(b.x,b.y+m.userData.y,b.z);m.rotation.set(Math.PI/2+(k-1)*.25,0,fr*.03*(k%2?1:-1))})};
const seedHud=document.createElement('div');seedHud.style.cssText='display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 52px);left:calc(env(safe-area-inset-left,0px) + 12px);z-index:4;pointer-events:none;background:#000a;color:#ffe14a;border:1px solid #ffe14a;border-radius:10px;padding:4px 10px;font:bold 15px system-ui;direction:ltr';document.body.appendChild(seedHud);
const render0=render;render=function(){render0();const P=me?s:g,off=P&&P.ch=='Aquila';
 $('bz').style.display='';if(off){$('bx').textContent=P.fury>0?'🌿 Thorn Lash':(P.bv||0)%4==3?'🌿×3':'Binding Vines';$('bx').classList.add('w');$('by').textContent=P.fury>0?'🌻 Thorn Cannon':'Thorn Plant';$('by').classList.add('w');$('bz').textContent=P.fury>0?'🦅 Cage Storm':'Falcon Traps';$('bz').classList.add('w')}$('by').style.display='';bd.style.display=off?'none':'flex';$('bc').style.display=P&&P.ch=='BODY'&&sel.style.display=='none'?'flex':'none';if(P&&P.ch=='BODY')$('bc').textContent=P.beast?'🐉':'☄️';$('bc').style.opacity=P&&P.cd&&P.cd[3]?.4:1;
 seedHud.style.display=off&&sel.style.display=='none'?'block':'none';
 if(off){seedHud.textContent='🌰 '+(P.got||0)+' / 4';(P.traps||[]).forEach((q,i)=>{const m=P.r.drops[i];m.visible=!!q.on;if(q.on&&q.t>=40){m.position.set(q.x,.8,q.z);m.rotation.y=fr*.02}})}};
/* ---------- Woods Fury transformation ---------- */
const rig1=rig;rig=function(ch){const o=rig1(ch);if(ch!='Aquila'||!o.sp)return o;
 const skip=new Set();o.vines.forEach(v=>v.segs.forEach(m=>m.traverse(x=>skip.add(x))));
 o.tint=[];o.root.traverse(m=>{if(m.isMesh&&m.material.isMeshLambertMaterial&&!skip.has(m))o.tint.push([m,m.material.color.clone()])});
 o.longHair=o.body.children.filter(m=>Math.abs(m.position.z+.63)<.001);
 const glow=(geo,c,x,y,z,par,rz,op)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op||1,depthWrite:!(op<1),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.z=rz||0;par.add(m);return m};
 o.fx2=[o.body,o.aL,o.aR].map(p=>{const G=new T.Group();G.visible=false;p.add(G);return G});const [B,L,Rr]=o.fx2,box=(w,h,d)=>new T.BoxGeometry(w,h,d),g='#6dff7a',w='#d4ffd0';
 [-.23,.23].forEach(x=>glow(box(.28,.13,.04),'#aaff9a',x,4.02,.58,B));
 /* glowing diamonds down the chest and waist */
 [[.38,3.1,.34],[.12,2.7,.22],[-.14,2.35,.2],[-.4,2.05,.18],[.3,1.75,.15],[.3,1.4,.12]].forEach(([x,y,k])=>{glow(box(k,k,.04),g,x,y,.64,B,.785);glow(box(k*.45,k*.45,.05),'#0b140d',x,y,.65,B,.785)});
 /* runes across the back */
 glow(new T.TorusGeometry(.26,.035,5,18),w,0,3.12,-.56,B);glow(box(.16,.16,.04),w,0,3.12,-.56,B,.785);
 for(let r=0;r<5;r++){const an=(r-2)*.34;for(let k=0;k<6;k++){const d=.42+k*.2;glow(box(k%2?.13:.05,k%3?.06:.12,.04),w,Math.sin(an)*d,3.12-Math.cos(an)*d,-.56-k*.012,B,an+(k%2?.5:-.3))}}
 /* runes on arms and hands, leaf light around the fists */
 [L,Rr].forEach(A=>{for(let k=0;k<7;k++)[.31,-.31].forEach(z=>glow(box(k%2?.3:.1,.06,.03),w,(k%3-1)*.07,-.2-k*.22,z,A,k%2?.4:-.5));
  glow(new T.IcosahedronGeometry(.5,0),g,0,-1.75,0,A,0,.5);for(let k=0;k<9;k++){const t=k*2.4;glow(new T.TetrahedronGeometry(.17),k%2?g:'#2f9d3a',Math.sin(t)*.62,-1.75+Math.cos(t*1.7)*.45,Math.cos(t)*.62,A,t)}});
 /* torn dark cloth and wild hair */
 [[-.55,.5],[.55,.5],[-.45,-.55],[.45,-.55],[0,-.6]].forEach(([x,z],k)=>glow(box(.55,1.7+k%2*.4,.08),'#08120c',x,.95-k%2*.2,z,B,x*.3));
 for(let k=0;k<11;k++){const t=k*.571,m=glow(new T.ConeGeometry(.2,.8,4),'#0a100c',Math.sin(t)*.55,4.75+(k%2)*.15,Math.cos(t)*.45,B);m.rotation.set(Math.cos(t)*.7,0,-Math.sin(t)*.9)}
 /* guard dome: dark bands and green light */
 const D=new T.Group();o.sp.add(D);o.dome=D;D.visible=false;
 glow(new T.SphereGeometry(4,18,10,0,6.283,0,1.75),g,0,.6,0,D,0,.2);
 for(let k=0;k<10;k++){const m=glow(new T.TorusGeometry(4+(k%3)*.08,k<7?.07:.05,4,40),k<7?'#0f2410':'#d8ff4a',0,.9,0,D);m.rotation.set(k<7?.35*(k%3):1.57+(k-8)*.25,k*.45,0)}
 /* arena-wide vines */
 buildGiant(o);buildLash(o);
 o.burst=Array.from({length:20},()=>Array.from({length:12},(_,i)=>{const m=new T.Mesh(box(.42,.42,1),new T.MeshLambertMaterial({color:i%2?'#2f7d32':'#6fdc3a',emissive:'#1d6a22'}));m.visible=false;o.sp.add(m);return m}));
 return o};
function furyStep(a,b,i){if(a.fury>0)a.fury--;
 if(a.heal>0){a.heal--;if(a.hp>0)a.hp=Math.min(120,a.hp+12/300)}
 if(i.d&&!a.fused&&!(a.fury>0)&&!a.act&&!a.fly&&!a.frz&&!a.bind&&a.stun<=0){a.fury=900;a.fused=1;a.fseed=0;a.heal=300;a.root={x:a.x,z:a.z,d:1,hit:0};flash=6;shake=1;ring(a.x,.4,a.z,'#7dff6a');pt(a.x,2.5,a.z,50,'#7dff6a',1.1,.8,40,1.4)}
 const W=a.root,V=a.r.burst;if(!W||!V)return;W.d+=.8;const L=AR*2;
 V.forEach((list,n)=>{const an=n*Math.PI/10,fx=Math.sin(an),fz=Math.cos(an),at=u=>new T.Vector3(W.x+fx*u,Math.sin(u*1.1+n)*1.1-.15,W.z+fz*u);
  list.forEach((m,k)=>{const u=W.d-k*.8,p=at(u);m.visible=u>1&&u<L&&Math.hypot(p.x,p.z)<AR+1;if(!m.visible)return;const p1=at(u+.8);aqV.subVectors(p1,p);m.scale.z=aqV.length()*1.15;m.position.copy(p).add(p1).multiplyScalar(.5);m.quaternion.setFromUnitVectors(aqF,aqV.normalize())});
  const along=(b.x-W.x)*fx+(b.z-W.z)*fz,side=Math.abs((b.x-W.x)*fz-(b.z-W.z)*fx);
  if(!W.hit&&W.d<L&&Math.abs(along-W.d)<1.5&&side<2&&b.y<1.5&&!b.fly){W.hit=1;if(hurt(b,6)){b.bind=150;b.act='';b.vx=b.vz=0;pt(b.x,1,b.z,20,'#46a03a',.5,.5,28,1.1)}}});
 if(W.d>L+10){a.root=null;V.forEach(l=>l.forEach(m=>m.visible=false))}}
const upd1=upd;upd=function(a,b,i){if(a.ch=='Aquila'&&!cs){furyStep(a,b,i);if(a.r.cuffs&&a.root)a.r.cuffs.forEach(m=>m.visible=b.bind>0)}upd1(a,b,i)};
const dark=new T.Color('#0d1710');
const render1=render;render=function(){render1();[g,s].forEach(f=>{if(!f||f.ch!='Aquila'||!f.r.tint)return;const q=f.r,on=f.fury>0;
  if(q.was!==on){q.was=on;q.tint.forEach(([m,c])=>{m.material.color.copy(c);if(on)m.material.color.lerp(dark,.82)});q.fx2.forEach(G=>G.visible=on);q.longHair.forEach(m=>m.visible=!on)}
  q.dome.visible=on&&!!f.gdOn;if(q.dome.visible){q.shield.visible=false;if(q.gsh)q.gsh.visible=false;q.dome.position.set(f.x,f.y,f.z);q.dome.rotation.y=fr*.07}
  if(on&&fr%5==0)pt(f.x+(rnd()-.5)*3,f.y+rnd()*4,f.z+(rnd()-.5)*3,1,'#7dff6a',.05,.2,26,.8)});
 const P=me?s:g;if(P&&P.ch=='Aquila'){bd.style.display='flex';bd.textContent='🌳';bd.style.opacity=P.fused?.35:1;if(P.fused)seedHud.textContent+='  |  🌳 '+(P.fseed||0)+' / 4'}};
/* ---------- Woods Fury: giant emerald falcon + Cage Storm ---------- */
const CZR=4.5,STORM=600;
function buildGiant(r){const lam=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||'#000000',side:T.DoubleSide});
 const lit=(c,op)=>new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,depthWrite:op>=1,fog:false,side:T.DoubleSide});
 const add=(geo,m,par,x,y,z,rx,ry,rz)=>{const q=new T.Mesh(geo,m);q.position.set(x||0,y||0,z||0);q.rotation.set(rx||0,ry||0,rz||0);par.add(q);return q};
 const dk=lam('#14301c','#06140a'),md=lam('#1f5a2c','#0a2410'),em=lam('#3fcf52','#14701f'),crest=lam('#cfe8b0','#3a5a2a'),gold=lam('#c9a032','#3a2a04'),horn=lam('#d8d2a8'),claw=lam('#171717'),glow=lit('#6dff5a',1);
 const F=new T.Group();r.sp.add(F);F.visible=false;const box=(w,h,d)=>new T.BoxGeometry(w,h,d),ball=(R)=>new T.IcosahedronGeometry(R,1);
 /* faces local +z */
 add(ball(1.5),dk,F).scale.set(1,.95,1.5);add(ball(1.15),md,F,0,.25,1.1);
 for(let i=0;i<14;i++){const t=(i%7-3)*.3;add(new T.ConeGeometry(.3,1.3,4),i%3?dk:md,F,Math.sin(t)*1.15,-.45-(i/7|0)*.35,1.35-(i/7|0)*.9,2.4,0,t*.5).scale.z=.4}
 [[-.5,.2,.7],[.05,-.15,-.6],[.5,.25,.5],[-.25,-.55,.9],[.3,-.6,-.8],[0,.45,0]].forEach(([x,y,a])=>{add(box(.6,.07,.07),glow,F,x,y,2.2,0,0,a);add(box(.35,.06,.06),glow,F,x+.2,y+.18,2.18,0,0,a+1.3)});
 const head=new T.Group();head.position.set(0,1.15,2.15);F.add(head);
 add(ball(.85),dk,head).scale.set(1,.95,1.1);
 for(let i=0;i<11;i++){const t=(i-5)*.28;add(new T.ConeGeometry(.17,1.3+(i%2)*.4,4),i%3?crest:md,head,Math.sin(t)*.65,.55+Math.cos(t)*.25,-.35,-2,0,-t*.7).scale.z=.45}
 [-.42,.42].forEach(x=>{add(new T.SphereGeometry(.17,8,6),glow,head,x,.14,.76);add(new T.SphereGeometry(.34,8,6),lit('#6dff5a',.3),head,x,.14,.76);add(box(.55,.14,.25),dk,head,x,.4,.76,0,0,x>0?.4:-.4)});
 add(new T.ConeGeometry(.33,.95,5),horn,head,0,-.14,1.2,1.75);add(new T.ConeGeometry(.14,.45,4),claw,head,0,-.43,1.58,2.9);
 /* wings: arm bone, then three feather rows, green at the tips */
 const feather=(len,w,m,par,x,z,a)=>{const J=new T.Group();J.position.set(x,0,z);J.rotation.y=a;par.add(J);const q=add(new T.ConeGeometry(w,len,4),m,J,0,0,-len/2,-1.5708);q.scale.z=.14;return J};
 const wings=[-1,1].map(v=>{const W=new T.Group();W.position.set(v*1.1,.6,.5);F.add(W);const E=new T.Group();E.position.x=v*4;W.add(E);
  add(box(4.2,.4,.8),dk,W,v*2,0,.2);add(box(4,.3,.55),md,E,v*1.9,0,.15);
  for(let i=0;i<8;i++){feather(3.2,.45,i%2?dk:md,W,v*(.3+i*.52),0,-v*.08);feather(1.5,.4,md,W,v*(.45+i*.5),.3,0).position.y=.18}
  for(let i=0;i<10;i++){const u=i/9,a=-v*(.12+u*u*1.15),x=v*(.2+u*3.7),len=3.4+Math.sin(u*2.4)*1.6;feather(len,.42,i%2?dk:md,E,x,0,a);
   const tip=feather(len*.45,.3,em,E,x-Math.sin(a)*len*.72,-Math.cos(a)*len*.72,a);tip.position.y=-.05;if(i%2==0)feather(1.6,.3,crest,E,x,.35,a*.5).position.y=.16}
  return[W,E,v]});
 /* long tail and golden talons */
 for(let i=0;i<9;i++){const t=(i-4)*.13;feather(4.6-Math.abs(i-4)*.35,.42,i%3==0?gold:i%2?md:dk,F,t*2,-1.5,-t)}
 const legs=[-.65,.65].map(x=>{const L=new T.Group();L.position.set(x,-1.05,.2);F.add(L);add(new T.ConeGeometry(.5,1.3,5),dk,L,0,-.35,0,Math.PI);add(new T.CylinderGeometry(.17,.14,1,6),gold,L,0,-1.3,0);
  [[-.45,.45],[0,.55],[.45,.45],[0,-.5]].forEach(([tx,tz])=>{add(box(.15,.15,.75),gold,L,tx*.6,-1.85,tz*.6,0,Math.atan2(tx,tz),0);add(new T.ConeGeometry(.1,.55,4),claw,L,tx*1.15,-2.02,tz*1.15,Math.PI-tz*.9,0,tx*.9)});return L});
 /* wind: expanding rings and streaks */
 const gusts=Array.from({length:5},()=>{const m=add(new T.TorusGeometry(1,.012,4,56),lit('#e8ffe0',.5),r.sp,0,0,0,Math.PI/2);m.visible=false;return m});
 const streaks=Array.from({length:36},()=>{const m=add(box(.08,.08,2),lit('#d8ffd0',.55),r.sp);m.visible=false;return m});
 /* the four cage zones */
 const zones=Array.from({length:7},()=>{const G=new T.Group();r.sp.add(G);G.visible=false;
  add(new T.CircleGeometry(CZR,40),lit('#2fdc48',.28),G,0,.06,0,-Math.PI/2);
  [CZR,CZR*.66].forEach((R,k)=>add(new T.RingGeometry(R-(k?.1:.28),R,48),lit('#8aff6a',.9),G,0,.08,0,-Math.PI/2));
  const buds=Array.from({length:12},(_,i)=>{const a=i*.5236;return add(new T.ConeGeometry(.3,1.2,5),i%2?em:md,G,Math.sin(a)*(CZR-.4),.55,Math.cos(a)*(CZR-.4))});
  const C3=new T.Group();r.sp.add(C3);C3.visible=false;
  for(let i=0;i<10;i++){const a=i*.6283,V=(R,y)=>new T.Vector3(Math.sin(a)*R,y,Math.cos(a)*R),b=add(new T.TubeGeometry(new T.CatmullRomCurve3([V(2.2,0),V(2.5,2.6),V(1.8,4.8),V(0,6)]),24,.17,5,false),i%2?md:em,C3);
   for(let k=1;k<4;k++)add(new T.ConeGeometry(.14,.65,4),crest,C3,Math.sin(a)*(2.45-k*.2),k*1.2,Math.cos(a)*(2.45-k*.2),Math.cos(a)*-1.4,0,Math.sin(a)*1.4)}
  [1.4,3.6].forEach(y=>add(new T.TorusGeometry(2.4,.13,5,32),md,C3,0,y,0,Math.PI/2));
  return{G,buds,cage:C3}});
 r.giant={F,head,wings,legs,gusts,streaks,zones,k:0,big:.95,phase:0,pos:new T.Vector3(),want:new T.Vector3(),ready:0}}
function castStorm(a,b){
 /* the falcon takes the far edge of the arena, opposite the opponent; the cages lie along the wind's path */
 let d=Math.hypot(b.x,b.z),ux=-b.x/d,uz=-b.z/d;if(d<3){d=Math.hypot(a.x-b.x,a.z-b.z)||1;ux=(a.x-b.x)/d;uz=(a.z-b.z)/d}
 const F={x:ux*(AR-2),z:uz*(AR-2)},dx=F.x-b.x,dz=F.z-b.z,L=Math.hypot(dx,dz),px=-dz/L,pz=dx/L;
 const zones=[[.18,1],[.3,-6],[.42,6],[.54,-1.5],[.66,8],[.78,-8],[.9,0]].map(([u,off])=>{let x=b.x+dx*u+px*off,z=b.z+dz*u+pz*off;const r=Math.hypot(x,z),max=AR-CZR;if(r>max){x*=max/r;z*=max/r}return{x,z,hit:0,t:0}});
 a.storm={t:0,zones,fx:F.x,fz:F.z};shake=.6;flash=3;if(a===(me?s:g))zones.forEach(z=>{ring(z.x,.4,z.z,'#7dff6a');pt(z.x,.4,z.z,10,'#7dff6a',.9,.8,34,1.5)})}
function stormStep(a,b){const S=a.storm;if(!S)return;S.t++;
 /* gentle wind toward the falcon: ramps up, always weaker than running speed */
 if(S.t>60&&S.t<360&&!over&&!b.bind){const dx=S.fx-b.x,dz=S.fz-b.z,d=Math.hypot(dx,dz);
  if(d>5){const v=Math.min(d-5,.095*Math.min(1,(S.t-60)/90)*Math.min(1,(360-S.t)/40)*(b.gdOn?.5:1));b.x+=dx/d*v;b.z+=dz/d*v}}
 S.zones.forEach(q=>{if(q.hit){const k=++q.t;
   if(k<=80&&k%20==0&&!over){if(hurt(b,3))pt(b.x,b.y+2,b.z,12,'#b8ff6a',.6,.5,22,1.1)}return}
  if(S.t>30&&S.t<STORM&&!over&&!b.fly&&b.y<.8&&Math.hypot(b.x-q.x,b.z-q.z)<CZR-.6){q.hit=1;q.cx=b.x;q.cz=b.z;shake=.6;flash=2;ring(b.x,.4,b.z,'#7dff6a');pt(b.x,1,b.z,30,'#46a03a',.9,.8,30,1.3);
   if(hurt(b,4)){b.bind=80;b.act='';b.vx=b.vz=0}}});
 if(S.t>=STORM&&S.zones.every(q=>!q.hit||q.t>90))a.storm=null}
/* drawing only: the falcon glides behind the fight, then drops to beat its wings over a zone */
function giantDraw(f){const q=f.r,N=q.giant;if(!N)return;const S=f.storm,on=f.fury>0||!!S;
 N.k+=((on?1:0)-N.k)*.05;const vis=N.k>.02;N.F.visible=vis;if(q.bird)q.bird.visible=!vis;
 const down=!!S&&S.t<390,flap=down&&S.t>55,o=f===g?s:g;
 if(vis){const W=N.want;
  if(down)W.set(S.fx,7+Math.sin(N.phase)*.6,S.fz);
  else{const a=fr*.012;W.set((g.x+s.x)/2-Math.sin(camA)*13+Math.cos(camA)*Math.sin(a)*11,11+Math.sin(fr*.03),(g.z+s.z)/2-Math.cos(camA)*13-Math.sin(camA)*Math.sin(a)*11)}
  if(!N.ready){N.ready=1;N.pos.set(f.x,f.y+4,f.z)}
  const px=N.pos.x,pz=N.pos.z;N.pos.lerp(W,down?.07:.04);N.F.position.copy(N.pos);N.big+=((down?1.5:.95)-N.big)*.05;N.F.scale.setScalar(Math.max(.05,N.k)*N.big);
  const vx=N.pos.x-px,vz=N.pos.z-pz,yaw=flap?Math.atan2(o.x-S.fx,o.z-S.fz):Math.hypot(vx,vz)>.01?Math.atan2(vx,vz):N.F.rotation.y;
  N.F.rotation.order='YXZ';N.F.rotation.y+=Math.atan2(Math.sin(yaw-N.F.rotation.y),Math.cos(yaw-N.F.rotation.y))*.12;
  N.F.rotation.x+=((flap?-.45:.08)-N.F.rotation.x)*.08;
  N.phase+=flap?.2:.085;const w=Math.sin(N.phase),amp=flap?.75:.38;
  N.wings.forEach(([A,E,v])=>{A.rotation.z=v*(w*amp+.15);E.rotation.z=v*Math.sin(N.phase-.9)*amp*.8;A.rotation.y=flap?-v*Math.cos(N.phase)*.25:0});
  N.legs.forEach(L=>L.rotation.x=flap?-.5:.9);N.head.rotation.x=flap?.4:.12}
 else N.ready=0;
 const wind=!!S&&S.t>60&&S.t<360,back=wind?Math.atan2(-S.fx,-S.fz):0;
 N.gusts.forEach((m,i)=>{m.visible=wind;if(!wind)return;const u=(S.t/65+i/5)%1;m.position.set(S.fx,.4+i*.25,S.fz);m.scale.setScalar(3+(1-u)*52);m.material.opacity=Math.sin(u*Math.PI)*.45});
 N.streaks.forEach((m,i)=>{m.visible=wind;if(!wind)return;const u=(S.t/55+hsh(i))%1,an=back+(hsh(i+50)-.5)*1.3,d=3+(1-u)*58;
  m.position.set(S.fx+Math.sin(an)*d,.6+hsh(i+99)*5,S.fz+Math.cos(an)*d);m.rotation.y=an;m.scale.z=1+u*2;m.visible=Math.hypot(m.position.x,m.position.z)<AR});
 N.zones.forEach((V,i)=>{const z=S&&S.zones[i];V.G.visible=!!z&&f===(me?s:g);V.cage.visible=!!z&&!!z.hit&&z.t<95;if(!z)return;
  const rise=Math.min(1,S.t/25)*Math.min(1,Math.max(.05,(STORM+30-S.t)/30));V.G.position.set(z.x,0,z.z);V.G.scale.set(rise,1,rise);V.G.rotation.y=fr*.006*(i%2?1:-1);
  V.buds.forEach((m,k)=>{m.visible=!z.hit;m.scale.y=1+Math.sin(fr*.12+k)*.3});
  if(V.cage.visible){const k=Math.min(1,z.t/10)*Math.min(1,(95-z.t)/12);V.cage.position.set(z.cx,0,z.cz);V.cage.scale.set(1,Math.max(.02,k),1)}})}
const upd2=upd;upd=function(a,b,i){upd2(a,b,i);if(a.ch=='Aquila'&&!cs)stormStep(a,b)};
const render2=render;render=function(){if(g)[g,s].forEach(f=>{if(f&&f.ch=='Aquila')giantDraw(f)});render2()};
/* ---------- Woods Fury X: Thorn Lash (thorn vines seize, coil and hurl) ---------- */
const LN=5,LS=30;
function buildLash(r){const lam=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e});
 const m1=lam('#1f6b2c','#0a2e10'),m2=lam('#2f8a36','#0e3a14'),th=lam('#10381a','#1c5a22'),box=new T.BoxGeometry(.34,.34,1),cone=new T.ConeGeometry(.13,.75,4);
 r.lash=Array.from({length:LN},(_,n)=>Array.from({length:LS},(_,i)=>{const m=new T.Mesh(box,n%2?m1:m2),c=new T.Mesh(cone,th),an=i*2.4+n;
  c.position.set(Math.cos(an)*.36,Math.sin(an)*.36,0);c.rotation.z=an-1.5708;m.add(c);m.visible=false;r.sp.add(m);return m}))}
function castLash(a,b){a.lash={t:0,b,st:0,x:a.x,y:a.y+2.6,z:a.z,yaw:a.yaw};shake=.5;ring(a.x,.4,a.z,'#7dff6a');pt(a.x,2.5,a.z,24,'#2f8a36',.8,.6,26,1.2)}
/* st 0: vines shoot out, 1: coiled and lifted, 2: thrown to the arena edge, 3: vines pull back */
function lashStep(a){
 const Y=a.yank;if(Y){const b=Y.b,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1,left=14-Y.t++;
  if(d>4){const v=(d-4)/left;b.x-=dx/d*v;b.z-=dz/d*v}b.vx=b.vz=0;if(Y.t>=14||a.lash||over)a.yank=null}
 const L=a.lash;if(!L)return;const b=L.b;L.t++;const hold=()=>{b.bind=3;b.act='';b.vx=b.vy=b.vz=0};
 const go=st=>{L.st=st;L.t=0};
 if(L.st==0){const dx=b.x-L.x,dy=b.y+2.5-L.y,dz=b.z-L.z,d=Math.hypot(dx,dz);
  L.yaw+=clamp(Math.atan2(Math.sin(Math.atan2(dx,dz)-L.yaw),Math.cos(Math.atan2(dx,dz)-L.yaw)),-.07,.07);
  L.x+=Math.sin(L.yaw)*.85;L.z+=Math.cos(L.yaw)*.85;L.y+=clamp(dy,-.3,.3);
  if(!over&&Math.hypot(b.x-L.x,b.z-L.z)<2.2&&Math.abs(b.y+2.5-L.y)<3){
   if(hurt(b,5)){go(1);L.gx=b.x;L.gy=b.y;L.gz=b.z;hold();shake=.7;flash=2;pt(b.x,b.y+2.5,b.z,24,'#46a03a',.7,.6,26,1.3)}else go(3)}
  else if(L.t>44)go(3);return}
 if(L.st==1){hold();if(L.two){if(L.an===undefined){L.an=Math.atan2(b.x-a.x,b.z-a.z);L.r=Math.hypot(b.x-a.x,b.z-a.z)}
    /* whirl the captive around Aquila, faster and faster */
    const u=Math.min(1,L.t/48),an=L.an+u*u*12.566,R=L.r+(6-L.r)*Math.min(1,u*3);
    let x=a.x+Math.sin(an)*R,z=a.z+Math.cos(an)*R;const r=Math.hypot(x,z);if(r>AR-3){x*=(AR-3)/r;z*=(AR-3)/r}
    b.x=x;b.z=z;b.y=Math.min(1,L.t/12)*2;if(L.t%4==0)pt(x,b.y+2,z,3,'#f4ff9a',.3,.3,18,.9);if(L.t%16==0){shake=Math.max(shake,.25);ring(a.x,2,a.z,'#7dff6a')}}
   else{b.x=L.gx;b.z=L.gz;b.y=L.gy+Math.min(1,L.t/20)*3}L.x=b.x;L.y=b.y+2.5;L.z=b.z;
  if(L.t>=(L.two?48:50)){go(2);
   /* fling away from the caster to the rim; if the rim is too close, fling right across the field */
   let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;
   const rim=()=>{const R=AR-3,p=b.x*dx+b.z*dz,c=b.x*b.x+b.z*b.z-R*R;return Math.max(0,-p+Math.sqrt(Math.max(0,p*p-c)))};
   let k=rim();if(L.short){
    /* short toss: just enough to get out of close range; slide along the rim if the wall is in the way */
    const ax=dx,az=dz;let best=-1;for(const an of [0,.8,-.8,1.6,-1.6,2.4,-2.4]){const x=ax*Math.cos(an)-az*Math.sin(an),z=ax*Math.sin(an)+az*Math.cos(an);let tx=b.x+x*13,tz=b.z+z*13;const r=Math.hypot(tx,tz);if(r>AR-3){tx*=(AR-3)/r;tz*=(AR-3)/r}const gap=Math.hypot(tx-a.x,tz-a.z);
     if(gap>best){best=gap;L.tx=tx;L.tz=tz}if(gap>=13)break}k=Math.hypot(L.tx-b.x,L.tz-b.z)||1;dx=(L.tx-b.x)/k;dz=(L.tz-b.z)/k}
   else if(k<18){dx=-dx;dz=-dz;k=rim()}
   L.sx=b.x;L.sy=b.y;L.sz=b.z;L.ex=b.x+dx*k;L.ez=b.z+dz*k;shake=.6;ring(b.x,b.y+2,b.z,'#d8ffb0')}return}
 if(L.st==2){hold();const u=Math.min(1,L.t/(L.short?22:34));b.x=L.sx+(L.ex-L.sx)*u;b.z=L.sz+(L.ez-L.sz)*u;b.y=L.sy*(1-u)+Math.sin(u*Math.PI)*(L.short?3:6);
  if(fr%2==0)pt(b.x,b.y+2,b.z,3,'#7dff6a',.4,.4,18,1);
  if(u>=1){b.y=0;b.bind=0;shake=1;flash=3;ring(b.x,.3,b.z,'#7dff6a');pt(b.x,.5,b.z,40,'#7a5a30',1.2,.8,34,1.6);
   if(!over&&hurt(b,9))b.stun=Math.max(b.stun,30);go(3)}return}
 if(L.t>18)a.lash=null}
/* drawing only */
function lashDraw(f){const V=f.r.lash;if(!V)return;const L=f.lash;
 if(!L){V.forEach(l=>l.forEach(m=>m.visible=false));return}
 const b=L.b,S=new T.Vector3(f.x,f.y+2.7,f.z),E=new T.Vector3(L.x,L.y,L.z);
 if(L.st==2)E.lerp(S,Math.min(1,L.t/14));
 const coil=L.st==1?Math.min(1,L.t/16):0,keep=L.st==3?Math.max(0,1-L.t/18):1;
 const dir=E.clone().sub(S),len=dir.length()||1,side=new T.Vector3(dir.z,0,-dir.x).normalize(),amp=Math.min(5,1.2+len*.3)*(1-coil*.4);
 V.forEach((list,n)=>{if(L.two&&n!=1&&n!=3){list.forEach(m=>m.visible=false);return}const lane=n-(LN-1)/2,split=coil>0?.55:1;
  const at=u=>{if(u<=split){const v=u/split,w=Math.sin(v*Math.PI),an=v*6.283*(1+n%3*.5)+n*1.7+fr*.11;
     const p=S.clone().addScaledVector(dir,v).addScaledVector(side,(lane*.9+Math.sin(an)*.6)*w*amp);
     p.y=Math.max(.2,p.y+(Math.cos(an)*amp*.55+(n%2?1:-.4))*w);
     if(coil>0){const c=new T.Vector3(b.x+Math.sin(n*1.256)*1.5,b.y+.5+n,b.z+Math.cos(n*1.256)*1.5);p.lerp(c,v*v*v)}return p}
    const v=(u-split)/(1-split),an=n*1.256+v*6.283*1.25*coil+fr*.14,R=(2.3-coil*.8)*b.sz;
    return new T.Vector3(b.x+Math.sin(an)*R,b.y+(.5+n+v*.7)*b.sz,b.z+Math.cos(an)*R)};
  list.forEach((m,i)=>{const u=i/LS;m.visible=u<keep;if(!m.visible)return;const p=at(u),q=at((i+1)/LS),d=q.clone().sub(p),l=d.length();
   m.position.copy(p).add(q).multiplyScalar(.5);m.quaternion.setFromUnitVectors(aqF,d.normalize());const w=1-u*.4;m.scale.set(w,w,Math.max(.05,l*1.12))})})}
const upd3=upd;upd=function(a,b,i){const was=a.act;upd3(a,b,i);if(a.ch=='Aquila'&&!cs){if(a.act=='x'&&was!='x'&&a.fury>0)a.cd[0]=600;lashStep(a)}};
const render3=render;render=function(){if(g)[g,s].forEach(f=>{if(f&&f.ch=='Aquila')lashDraw(f)});render3()};
/* ---------- Woods Fury basic attack: twin binding vines, new four-hit pattern ---------- */
const rig3=rig;rig=function(ch){const o=rig3(ch);if(ch!='Aquila'||!o.sp||!o.vines)return o;
 const lam=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e});
 const M=[lam('#0f3d2a','#062014'),lam('#1fae6a','#0c5a34')];
 const v0=o.vines[0],tip0=v0.tip;o.tint=o.tint.filter(([m])=>m!==tip0);
 const twin={v:-1,segs:v0.segs.map(m=>{const c=m.clone(false);c.material=m.material;c.visible=false;m.parent.add(c);return c}),tip:tip0.clone()};tip0.parent.add(twin.tip);twin.tip.visible=false;
 o.whips=[v0,twin].map(V=>({V,base:v0.segs.map(m=>m.material),tipBase:tip0.material}));
 o.whipM=M;o.tipM=new T.MeshBasicMaterial({color:'#f4ff9a'});
 return o};
const pose1=pose;pose=function(a){pose1(a);if(a.ch!='Aquila')return;const q=a.r;if(!q.whips)return;const on=a.fury>0;
 if(q.whipOn!==on){q.whipOn=on;q.whips.forEach(W=>{W.V.segs.forEach((m,i)=>{m.material=on?q.whipM[i%2]:W.base[i];m.visible=on||W.V.v>0});W.V.tip.material=on?q.tipM:W.tipBase;W.V.tip.visible=on||W.V.v>0;W.V.tip.scale.setScalar(on?1.8:1)})}
 if(!on)return;const ok=!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn,atk=ok&&a.act=='punch';if(ok&&(a.act=='x'||a.act=='y'||a.act=='z'))return;
 const t=atk?a.t/26:0,w=clamp((t-.2)/.4,0,1),c=q.cmb2||0,ext=atk?Math.sin(clamp((t-.12)/.8,0,1)*Math.PI):0;
 if(atk){const r=c==3?-1.6:c==2?-1.1:-1.5;q.aR.rotation.x=q.aL.rotation.x=r;q.body.rotation.set(c==3?.2:c==2?w*.45:.1,c==1?w*6.283:0,0)}
 q.whips.forEach(({V})=>{const v=V.v,arm=v>0?q.aR:q.aL,rx=arm.rotation.x,hx=arm.position.x,hy=arm.position.y-1.65*Math.cos(rx),hz=-1.65*Math.sin(rx),N=V.segs.length;
  const P=u=>{const arc=Math.sin(u*Math.PI),an=u*10-fr*.14+(v>0?0:3);
   /* idle: both whips coil and rise like snakes */
   let x=hx+v*(u*1.6+Math.cos(an)*u*.7),y=Math.max(.2,hy-u*2+Math.sin(u*4.5)*u*2.6),z=hz+Math.sin(an)*u*.8;
   if(ext){let X,Y,Z;
    if(c==0){X=hx*(1-u)+v*arc*(5-8*w);Y=hy+(2.6-hy)*u+v*arc*(1.4-2.8*w);Z=hz+u*9}              /* cross cut */
    else if(c==1){const g=w*6.9+(v<0?3.1416:0)-u*1.3,R=u*9.5;X=Math.sin(g)*R;Z=Math.cos(g)*R;Y=1.9+Math.sin(u*7+g)*.35}   /* whirlwind */
    else if(c==2){X=hx*(1-u)+v*(arc*3*(1-w)+Math.sin(u*u*12)*u*u*1.3);Y=hy*(1-u)+.7*u+Math.cos(u*u*12)*u*u*.4;Z=hz+u*9}       /* low ankle snare */
    else{X=hx*(1-u)+v*(arc*(7-6*w)+Math.sin(u*u*9.4)*u*w*1.8);Y=hy+(2.6-hy)*u+v*Math.cos(u*u*9.4)*u*w;Z=hz+u*9.5}   /* two-sided snare */
    x+=(X-x)*ext;y+=(Y-y)*ext;z+=(Z-z)*ext}
   return new T.Vector3(x,y,z)};
  let p0=P(0);V.segs.forEach((m,i)=>{const p1=P((i+1)/N);aqV.subVectors(p1,p0);const len=aqV.length()||.01;m.position.copy(p0).addScaledVector(aqV,.5);m.quaternion.setFromUnitVectors(aqF,aqV.normalize());m.scale.set(1.5-i*.05,1.5-i*.05,len*1.12);p0=p1});
  const busy=!!(a.lash&&a.lash.two);V.segs.forEach(m=>m.visible=!busy);V.tip.visible=!busy;V.tip.position.copy(p0);V.tip.rotation.y=fr*.3})};
function furyPunch(a,b){const c=a.r.cmb2||0,fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,front=(dx*fX+dz*fZ)/d;
 const reach=[10,10,13,11][c],cone=[.35,-2,.75,.2][c];
 for(let k=2;k<=8;k+=2){const g=c==1?k*.785:0,s=c==1?7:k;pt(a.x+(c==1?Math.sin(g):fX)*s,a.y+2,a.z+(c==1?Math.cos(g):fZ)*s,3,k%4?'#f4ff9a':'#1fae6a',.3,.25,18,.9)}
 if(c==1){ring(a.x,1.5,a.z,'#b8ff6a');shake=.25}
 if(c==2)shake=.25;
 if(c==3){shake=.45}
 if(!b.fly&&Math.abs(a.y-b.y)<3.5&&d<reach&&front>cone&&hurt(b,[5,5,7,4][c])){pt(b.x,b.y+2.5,b.z,14,'#f4ff9a',.6,.5,22,1.1);
  if(c==3){if(!a.lash&&!over){a.lash={t:0,st:1,two:1,short:1,b,x:b.x,y:b.y+2.5,z:b.z,gx:b.x,gy:b.y,gz:b.z,yaw:a.yaw};b.bind=3;b.act='';b.vx=b.vy=b.vz=0;ring(b.x,b.y+2,b.z,'#f4ff9a');flash=2}}else if(c==2){a.yank={b,t:0};b.stun=30;b.act='';b.vx=b.vz=0;ring(b.x,.4,b.z,'#7dff6a')}else{b.stun=16;b.vx=dx/d*(c?.14:-.05);b.vz=dz/d*(c?.14:-.05)}}}
document.getElementById('ca').onclick=()=>start('Aquila');
document.getElementById('cb').onclick=()=>start('BODY');
{const E=i=>document.getElementById(i),MD=['اختر شخصيتك — قتال عادي ضد الكمبيوتر','اختر شخصيتك — الخصم دمه لا نهائي، لا يتحرك ولا يهاجم'];
 const setM=m=>{MODE=m;E('mV').classList.toggle('on',!m);E('mT').classList.toggle('on',!!m);E('mdd').textContent=MD[m]};setM(0);
 E('mV').onclick=()=>setM(0);E('mT').onclick=()=>setM(1);
 E('chb').onclick=()=>{E('mm').style.display='none';E('chs').style.display='flex';E('lg').style.display='none'};
 E('bk').onclick=()=>{E('mm').style.display='flex';E('chs').style.display='none';E('lg').style.display='flex'};
 E('tx').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();TR=0;E('tx').style.display='none';netEnd();clear();sel.style.display='flex';msg.innerHTML=''})}

document.getElementById('ct').onclick=()=>start('TODO');
/* ---------- character screen ---------- */
{const E=id=>document.getElementById(id),st=document.createElement('style');
 st.textContent='#chs{width:100vw;max-width:100%;padding-top:34px}#chs .cards{display:flex;flex-wrap:nowrap;gap:12px;width:100%;overflow-x:auto;justify-content:safe center;touch-action:pan-x pan-y;padding:4px 12px;box-sizing:border-box}#chs .card{flex:0 0 min(29vw,260px);min-width:170px}#chs .card .ab{display:none}'+
 '#inf{display:none;position:fixed;inset:0;z-index:7;background:#0b0a16;color:#fff;padding:8px;box-sizing:border-box;gap:8px;direction:ltr;flex-direction:row-reverse}#inf .l{flex:0 0 40%;display:flex;flex-direction:column;gap:6px;min-height:0}#inf canvas{position:static;flex:1 1 0;height:0;min-height:0;width:100%;border-radius:12px;background:radial-gradient(#33406a,#14132a)}#inf .l div{display:flex;gap:8px}#inf button{flex:1;margin:0;padding:8px;font:bold 15px system-ui;border:2px solid #fff;border-radius:10px;color:#fff;background:#444;width:auto}#inf .ab{flex:1;overflow-y:auto;touch-action:pan-y;min-height:0}#inf.zm .l{flex:1 1 100%}#inf.zm .ab,#inf.zm #infs{display:none}#inf.zm canvas{touch-action:none;cursor:grab}';
 document.head.appendChild(st);E('ca').closest('.card').parentNode.classList.add('cards');
 const box=document.createElement('div');box.id='inf';box.innerHTML="<div class='l'><b id='infn' style='text-align:center;font:bold 18px system-ui'></b><canvas></canvas><div><button id='infb' aria-label='رجوع' >⬅ رجوع</button><button id='infe' aria-label='عرض عن قرب' style='flex:0 0 56px;font-size:20px'>👁</button><button id='infs' style='background:#1f8a4c'>▶ ابدأ</button></div></div><div class='ab' id='infd'></div>";document.body.appendChild(box);
 const cv=box.querySelector('canvas'),cache={},sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100),l1=new T.DirectionalLight('#fff',.8);l1.position.set(4,8,8);sc.add(new T.HemisphereLight('#fff','#556',.8),l1);cam.position.set(0,3.6,13);cam.lookAt(0,2.7,0);
 let R2=null,cur=null,raf=0,t=0,zm=0,V;
 /* close-up viewer: drag = turn, pinch / wheel = zoom, two fingers or right drag = up and down */
 const home=()=>{V={yaw:-.35,pit:.1,d:13,y:2.7}},lim=(v,a,b)=>Math.max(a,Math.min(b,v)),pts=new Map();home();
 const view=()=>{cam.position.set(0,V.y+Math.sin(V.pit)*V.d,Math.cos(V.pit)*V.d);cam.lookAt(0,V.y,0)};
 const zoom=k=>{V.d=lim(V.d*k,3,18)},zmode=on=>{zm=on;box.classList.toggle('zm',!!on);E('infe').textContent=on?'✖ إغلاق العرض':'👁';E('infe').style.flex=on?'1':'0 0 56px';pts.clear();home();view()};
 E('infe').onclick=()=>zmode(!zm);
 cv.addEventListener('pointerdown',e=>{if(!zm)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY})});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!zm||!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(pts.size==1){if(e.buttons&2)V.y=lim(V.y+dy*V.d*.0015,0,5.5);else{V.yaw+=dx*.012;V.pit=lim(V.pit+dy*.008,-.5,1.2)}}
  else{const o=[...pts].find(([id])=>id!=e.pointerId)[1],a=Math.hypot(p.x-o.x,p.y-o.y),b=Math.hypot(e.clientX-o.x,e.clientY-o.y);if(a>10&&b>10)zoom(a/b);V.y=lim(V.y+dy*V.d*.0008,0,5.5)}
  p.x=e.clientX;p.y=e.clientY;view()});
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,e=>pts.delete(e.pointerId)));
 cv.addEventListener('wheel',e=>{if(!zm)return;e.preventDefault();zoom(e.deltaY>0?1.1:.9);view()},{passive:false});
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 const build=ch=>{const q=rig(ch),G=new T.Group();scene.remove(q.root,q.sh,q.ice,q.shield,q.ball,q.orb);if(q.sp)scene.remove(q.sp);G.add(q.root);[q.we,q.wa,q.fx].forEach(m=>m&&(m.visible=false));
  if(ch=='Aquila'){const v=q.vines[0],hx=q.aR.position.x,P=u=>new T.Vector3(hx+Math.sin(u*9)*u*.9,Math.max(.15,1.7-u*3.4),u*.9);
   v.segs.forEach((m,i)=>{const a=P(i/18),b=P((i+1)/18),d=b.clone().sub(a);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.z=d.length()*1.15;m.quaternion.setFromUnitVectors(aqF,d.normalize())});v.tip.position.copy(P(1));q.aR.rotation.x=-.35;G.add(q.bird)}
  if(ch=='Amin'){q.aL.rotation.z=-.2;q.aR.rotation.z=.2;[q.amSpk,q.amGlow].forEach(a=>a&&a.forEach(m=>m.visible=false))}
  sc.add(G);return{G,q}};
 const loop=()=>{raf=requestAnimationFrame(loop);t++;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv._w!==w||cv._h!==h){cv._w=w;cv._h=h;R2.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  cur.q.root.rotation.y=zm?V.yaw:Math.sin(t*.015)*.8-.2;if(cur.q.bird){cur.q.bird.position.set(2.1,5+Math.sin(t*.07)*.25,0);cur.q.bird.rotation.y=-.5;cur.q.wg.forEach(([r,e,v])=>{r.rotation.z=v*Math.sin(t*.2)*.6;e.rotation.z=v*Math.sin(t*.2-.9)*.4})}R2.render(sc,cam)};
 const close=()=>{zmode(0);box.style.display='none';cancelAnimationFrame(raf)};
 const open=(ch,id,name)=>{zmode(0);box.style.display='flex';E('infn').textContent=name;E('infd').innerHTML=E(id).innerHTML;E('infd').scrollTop=0;E('infs').onclick=()=>{close();start(ch)};
  try{R2=R2||new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});for(const k in cache)cache[k].G.visible=false;cur=cache[ch]=cache[ch]||build(ch);cur.G.visible=true;cancelAnimationFrame(raf);loop()}catch(e){console.error(e)}};
 E('infb').onclick=close;
 window.openInfo=open;
 E('cb').onclick=()=>open('BODY','abB','Abdelah');E('ct').onclick=()=>open('TODO','abT','TODO');E('ca').onclick=()=>open('Aquila','abA','Aquila — Forest Friend');E('cH').onclick=()=>open('Hidaya','abH','Hidaya — Earth Seer')}
function clear(){TSP.forEach(m=>m.visible=false);(CM||[]).forEach(c=>{c.on=0;c.g.visible=false});FZ=[];if(FZM)FZM.visible=false;[g,s].forEach(f=>f&&(f.burn=0));FN=null;if(HRT)HRT.G.visible=false;endDoms();DR.forEach(q=>{q.t=0;q.m.visible=false});[g,s].forEach(f=>f&&f.cl&&unrig(f.cl));cs=null;wt=0;WT.visible=false;K.jh=0;ING.forEach(q=>{q.t=0;q.m.visible=false});SH.forEach(q=>q.m.visible=false);[g,s].forEach(f=>f&&scene.remove(f.r.root,f.r.sh,f.r.ice,f.r.shield,f.r.ball,f.r.orb,f.r.sp,f.r.ish,f.r.gsp,f.r.wsh,f.r.vsh,f.r.gsh,f.r.aura,f.r.aura2,f.r.nk,f.r.dgG&&f.r.dgG.g));[g,s].forEach(f=>f&&unrig(f));BMS.forEach(m=>m.visible=false);FD.visible=false;g=s=null;over=0;dom.on=0;dm.visible=false;ice=0;stage=0;stT=0;iwReset();pdReset();PJ.forEach(p=>{p.on=0;p.m.visible=false});IP.forEach(p=>{p.l=0;p.m.visible=false});CR.forEach(m=>m.visible=false);OS.forEach(m=>m.visible=false)}
function start(ch,o2){sel.style.display='none';clear();TR=MODE;$('tx').style.display=TR?'block':'none';const o=o2||(ch=='BODY'?'TODO':'BODY');g=mkF(-8,0,ch,0);s=mkF(8,0,o,1);[g,s].forEach(f=>{if(f.ch!='TODO')return;f.spare=[0,1].map(()=>{const n=scene.children.length,r=mergeRig(rig('TODO'));return{r,list:scene.children.slice(n)}})});hs=0;shake=0;zf=1;zfT=1;zT=0;flash=0;intro=130;bd.style.display='flex';bd.textContent=ch=='BODY'?'👹':'👁';
 document.getElementById('hn').textContent=DN(ch);document.getElementById('sn').textContent=DN(o);msg.innerHTML=TR?'🎯 TRAINING<br>'+DN(ch):DN(ch)+'<br>VS<br>'+DN(o);
 document.getElementById('bx').textContent=ch=='TODO'?'⏩':'X';document.getElementById('by').textContent=ch=='TODO'?'❄':'Volc Rush';document.getElementById('by').classList.toggle('w',ch!='TODO')}
/* ---------- pvp (lockstep: both phones run the same game, only inputs are sent) ---------- */
/* relay: both phones talk through a public MQTT server (same interface as the old direct link) */
class Peer{constructor(id){this.id=typeof id=='string'?id:null;this.me=Math.random().toString(36).slice(2,10);this.h={};this.c=null;this.subs=new Set();if(typeof mqtt=='undefined')return;
  const m=this.m=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:2000,connectTimeout:8000,keepalive:20});let up=0;
  const ready=()=>{if(!up&&!this.destroyed){up=1;clearTimeout(this.w);this.emit('open')}};
  if(this.id)this.subs.add(this.id+'/h');
  m.on('connect',()=>{if(this.destroyed)return;
   if(this.subs.size){let left=this.subs.size;this.subs.forEach(t=>m.subscribe(t,e=>{if(!e&&--left<=0&&!up)ready()}))}
   else if(!up)ready()});
  m.on('message',(t,b)=>{let d;try{d=JSON.parse(b.toString())}catch(e){return}this.got(d)});
  this.w=setTimeout(()=>{if(!up){this.destroy();this.emit('error',{type:'network'})}},12000)}
 on(e,f){this.h[e]=f}emit(e,a){if(this.h[e])this.h[e](a)}
 reconnect(){if(this.m&&!this.destroyed)this.m.reconnect()}
 pub(t,d,q=1){if(this.m&&!this.destroyed)this.m.publish(t,JSON.stringify(d),{qos:q})}
 mk(to,from){const h={},c={open:false,from,on:(e,f)=>h[e]=f,emit:(e,a)=>{if(h[e])h[e](a)},
   send:d=>this.pub(to,{t:'d',from:this.me,d},d.l?0:1),close:()=>{if(c.dead)return;c.dead=1;c.open=false;clearInterval(c.j);if(!this.destroyed)this.pub(to,{t:'bye',from:this.me})}};return c}
 connect(id){const c=this.c=this.mk(id+'/h',null),mine=id+'/g/'+this.me,join=()=>this.pub(id+'/h',{t:'join',from:this.me});
  this.subs.add(mine);
  this.m.subscribe(mine,e=>{if(e||c.dead)return;join();c.j=setInterval(join,2000)});return c}
 got(d){let c=this.c;
  if(d.t=='join'&&this.id){const to=this.id+'/g/'+d.from;if(c&&!c.dead&&c.from==d.from){this.pub(to,{t:'ok'});return}
   const n=this.mk(to,d.from);this.emit('connection',n);if(!n.dead){this.c=n;n.open=true;this.pub(to,{t:'ok'});n.emit('open')}return}
  if(!c||c.dead||(this.id&&d.from!=c.from))return;
  if(d.t=='ok'){if(!c.open){c.open=true;clearInterval(c.j);c.emit('open')}}
  else if(d.t=='d')c.emit('data',d.d);else if(d.t=='bye'){c.dead=1;c.open=false;c.emit('close')}}
 destroy(){if(this.destroyed)return;if(this.c)this.c.close();this.destroyed=true;clearTimeout(this.w);if(this.m)this.m.end()}}
const VER=41;let net=null,peer=null,me=0,link=null;let DL=24;const PR=['jump','punch','x','y','z','d','v','c','h','tg','ab'],$=id=>document.getElementById(id);
let room=null,tries=0,tmr=0;
const say=t=>$('ps').textContent=t,save=v=>{try{v?localStorage.setItem('magiRoom',JSON.stringify(v)):localStorage.removeItem('magiRoom')}catch(e){}};
const stopGo=()=>{if(room&&room.go){clearInterval(room.go.t);room.go=null}};
function drop(){stopGo();clearTimeout(tmr);if(link&&link.pc)link.pc.close();link=null;if(peer){const q=peer;peer=null;q.destroy()}}
function netEnd(m){const was=net;net=null;me=0;stopGo();room=null;save();drop();ui();if(m){if(was){clear();sel.style.display='flex';msg.innerHTML=''}$('pv').style.display='block';say(m)}}
function ui(){$('p1').style.display=room?'none':'block';$('lb').style.display=room?'block':'none';if(!room)return;const R=room;if(!R.ch2||R.ch2==R.ch)R.ch2=R.ch=='BODY'?'TODO':'BODY';const o=R.ch2;
 $('pk').innerHTML='';if(R.role&&R.ch)['BODY','TODO','Aquila','Amin'].filter(c=>c!=R.ch).forEach(c=>{const b=document.createElement('button');b.className='pb';b.textContent=(c==o?'✔ ':'')+DN(c);b.style.background=c==o?'#1f8a4c':'#444';b.onclick=()=>{R.ch2=c;R.want=c;R.r[1]=0;send({pick:c});ui()};$('pk').append('  ',b)});
 $('lc').textContent=R.code+(R.ping?' | ping '+Math.round(R.ping)+'ms':'')+(R.in?open_(link)?' | مباشر ✅':' | عبر الخادم':'');[0,1].forEach(k=>{const here=k==R.role||R.in;
  $('l'+k).textContent=(k?'الضيف':'Host')+(k==R.role?' (أنت)':'')+': '+(here?(R.ch?DN(k?o:R.ch)+' دخل ✔ — '+(R.r[k]?'READY ✅':'لم يجهز ⏳'):'دخل ✔'):R.role?'لم يتم الاتصال به بعد ⚠':'بانتظار الدخول…')});
 $('rd').textContent=R.r[R.role]?'إلغاء Ready':'Ready';$('rd').disabled=!R.in||!!R.go;$('rd').style.opacity=R.in&&!R.go?1:.4;
 const ok=R.in&&R.r[0]&&R.r[1]&&!R.go;$('go').style.display=R.role?'none':'inline-block';$('go').disabled=!ok;$('go').style.opacity=ok?1:.4}
const send=d=>{if(link&&link.open)link.send(d)},sync=()=>{send({lob:{ch:room.ch,ch2:room.ch2,r:room.r}});ui()};
function localIn(){const kx=(KD.d||KD.arrowright?1:0)-(KD.a||KD.arrowleft?1:0),ky=(KD.s||KD.arrowdown?1:0)-(KD.w||KD.arrowup?1:0);
 let jx=K.mx||kx,jy=K.my||ky;const l=Math.hypot(jx,jy);if(l<.15)jx=jy=0;else if(l>1){jx/=l;jy/=l}
 const c=Math.cos(camA),n=Math.sin(camA),i={mx:+(c*jx+n*jy).toFixed(3),mz:+(-n*jx+c*jy).toFixed(3),guard:K.guard||KD.f?1:0,jh:K.jh||KD[' ']?1:0,ph:K.ph||KD.j?1:0};
 PR.forEach(k=>{i[k]=K[k]?1:0;K[k]=0});return i}
/* inputs go in small bundles and are repeated until the other phone confirms them, so a lost message cannot freeze the match */
const enc=i=>[i.mx,i.mz,PR.reduce((v,k,b)=>v|(i[k]?1<<b:0),0)|(i.guard?2048:0)|(i.jh?4096:0)|(i.ph?8192:0)];
const dec=e=>{const i={mx:e[0],mz:e[1],guard:e[2]&2048?1:0,jh:e[2]&4096?1:0,ph:e[2]&8192?1:0};PR.forEach((k,b)=>i[k]=e[2]>>b&1);return i};
function flush(N){const l=[],t=Date.now();for(let n=N.ack;n<N.sent&&l.length<90;n++)l.push(enc(N.my[n]));fast({a:N.f,n:N.ack,l,t,e:N.lt||0,h:N.lt?t-N.la:0,m:Math.min(N.mm,N.mp)});N.out=N.sent;N.at=Date.now()}
function recv(d){const N=net,t=Date.now();N.got++;N.ack=Math.max(N.ack,d.a);d.l.forEach((e,k)=>{const n=d.n+k;if(n>=N.f&&!N.their[n]){N.their[n]=dec(e);N.mm=Math.min(N.mm,n-N.f)}});
 if(d.t){N.lt=d.t;N.la=t}if(d.e){const r=t-d.e-(d.h||0);if(r>0&&r<5000)N.rtt=N.rtt?N.rtt*.8+r*.2:r}if(typeof d.m=='number')N.rm=d.m;for(;N.low<Math.min(N.ack,N.f);N.low++)delete N.my[N.low]}
/* each phone sends its inputs further ahead when the other phone reports they arrive late, and closer when they arrive early */
function adapt(N){const t=Date.now();if(t-N.wt<1000)return;N.wt=t;N.mp=N.mm;N.mm=99;const m=N.rm;if(m==null)return;
 if(m<1||m>=99)N.dl=Math.min(45,N.dl+3);else if(m<3)N.dl=Math.min(45,N.dl+1);else if(m>8)N.dl=Math.max(4,N.dl-1)}
function avail(){const N=net;let a=0;while(a<20&&N.their[N.f+a])a++;return a}
function netIn(){const N=net;adapt(N);while(N.sent<N.f+N.dl){N.my[N.sent]=localIn();N.sent++}
 if(N.sent-N.out>=3||Date.now()-N.at>100)flush(N);
 const o=N.their[N.f];if(!o){if(!N.wait){N.wait=Date.now();N.st++}else if(Date.now()-N.wait>15000&&over<=70)netEnd('انقطع الاتصال');else if(Date.now()-N.wait>2000&&over<=70)msg.innerHTML='<small>بانتظار صديقك… (وصل: '+N.got+')</small>';return 0}
 if(N.wait){N.wait=0;if(!intro&&!over)msg.innerHTML=''}
 const m=N.my[N.f],both=me?[o,m]:[m,o];delete N.their[N.f];N.f++;
 both.forEach((i,k)=>PR.forEach(x=>{if(i[x])N.pend[k][x]=1}));return both}
function take(i,k){const r=Object.assign({},i,net.pend[k]);PR.forEach(x=>r[x]=net.pend[k][x]||0);net.pend[k]={};return r}
function startPvp(c,host,side,dl,o2){DL=dl||24;start(host,o2);me=side;s.ai=0;[g,s].forEach(f=>f.top=6);dom.t=0;dom.lk=0;fr=0;
 net={c,f:0,sent:DL,ack:DL,low:0,out:DL,at:0,got:0,my:{},their:{},pend:[{},{}],wait:0,dl:DL,mm:99,mp:99,wt:Date.now(),rm:null,st:0,rtt:0,lt:0,la:0};for(let k=0;k<DL;k++)net.my[k]=net.their[k]={mx:0,mz:0};
 const mine=(side?s:g).ch;$('pv').style.display='none';bd.textContent=mine=='BODY'?'👹':'👁';$('bx').textContent=mine=='TODO'?'⏩':'X';$('by').textContent=mine=='TODO'?'❄':mine=='Amin'?'Y':'Volc Rush';$('by').classList.toggle('w',mine!='TODO'&&mine!='Amin')}
/* reliable start handshake: Host retries {start} until Guest ACKs {started} or reports version mismatch */
function launchPvp(){if(!room||room.role||!room.in||!link||!link.open||room.go)return;
 const dl=room.ping?clamp(Math.ceil((room.ping/2+40)/16.7),5,45):14,sid=Date.now(),ch=room.ch,o=room.ch2;
 const pkt={start:ch,o,dl,v:VER,sid};let n=0;
 const go={ch,o,dl,sid,t:0};room.go=go;
 const push=()=>{if(!room||room.go!==go||!link||!link.open){stopGo();ui();return}
  if(++n>12){stopGo();say('لم يستجب صديقك لبدء المباراة، تأكد من اتصاله وحاول الضغط على Start مجدداً');ui();return}
  send(pkt);if(open_(link))fast(pkt)};
 say('جارٍ بدء المباراة مع صديقك…');ui();push();go.t=setInterval(push,500)}
window.launchPvp=launchPvp;
/* direct phone-to-phone channel, set up through the relay; the relay stays as the fallback */
const open_=c=>c&&c.dc&&c.dc.readyState=='open';
function fast(d){const c=link;if(open_(c)){c.dc.send(JSON.stringify(d));if(net&&net.wait&&Date.now()-net.wait>1000)c.send(d)}else send(d)}
function rtc(c,sig){if(typeof RTCPeerConnection=='undefined')return;
 const post=()=>{let done=0;const f=()=>{if(!done&&link===c){done=1;c.send({rtc:c.pc.localDescription})}};c.pc.onicegatheringstatechange=()=>{if(c.pc.iceGatheringState=='complete')f()};setTimeout(f,5000)};
 const use=d=>{d.onopen=()=>{c.dc=d;if(link===c&&room&&!net){room.ping=0;fast({hb:Date.now()});ui()}};d.onmessage=e=>c.emit('data',JSON.parse(e.data))};
 if(!c.pc){c.pc=new RTCPeerConnection({iceServers:ICE});c.pc.ondatachannel=e=>use(e.channel);
  if(!room.role){use(c.pc.createDataChannel('g',{ordered:false,maxRetransmits:0}));c.pc.createOffer().then(o=>c.pc.setLocalDescription(o)).then(post)}}
 if(sig)c.pc.setRemoteDescription(sig).then(()=>{if(sig.type=='offer')return c.pc.createAnswer().then(a=>c.pc.setLocalDescription(a)).then(post)}).catch(()=>{})}
function lost(){stopGo();if(link&&link.pc)link.pc.close();link=null;if(net)netEnd('خرج صديقك من الغرفة');else if(room){room.in=0;room.r=[0,0];room.want='';ui();if(room.role){say('انقطع الاتصال، تتم إعادة المحاولة…');retry()}else say('خرج صديقك، الغرفة ما زالت مفتوحة')}}
function wire(c){link=c;
 c.on('open',()=>{if(link!==c||!room)return;clearTimeout(tmr);tries=0;room.in=1;room.last=Date.now();say('');send({hb:Date.now()});room.role?ui():sync();rtc(c)});
 c.on('data',d=>{if(link!==c)return;
  if(d.rm!==undefined&&room){if(window.onRm)window.onRm(d.rm);return}
  if(d.started&&room&&!room.role&&room.go&&(!d.sid||d.sid===room.go.sid)){
   const go=room.go;stopGo();if(window.shExit)window.shExit(0);window.RM&&(RM.me=RM.them=0);window.pmHide&&pmHide();startPvp(c,go.ch,0,go.dl,go.o);return}
  if(d.verBad&&room&&!room.role&&room.go){stopGo();say('نسخة صديقك مختلفة عن نسختك. حدّثا الصفحة كلاكما ثم أعيدا المحاولة');ui();return}
  if(d.start&&room&&room.role){
   if(d.sid&&room.sid===d.sid){send({started:1,sid:d.sid});return}
   if(d.v!==VER){send({verBad:VER});say('نسخة صديقك مختلفة عن نسختك. حدّثا الصفحة كلاكما ثم أعيدا المحاولة');return}
   if(net&&over<=70)return;
   room.sid=d.sid||Date.now();send({started:1,sid:room.sid});if(open_(c))fast({started:1,sid:room.sid});
   if(window.shExit)window.shExit(0);window.RM&&(RM.me=RM.them=0);window.pmHide&&pmHide();startPvp(c,d.start,1,d.dl,d.o);return}
  if(net){if(d.l)recv(d);return}
  if(!room)return;room.last=Date.now();
  if(d.rtc)rtc(c,d.rtc);if(d.hb)fast({echo:d.hb});if(d.echo){const t=Date.now()-d.echo;room.ping=room.ping?room.ping*.6+t*.4:t;ui()}
  if(d.lob&&room.role){room.ch=d.lob.ch;room.r=d.lob.r;
   if(room.want&&room.want!=room.ch&&d.lob.ch2!=room.want){room.ch2=room.want;send({pick:room.want})}
   else{room.ch2=d.lob.ch2;if(room.want==d.lob.ch2)room.want=''}
   ui()}
  if('rdy' in d&&!room.role){if(d.pick&&d.pick!=room.ch)room.ch2=d.pick;room.r[1]=d.rdy;sync()}
  else if(d.pick&&!room.role&&d.pick!=room.ch){room.ch2=d.pick;room.r[1]=0;sync()}});
 c.on('close',()=>{if(link===c)lost()})}
function retry(){clearTimeout(tmr);if(!room||net)return;if(++tries>40){say('لم ينجح الاتصال. تأكد أن صديقك داخل الغرفة، ثم اخرج وحاول مجدداً');return}tmr=setTimeout(openRoom,3000)}
function openRoom(){drop();if(!room)return;if(typeof mqtt=='undefined'){say('تعذر تحميل مكتبة الاتصال، تأكد من الإنترنت وأعد فتح اللعبة');return}
 const id='magigame-pvp-'+room.code,q=peer=room.role?new Peer(null,PEER_OPT):new Peer(id,PEER_OPT);
 q.on('open',()=>{if(peer!==q||!room)return;if(room.role){wire(q.connect(id,{reliable:true}));tmr=setTimeout(()=>{if(room&&!room.in){say('خطأ 2: صاحب الغرفة لا يرد (محاولة '+(tries+1)+'). تأكد أن الرمز صحيح وأنه ضغط TODO أو BODY وبقي داخل الغرفة');retry()}},20000)}else if(!room.in){tries=0;say('الغرفة جاهزة، أرسل الرمز لصديقك')}});
 q.on('connection',c=>{if(peer!==q||net||(link&&link.open)){c.close();return}wire(c)});
 q.on('disconnected',()=>setTimeout(()=>{if(peer===q&&!q.destroyed&&q.disconnected)q.reconnect()},1000));
 q.on('error',e=>{if(peer!==q||net||!room||room.in)return;say(e.type=='peer-unavailable'?'خطأ 1: الرمز غير موجود الآن (محاولة '+(tries+1)+'). تأكد أن صاحب الغرفة داخلها':e.type=='unavailable-id'?'الرمز ما زال محجوزاً، إعادة المحاولة…':'لا يمكن الوصول إلى الخادم، إعادة المحاولة…');if(room.role||q.destroyed)retry()})}
function enter(role,code,ch){room={role,code,ch,r:[0,0],in:0,last:0,want:'',go:null,sid:0};tries=0;save(role?null:{code,ch,t:Date.now()});ui();say('جارٍ الاتصال…');openRoom()}
const typed=()=>/^\d{4}$/.test($('cd').value.trim())?$('cd').value.trim():'';
$('hA').onclick=()=>enter(0,typed()||''+(1000+Math.random()*9000|0),'Aquila');$('hT').onclick=()=>enter(0,typed()||''+(1000+Math.random()*9000|0),'TODO');$('hB').onclick=()=>enter(0,typed()||''+(1000+Math.random()*9000|0),'BODY');
$('hM').onclick=()=>enter(0,typed()||''+(1000+Math.random()*9000|0),'Amin');
$('jn').onclick=()=>typed()?enter(1,typed(),''):say('اكتب الرمز المكون من 4 أرقام');
$('rd').onclick=()=>{const k=room.role;room.r[k]=room.r[k]?0:1;if(k){send({rdy:room.r[1],pick:room.ch2});ui()}else sync()};
$('go').onclick=()=>{if(room&&room.in&&room.r[0]&&room.r[1]&&link&&link.open)launchPvp()};
$('cp').onclick=()=>{const t=room.code;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>say('تم نسخ الرمز'),()=>say('احفظ الرمز: '+t))};
$('tp').onclick=()=>{say('');ui();$('pv').style.display='block'};$('pc').onclick=()=>{netEnd();$('pv').style.display='none'};
setInterval(()=>{if(!room||net||!room.in)return;fast({hb:Date.now()});if(Date.now()-room.last>25000){const c=link;lost();if(c)c.close()}},2000);
document.addEventListener('visibilitychange',()=>{if(document.hidden||!room||net)return;room.last=Date.now();if(!peer||peer.destroyed)openRoom();else if(peer.disconnected)peer.reconnect()});
/* reopen my room if the phone closed the game */
try{const v=JSON.parse(localStorage.getItem('magiRoom'));if(v&&Date.now()-v.t<600000){$('pv').style.display='block';enter(0,v.code,v.ch)}}catch(e){}
/* ---------- loop ---------- */
let camP=new T.Vector3(0,8,-20);
function step(){let NI=0;if(net){NI=netIn();if(!NI)return false}fr++;
 if(intro>0){intro--;if(!intro)msg.innerHTML='';return}
 if(cs){csStep();if(net)net.pend=[{},{}];else K.jump=K.punch=K.x=K.y=K.z=K.d=K.tg=K.ab=0;PL.forEach(p=>{if(p.l>0&&!--p.l)p.m.visible=false});RG.forEach(q=>{if(q.l>0){q.l--;q.m.scale.addScalar(.28);q.m.material.opacity=q.l/26;if(!q.l)q.m.visible=false}});return}
 if(hs>0){hs--;return}
 if(FN){fnStep();PL.forEach(p=>{if(p.l>0&&!--p.l)p.m.visible=false});RG.forEach(q=>{if(q.l>0){q.l--;q.m.scale.addScalar(.28);q.m.material.opacity=q.l/26;if(!q.l)q.m.visible=false}});return}
 volStep();cloneStep();
 ingStep();iwStep();fpStep();if(wt>0)wt--;
 if(over)over++;if(shake>0)shake=Math.max(0,shake-.03);if(flash>0)flash--;
 if(zT>0){zT--;if(!zT){zfT=1;fw=0}}zf+=(zfT-zf)*.2;
 if(stT>0){stT--;if(!stT)stage=0}
 const sa=Math.sin(camA),ca=Math.cos(camA),fX=-sa,fZ=-ca,rX=-fZ,rZ=fX;
 const kx=(KD.d||KD.arrowright?1:0)-(KD.a||KD.arrowleft?1:0),ky=(KD.s||KD.arrowdown?1:0)-(KD.w||KD.arrowup?1:0);
 let jx=K.mx||kx,jy=K.my||ky;const jl=Math.hypot(jx,jy);if(jl<.15){jx=jy=0}else if(jl>1){jx/=jl;jy/=jl}
 const inp={mx:rX*jx+fX*-jy,mz:rZ*jx+fZ*-jy,jump:K.jump,punch:K.punch,x:K.x,y:K.y,z:K.z,d:K.d,v:K.v,c:K.c,h:K.h,tg:K.tg,ab:K.ab,guard:K.guard||KD.f,jh:K.jh||KD[' '],ph:K.ph||KD.j};if(!NI)K.jump=K.punch=K.x=K.y=K.z=K.d=K.v=K.c=K.h=K.tg=K.ab=0;
 if(NI){const A0=take(NI[0],0),A1=take(NI[1],1);upd(g,s.cl||s,over?{}:A0);upd(s,g.cl||g,over?{}:A1)}else{upd(g,s.cl||s,over?{}:inp);upd(s,g.cl||g,over||TR?{}:ai());if(TR&&s){s.hp=120;s.gp=60}}
 [g,s].forEach((f,k)=>{if(f.ch!='BODY'||f.beamT<=0)return;let o=k?g:s;o=o.cl||o;f.beamT--;if(f.beast)for(let q=0;q<3;q++){const an=rnd()*6.28,rr=Math.sqrt(rnd())*AR;pt(Math.sin(an)*rr,.3,Math.cos(an)*rr,1,'#ff6a1a',.1,.7,34,2.2)}
  if(over||f.beamT%6)return;const fX=Math.sin(f.yaw),fZ=Math.cos(f.yaw);mult=f.beast?1.5:1;let hit=0;
  if(f.beast)hit=hurt(o,2.5);else{const dx=o.x-f.x,dz=o.z-f.z;if(dx*fX+dz*fZ>0&&Math.abs(dx*fZ-dz*fX)<4.2&&o.y<6)hit=hurt(o,2.5)}
  mult=1;if(hit){if(f.beast)o.stun=Math.max(o.stun,8);pt(o.x,o.y+2,o.z,6,'#ff7a1a',.6,.5,20,1.3)}});
 cmStep();fzStep();[g,s].forEach((f,k)=>spStep(f,k));PJ.forEach(p=>{if(!p.on)return;p.l--;const b=p.tgt;
  if(p.home){const dx=b.x-p.x,dy=b.y+2.5-p.y,dz=b.z-p.z,d=Math.hypot(dx,dy,dz)||1;p.vx=dx/d*.55;p.vy=dy/d*.55;p.vz=dz/d*.55}
  p.x+=p.vx;p.y+=p.vy;p.z+=p.vz;p.vy-=p.g;p.m.position.set(p.x,p.y,p.z);if(p.type=='rock')p.m.rotation.x+=.2;if(p.type=='wball'){p.m.rotation.y+=.3;p.m.scale.setScalar(1+.12*Math.sin(p.l*.8));if(GQ!='low'&&p.l%2==0)pt(p.x,p.y,p.z,1,p.l%4?'#5fc8ff':'#ffffff',.15,.1,16,.7)}
  if(Math.hypot(b.x-p.x,b.z-p.z)<2+b.sz*.5&&Math.abs(p.y-(b.y+2.5))<3&&!b.fly&&!over){pjHit(p,b);p.on=0}
  else if(p.y<.2||p.l<=0){if(p.type=='rock')dust(p.x,p.z,4);if(p.type=='tspear')spLand(p,0);p.on=0}
  if(!p.on)p.m.visible=false});
 IP.forEach(p=>{if(p.l<=0)return;p.l--;p.m.material.opacity=Math.min(1,p.l/60)*.7;if(p.l<=0)p.m.visible=false});
 if(dom.on){dom.t++;const t=dom.t;if(t<=90){dom.r=AR*t/90;dm.visible=false;
  {const an=rnd()*6.28,rr=dom.r*1.7*(.9+rnd()*.15);pt((dom.x||0)+Math.sin(an)*rr,.4,(dom.z||0)+Math.cos(an)*rr,1,rnd()<.5?'#d8e6f2':'#9fb8cc',.08,.05,40,2.2)}
  }const o=[g,s].find(f=>f.ch!='TODO');
  if(t==90){ice=1;dm.visible=false;flash=1;pt(0,1,0,12,'#eef9ff',.6,.2,50,1)}
  if(t==180&&o&&!over){dom.lk=60;o.frz=60;o.wtrap=0;o.act='';o.fly=0;o.spin=0;o.vx=o.vz=0;spark(o.x,o.y+3,o.z,18,'#ffffff')}
  if(dom.lk>0)dom.lk--;
  if(t>=dom.len){dom.on=0;ice=0;dm.visible=false;dom.lk=0}}
 PL.forEach(p=>{if(p.l<=0)return;p.l--;p.m.position.x+=p.vx;p.m.position.z+=p.vz;p.vy-=.02;p.m.position.y=Math.max(.15,p.m.position.y+p.vy);p.vx*=.98;p.vz*=.98;if(p.l<=0)p.m.visible=false});
 RG.forEach(r=>{if(r.l<=0)return;r.l--;r.m.scale.addScalar(.28);r.m.material.opacity=r.l/26;r.m.lookAt(cam.position);if(r.l<=0)r.m.visible=false})}
/* water body: every part is water, lighter parts stay lighter so the shape reads; the surface shimmers */
const WA=C('#1f8fe8'),WB=C('#c4f2ff'),WE=C('#0a3a70');
const BA=C('#4a0008'),BB=C('#e5303c'),BE=C('#5a0008'),BT=C('#000000');
function waterTint(q,bl){bl=bl||0;q.mats.forEach((m,n)=>{if(m.l===undefined)m.l=(m.o.r+m.o.g+m.o.b)/3;const lm=m.l*.55+.06*Math.sin(fr*.15+n*.7);m.m.color.copy(WA).lerp(WB,lm);m.m.emissive.copy(WE);if(bl>0){BT.copy(BA).lerp(BB,lm);m.m.color.lerp(BT,bl);m.m.emissive.lerp(BE,bl)}m.m.transparent=true;m.m.opacity=.72})}
/* water form: the frost push is drawn as a wave. Same hit area and timing as the ice blocks, only the look changes */
const WV=new T.Group();WV.visible=false;scene.add(WV);const FOAM=[];
{const curl=(r,w,from,len,col,op)=>{const g2=new T.CylinderGeometry(r,r,w,20,1,true,from,len);g2.rotateZ(Math.PI/2);const m=new T.Mesh(g2,new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:2}));m.position.y=1.25;WV.add(m)};
 curl(1.9,5.4,-.55,Math.PI+.55,'#2a9df4',.7);curl(1.4,5.6,-.3,Math.PI+.2,'#0f5fc0',.6);curl(2.02,5.2,-.55,1.5,'#d4f4ff',.65);
 [[1.5,-2.2],[.9,-3.3],[.45,-4.2]].forEach(([h,z])=>{const m=new T.Mesh(new T.BoxGeometry(5,h,1.15),bm('#1f86e8',.5));m.position.set(0,h/2,z);WV.add(m)});
 for(let n=0;n<14;n++){const m=new T.Mesh(new T.SphereGeometry(.22+(n%3)*.09,6,5),bm('#ffffff',.9));WV.add(m);FOAM.push(m)}}
function waveDraw(){const w=!!push.water,t=ING[5].t;
 ING.forEach(q=>{q.m.scale.set(w?1.9:1,w?.32:1,w?1.1:1);q.m.material.color.set(w?'#35a6ff':'#aee8ff');q.m.material.opacity=w?.55:.85;if(w)q.m.position.y=.42});
 WV.visible=w&&t>0&&!cs;if(!WV.visible)return;
 const e=55-t,d=Math.min(3+Math.min(e,15)/3*3.2+Math.max(0,e-15)*.12,Math.max(3,AR-Math.hypot(push.x0,push.z0)));
 WV.position.set(push.x0+push.fX*d,0,push.z0+push.fZ*d);WV.rotation.y=push.yaw;WV.scale.set(1,Math.max(.05,Math.min(1,(e+3)/9)*Math.min(1,t/16)),1);
 FOAM.forEach((m,n)=>m.position.set((n/13-.5)*5.2,.75+Math.sin(fr*.5+n*1.7)*.3,1.75+Math.sin(fr*.4+n)*.25))}
/* fixed light count: toggling lights forces three.js to recompile shaders (the big frame drops) */
const LP=[new T.PointLight('#ff6a1a',0,9),new T.PointLight('#ff7a1a',0,60)];LP.forEach(l=>scene.add(l));let warmed=null;
function syncLights(){LP.forEach((l,k)=>{l.intensity=0;l.visible=GQ!='low';[g,s].forEach(f=>{const q=f.r,src=k?q.nkP&&q.nkP.lt:q.sl;if(!src)return;src.visible=false;
 for(let p=src.parent;p;p=p.parent)if(!p.visible)return;if(src.intensity>l.intensity){l.intensity=src.intensity;src.updateWorldMatrix(true,false);l.position.setFromMatrixPosition(src.matrixWorld)}})})}
const camT=new T.Vector3(),cmT=C('#fff'),TX=(el,v)=>{if(el.textContent!==v)el.textContent=v};
function render(){
 waveDraw();
 if(!g||!g.r||!s||!s.r){R.render(scene,cam);return}
 pose(g);pose(s);[g,s].forEach(f=>f.cl&&pose(f.cl));if(FN)fnPose();
 [g,s].forEach(f=>{const q=f.r;q.root.visible=q.sh.visible=!(f.act=='c'&&f.cB&&f.t>=60&&f.t<108);dgUpd(f,q);if(f.act=='c'&&f.cB&&f.t>=60&&f.t<108&&q.sword)q.sword.visible=false;if(!q.we)return;q.we.visible=!!f.water;q.sp.visible=f.ch=='Aquila'&&!(cs&&cs.f===f);
  if(f.water)waterTint(q,f.bl||0);
  if(cs&&cs.f===f){const k=clamp((cs.t-220)/70,0,1);q.root.visible=k>0;q.sh.visible=k>0;q.root.scale.set(1,Math.max(.01,k),1)}});
 const P0=me?s:g;[g,s].forEach(f=>{const c=f.cl;if(!c)return;const q=c.r;q.we.visible=true;q.sp.visible=false;waterTint(q,f.bl||0);
  if(f===P0)f.r.mats.forEach(m=>m.m.opacity=.2);else f.r.root.visible=f.r.sh.visible=f.r.shield.visible=f.r.ice.visible=false});
 TX($('bx'),P0.ch=='TODO'?'push':'SD Charge');$('bx').classList.add('w');TX($('bz'),P0.water?'👥'+P0.clones:P0.ch=='TODO'?'transform':'Volc Beam');$('bz').classList.toggle('w',!P0.water);
 ['hud','pad'].forEach(id=>document.getElementById(id).style.visibility=cs||FN?'hidden':'visible');
 const Q=me?s:g,V=f=>f.cl&&f!==Q?f.cl:f,A1=V(g),B1=V(s),mx=(A1.x+B1.x)/2,mz=(A1.z+B1.z)/2,sep=Math.hypot(A1.x-B1.x,A1.z-B1.z);
 const tgt=Math.atan2(B1.x-A1.x,B1.z-A1.z)+(me?-1:1)*Math.PI/2;let dA=tgt-camA;dA=Math.atan2(Math.sin(dA),Math.cos(dA));camA+=dA*.06;
 const cx=mx+(fx-mx)*fw*.6,cz=mz+(fz-mz)*fw*.6,sc=Math.max(g.sz,s.sz),dist=clamp(14+sep*.8,16,36)*zf*(.8+sc*.2)*(wt?1.15:1)*([g,s].some(f=>f.storm&&f.storm.t<390)?1.3:1);
 camP.lerp(camT.set(cx+Math.sin(camA)*dist,5+sep*.18+dist*.1,cz+Math.cos(camA)*dist),.12);cam.position.copy(camP);
 if(shake>0){cam.position.x+=(rnd()-.5)*shake*2;cam.position.y+=(rnd()-.5)*shake*2}
 cam.lookAt(cx,2.4,cz);tfCam(cx,cz);
 sun.position.set(cx-30,40,cz+20);sun.target.position.set(cx,0,cz);
 if(cs){const k=clamp((cs.t-100)/110,0,1),X=cs.x*(1-k),Z=cs.z*(1-k);cam.position.set(X+Math.sin(camA)*17,8,Z+Math.cos(camA)*17);cam.lookAt(X,2,Z);camP.copy(cam.position)}
 if(FN){const F=FN,mx=(F.w.x+F.b.x)/2,mz=(F.w.z+F.b.z)/2,px=Math.cos(F.yaw),pz=-Math.sin(F.yaw),cd=F.t>150&&F.t<180?7:9;cam.position.set(mx+px*cd,4.2,mz+pz*cd);if(shake>0){cam.position.x+=(rnd()-.5)*shake;cam.position.y+=(rnd()-.5)*shake}cam.lookAt(mx,F.t>=75&&F.t<175?3.4:2.6,mz);camP.copy(cam.position)}
 WT.visible=false;
 scene.background.lerp(wt>0?skyR:ice?skyC:stage?skyB:skyA,.06);scene.fog.color.copy(scene.background);gm.color.lerp(wt>0?grG:ice?grC:stage?grB:grA,.06);cm.color.lerp(cmT.set(wt>0?'#8c8c92':ice?'#3a4c66':stage?'#c8742f':'#c9a47e'),.06);
 document.getElementById('hg').style.width=g.hp/1.2+'%';document.getElementById('hsb').style.width=s.hp/1.2+'%';document.getElementById('gg').style.width=g.gp/.6+'%';document.getElementById('gs').style.width=s.gp/.6+'%';const P=me?s:g;document.getElementById('bg').style.opacity=P.gb>0?.4:1;
 [['bx',0],['by',1],['bz',2]].forEach(([id,k])=>document.getElementById(id).style.opacity=P.cd[k]||(k==2&&((P.water&&(!P.clones||P.cl))||P.iceT>0||(P.beast&&P.zb)))?.4:1);
 document.getElementById('bh').style.opacity=P.dcd?.4:1;
 bd.style.opacity=P.ch=='BODY'?(P.beast?.3:P.lava>=100?1:.4):(P.domUsed>=2||(P.dpf&&fr-P.dpf<=900)?.3:1);
 document.getElementById('lvb').style.width=g.lava+'%';document.getElementById('lvs').style.width=s.lava+'%';document.getElementById('lvb').parentNode.style.visibility=g.ch=='BODY'?'visible':'hidden';document.getElementById('lvs').parentNode.style.visibility=s.ch=='BODY'?'visible':'hidden';
 TX($('hn'),DN(g.ch)+(g.ch=='BODY'?(g.beast?' 🌋':''):g.water?' 💧':g.iceT>0?' ❄':'')+(g.slow?' 🐌'+g.slow:'')+(ice&&g.ch!='TODO'?' ❄×8':'')+(net&&!me?' (أنت)':''));
 TX($('sn'),DN(s.ch)+(TR?' ∞':'')+(s.water?' 💧':'')+(s.slow?' 🐌'+s.slow:'')+(ice&&s.ch!='TODO'?' ❄×8':'')+(net&&me?' (أنت)':''));
 if(P.ch=='TODO'){TX(bd,(P.water?'🌕':'👁')+(2-P.domUsed));TX($('by'),P.water?'💧':'❄')}
 {const blk=wt>0&&wOwn&&P!==wOwn&&P.owner!==wOwn;['bx','by','bz','bd','bc'].forEach(id=>$(id).classList.toggle('nx',!!blk));
  if(!window.XM){window.XM=new T.Group();[.785,-.785].forEach(r=>{const m=new T.Mesh(new T.BoxGeometry(2.2,.45,.2),new T.MeshBasicMaterial({color:'#ff2020',depthTest:false,transparent:true}));m.rotation.z=r;m.renderOrder=9;XM.add(m)});scene.add(XM)}
  const vic=wt>0&&wOwn?(wOwn===g?s:g):null;XM.visible=!!vic;if(vic){XM.position.set(vic.x,vic.y+6.6*vic.sz,vic.z);XM.quaternion.copy(cam.quaternion);XM.scale.setScalar(1+.08*Math.sin(fr*.3))}}
 fl.style.opacity=flash>0?flash/6:0;tfV();
 if(over&&!FN){const w=P.hp<=0;const h=over<70?'K.O.':'K.O.<small>'+(w?'خسرت':'فزت!')+' — المس الشاشة للعودة للاختيار</small>';if(msg._h!==h||!msg.firstChild){msg._h=h;msg.innerHTML=h}}
 const o2=[g,s].find(f=>f.ch!='TODO'),op=dom.on?clamp((dom.t-90)/60,0,1)*clamp((dom.len-dom.t)/30,0,1):0,lk=dom.on&&dom.lk>0;
 skyEyeAnim();eyes.visible=op>0;DV.upd(dom.on,dom.on?clamp(dom.t/90,0,1):0,dom.on?clamp((dom.len-dom.t)/40,0,1):0,dom.on?dom.t:0);sil.visible=false;
 if(op>0){const fxv=-Math.sin(camA),fzv=-Math.cos(camA);eyes.position.set(cam.position.x+fxv*130,cam.position.y+10+22*op,cam.position.z+fzv*130);eyes.lookAt(cam.position);
  const tg=o2||g,pv=new T.Vector3(tg.x,tg.y+3,tg.z).project(cam);eyeP.forEach(q=>{q.e.scale.setScalar(Math.max(.05,op));q.lx=clamp(pv.x,-1,1)*.3;q.ly=clamp(pv.y-.2,-1,1)*.26;q.pu.scale.setScalar(q.pu.scale.x+((lk?.46:.4)-q.pu.scale.x)*.06)});
  eyes.updateMatrixWorld(true);
  beams.forEach((m,k)=>{m.visible=false;if(lk){const a=new T.Vector3();eyeP[k].e.getWorldPosition(a);const tp=new T.Vector3(o2.x,o2.y+3,o2.z),len=a.distanceTo(tp);m.position.copy(a).lerp(tp,.5);m.scale.set(1,1,len);m.lookAt(tp);m.material.opacity=.1+.04*Math.sin(fr*.1)}})}
 else beams.forEach(m=>m.visible=false);
 skyOp=op;
 BMS.forEach((m,k)=>{const f=k?s:g,on=f.ch=='BODY'&&f.beamT>0&&!f.beast;m.visible=on;if(on){const fX=Math.sin(f.yaw),fZ=Math.cos(f.yaw),p=1+.15*Math.sin(fr*.9),y=f.y+3.2*f.sz;m.position.set(f.x+fX*46,y,f.z+fZ*46);m.scale.set(p,p,92);m.lookAt(f.x+fX*100,y,f.z+fZ*100)}});
 const bf=[g,s].find(f=>f.ch=='BODY'&&f.beast&&f.beamT>0);FD.visible=!!bf;if(bf)FD.material.opacity=.3+.2*Math.sin(fr*.6);
 yl.intensity=0;if(lk)yl.position.set(o2.x,o2.y+5,o2.z);
 syncLights();if(warmed!==g){warmed=g;R.compile(scene,cam);[g,s].forEach(f=>(f.spare||[]).forEach(p=>scene.remove(...p.list)))}
 R.render(scene,cam)}
let last=performance.now(),acc=0,idleT=0;
function dynRes(dt){if(!g||document.hidden||dt>=50)return;dr.ema+=(dt-dr.ema)*.05;if(++dr.cnt<90)return;dr.cnt=0;const base=GQ=='low'?.55:Math.min(devicePixelRatio||1,GQ=='high'?1.5:1.25);let ns=dr.scale;
 if(dr.ema>21&&ns>.7){ns=Math.max(.7,ns-.1);dr.good=0;dr.need=Math.min(40,(dr.need||4)*2)}else if(dr.ema<17.5&&ns<1){if(++dr.good>=(dr.need||4)){ns=Math.min(1,ns+.1);dr.good=0}}else dr.good=0;
 if(ns!==dr.scale){dr.scale=ns;R.setPixelRatio(base*ns)}}
function loop(n){let dt=Math.min(100,n-last);last=n;dynRes(dt);if(Math.abs(dt-16.67)<1.5)dt=16.67;else if(Math.abs(dt-8.33)<1)dt=8.335;let drew=0;
 if(net){const a=avail();acc+=dt*(a<2?.9:1);let k=0;while(g&&net&&acc>=16.67&&k<2){drew=1;if(step()===false){acc=Math.min(acc,200);break}acc-=16.67;k++}acc=Math.min(acc,200)}
 else{acc+=dt;let k=0;while(g&&acc>=16.67&&k<3){drew=1;if(step()===false){acc=Math.min(acc,50);break}acc-=16.67;k++}acc=Math.min(acc,50)}
 acc=g?acc:0;const idle=!window.inWorld&&(!g||sel.style.display!='none');/* menus: 30 fps */
 if((drew||!g||window.inWorld)&&(!idle||n-idleT>=32)){idleT=n;render()}requestAnimationFrame(loop)}
/* small network meter during online matches */
const nh=document.createElement('div');nh.style.cssText='position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 4px);left:50%;transform:translateX(-50%);font:11px monospace;color:#fff;background:#0008;padding:2px 6px;border-radius:4px;z-index:50;pointer-events:none;display:none;direction:ltr;white-space:nowrap';document.body.appendChild(nh);
setInterval(()=>{if(!net){nh.style.display='none';return}const N=net;nh.style.display='block';nh.textContent=(N.rtt?'ping '+Math.round(N.rtt)+'ms':'ping …')+' | delay '+N.dl+' | stalls '+N.st+(open_(link)?' | P2P':' | relay')},500);
requestAnimationFrame(loop);
