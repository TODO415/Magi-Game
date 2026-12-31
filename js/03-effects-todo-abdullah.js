/* ---------- effects ---------- */
const PL=[],pg=new T.BoxGeometry(.3,.3,.3);
for(let i=0;i<110;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:'#fff'}));m.visible=false;scene.add(m);PL.push({m,l:0})}
function pt(x,y,z,n,col,sp,up,life,sz){for(let i=0;i<n;i++){const p=PL.find(q=>q.l<=0);if(!p)return;p.l=life*(.6+rnd()*.6);p.vx=(rnd()-.5)*sp;p.vz=(rnd()-.5)*sp;p.vy=rnd()*up;p.m.material.color.set(col);p.m.scale.setScalar(sz||1);p.m.position.set(x,y,z);p.m.visible=true}}
const dust=(x,z,n)=>pt(x,.3,z,n,'#dcb872',.4,.25,30,1.6),debris=(x,z,n)=>pt(x,.3,z,n,'#4a3320',.5,.5,42,1),spark=(x,y,z,n,c)=>pt(x,y,z,n,c||'#fff3a0',.7,.4,16,1);
const RG=[];for(let i=0;i<8;i++){const m=new T.Mesh(new T.RingGeometry(.85,1,28),new T.MeshBasicMaterial({color:'#fff',transparent:true,side:2}));m.visible=false;scene.add(m);RG.push({m,l:0})}
function ring(x,y,z,c){const r=RG.find(q=>q.l<=0);if(!r)return;r.l=26;r.m.material.color.set(c||'#fff');r.m.position.set(x,y,z);r.m.scale.setScalar(.5);r.m.visible=true}
const CR=[];for(let i=0;i<5;i++){const m=new T.Mesh(new T.CircleGeometry(2.4,14),new T.MeshBasicMaterial({color:'#4a3018'}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);CR.push(m)}let crI=0;
function crater(x,z){const m=CR[crI++%5];m.position.set(x,.05,z);m.visible=true}
const IP=[];for(let i=0;i<4;i++){const m=new T.Mesh(new T.CylinderGeometry(6,6,.14,22),new T.MeshBasicMaterial({color:'#bfeeff',transparent:true,opacity:.7}));m.visible=false;scene.add(m);IP.push({m,l:0,x:0,z:0,o:''})}
const slowAt=a=>IP.some(p=>p.l>0&&p.o!=a.ch&&Math.hypot(a.x-p.x,a.z-p.z)<6);
const dm=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:'#cfeeff',transparent:true,opacity:.3}));dm.rotation.x=-Math.PI/2;dm.position.y=.09;dm.visible=false;scene.add(dm);
const eyes=new T.Group(),eyeP=[];eyes.visible=false;scene.add(eyes);
[-1,1].forEach(sd=>{const q=mkSkyEye(sd,10);q.e.position.x=sd*16;eyes.add(q.e);eyeP.push(q)});

/* ---- Heart of Frost: upgraded visuals (rune circle, cracked frost floor, rising ice spikes, snowfall, expanding shock ring, dark spirit silhouette) ---- */
const sil=(()=>{const h=new T.Shape();h.moveTo(-36,-34);h.lineTo(-41,8);h.lineTo(-33,52);h.lineTo(-17,24);h.quadraticCurveTo(0,31,17,24);h.lineTo(33,52);h.lineTo(41,8);h.lineTo(36,-34);h.closePath();
 const g2=new T.ShapeGeometry(h),gr=new T.Group();[[1.24,.2],[1.12,.3],[1,.62]].forEach(([sc,op],k)=>{const m=new T.Mesh(g2,new T.MeshBasicMaterial({color:'#070b22',transparent:true,opacity:op,depthWrite:false,fog:false,side:2}));m.scale.set(sc,sc,1);m.position.set(0,-2,-3-k*.1);m.renderOrder=0;m.userData.op=op;gr.add(m)});eyes.add(gr);return gr})();
const DV=(()=>{
 let sd=11;const vr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 /* frost burst: radial streaks from the centre, mottled frost, ragged splashed edge, shattered glass cracks */
 const S=1024,cvs=document.createElement('canvas');cvs.width=cvs.height=S;const x=cvs.getContext('2d'),c=S/2,R=S*.44;
 const edge=[];for(let k=0;k<=180;k++){const an=k/180*6.2832;edge.push(R*(.92+.025*Math.sin(an*5+1)+.025*Math.sin(an*11+2)+.03*Math.sin(an*23)+.04*(vr()-.5)))}edge[180]=edge[0];
 x.save();x.beginPath();edge.forEach((r,k)=>{const an=k/180*6.2832;x[k?'lineTo':'moveTo'](c+Math.cos(an)*r,c+Math.sin(an)*r)});x.closePath();x.clip();
 let g=x.createRadialGradient(c,c,0,c,c,R);g.addColorStop(0,'rgba(235,245,255,.95)');g.addColorStop(.25,'rgba(185,210,230,.8)');g.addColorStop(.75,'rgba(140,168,192,.62)');g.addColorStop(1,'rgba(200,220,236,.8)');x.fillStyle=g;x.fillRect(0,0,S,S);
 for(let k=0;k<900;k++){const an=vr()*6.2832,r0=vr()*R*.3,r1=r0+R*(.15+vr()*.75);x.strokeStyle='rgba('+(vr()<.5?'255,255,255':'170,195,215')+','+(.05+vr()*.18)+')';x.lineWidth=.6+vr()*2.2;x.beginPath();x.moveTo(c+Math.cos(an)*r0,c+Math.sin(an)*r0);x.lineTo(c+Math.cos(an+(vr()-.5)*.03)*r1,c+Math.sin(an+(vr()-.5)*.03)*r1);x.stroke()}
 for(let k=0;k<500;k++){const an=vr()*6.2832,d=Math.sqrt(vr())*R,px=c+Math.cos(an)*d,py=c+Math.sin(an)*d,rr=2+vr()*10;x.fillStyle='rgba('+(vr()<.6?'240,248,255':'90,115,140')+','+(.06+vr()*.14)+')';x.beginPath();x.ellipse(px,py,rr*2,rr*.7,an,0,6.2832);x.fill()}
 x.restore();
 for(let k=0;k<3200;k++){const kk=vr()*180|0,an=kk/180*6.2832+(vr()-.5)*.03,u=.84+vr()*.22,d=edge[kk]*u,rr=(.6+vr()*5*vr())*(1-Math.abs(u-.97)*4.5);if(rr<=0)continue;x.fillStyle='rgba(240,246,252,'+((u<1?.35:.2)+vr()*.5)+')';x.beginPath();x.ellipse(c+Math.cos(an)*d,c+Math.sin(an)*d,rr*(1+vr()*2),rr,an+vr()*3,0,6.2832);x.fill()}
 x.save();x.beginPath();edge.forEach((r,k)=>{const an=k/180*6.2832;x[k?'lineTo':'moveTo'](c+Math.cos(an)*r*.97,c+Math.sin(an)*r*.97)});x.clip();x.lineCap='round';for(let k=0;k<26;k++){let an=vr()*6.2832,d=R*(.08+vr()*.2),px=c+Math.cos(an)*d,py=c+Math.sin(an)*d;x.strokeStyle='rgba(255,255,255,'+(.25+vr()*.35)+')';x.lineWidth=1+vr()*1.5;x.beginPath();x.moveTo(px,py);
  const L=5+vr()*7|0;for(let q=0;q<L;q++){an+=(vr()-.5)*.5;const st=R*(.05+vr()*.08);px+=Math.cos(an)*st;py+=Math.sin(an)*st;x.lineTo(px,py);if(vr()<.3){x.moveTo(px,py);const b=an+(vr()<.5?1:-1)*(.5+vr()*.7);x.lineTo(px+Math.cos(b)*st*.8,py+Math.sin(b)*st*.8);x.moveTo(px,py)}}x.stroke()}
 x.restore();g=x.createRadialGradient(c,c,0,c,c,R*.22);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S,S);
 const sheetT=new T.CanvasTexture(cvs);
 const RAD=AR*1.75,sheet=new T.Mesh(new T.CircleGeometry(RAD/.88,64),new T.MeshBasicMaterial({map:sheetT,transparent:true,opacity:0,depthWrite:false,fog:false}));sheet.rotation.x=-Math.PI/2;sheet.position.y=.11;sheet.visible=false;scene.add(sheet);
 /* shattered glass shards rising from the frost (thin, clear, tilted outward) */
 const N=60,cg=new T.ConeGeometry(.5,1,3);cg.translate(0,.5,0);cg.scale(1,1,.18);
 const sp=new T.InstancedMesh(cg,new T.MeshBasicMaterial({color:'#e8f4ff',fog:false,transparent:true,opacity:.38,depthWrite:false,blending:T.AdditiveBlending}),N);sp.frustumCulled=false;sp.visible=false;scene.add(sp);
 const I=[];for(let k=0;k<N;k++){const cl=k<14,an=vr()*6.2832,r=cl?1.5+vr()*3:6+vr()*(AR-8);I.push({an,r,h:cl?1.2+vr()*2.4:.3+vr()*1.1,w:cl?.5+vr()*.6:.2+vr()*.35,t:(cl?.5:.25)+vr()*.5,sp:(vr()-.5)*.8})}
 const D3=new T.Object3D();
 const flT=(()=>{const c2=document.createElement('canvas');c2.width=c2.height=64;const y=c2.getContext('2d');y.translate(32,32);y.strokeStyle='#fff';y.lineCap='round';for(let k=0;k<6;k++){y.save();y.rotate(k*Math.PI/3);y.lineWidth=3;y.beginPath();y.moveTo(0,0);y.lineTo(0,-26);y.moveTo(0,-14);y.lineTo(-7,-21);y.moveTo(0,-14);y.lineTo(7,-21);y.stroke();y.restore()}const gg=y.createRadialGradient(0,0,0,0,0,10);gg.addColorStop(0,'rgba(255,255,255,.9)');gg.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=gg;y.fillRect(-10,-10,20,20);return new T.CanvasTexture(c2)})();
 const NS=150,sg=new T.BufferGeometry(),sa=new Float32Array(NS*3),bx0=[],sv=[],so=[];for(let k=0;k<NS;k++){bx0.push((vr()-.5)*2*AR);sv.push(.012+vr()*.02);so.push(vr()*26);sa[k*3]=bx0[k];sa[k*3+1]=so[k];sa[k*3+2]=(vr()-.5)*2*AR}
 sg.setAttribute('position',new T.BufferAttribute(sa,3));
 const snow=new T.Points(sg,new T.PointsMaterial({color:'#ffffff',size:.42,map:flT,transparent:true,opacity:.9,depthWrite:false,fog:false}));snow.frustumCulled=false;snow.visible=false;scene.add(snow);
 return{upd(on,k1,fd,t){const vis=on&&k1>0,lo=GQ=='low';sheet.visible=sp.visible=vis;snow.visible=vis&&!lo;if(!vis)return;
  const cx=dom.x||0,cz=dom.z||0,e=1-Math.pow(1-k1,3);sheet.position.set(cx,.11,cz);sheet.scale.setScalar(Math.max(.01,e));sheet.material.opacity=.95*fd;
  sp.count=lo?24:N;for(let k=0;k<sp.count;k++){const q=I[k],g=Math.min(1,Math.max(0,(e*RAD-q.r)/5))*fd,ee=g*g*(3-2*g);D3.position.set(cx+Math.sin(q.an)*q.r,0,cz+Math.cos(q.an)*q.r);D3.rotation.set(0,q.an+q.sp,0,'YXZ');D3.rotateX(q.t);D3.scale.set(Math.max(.001,q.w*ee),Math.max(.001,q.h*ee),Math.max(.001,q.w*ee));D3.updateMatrix();sp.setMatrixAt(k,D3.matrix)}sp.instanceMatrix.needsUpdate=true;
  if(!lo){const A=snow.geometry.attributes.position.array;for(let k=0;k<NS;k++){A[k*3+1]=26-((fr*sv[k]+so[k])%26);A[k*3]=bx0[k]+Math.sin(fr*.006+k)*.8}snow.geometry.attributes.position.needsUpdate=true;snow.material.opacity=.85*k1*fd}}}
})();
const beams=[0,1].map(()=>{const gg=new T.CylinderGeometry(3.2,1.2,1,10,1,true);gg.rotateX(Math.PI/2);const m=new T.Mesh(gg,new T.MeshBasicMaterial({color:'#eef6ff',transparent:true,opacity:.15,blending:T.NormalBlending,depthWrite:false,side:2,fog:false}));m.visible=false;scene.add(m);return m});
const yl=new T.PointLight('#dff2ff',0,26);scene.add(yl);
const BMS=[0,1].map(()=>{const gr=new T.Group(),mk=(r,c,o)=>{const gg=new T.CylinderGeometry(r,r,1,10,1,true);gg.rotateX(Math.PI/2);return new T.Mesh(gg,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false}))};gr.add(mk(2.4,'#ff3a10',.55),mk(1.1,'#ffd23c',.9));gr.visible=false;scene.add(gr);return gr});
const FD=new T.Mesh(new T.CircleGeometry(AR+2,40),new T.MeshBasicMaterial({color:'#ff4a10',transparent:true,opacity:.5,depthWrite:false}));FD.rotation.x=-Math.PI/2;FD.position.y=.12;FD.visible=false;scene.add(FD);
const OS=[0,1,2,3].map(()=>{const m=new T.Mesh(new T.OctahedronGeometry(.5,0),new T.MeshBasicMaterial({color:'#e0f8ff'}));m.visible=false;scene.add(m);return m});
const PJ=[];function mkP(type,geo,col,n){for(let i=0;i<n;i++){const m=new T.Mesh(geo,type=='rock'?M('#7a7468'):new T.MeshBasicMaterial({color:col}));m.visible=false;scene.add(m);PJ.push({m,type,on:0})}}
mkP('rock',new T.IcosahedronGeometry(.8,0),0,4);mkP('frost',new T.ConeGeometry(.5,3,6),'#aef0ff',4);mkP('shard',new T.OctahedronGeometry(.45,0),'#e0f8ff',8);mkP('wball',new T.SphereGeometry(1,14,10),'#3fb0ff',4);PJ.filter(q=>q.type=='wball').forEach(q=>{q.m.material.transparent=true;q.m.material.opacity=.8;const f=new T.Mesh(new T.SphereGeometry(.6,10,8),new T.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:.7}));f.position.set(.25,.3,.3);q.m.add(f)});
function proj(a,b,type,sp,vy,home){const p=PJ.find(q=>q.type==type&&!q.on);if(!p)return;const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);
 Object.assign(p,{on:1,l:home?100:90,x:a.x+fX*2,y:a.y+3,z:a.z+fZ*2,vx:fX*sp,vz:fZ*sp,vy,g:type=='rock'?.012:0,tgt:b,home});p.m.visible=true;
 if(type=='frost'){p.m.rotation.order='YXZ';p.m.rotation.set(Math.PI/2,a.yaw,0)}return p}

/* ---- TODO ice spear throw: hold basic attack to charge, release to throw; it freezes the area it lands in; press basic attack to call it back ---- */
const TSP=[0,1].map(()=>{const G=new T.Group();spBuild(G);G.visible=false;scene.add(G);return G});
function spBuild(G){const sh=new T.Mesh(new T.CylinderGeometry(.14,.14,5,6),new T.MeshBasicMaterial({color:'#8fcdf0'})),bl=new T.Mesh(new T.ConeGeometry(.42,2,4),new T.MeshBasicMaterial({color:'#dff6ff'}));bl.position.y=3.4;G.add(sh,bl)}
for(let i=0;i<2;i++){const G=new T.Group();spBuild(G);G.visible=false;scene.add(G);PJ.push({m:G,type:'tspear',on:0})}
function spClamp(p){const r=Math.hypot(p.x,p.z),L=AR-1.5;if(r>L){p.x*=L/r;p.z*=L/r}}
function spThrow(a,b){const f=Math.min(1,(a.pw||16)/60),p=proj(a,b,'tspear',.95+f*.6,.02,0);if(!p)return;p.own=a;p.l=34+(f*12|0);p.g=.0032;p.pw=f;p.m.rotation.order='YXZ';p.m.rotation.set(Math.PI/2,a.yaw,0);a.sp=1;a.spk=0;ring(a.x+Math.sin(a.yaw)*2,a.y+3,a.z+Math.cos(a.yaw)*2,'#dff6ff')}
function spLand(p,hit){const a=p.own;if(!a)return;spClamp(p);a.sp=2;a.spk=0;a.spx=p.x;a.spz=p.z;a.spa=p.m.rotation.y}
function spHit(p,b){const a=p.own,f=p.pw||0;mult=1;
 if(hurt(b,9+f*6)){b.frz=70+(f*40|0);b.wtrap=0;b.act='';b.vx=b.vz=0}
 ring(b.x,b.y+2.5,b.z,'#9fe3ff');
 const x=b.x,z=b.z;if(Math.hypot(x,z)<AR+1){IPa={t:240,x,z,r:4.2,own:a,cr:0};IWP.position.set(x,0,z);IWP.scale.setScalar(4.2);IWP.visible=true}
 p.x=b.x;p.z=b.z;spLand(p,1)}
function spStep(f,k){const m=TSP[k];if(!f||f.ch!='TODO'||!(f.sp>=2)){m.visible=false;return}
 const o=f===g?s:g;
 if(f.sp==2){m.visible=true;m.rotation.order='YXZ';m.rotation.set(.18,f.spa||0,.32);m.position.set(f.spx,1.9,f.spz);return}
 m.visible=true;const hx=f.x,hy=f.y+3,hz=f.z;let dx=hx-f.spx,dy=hy-(f.spy==null?1.9:f.spy),dz=hz-f.spz;const d=Math.hypot(dx,dy,dz)||1;
 f.spy=(f.spy==null?1.9:f.spy);if(d<2.2){f.sp=0;f.spy=null;m.visible=false;ring(f.x,f.y+3,f.z,'#dff6ff');return}
 const v=1.7;f.spx+=dx/d*v;f.spy+=dy/d*v;f.spz+=dz/d*v;m.rotation.order='YXZ';m.rotation.set(Math.PI/2,Math.atan2(dx,dz)+Math.PI,0);m.position.set(f.spx,f.spy,f.spz);
 if(o&&!f.spb&&!o.fly&&!over&&Math.hypot(o.x-f.spx,o.z-f.spz)<2.6&&Math.abs(o.y+2.5-f.spy)<3.5){f.spb=1;mult=1;if(hurt(o,5))o.stun=Math.max(o.stun,10)}}
let cs=null,wt=0,wOwn=null;
const bm=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
const ING=[0,1,2,3,4,5].map(()=>{const m=new T.Mesh(new T.BoxGeometry(2,2.6,3),bm('#aee8ff',.85));m.visible=false;scene.add(m);return{m,t:0}});
const SH=[];for(let i=0;i<40;i++){const m=new T.Mesh(new T.BoxGeometry(.7,.7,.7),bm('#cdf2ff',.9));m.visible=false;scene.add(m);SH.push({m})}
const WT=new T.Mesh(new T.CylinderGeometry(AR,AR,1,40),bm('#1f7fe0',.28));WT.visible=false;scene.add(WT);
let push={hit:1};
function ingots(a){const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);push={hit:0,own:a,fX,fZ,water:a.water,x0:a.x,z0:a.z,yaw:a.yaw};ING.forEach((q,k)=>{q.t=40+k*3;q.d=k*3;q.x=a.x+fX*(3+k*3.2);q.z=a.z+fZ*(3+k*3.2);q.m.rotation.y=a.yaw;q.m.visible=false})}
function ingStep(){ING.forEach(q=>{if(q.t<=0)return;q.t--;if(q.d>0){q.d--;return}
 q.m.visible=q.t>0&&Math.hypot(q.x,q.z)<AR;q.m.position.set(q.x,Math.min(1.3,q.m.visible?(40-q.t)*.4-1.3:0),q.z);
 if(push.water&&q.m.visible&&q.t>20&&q.t%5==0)pt(q.x,1.4,q.z,2,'#bfeaff',.3,.5,22,1);
 const b=push.own===g?s:g;if(!push.hit&&q.m.visible&&q.t>15&&!b.fly&&b.y<4&&Math.hypot(b.x-q.x,b.z-q.z)<2.8){push.hit=1;mult=1;if(hurt(b,9)&&!cs){launch(b,push.fX,push.fZ,1,.25);shake=.4}}})}
/* ---- Glacier Wave (TODO normal ❄): crystal ice surges along the ground toward the foe; misses leave a frozen patch that creeps up whoever stands near it ---- */
const IWC=[];{const gC=new T.ConeGeometry(.55,2.6,5);gC.translate(0,1.3,0);const cols=['#5fc8ff','#9fe3ff','#2f8fe0','#d8f6ff'];for(let k=0;k<70;k++){const m=new T.Mesh(gC,new T.MeshBasicMaterial({color:cols[k%4],transparent:true,opacity:.88,depthWrite:false}));const e=new T.Mesh(gC,new T.MeshBasicMaterial({color:'#e8fbff',wireframe:true,transparent:true,opacity:.55}));m.add(e);m.visible=false;scene.add(m);IWC.push({m,l:0})}}
const IWP=new T.Group();{const c=new T.Mesh(new T.CircleGeometry(1,28),bm('#bfeeff',.55));c.rotation.x=-Math.PI/2;c.position.y=.1;const r=new T.Mesh(new T.RingGeometry(.92,1,28),bm('#ffffff',.8));r.rotation.x=-Math.PI/2;r.position.y=.12;IWP.add(c,r);IWP.userData.sp=[];
 for(let k=0;k<12;k++){const m=new T.Mesh(new T.ConeGeometry(.12,.7,4),bm(k%2?'#9fe3ff':'#e8fbff',.9));const an=k*.5236;m.position.set(Math.sin(an)*.86,.3,Math.cos(an)*.86);m.rotation.set(Math.cos(an)*.4,0,-Math.sin(an)*.4);IWP.add(m);IWP.userData.sp.push(m)}
 IWP.userData.c=c;IWP.userData.r=r;IWP.visible=false;scene.add(IWP)}
let IW={on:0},IPa={t:0};
/* melted patches: a puddle of water that stays for the rest of the match */
const PUD=[];for(let k=0;k<14;k++){const G=new T.Group(),w=new T.Mesh(new T.CircleGeometry(1,24),bm('#2f8fe0',.45)),h=new T.Mesh(new T.RingGeometry(.55,.7,24),bm('#bfeaff',.35)),h2=new T.Mesh(new T.CircleGeometry(.3,12),bm('#e8fbff',.3));[w,h,h2].forEach((m,n)=>{m.rotation.x=-Math.PI/2;m.position.y=.07+n*.01;G.add(m)});h2.position.set(.35,.09,-.25);G.visible=false;scene.add(G);PUD.push({G,w,h,h2,on:0,t:0,b:k})}
function addPuddle(x,z,r){let q=PUD.find(p=>!p.on);if(!q)q=PUD.reduce((m,p)=>p.b<m.b?p:m);q.on=1;q.t=0;q.b=fr;q.r=r;q.G.position.set(x,0,z);q.G.rotation.y=(x*7+z*3)%6.28;q.G.scale.set(.1,1,.1);q.sx=1+((x*13)%1+1)%1*.25;q.G.visible=true;pt(x,.4,z,18,'#5fc8ff',.4,.35,30,1)}
function pdStep(){PUD.forEach((q,n)=>{if(!q.on)return;q.t++;const e=Math.min(1,q.t/45);q.G.scale.set(q.r*q.sx*e,1,q.r*e);q.w.material.opacity=.42+.05*Math.sin(fr*.05+n);const u=(fr*.012+n*.37)%1;q.h.scale.setScalar(.4+u*.9);q.h.material.opacity=.35*(1-u);q.h2.material.opacity=.2+.15*Math.sin(fr*.08+n*2)})}
function pdReset(){PUD.forEach(q=>{q.on=0;q.G.visible=false})}
function iceWave(a,b){const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);IW={on:1,own:a,tgt:b,x:a.x+fX*1.5,z:a.z+fZ*1.5,dir:a.yaw,d:0,max:26,nx:0};ring(a.x+fX*2,.4,a.z+fZ*2,'#9fe3ff');pt(a.x+fX*2,1,a.z+fZ*2,14,'#dff6ff',.6,.5,26,1.2);shake=Math.max(shake,.25)}
function iwCrystal(x,z,dir,big,crest){const c=IWC.find(q=>q.l<=0);if(!c)return;c.l=48+(crest?0:(rnd()*10|0));c.s=big;c.g=0;c.m.visible=true;c.m.position.set(x,0,z);c.m.rotation.order='YXZ';c.m.rotation.set(.35+rnd()*.7*(crest?1.3:1),dir+(rnd()-.5)*1.4,(rnd()-.5)*.9);c.m.scale.setScalar(.01)}
function iwEnd(){const a=IW.own;IW.on=0;if(Math.hypot(IW.x,IW.z)>AR+1)return;IPa={t:330,x:IW.x,z:IW.z,r:4.8,own:a,cr:0};IWP.position.set(IW.x,0,IW.z);IWP.scale.setScalar(.1);IWP.visible=true;ring(IW.x,.3,IW.z,'#bfeeff');pt(IW.x,.6,IW.z,20,'#e8fbff',.7,.6,30,1.3)}
function iwStep(){IWC.forEach(c=>{if(c.l<=0)return;c.l--;c.g=Math.min(1,c.g+.2);const k=c.l<14?c.l/14:c.g;c.m.scale.set(c.s*k,c.s*(c.l<14?k:c.g),c.s*k);if(c.l<14)c.m.position.y-=.05;if(c.l<=0)c.m.visible=false});
 if(IW.on){const b=IW.tgt,a=IW.own;
  if(over||cs||!b){IW.on=0}else{
  for(let st=0;st<2;st++){
   const want=Math.atan2(b.x-IW.x,b.z-IW.z);let df=Math.atan2(Math.sin(want-IW.dir),Math.cos(want-IW.dir));IW.dir+=clamp(df,-.045,.045);
   IW.x+=Math.sin(IW.dir)*.5;IW.z+=Math.cos(IW.dir)*.5;IW.d+=.5;IW.nx+=.5;
   if(IW.nx>=.9){IW.nx=0;const sx=Math.cos(IW.dir),sz=-Math.sin(IW.dir),grow=Math.min(1,IW.d/8);
    [-1,0,1].forEach(o=>iwCrystal(IW.x+sx*o*(.9+rnd()*.5),IW.z+sz*o*(.9+rnd()*.5),IW.dir,(o?.75:1.15)*(.6+grow*.6)*(.8+rnd()*.4),0));
    iwCrystal(IW.x+Math.sin(IW.dir)*.6,IW.z+Math.cos(IW.dir)*.6,IW.dir,1.5+grow*.5,1)}
   if(GQ!='low')pt(IW.x,.8,IW.z,2,rnd()<.5?'#e8fbff':'#7fd4ff',.25,.35,22,.9);
   if(!b.fly&&b.y<4&&Math.hypot(b.x-IW.x,b.z-IW.z)<2.4+b.sz*.5){IW.on=0;mult=1;if(hurt(b,10)){b.frz=90;b.wtrap=0;b.act='';b.vx=b.vz=0;ring(b.x,b.y+2.5,b.z,'#9fe3ff');ring(b.x,.4,b.z,'#ffffff');pt(b.x,b.y+2.5,b.z,22,'#bfeeff',.9,.6,32,1.3);for(let k=0;k<8;k++){const an=k*.785;iwCrystal(b.x+Math.sin(an)*1.6,b.z+Math.cos(an)*1.6,an,1.1,1)}shake=.45;hs=Math.max(hs,5)}break}
   if(IW.d>=IW.max||Math.hypot(IW.x,IW.z)>AR){iwEnd();break}}}}
 if(IPa.t>0){const P=IPa,a=P.own,o=a===g?s:g;P.t--;const e=Math.min(1,(330-P.t)/12),fo=P.t<30?P.t/30:1;IWP.scale.setScalar(P.r*e);IWP.userData.c.material.opacity=.5*fo;IWP.userData.r.material.opacity=(.6+.3*Math.sin(fr*.2))*fo;IWP.userData.sp.forEach((m,k)=>{m.scale.setScalar(fo*(1+.15*Math.sin(fr*.15+k)))});
  if(GQ!='low'&&fr%4==0){const an=rnd()*6.28,rr=Math.sqrt(rnd())*P.r;pt(P.x+Math.sin(an)*rr,.3,P.z+Math.cos(an)*rr,1,'#e8fbff',.03,.15,24,.6)}
  const near=o&&!o.cl&&!o.fly&&o.y<1.6&&o.frz<=0&&!over&&!cs&&Math.hypot(o.x-P.x,o.z-P.z)<P.r+.6;
  if(o){if(near){o.creep=Math.min(1,(o.creep||0)+1/32);if(fr%3==0)pt(o.x+(rnd()-.5)*1.6,o.y+o.creep*5,o.z+(rnd()-.5)*1.6,1,'#dff6ff',.1,.15,18,.7)}else o.creep=Math.max(0,(o.creep||0)-1/18);
   if(o.creep>=1){o.creep=0;P.t=Math.min(P.t,30);P.hit=1;mult=1;if(hurt(o,6)){o.frz=90;o.wtrap=0;o.act='';o.vx=o.vz=0;ring(o.x,o.y+2.5,o.z,'#9fe3ff');pt(o.x,o.y+2.5,o.z,20,'#bfeeff',.9,.6,30,1.3);shake=.35}}}
  if(P.t==40&&!P.hit)pt(P.x,.3,P.z,16,'#5fc8ff',.35,.2,30,1);if(P.t<=0){IWP.visible=false;if(o)o.creep=0;if(!P.hit)addPuddle(P.x,P.z,P.r)}}
 pdStep()}
/* ---- Frost Cross (TODO normal ⏩): crystal clusters burst out in four fixed directions and push the foe away; press again while it stands to close the four arms into a ring of ice that guards TODO until the foe smashes it ---- */
const FCN=56,FRN=80,FCM=(()=>{const g=new T.LatheGeometry([new T.Vector2(0,0),new T.Vector2(.5,0),new T.Vector2(.5,.72),new T.Vector2(0,1.15)],6);g.computeVertexNormals();
 const m=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:'#ffffff',emissive:'#2a8cc8',emissiveIntensity:.55,transparent:true,opacity:.9}),FCN+FRN);m.frustumCulled=false;m.visible=false;m.count=FCN+FRN;scene.add(m);
 const c=new T.Color();for(let k=0;k<FCN+FRN;k++){m.setColorAt(k,c.set(['#bdf0ff','#8fdcff','#d8f7ff','#a6e6ff'][k%4]))}m.instanceColor.needsUpdate=true;return m})();
const FCD=new T.Object3D(),FCZ=new T.Matrix4().makeScale(0,0,0);
const FCF=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);let g=x.createRadialGradient(0,0,0,0,0,120);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.6,'rgba(220,245,255,.25)');g.addColorStop(1,'rgba(220,245,255,0)');x.fillStyle=g;x.fillRect(-128,-128,256,256);
 x.strokeStyle='rgba(235,250,255,.95)';x.lineCap='round';for(let k=0;k<6;k++){x.save();x.rotate(k*Math.PI/3);x.lineWidth=7;x.beginPath();x.moveTo(0,0);x.lineTo(0,-108);x.stroke();x.lineWidth=5;[40,72].forEach(d=>{x.beginPath();x.moveTo(-d*.45,-d-d*.4);x.lineTo(0,-d);x.lineTo(d*.45,-d-d*.4);x.stroke()});x.restore()}
 x.lineWidth=4;x.beginPath();for(let k=0;k<=6;k++){const an=k*Math.PI/3;x[k?'lineTo':'moveTo'](Math.sin(an)*26,-Math.cos(an)*26)}x.stroke();return new T.CanvasTexture(c)})();
const FCP=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:FCF,transparent:true,opacity:0,depthWrite:false}));FCP.rotation.x=-Math.PI/2;FCP.position.y=.13;FCP.visible=false;scene.add(FCP);
const FCB=[0,1,2,3].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glowTex,color:'#f4fbff',transparent:true,opacity:0,depthWrite:false}));m.rotation.order='YXZ';m.visible=false;scene.add(m);return m});
const FRB=new T.Mesh(new T.RingGeometry(9.2,10.9,72),new T.MeshBasicMaterial({color:'#f4fbff',transparent:true,opacity:0,depthWrite:false,side:2}));FRB.rotation.x=-Math.PI/2;FRB.position.y=.12;FRB.visible=false;scene.add(FRB);
let FP={on:0},fpP=0;const FR_R=10,FR_HP=5;
function frostCross(a){const I=[],R=[];
 for(let j=0;j<4;j++){const dir=a.yaw+j*Math.PI/2;for(let i=0;i<14;i++){const d=1.6+i*.65,u=((i*37+j*11)%7)/7-.5,l=u*(.8+d*.25),f=d/10;
  I.push({x:a.x+Math.sin(dir)*d+Math.cos(dir)*l,z:a.z+Math.cos(dir)*d-Math.sin(dir)*l,ry:dir+u*.5,rx:.25+f*.45+((i*5)%3)*.08,h:.8+Math.pow(f,1.6)*5.2+((i*13+j)%4)*.35,w:.32+f*.42+((i+j)%3)*.06,dl:i})}}
 for(let j=0;j<4;j++){const d0=a.yaw+j*Math.PI/2;for(let m=0;m<20;m++){const an=d0+(m+.5)/20*Math.PI/2,rr=FR_R+((m*7+j*3)%5-2)*.18;R.push({an,x:a.x+Math.sin(an)*rr,z:a.z+Math.cos(an)*rr,ry:an+((m*7)%3-1)*.25,rx:.12+((m*3)%4)*.06,h:2.6+((m*5+j)%4)*.6,w:.85+((m+j)%3)*.12,dl:Math.abs(m-9.5)*1.6})}}
 FP={on:1,own:a,x:a.x,z:a.z,yaw:a.yaw,t:0,hit:0,arms:I,ringC:R,ring:0,rt:0,hp:FR_HP,shk:0};
 FCM.visible=true;FCP.visible=true;FCP.position.set(a.x,.13,a.z);FCP.rotation.z=a.yaw;
 FCB.forEach((m,j)=>{const dir=a.yaw+j*Math.PI/2;m.visible=true;m.position.set(a.x+Math.sin(dir)*6,.12,a.z+Math.cos(dir)*6);m.rotation.set(-Math.PI/2,0,0);m.rotation.y=dir;m.scale.set(4.5,13,1)});
 ring(a.x,.4,a.z,'#bfeeff');pt(a.x,.6,a.z,18,'#e8fbff',.7,.4,26,1.2);shake=Math.max(shake,.35)}
function fpRing(){if(!FP.on||FP.ring)return;FP.ring=1;FP.rt=0;FP.hp=FR_HP;FRB.visible=true;FRB.position.set(FP.x,.12,FP.z);ring(FP.x,.5,FP.z,'#9fe3ff');shake=Math.max(shake,.25)}
function fpBreak(){const P=FP;P.ring=2;P.rt=0;for(let k=0;k<P.ringC.length;k+=3){const c=P.ringC[k];pt(c.x,1.5,c.z,4,k%4?'#e8fbff':'#9fe3ff',.5,.5,30,1.2)}ring(P.x,1.5,P.z,'#ffffff');shake=.5;flash=1}
function fpStep(){if(!FP.on)return;const P=FP,a=P.own,o=a===g?s:g;P.t++;if(P.ring==1)P.rt++;else if(P.ring==2)P.rt++;
 /* push: the four arms grow outward during the first frames */
 if(!P.hit&&P.t<=16&&o&&!o.fly&&o.y<4&&!over&&!cs){const reach=Math.min(1,P.t/14)*10.5;for(let j=0;j<4;j++){const dir=P.yaw+j*Math.PI/2,fx=Math.sin(dir),fz=Math.cos(dir),dx=o.x-P.x,dz=o.z-P.z,al=dx*fx+dz*fz,la=Math.abs(dx*fz-dz*fx);
  if(al>0&&al<reach&&la<2.4){P.hit=1;mult=1;if(hurt(o,9)&&!cs){launch(o,fx,fz,1.05,.3);shake=.45;pt(o.x,o.y+2,o.z,14,'#dff6ff',.8,.5,26,1.2)}break}}}
 /* ring: keeps the foe outside, takes the hits meant for TODO */
 const ringUp=P.ring==1&&P.rt>8;
 if(ringUp&&o&&!o.cl&&o.y<7){const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||.01,lim=FR_R+1.2;if(d<lim){o.x=P.x+dx/d*lim;o.z=P.z+dz/d*lim;if(o.fly){o.vx*=-.3;o.vz*=-.3}}}
 if(ringUp&&a){const dx=a.x-P.x,dz=a.z-P.z,d=Math.hypot(dx,dz),lim=FR_R-1.3;if(d>lim){a.x=P.x+dx/d*lim;a.z=P.z+dz/d*lim;a.vx*=-.2;a.vz*=-.2}}
 if(P.ring==1&&P.rt>900)fpBreak();
 if(P.shk>0)P.shk--;
 const armsEnd=P.t>260,armsFade=armsEnd?Math.max(0,1-(P.t-260)/20):1,ringFade=P.ring==2?Math.max(0,1-P.rt/14):1;
 let k=0;const ease=g2=>g2>=1?1:1+2.2*Math.pow(g2-1,3)+1.2*Math.pow(g2-1,2);
 P.arms.forEach(c=>{const ag=P.t-c.dl,gg=clamp(ag/6,0,1),e=ease(gg)*armsFade;if(e<=.001){FCM.setMatrixAt(k++,FCZ);return}FCD.position.set(c.x,-.3,c.z);FCD.rotation.set(c.rx,c.ry,0,'YXZ');FCD.scale.set(c.w*e,c.h*e,c.w*e);FCD.updateMatrix();FCM.setMatrixAt(k++,FCD.matrix)});
 const hpF=P.hp/FR_HP;P.ringC.forEach(c=>{if(!P.ring){FCM.setMatrixAt(k++,FCZ);return}const ag=(P.ring==1?P.rt:99)-c.dl,gg=clamp(ag/6,0,1),e=ease(gg)*ringFade*(P.ring==1?(.75+.25*hpF):1);if(e<=.001){FCM.setMatrixAt(k++,FCZ);return}
  const jx=P.shk>0?Math.sin(P.shk*2.3+c.an*5)*.12:0;FCD.position.set(c.x+jx,-.2,c.z+jx);FCD.rotation.set(c.rx,c.ry,0,'YXZ');FCD.scale.set(c.w*e,c.h*e,c.w*e);FCD.updateMatrix();FCM.setMatrixAt(k++,FCD.matrix)});
 FCM.instanceMatrix.needsUpdate=true;FCM.material.emissive.set(P.ring==1&&hpF<.35?'#c86a7a':'#2a8cc8');
 const pg=clamp(P.t/10,0,1);FCP.scale.setScalar(13*pg);FCP.material.opacity=.85*pg*Math.max(armsFade,P.ring==1?1:0);
 FCB.forEach(m=>{m.material.opacity=.55*pg*armsFade;m.visible=armsFade>0});
 FRB.visible=P.ring>0&&ringFade>0;FRB.material.opacity=.6*ringFade*clamp(P.rt/10,0,1);
 if(GQ!='low'&&fr%5==0&&(!armsEnd||P.ring==1)){const an=rnd()*6.28,rr=P.ring==1?FR_R:2+rnd()*8;pt(P.x+Math.sin(an)*rr,.5+rnd()*2,P.z+Math.cos(an)*rr,1,'#e8fbff',.03,.08,24,.6)}
 if(armsFade<=0&&(P.ring==0||(P.ring==2&&ringFade<=0)))fpReset()}
function fpReset(){FP={on:0};FCM.visible=false;FCP.visible=false;FRB.visible=false;FCB.forEach(m=>m.visible=false)}
/* hits on TODO while he stands inside his ring go to the ice instead */
function fpGuard(b,d){const P=FP;if(!P.on||P.ring!=1||P.rt<=8||b!==P.own||Math.hypot(b.x-P.x,b.z-P.z)>FR_R+.4)return 0;const o=b===g?s:g;fpDmg(fpP?1:FR_HP,o?o.x:b.x,o?o.z:b.z);return 1}
function fpDmg(d,hx,hz){const P=FP;P.hp-=d;P.shk=10;const an=Math.atan2(hx-P.x,hz-P.z),x=P.x+Math.sin(an)*FR_R,z=P.z+Math.cos(an)*FR_R;spark(x,2,z,8,'#e8fbff');pt(x,2,z,6,'#9fe3ff',.5,.4,22,1);hs=Math.max(hs,3);if(P.hp<=0)fpBreak()}
function iwReset(){fpReset();IW={on:0};IPa={t:0};IWP.visible=false;IWC.forEach(c=>{c.l=0;c.m.visible=false});[g,s].forEach(f=>f&&(f.creep=0))}
function die(b){if(!b||!b.r)return;if(TR&&b===s){b.hp=120;return}if(!over)ko(b)}
function csStep(){}
function bloodAny(){return false}
function BMN(){}
let vt=0,vOwn=null,vn=0,seed=0,vPf=-99,wlen=600;
/* a domain cannot start while the other one is on, unless both players pressed within 10 frames (~0.17s) of each other: then both run together */
const SIM=10,todoBusy=f=>f&&f.ch=='TODO'&&(f.act=='d'||dom.on||wt>0);
const bas=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});
const add=(geo,mat)=>{const m=new T.Mesh(geo,mat);m.visible=false;scene.add(m);return m};
const VC=add(new T.ConeGeometry(5,7,12,1,true),M('#3a2018')),VG=add(new T.SphereGeometry(1.4,10,8),bas('#ff6a10'));
/* BODY domain: a wall of rocks around the edge, and a volcano in the middle whose 4 vents spray lava across the arena while its base turns */
const VR=AR-3,VLIM=AR-6,VIN=6,VLEN=VLIM-4.5,VSPD=.022;
const RK=[];for(let i=0;i<26;i++){const a=i/26*6.283,m=add(new T.DodecahedronGeometry(2.6+(i%3)*.5,0),M(i%2?'#4a2c20':'#3a2018'));m.position.set(Math.sin(a)*VR,0,Math.cos(a)*VR);m.rotation.set(i*.7,i*1.3,0);RK.push(m)}
const VS=new T.Group();VS.visible=false;scene.add(VS);const VJ=[];
for(let k=0;k<4;k++){const p=new T.Group();p.rotation.y=k*Math.PI/2;VS.add(p);
 const vent=new T.Mesh(new T.CylinderGeometry(.9,1.2,1.6,8),M('#2a1610'));vent.rotation.x=Math.PI/2;vent.position.set(0,2.2,4.6);p.add(vent);
 const j=new T.Mesh(new T.BoxGeometry(1.5,1.1,1),bas('#ff5a10',.9));j.position.y=1.2;p.add(j);
 const c=new T.Mesh(new T.BoxGeometry(.7,.6,1),bas('#ffd23c'));j.add(c);VJ.push(j)}
const setJ=k=>VJ.forEach(j=>{const L=Math.max(.01,VLEN*k);j.scale.z=L;j.position.z=4.5+L/2});
const LV=[],BO=[];

const DR=[];for(let i=0;i<18;i++)DR.push({m:add(new T.BoxGeometry(.5,.5,.5),bas('#35a6ff',.8)),t:0});
const lr=n=>{const x=Math.sin(n*127.1+seed)*43758.5453;return x-Math.floor(x)};
function endDoms(){vPf=-99;dom.on=0;dom.lk=0;ice=0;dm.visible=false;wt=0;endVol()}
function startDom(a,len){if(dom.on||wt>0||vt>0){a.domUsed=Math.max(0,a.domUsed-1);a.dpf=0;return}if(a.ch=='BODY'||a.water){flash=4;shake=.5}
 if(a.ch=='BODY'){vt=len;vOwn=a;vn=0;VC.visible=VG.visible=VS.visible=true;VC.position.y=3.5;VG.position.y=7;VS.rotation.y=0;setJ(0);RK.forEach(m=>{m.visible=true;m.position.y=-3});[g,s].forEach(bnd)}
 else if(a.water){wt=wlen=len;wOwn=a;a.dch=0;a.dcf=0;a.dr=null;a.blood=0;shake=.7;ring(a.x,.3,a.z,'#ff2030');ring(a.x,.3,a.z,'#ffffff')}
 else{dom.on=1;dom.t=0;dom.r=0;dom.lk=0;dom.len=len;dom.x=a.x;dom.z=a.z;dm.visible=false}}
function endVol(){vt=0;VC.visible=VG.visible=VS.visible=false;RK.forEach(m=>m.visible=false)}
/* keeps fighters inside the rock wall and off the volcano while it is up */
function bnd(a){if(!a)return 0;const r=Math.hypot(a.x,a.z),L=vt>0?VLIM:AR;if(r>L){a.x*=L/r;a.z*=L/r;return 1}if(vt>0&&r<VIN){if(r>.01){a.x*=VIN/r;a.z*=VIN/r}else a.x=VIN}return 0}
function volStep(){if(vt<=0)return;if(!--vt){endVol();return}const t=++vn;
 RK.forEach((m,k)=>m.position.y=Math.min(1.2,-3+t*.12));
 const grow=clamp((t-30)/40,0,1)*clamp(vt/20,0,1),an=t>30?(t-30)*VSPD:0;VS.rotation.y=an;setJ(grow);VG.material.color.setHSL(.06,1,.5+Math.sin(t*.3)*.1);
 if(grow>0)for(let k=0;k<4;k++){const th=an+k*Math.PI/2,d=4.5+lr(t*4+k)*VLEN*grow;if(t%2==k%2)pt(Math.sin(th)*d,1.4,Math.cos(th)*d,2,lr(t+k)<.5?'#ff6a10':'#ffd23c',.25,.35,20,1.4)}
 const o=vOwn===g?s:g;if(grow<.3||over||!o||o.cl||o.y>2.2)return;
 const r=Math.hypot(o.x,o.z);if(r<4.5||r>4.5+VLEN*grow+.8)return;const ph=Math.atan2(o.x,o.z);
 for(let k=0;k<4;k++){let d=ph-(an+k*Math.PI/2);d=Math.atan2(Math.sin(d),Math.cos(d));
  if(Math.abs(d)<Math.PI/2&&Math.abs(r*Math.sin(d))<1.5){if(!(o.lvh>0)){o.lvh=18;mult=1;hurt(o,4);pt(o.x,1.5,o.z,10,'#ff7a1a',.3,.6,24,1.2)}break}}
 if(o.lvh>0)o.lvh--}
function castClone(a){if(a.clones<=0||a.cl)return;a.clones--;const sp=a.spare&&a.spare.pop();if(sp)scene.add(...sp.list);const c=mkF(a.x,a.z,'TODO',0,sp&&sp.r);c.water=c.clone=1;c.owner=a;c.yaw=a.yaw;a.cl=c;a.act='';a.gdOn=0;flash=3;ring(a.x,2,a.z,'#6fd0ff')}
const unrig=f=>scene.remove(f.r.root,f.r.sh,f.r.ice,f.r.shield,f.r.ball,f.r.orb,f.r.sp,f.r.ish,f.r.gsp,f.r.wsh,f.r.vsh,f.r.gsh,f.r.aura,f.r.aura2,f.r.nk,f.r.tfg,f.r.dgG&&f.r.dgG.g,...(f.r.own||[]));
function breakClone(c){const a=c.owner;if(a.cl!==c)return;a.cl=null;unrig(c);shake=.4;ring(c.x,2,c.z,'#6fd0ff');
 DR.forEach(q=>{q.t=50;q.f=a;q.x=c.x+(rnd()-.5)*3;q.y=1+rnd()*4;q.z=c.z+(rnd()-.5)*3;q.m.visible=true})}
function cloneStep(){[g,s].forEach(a=>{const c=a.cl;if(!c)return;const o=a===g?s:g,dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)||1;c.yaw=Math.atan2(dx,dz);c.mv=0;
  if(d>5){c.x+=dx/d*.13;c.z+=dz/d*.13;c.mv=1}
  if(c.act){if(++c.t>=16){c.act='';c.t=0}}else if(d<=5&&(c.n=(c.n||0)+1)%50==0)c.act='punch'});
 DR.forEach(q=>{if(!q.t)return;q.t--;q.x+=(q.f.x-q.x)*.08;q.y+=(q.f.y+2.5-q.y)*.08;q.z+=(q.f.z-q.z)*.08;q.m.position.set(q.x,q.y,q.z);q.m.visible=q.t>0})}
const bigFx=(x,z)=>{zfT=.55;zT=34;fx=x;fz=z;fw=1;flash=3};
const swap=()=>{if(!ice){stage=1;stT=100;flash=5}};
function ko(b){if(!b||!b.r)return;over=1;hs=18;bigFx(b.x,b.z);spark(b.x,b.y+2.5,b.z,20);const w=b===g?s:g;if(w&&w.ch=='TODO'&&!w.water&&!w.clone&&!b.clone)fnStart(w,b)}
/* ---- TODO finisher (wins in normal or ice form, not water): he appears in front of the loser, reaches into his chest, pulls out the heart, freezes it and crushes it in his fist ---- */
let FN=null,HRT=null;
function mkHeart(){const G=new T.Group(),red=new T.MeshPhongMaterial({color:'#b0102a',emissive:'#3a0008',shininess:60});
 [-.17,.17].forEach(x=>{const m=new T.Mesh(new T.SphereGeometry(.3,12,10),red);m.position.set(x,.1,0);G.add(m)});
 const c=new T.Mesh(new T.ConeGeometry(.44,.62,12),red);c.rotation.x=Math.PI;c.position.y=-.27;G.add(c);
 const vm=new T.MeshPhongMaterial({color:'#7a0c1e',emissive:'#200004'});[[-.08,.42,.06],[.1,.4,-.04]].forEach(([x,y,r])=>{const v=new T.Mesh(new T.CylinderGeometry(.08,.1,.3,8),vm);v.position.set(x,y,0);v.rotation.z=r*4;G.add(v)});
 const sh=new T.Mesh(new T.IcosahedronGeometry(.62,0),new T.MeshPhongMaterial({color:'#bfeeff',emissive:'#1a5a8a',transparent:true,opacity:.6,flatShading:true,shininess:120,specular:'#ffffff'}));sh.scale.setScalar(.01);G.add(sh);
 G.visible=false;scene.add(G);HRT={G,red,vm,sh,c0:new T.Color('#b0102a'),c1:new T.Color('#9fe6ff')};return HRT}
function fnStart(w,b){if(!w||!b||!w.r||!b.r)return;const H=HRT||mkHeart();endDoms();iwReset();PJ.forEach(p=>{p.on=0;p.m.visible=false});
 [w,b].forEach(f=>{f.act='';f.t=0;f.stun=0;f.frz=0;f.wtrap=0;f.fly=0;f.spin=0;f.vx=f.vz=f.vy=0;f.y=0;f.mv=0;f.gdOn=0;f.dsh=0;f.creep=0});
 FN={t:0,w,b,yaw:Math.atan2(w.x-b.x,w.z-b.z)||0};H.G.visible=false;H.sh.scale.setScalar(.01);H.red.color.copy(H.c0);msg.innerHTML='';msg._h=''}
function fnStep(){const F=FN,t=++F.t,w=F.w,b=F.b,dx=Math.sin(F.yaw),dz=Math.cos(F.yaw);if(flash>0)flash--;if(shake>0)shake=Math.max(0,shake-.03);
 if(t==1){ring(w.x,1,w.z,'#bfeeff');pt(w.x,2,w.z,18,'#e8fbff',.6,.5,24,1.1)}
 const dist=t<40?2.7:t<55?2.7-(t-40)/15*.9:t<75?1.8:t<100?1.8+(t-75)/25*.8:2.6;
 if(t>=14){w.x=b.x+dx*dist;w.z=b.z+dz*dist;w.yaw=Math.atan2(b.x-w.x,b.z-w.z);b.yaw=Math.atan2(w.x-b.x,w.z-b.z)}
 if(t==14){ring(w.x,.4,w.z,'#9fe3ff');ring(w.x,2.5,w.z,'#ffffff');pt(w.x,2,w.z,24,'#dff6ff',.7,.6,28,1.2);flash=2;shake=.3}
 if(t==55){shake=.6;flash=1;pt(b.x+dx*.5,2.8,b.z+dz*.5,10,'#8a0a1a',.35,.3,20,.9);pt(b.x+dx*.5,2.8,b.z+dz*.5,8,'#e8fbff',.4,.3,20,.8)}
 if(t==75){shake=.4;pt(b.x+dx*.6,2.8,b.z+dz*.6,8,'#8a0a1a',.4,.4,22,.8)}
 if(t>=105&&t<160&&t%4==0&&HRT){const p=HRT.G.position;pt(p.x,p.y,p.z,2,'#e8fbff',.25,.2,20,.6)}
 if(t==172&&HRT){const p=HRT.G.position;HRT.G.visible=false;pt(p.x,p.y,p.z,30,'#dff6ff',1.1,.8,34,1.4);pt(p.x,p.y,p.z,14,'#9fe3ff',.8,.6,30,1.1);ring(p.x,p.y,p.z,'#ffffff');ring(p.x,p.y,p.z,'#9fe3ff');shake=.9;flash=3;msg.innerHTML='❄ FROZEN HEART ❄'}
 if(t==198){dust(b.x-dx*3,b.z-dz*3,10);shake=.5}
 if(t>=250){FN=null;msg.innerHTML='';msg._h='';if(HRT)HRT.G.visible=false}}
function fnPose(){const F=FN,w=F&&F.w,b=F&&F.b,qw=w&&w.r,qb=b&&b.r,ok=q=>q&&q.root&&q.body&&q.sh&&q.aL&&q.aR;
 if(!ok(qw)||!ok(qb)){FN=null;if(HRT)HRT.G.visible=false;return}
 const t=F.t,sm=(o,v,k)=>o+(v-o)*k;
 qw.root.visible=qw.sh.visible=t>=14;if(qw.staff&&t>=30)qw.staff.visible=false;
 const aR=t<40?-.2:t<55?.7:t<75?-1.42:t<100?-2.35:t<200?-2.35:-.3,lw=t>=55&&t<75?.3:t>=160&&t<175?.15:0;
 qw.aR.rotation.x=sm(qw.aR.rotation.x,aR,t>=55&&t<60?.6:.3);qw.body.rotation.x=sm(qw.body.rotation.x,lw,.3);
 if(t>=160&&t<172){qw.aR.rotation.z=Math.sin(t*2.2)*.08}else qw.aR.rotation.z=0;
 /* loser: staggers, goes limp, then falls back */
 if(t>=55){const fall=clamp((t-174)/24,0,1);qb.body.rotation.x=sm(qb.body.rotation.x,t<75?-.35+Math.sin(t*1.7)*.05:-.2,.3);qb.aL.rotation.x=sm(qb.aL.rotation.x,.25,.2);qb.aR.rotation.x=sm(qb.aR.rotation.x,.15,.2);
  qb.root.rotation.x=-1.45*fall*fall}
 /* the heart in TODO's hand */
 const H=HRT;if(!H)return;H.G.visible=t>=75&&t<172;if(!H.G.visible)return;qw.root.updateMatrixWorld(true);const v=new T.Vector3(0,-1.75,.15);qw.aR.localToWorld(v);H.G.position.copy(v);H.G.rotation.y=w.yaw;
 const fz=clamp((t-105)/40,0,1),beat=1+.14*Math.max(0,Math.sin(t*(.55-.4*fz)))*(1-fz),sq=t>=160?1-.25*clamp((t-160)/12,0,1):1;H.G.scale.set(beat,beat*sq,beat);
 H.red.color.lerpColors(H.c0,H.c1,fz);H.red.emissive.setRGB(.23*(1-fz)+.1*fz,.0+.35*fz,.03+.55*fz);H.sh.scale.setScalar(.01+fz);H.sh.rotation.y=t*.03}

function hurt(b,d){if(cs)return 0;if(b.act=='c'&&b.cB&&b.t<112)return 0;if(b.act=='tf'&&b.ch=='BODY')return 0;if(b.clone){breakClone(b);return 0}if(b.cl)return 0;if(!b.r)return 0;d*=mult;if(fpGuard(b,d))return 0;if(b.gdOn){const gc=b.ch=='BODY'?'#ff6a1a':b.ch=='TODO'?(b.water?'#3fb0ff':'#e8fbff'):b.ch=='Aquila'?'#6fbf3a':b.ch=='Hidaya'?'#c9984f':'#8fd0ff';b.gp-=d*2;b.hp=Math.max(0,b.hp-d*.15);ring(b.x,b.y+2.5,b.z,gc);spark(b.x,b.y+2.5,b.z,6,gc);hs=Math.max(hs,3);if(b.gp<=0){b.gp=0;b.gb=150;b.gdOn=0;b.stun=45;b.act='';spark(b.x,b.y+2.5,b.z,22,'#8fd0ff');ring(b.x,b.y+2.5,b.z,'#ff6a6a');flash=2;shake=.5}if(b.hp<=0&&!over)die(b);return 0}
 if(b.frz>0){d*=1.5;b.frz=0;pt(b.x,b.y+2.5,b.z,14,'#bfeeff',.8,.5,30,1.2)}
 if(b.ch=='BODY'&&b.beast)d/=1.5;
 const at=b===g?s:g;if(at.ch=='TODO'&&at.iceT>0){b.slow=Math.min(5,b.slow+1);pt(b.x,b.y+1,b.z,8,'#bfeeff',.4,.3,24,1)}
 b.hp=Math.max(0,b.hp-d);hs=Math.max(hs,4);spark(b.x,b.y+2.5,b.z,8);if(b.hp<=0&&!over)die(b);return 1}
function launch(b,dx,dz,kb,l){const d=Math.hypot(dx,dz)||1;b.vx=dx/d*kb;b.vz=dz/d*kb;b.fly=1;b.vy=l;b.act='';b.t=0;b.frz=0}
function pjHit(p,b){const tp=p.own;
 if(p.type=='tspear'){spHit(p,b);return}
 if(p.type=='rock'){if(hurt(b,8))launch(b,p.vx,p.vz,.3,.22);dust(b.x,b.z,6)}
 else if(p.type=='wball'){if(hurt(b,10)){b.frz=80;b.wtrap=1;b.act='';b.vx=b.vz=b.vy=0;b.fly=0;ring(b.x,b.y+2.5,b.z,'#3fb0ff');pt(b.x,b.y+2.5,b.z,18,'#bfeeff',.9,.6,30,1.2)}}
 else if(p.type=='frost'){if(hurt(b,10)){b.frz=80;b.wtrap=0;b.act='';ring(b.x,b.y+2.5,b.z,'#9fe3ff');pt(b.x,b.y+2.5,b.z,14,'#bfeeff',.8,.5,30,1.2)}}
 else{if(hurt(b,3))b.stun=Math.max(b.stun,6)}}
function fire(a,b,n){if(n=='spt'&&a.ch=='TODO'){spThrow(a,b);return}mult=a.beast?1.5:1;fire0(a,b,n);mult=1}
function fire0(a,b,n){const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,dist=Math.hypot(dx,dz)||.01,ok=!b.fly&&Math.abs(a.y-b.y)<3.5;
 if(n=='punch'&&FP.on&&FP.ring==1&&FP.rt>8&&a!==FP.own&&b===FP.own&&Math.hypot(a.x-FP.x,a.z-FP.z)<FR_R+3.2){const dd=(a.ch=='BODY'?7:5)*mult;if(a.ch=='BODY')ring(a.x+fX*3,2.8,a.z+fZ*3,'#ff9a4a');fpDmg(1,a.x,a.z);return}
 if(n=='punch'){if(a.ch=='BODY')ring(a.x+fX*3,2.8,a.z+fZ*3,'#ff9a4a');fpP=1;const hp=dist<(a.ch=='BODY'?5.4:a.water?7.6:3.6+a.sz*.6)&&ok&&hurt(b,a.ch=='BODY'?7:5);fpP=0;if(hp){b.stun=12;b.vx=dx/dist*.12;b.vz=dz/dist*.12}return}
 if(a.ch=='BODY'){
  if(n=='x'&&a.lst<4){a.lst++;a.lava=a.lst*25;const hy=[.3,2,3,4.6][a.lst-1];ring(a.x,hy,a.z,'#ff7a1a');ring(a.x,hy,a.z,'#ffd23c');pt(a.x,hy,a.z,18,'#ff6a1a',.8,.6,30,1.3);shake=.3;flash=a.lst>=4?4:1}
  if(n=='y'){shake=.6;hs=8;ring(a.x+fX*2,2,a.z+fZ*2,'#ff7a1a');pt(a.x+fX*2,1.5,a.z+fZ*2,12,'#ff6a1a',.8,.5,24,1.4);
   if(dist<6&&ok&&hurt(b,18)){b.ball=70;launch(b,dx,dz,.95,.25)}}
  if(n=='c'&&a.cB){a.nx=a.x;a.nz=a.z;shake=1.8;hs=18;flash=7;zfT=.6;zT=40;fx=a.x;fz=a.z;fw=1;[.3,1.5,4].forEach(y=>{ring(a.x,y,a.z,'#ff5a14');ring(a.x,y,a.z,'#ffd23c')});bigFx(a.x,a.z);if(!ice)crater(a.x,a.z);debris(a.x,a.z,24);
   for(let k=0;k<16;k++){const an=k*.3927;[4,8].forEach(r=>pt(a.x+Math.sin(an)*r,.3,a.z+Math.cos(an)*r,5,k%2?'#ff4a10':'#ffd23c',.3,1.6,40,1.8))}
   if(dist<12&&Math.abs(a.y-b.y)<8&&hurt(b,28)){launch(b,dx,dz,.85,.75);b.ball=60}}
  else if(n=='c'){cmCast(a,b)}
  if(n=='z'){a.zc=0;a.beamT=a.beast?75:60;if(a.beast){a.zb=1;stage=1;stT=170}shake=.9;hs=10;flash=3;bigFx(a.x+fX*5,a.z+fZ*5)}
 }else{
  if(n=='x'){if(a.water)ingots(a);else frostCross(a)}
  if(n=='y'){if(a.water){proj(a,b,'wball',.8,0);ring(a.x+Math.sin(a.yaw)*2,3,a.z+Math.cos(a.yaw)*2,'#3fb0ff')}else iceWave(a,b)}
  if(n=='z'){a.iceT=600;flash=3;ring(a.x,2,a.z,'#bfeeff');pt(a.x,2,a.z,20,'#dff6ff',1,.5,30,1.3)}
  if(n=='d')startDom(a,a.water?600:480)}}
function bAct(a,b){const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);if(a.act=='tf'){tfSim(a);return}
 if(a.act=='x'&&a.t<24)pt(a.x+(rnd()-.5)*3,a.y+1+rnd()*4,a.z+(rnd()-.5)*3,1,'#ff7a1a',.05,.15,16,1);
 if(a.act=='c'&&a.cB)dgStep(a,b);
 if(a.act=='z'){const h=D(a).h;if(a.t<h){a.orbS=.4+a.t/h*(a.beast?2.6:1.9);pt(a.x+(rnd()-.5)*7,a.y+3+rnd()*3,a.z+(rnd()-.5)*7,2,'#ff7a1a',.1,.1,14,1.2);if(a.t%25==0)ring(a.x,.3,a.z,'#ff5a14')}}}

/* ---------- Abdelah (transformed): BLACK DRAGON DIVE - floats up in a black aura, becomes a giant black dragon and swoops down on the enemy ---------- */
const DGS=2.6;
function mkDG(){const W=new T.Group(),D=new T.Group();W.add(D);
 const C=mkComet();scene.remove(C.g);C.g.scale.setScalar(1);C.g.visible=true;D.add(C.g);
 const big=glowS('#ff5a14',.7,13,13,1);D.add(big);const smk=glowS('#000000',.45,16,10,0);smk.position.z=-6;D.add(smk);
 const au=glowS('#000000',.9,10,14,0),au2=glowS('#ff1a14',.5,6,9,1);au.visible=au2.visible=false;W.add(au,au2);
 W.visible=false;D.visible=false;return{g:W,d:D,c:C,wings:[],au,au2}}
function dgUpd(f,q){const act=f.act=='c'&&f.cB&&f.ch=='BODY',t=f.t;
 if(!q.dgG){if(!act)return;q.dgG=mkDG();scene.add(q.dgG.g)}
 const G=q.dgG;G.g.visible=act&&t<122;if(!G.g.visible)return;
 const ua=t>0&&t<=66;G.au.visible=G.au2.visible=ua;
 if(ua){const k=Math.min(1,t/40),fl=1+.08*Math.sin(fr*.6),fo=t>56?(66-t)/10:1;G.au.position.set(f.x,f.y+3,f.z);G.au.scale.set((5+k*13)*fl,(7+k*17)*fl,1);G.au.material.opacity=.9*fo;G.au2.position.copy(G.au.position);G.au2.scale.set((3+k*7)*fl,(4+k*10)*fl,1);G.au2.material.opacity=.5*fo}
 const dv=t>=58&&t<122;G.d.visible=dv;if(!dv)return;
 const sc=DGS*clamp((t-58)/8,0,1)*(t>=108?clamp(1-(t-108)/12,0,1):1);
 G.d.position.set(f.dgx,f.dgy,f.dgz);G.d.scale.setScalar(Math.max(.001,sc));
 if(Math.hypot(f.dgvx,f.dgvy,f.dgvz)>.01)G.d.lookAt(f.dgx+f.dgvx,f.dgy+f.dgvy,f.dgz+f.dgvz);
 G.c.stars.forEach((st,q)=>{st.position.set(Math.sin(q*2.4+fr*.05)*1.8,Math.cos(q*3.1+fr*.04)*1.6,-2-q*2);st.material.opacity=Math.abs(Math.sin(fr*.3+q))});if(fr%2==0)pt(f.dgx-f.dgvx*3+(rnd()-.5)*3,f.dgy-f.dgvy*3+(rnd()-.5)*3,f.dgz-f.dgvz*3+(rnd()-.5)*3,1,rnd()<.5?'#ff6a1a':'#ffd23c',.1,.2,18,2)}
function dgStep(a,b){const t=a.t,G1=40,G2=60,RS=76,IM=108;
 if(t==1){a.dgx=a.x;a.dgy=0;a.dgz=a.z;a.dgvx=a.dgvy=0;a.dgvz=1;ring(a.x,.3,a.z,'#1a0006');ring(a.x,1.5,a.z,'#ff1a14')}
 if(t<IM)a.yaw=Math.atan2(b.x-a.x,b.z-a.z);
 if(t<=G2){const u=Math.min(1,t/G1),e=u*u*(3-2*u);a.y=7*e+(t>G1?Math.sin(t*.2)*.4:0);a.vy=0;a.dgx=a.x;a.dgy=a.y;a.dgz=a.z;
  for(let q=0;q<3;q++)pt(a.x+(rnd()-.5)*4,a.y+rnd()*6,a.z+(rnd()-.5)*4,1,'#06020a',.15,.3,26,2.2);
  pt(a.x+(rnd()-.5)*3,a.y+rnd()*5,a.z+(rnd()-.5)*3,1,'#ff1a14',.2,.4,20,1.2);
  if(t%8==0)ring(a.x,a.y+3,a.z,'#1a0006');shake=Math.max(shake,.15+t/G2*.3)}
 if(t==G2){flash=6;shake=1.2;hs=12;[1,3,5].forEach(y=>{ring(a.x,a.y+y,a.z,'#1a0006');ring(a.x,a.y+y,a.z,'#ff1a14')});pt(a.x,a.y+3,a.z,40,'#06020a',1.6,1.2,40,2.4);pt(a.x,a.y+3,a.z,30,'#ff1a14',1.4,1,36,1.6);
  const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1,nx=dx/l,nz=dz/l;a.dgsx=a.x-nx*5-nz*9;a.dgsz=a.z-nz*5+nx*9;a.dgsy=15;a.dg0=[a.x,a.y,a.z]}
 if(t==RS){a.dgtx=b.x;a.dgtz=b.z}
 if(t>G2&&t<IM){let px,py,pz;
  if(t<=RS){const u=(t-G2)/(RS-G2),e=u*u*(3-2*u);px=a.dg0[0]+(a.dgsx-a.dg0[0])*e;py=a.dg0[1]+(a.dgsy-a.dg0[1])*e;pz=a.dg0[2]+(a.dgsz-a.dg0[2])*e}
  else{const u=(t-RS)/(IM-RS),e=u*u,vx=a.dgtx-a.dgsx,vy=2-a.dgsy,vz=a.dgtz-a.dgsz,vl=Math.hypot(vx,vy,vz)||1,tx=a.dgtx,ty=2,tz=a.dgtz;px=a.dgsx+(tx-a.dgsx)*e;py=a.dgsy+(ty-a.dgsy)*e;pz=a.dgsz+(tz-a.dgsz)*e;shake=Math.max(shake,.3+u*.9)}
  a.dgvx=px-a.dgx;a.dgvy=py-a.dgy;a.dgvz=pz-a.dgz;a.dgx=px;a.dgy=py;a.dgz=pz;a.x=px;a.z=pz;bnd(a);a.y=Math.max(0,py);a.vy=0;
  pt(px,py,pz,3,'#06020a',.5,.3,24,2.6);pt(px,py,pz,2,'#ff1a14',.4,.3,18,1.6)}
 if(t==IM){const l=Math.hypot(a.dgvx,a.dgvz)||1,nx=a.dgvx/l,nz=a.dgvz/l,bx=a.dgtx==null?b.x:a.dgtx,bz=a.dgtz==null?b.z:a.dgtz;
  flash=7;shake=2.2;hs=16;zfT=.6;zT=40;fx=bx;fz=bz;fw=1;[.3,1.5,4].forEach(y=>{ring(bx,y,bz,'#ff1a14');ring(bx,y,bz,'#1a0006')});
  bigFx(bx,bz);if(!ice)crater(bx,bz);debris(bx,bz,22);pt(bx,2,bz,40,'#06020a',1.4,1.2,40,2.4);pt(bx,2,bz,30,'#ff1a14',1.2,1,36,1.6);
  fzAdd(a,bx,bz);for(let q=0;q<5;q++)ring(bx,.3+q*.5,bz,q%2?'#ffd23c':'#ff4a10');pt(bx,1,bz,70,'#ff6a1a',2,1.6,46,2.6);pt(bx,1,bz,40,'#ffd23c',1.6,1.4,40,1.8);
  if(Math.hypot(b.x-bx,b.z-bz)<9&&hurt(b,b.gdOn?18:30)){launch(b,b.x-bx||nx,b.z-bz||nz,.8,.8);b.ball=70;b.burn=Math.max(b.burn||0,240)}
  a.x=bx-nx*6;a.z=bz-nz*6;bnd(a);a.y=0;a.vy=0;a.dgx=bx;a.dgy=1.6;a.dgz=bz;a.yaw=Math.atan2(bx-a.x,bz-a.z)}
 if(t>IM&&t<IM+22&&t%2==0)pt(a.dgx+(rnd()-.5)*8,1+rnd()*5,a.dgz+(rnd()-.5)*8,2,rnd()<.5?'#06020a':'#ff1a14',.3,.8,26,2)}

/* ---------- Abdelah (normal form): COMET BARRAGE - a fan of fiery comets with long tails leaves his hand and curves onto the enemy ---------- */
var CM=[],CMtex=null;const CMC={o:'#ff4a10',m:'#ff9a2a',i:'#fff0b0',d:'#1a0306',s:'#ffd23c'};
function cmStar(){if(CMtex)return CMtex;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.translate(32,32);
 const gr=x.createRadialGradient(0,0,0,0,0,30);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(-32,-32,64,64);
 x.beginPath();for(let k=0;k<8;k++){const an=k*Math.PI/4-Math.PI/2,r=k%2?5:30;x.lineTo(Math.cos(an)*r,Math.sin(an)*r)}x.closePath();x.fillStyle='#fff';x.fill();return CMtex=new T.CanvasTexture(c)}
function mkComet(){const g=new T.Group();
 const tl=(r,col,op,add)=>new T.Mesh(new T.ConeGeometry(r,10,add?10:6).rotateX(-Math.PI/2).translate(0,0,-5),add?addM(col,op):new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false}));
 const hd=new T.Mesh(new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:CMC.d,transparent:true,opacity:.7,depthWrite:false}));hd.scale.set(1.5,1.5,2.1);
 const head=new T.Mesh(new T.SphereGeometry(1,12,10),addM(CMC.i,.95));head.scale.set(.9,.9,1.5);
 g.add(tl(1.45,CMC.d,.85,0),hd,tl(1.1,CMC.o,.8,1),tl(.75,CMC.m,.85,1),tl(.4,CMC.i,.9,1),head);
 const gl=glowS(CMC.o,.8,5,5,1);g.add(gl);
 const stars=[];for(let k=0;k<4;k++){const sp=new T.Sprite(new T.SpriteMaterial({map:cmStar(),color:CMC.s,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sp.scale.setScalar(1.3+k*.25);g.add(sp);stars.push(sp)}
 g.scale.setScalar(.8);g.visible=false;scene.add(g);return{g,stars,on:0,d:0,age:0}}
function cmCast(a,b){while(CM.length<14)CM.push(mkComet());const fr0=CM.filter(c=>!c.on);if(fr0.length<7)CM.forEach(c=>{c.on=0;c.g.visible=false});const pool=CM.filter(c=>!c.on);
 const yaw=Math.atan2(b.x-a.x,b.z-a.z),offs=[-1,-.6,-.25,0,.25,.6,1];
 offs.forEach((of,k)=>{const c=pool[k];c.on=1;c.d=k*3+1;c.age=0;c.o=a;c.t=b;c.spd=.75+(k%3)*.06;const an=yaw+of*.9,pi=.2+((k*37)%10)/50;
  c.vx=Math.sin(an)*Math.cos(pi)*c.spd;c.vy=Math.sin(pi)*c.spd;c.vz=Math.cos(an)*Math.cos(pi)*c.spd;c.x=a.x;c.y=a.y+3.4;c.z=a.z;c.g.visible=false});
 shake=Math.max(shake,.6);flash=Math.max(flash,2);ring(a.x,a.y+3,a.z,'#ff9a2a');ring(a.x,a.y+3,a.z,'#ffd23c');pt(a.x,a.y+3.4,a.z,16,CMC.o,.8,.6,24,1.3)}
function cmBoom(c,hit){pt(c.x,c.y,c.z,12,CMC.o,.8,.8,24,1.5);pt(c.x,c.y,c.z,6,CMC.s,.7,.7,22,1.2);ring(c.x,c.y,c.z,'#ff9a2a');shake=Math.max(shake,.35);c.on=0;c.g.visible=false;if(hit&&hit.tg&&hurt(hit.tg,5)&&!hit.tg.fly)hit.tg.stun=Math.max(hit.tg.stun,9)}
function cmStep(){(CM||[]).forEach(c=>{if(!c.on)return;
 if(c.d>0){c.d--;const o=c.o;if(o.r&&o.r.sword){const h=new T.Vector3(0,-.3,0);o.r.sword.localToWorld(h);c.x=h.x;c.y=h.y;c.z=h.z}if(c.d==0){c.g.visible=true;pt(c.x,c.y,c.z,5,CMC.s,.4,.4,16,1)}else return}
 c.age++;const tg=c.t,sx=tg.x-c.x,sy=tg.y+2.5-c.y,sz=tg.z-c.z,L=Math.hypot(sx,sy,sz)||1,k=c.age<14?.03:.11,sp=c.spd*(1+Math.min(.8,c.age*.02));
 let vx=c.vx*(1-k)+sx/L*sp*k,vy=c.vy*(1-k)+sy/L*sp*k,vz=c.vz*(1-k)+sz/L*sp*k;const n=Math.hypot(vx,vy,vz)||1;c.vx=vx/n*sp;c.vy=vy/n*sp;c.vz=vz/n*sp;
 c.x+=c.vx;c.y+=c.vy;c.z+=c.vz;c.g.position.set(c.x,c.y,c.z);c.g.lookAt(c.x+c.vx,c.y+c.vy,c.z+c.vz);
 if(c.age%2==0)pt(c.x-c.vx*4,c.y-c.vy*4,c.z-c.vz*4,1,rnd()<.5?CMC.o:CMC.s,.1,.2,16,1.2);
 c.stars.forEach((st,q)=>{st.position.set(Math.sin(q*2.4+fr*.05)*1.8,Math.cos(q*3.1+fr*.04)*1.6,-2-q*2);st.material.opacity=Math.abs(Math.sin(fr*.3+q))});
 if(L<3.2)cmBoom(c,{tg});else if(c.y<.3||c.age>110)cmBoom(c,null)})}

/* lingering fire field left by the Red Dragon comet, and the burn status */
var FZ=[],FZM=null;const FZR=13;
function fzAdd(a,x,z){if(!FZM){FZM=new T.Group();const d1=new T.Mesh(new T.CircleGeometry(1,40),addM('#ff4a10',.55));d1.rotation.x=-Math.PI/2;d1.position.y=.15;const d2=new T.Mesh(new T.RingGeometry(.78,1,40),addM('#ffd23c',.85));d2.rotation.x=-Math.PI/2;d2.position.y=.18;FZM.add(d1,d2);FZM.userData={d1,d2};scene.add(FZM);FZM.visible=false}
 FZ=[{o:a,x,z,t:200,L:200}]}
function fzStep(){const f=FZ[0];if(!f||!FZM){if(FZM)FZM.visible=false;return}
 f.t--;const u=1-f.t/f.L,k=Math.min(1,u*8),fo=f.t<30?f.t/30:1;FZM.visible=f.t>0;FZM.position.set(f.x,0,f.z);FZM.scale.set(FZR*k,1,FZR*k);FZM.userData.d1.material.opacity=(.4+.15*Math.sin(fr*.4))*fo;FZM.userData.d2.material.opacity=.85*fo;
 if(f.t%2==0)for(let q=0;q<3;q++){const an=rnd()*6.28,r=Math.sqrt(rnd())*FZR*k;pt(f.x+Math.sin(an)*r,.3,f.z+Math.cos(an)*r,1,rnd()<.6?'#ff6a1a':'#ffd23c',.05,.5,22,1.6)}
 if(f.t%10==0){const v=f.o===g?s:g;if(v&&Math.hypot(v.x-f.x,v.z-f.z)<FZR*k&&v.y<3)v.burn=Math.max(v.burn||0,70)}
 if(f.t<=0)FZ=[]}
/* ---------- update ---------- */
function upd(a,b,i){
 if(cs)return;
 if(a.tfcd>0)a.tfcd--;
 if(a.zc&&a.act!='z'){a.zc=0;a.cd[2]=0}
 if(a.cl)i={mx:i.mx,mz:i.mz,jump:i.jump,jh:i.jh};
 if(wt>0&&wOwn&&a!==wOwn&&a.owner!==wOwn)i=Object.assign({},i,{x:0,y:0,z:0,d:0,c:0,v:0},!wOwn.dd&&!a.clone?{mx:0,mz:0,jump:0,jh:0,punch:0,guard:0,h:0}:{});
 if(a.ch=='TODO'&&FP.on&&FP.own===a&&FP.ring)i=Object.assign({},i,{punch:0,y:0,z:0,d:0,x:FP.ring==1&&FP.rt>20?i.x:0});
 /* Heart of Frost: everything the opponent does runs 8x slower (time ticks once every 8 frames), movement is smooth and has no sliding */
 const SL=ice&&a.ch!='TODO'&&!a.clone;
 if(SL){const PB=['jump','punch','x','y','z','d','v','c','h'];a.ib=a.ib||{};PB.forEach(k=>{if(i[k])a.ib[k]=1});a.tk=(a.tk||0)+.125;
  if(a.tk<1){if(!a.fly&&!a.frz&&!a.stun&&!a.act&&!a.dsh){const mx=i.mx||0,mz=i.mz||0,sp=.2/(slowAt(a)?2.5:1)*(a.gdOn?.35:1)*(1-a.slow*.13)/8;a.x+=mx*sp;a.z+=mz*sp;a.mv=Math.hypot(mx,mz);a.yaw=Math.atan2(b.x-a.x,b.z-a.z);const dd=Math.hypot(b.x-a.x,b.z-a.z),mn=2.4*a.sz;if(!b.fly&&Math.abs(a.y-b.y)<4&&dd<mn&&dd>0){const k=(mn-dd)*.5;a.x-=(b.x-a.x)/dd*k;a.z-=(b.z-a.z)/dd*k}bnd(a)}return}
  a.tk-=1;i=Object.assign({},i);PB.forEach(k=>{if(a.ib[k])i[k]=1});a.ib={}}else{a.tk=0;a.ib=null}
 a.cd=a.cd.map(v=>v>0?v-1:0);if(a.dcd>0)a.dcd--;if(a.rest>0)a.rest--;if(a.iceT>0){a.iceT--;if(!a.iceT)b.slow=0}if(a.gb>0){a.gb--;if(!a.gb)a.gp=25}else if(!a.gdOn&&a.gp<60)a.gp=Math.min(60,a.gp+.15);a.gdOn=0;
 if(a.ball>0)a.ball--;
 if(a.burn>0&&!cs&&!over){a.burn--;if(a.burn%15==0){a.hp=Math.max(0,a.hp-1.2);if(a.hp<=0)die(a)}if(a.burn%3==0)pt(a.x+(rnd()-.5)*2,a.y+1+rnd()*4,a.z+(rnd()-.5)*2,1,rnd()<.5?'#ff6a1a':'#ffd23c',.05,.4,18,1.1)}
 if(a.beast){a.beastT--;a.lava=a.beastT/9;if(a.beastT<=0){a.beast=0;a.lava=0;a.lst=0;flash=3}}
 if(a.fly){a.x+=a.vx;a.z+=a.vz;a.vy-=.025;a.y+=a.vy;a.spin+=.3;
  const r=Math.hypot(a.x,a.z),L=vt>0?VLIM:AR;
  if(r>L){if(Math.hypot(a.vx,a.vz)>.3){swap();shake=1;zfT=.6;zT=30;fx=a.x;fz=a.z;fw=1;spark(a.x,a.y+2,a.z,14);debris(a.x,a.z,10)}a.x*=L/r;a.z*=L/r;a.vx*=-.3;a.vz*=-.3}else if(vt>0&&r<VIN&&a.y<4){bnd(a);a.vx*=-.3;a.vz*=-.3}
  if(a.y<=0){a.y=0;a.vy=0;a.fly=0;a.spin=0;a.stun=26;a.vx*=.2;a.vz*=.2;dust(a.x,a.z,10);if(!ice){crater(a.x,a.z);debris(a.x,a.z,5)}shake=.6}
  return}
 if(0){}
 else if(a.y>0||a.vy>0){a.vy-=.025;a.y+=a.vy;if(a.y<=0){a.y=0;a.vy=0;a.jp=0}}
 if(a.frz>0||a.stun>0)a.dsh=0;
 if(a.dsh>0){a.dsh--;a.x+=a.dx;a.z+=a.dz;bnd(a);if(a.dsh%2==0)dust(a.x,a.z,2);return}
 if(a.frz>0){a.frz--;if(!a.frz)pt(a.x,a.y+2.5,a.z,12,'#bfeeff',.8,.5,30,1.2);return}
 if(a.stun>0){a.stun--;a.x+=a.vx;a.z+=a.vz;a.vx*=.85;a.vz*=.85;return}
 if(a.act){const d=D(a);a.t++;if(a.ch=='BODY')bAct(a,b);
  if(a.ch=='TODO'&&!a.water){
   if(a.act=='punch'&&a.t>=10&&i.ph&&!a.sp&&!(FP.on&&FP.own===a)){a.act='spc';a.t=0;return}
   if(a.act=='spc'){if(!i.ph||a.t>=70){if(a.t>=16){a.pw=Math.min(a.t,60);a.act='spt';a.t=0}else{a.act='';a.t=0}}return}}
  if(a.ch=='BODY'&&a.t==2&&a.act=='z'){zfT=.7;zT=22;fx=a.x;fz=a.z;fw=1}
  if(a.t==d.h)fire(a,b,a.act);
  if(a.t>=d.d){a.act='';a.t=0;a.rest=a.ai?22:0}return}
 a.yaw=Math.atan2(b.x-a.x,b.z-a.z);
 a.gdOn=!!(i.guard&&a.gb<=0&&a.gp>0);const mx=i.mx||0,mz=i.mz||0,spd=(a.ch=='TODO'?(ice?.3:.24)*(a.water?1.05:1):.2)/(slowAt(a)?2.5:1)/(SL?8:1)*(a.fury>0?1.1:1)*(a.gdOn?.35:1)*(1-a.slow*.13);a.mv=Math.hypot(mx,mz);
 a.x+=mx*spd;a.z+=mz*spd;
 const dd=Math.hypot(b.x-a.x,b.z-a.z),mn=2.4*a.sz;if(!b.fly&&Math.abs(a.y-b.y)<4&&dd<mn&&dd>0){const k=(mn-dd)*.5;a.x-=(b.x-a.x)/dd*k;a.z-=(b.z-a.z)/dd*k}
 bnd(a);
 if(i.jump&&!a.gdOn){if(a.y==0){a.vy=.5;a.jp=1}else if(a.ch=='BODY'&&a.jp==1){a.vy=.5;a.jp=2;ring(a.x,a.y+.3,a.z);dust(a.x,a.z,6)}}
 if(a.gdOn)return;const go=n=>{a.act=n;a.t=0};
 if(a.ch=='TODO'&&!a.water&&a.sp==2){if(++a.spk>600||i.punch){a.sp=3;a.spb=0;a.spq=0;if(i.punch)return}}
 if(i.h&&!a.dcd){const l=Math.hypot(mx,mz),ux=l>.1?mx/l:Math.sin(a.yaw),uz=l>.1?mz/l:Math.cos(a.yaw);a.dsh=10;a.dx=ux*.9;a.dz=uz*.9;a.dcd=180;ring(a.x,.4,a.z,'#ffffff');dust(a.x,a.z,6);return}
 
 if(i.z&&a.ch=='TODO'&&a.water){castClone(a);return}
 if(i.d&&a.ch=='BODY'){if(a.lava>=100&&!a.beast&&!(a.tfcd>0)){go('tf');a.tfcd=2100;shake=.5;ring(a.x,.4,a.z,'#ff7a1a')}}
 else if(i.d&&a.ch=='TODO'&&a.domUsed<2&&(!a.dpf||fr-a.dpf>900)&&!dom.on&&!wt&&!vt&&!(b&&b.act=='d')){go('d');a.domUsed++;a.dpf=fr}
 else if(i.c&&a.ch=='BODY'&&!a.cd[3]){go('c');a.cB=a.beast?1:0;a.nx=a.x;a.nz=a.z;a.cd[3]=a.beast?600:300}
 else if(i.z&&!a.cd[2]&&a.ch!='TODO'&&a.ch!='BODY'&&!(a.beast&&a.zb)){go('z');a.cd[2]=420;if(a.ch=='BODY')a.zc=1}
 else if(i.y&&!a.cd[1]){go('y');a.cd[1]=300}
 else if(i.x&&a.ch=='TODO'&&!a.water&&FP.on&&FP.own===a&&!FP.ring&&FP.t>12)fpRing()
 else if(i.x&&a.ch=='TODO'&&FP.on&&FP.own===a&&FP.ring==1&&FP.rt>20)fpBreak()
 else if(i.x&&!a.cd[0]&&!(a.ch=='BODY'&&a.lst>=4)&&!(a.ch=='TODO'&&FP.on&&FP.own===a)){go('x');a.cd[0]=a.ch=='BODY'?25:240}
 else if(i.punch&&!(a.ch=='TODO'&&!a.water&&a.sp))go('punch')}
function ai(){const G=g.cl||g,dx=G.x-s.x,dz=G.z-s.z,d=Math.hypot(dx,dz)||1,i={mx:0,mz:0},B=s.ch=='BODY';
 if(--aiT<=0){aiT=20+rnd()*35|0;aiM=rnd()<.25?-1:1;aiA=rnd();aiS=rnd()<.5?-1:1}
 const nx=dx/d,nz=dz/d;
 if(!B&&s.water&&s.clones&&!s.cl&&aiA>.6){i.z=1;return i}
 if(wt){i.jh=g.y>s.y+.5;if(s.water&&aiA>.9)i.punch=1}else if(s.water&&s.domUsed<2&&(!s.dpf||fr-s.dpf>900)&&aiA>.5){i.d=1;return i}
 if(B&&s.lava>=100&&!s.beast){i.d=1;return i}if(g.act&&d<8&&aiA<.45){i.guard=1;return i}if(s.rest){i.mx=-nz*aiS*.5;i.mz=nx*aiS*.5;return i}
 if(d>8){i.mx=nx;i.mz=nz;if(aiA<.1)i.jump=1;if(B){if(aiA>.7)i.y=1;else if(aiA>.45)i.x=1}else{if(aiA>.75)i.y=1;else if(aiA>.6&&!s.iceT)i.z=1;if(aiA>.5&&s.hp<84&&s.domUsed<2&&(!s.dpf||fr-s.dpf>900))i.d=1}}
 else if(d<5.2){if((B||s.ch=='Hidaya')&&!s.cd[3]&&aiA>.88){i.c=1;return i}if(aiA<.35)i.punch=1;else if(aiA<.6){B?i.y=1:i.x=1}else if(aiA<.8){i.y=1}else{i.mx=-nz*aiS;i.mz=nx*aiS}}
 else{i.mx=-nz*aiS*.6;i.mz=nx*aiS*.6;if(aiA>.8)i[B?'x':'y']=1}
 return i}
/* ---- TODO water form: 6 water arms rise from the ground in a circle around him, strike, close over him on guard ---- */
const XAN=6,XAS=16,XAG={};
function mkWArms(q){if(!XAG.s){XAG.s=new T.SphereGeometry(1,10,8);XAG.c=new T.CylinderGeometry(1,1,1,10,1,true);
  XAG.m=new T.MeshPhongMaterial({color:'#ffffff',emissive:'#0b3f8c',specular:'#ffffff',shininess:90,transparent:true,opacity:.86})}
 const n1=XAN*XAS,n2=XAN*(XAS-1),S=new T.InstancedMesh(XAG.s,XAG.m,n1),Cy=new T.InstancedMesh(XAG.c,XAG.m,n2);S.frustumCulled=Cy.frustumCulled=false;
 const c=new T.Color(),c2=new T.Color('#9fe6ff');for(let i=0;i<XAN;i++)for(let k=0;k<XAS;k++){const u=k/(XAS-1);c.set('#1c6fd6').lerp(c2,u*.85);S.setColorAt(i*XAS+k,c);if(k<XAS-1)Cy.setColorAt(i*(XAS-1)+k,c)}
 if(S.instanceColor)S.instanceColor.needsUpdate=true;if(Cy.instanceColor)Cy.instanceColor.needsUpdate=true;q.root.add(S,Cy);
 q.wA={S,Cy,P:Array.from({length:XAS},()=>new T.Vector3()),R:new Float32Array(XAS),wm:0,cnt:0,last:-1,prev:0,hid:0}}
const XWD=new T.Object3D(),XWV=new T.Vector3(),XWU=new T.Vector3(0,1,0),XWQ=new T.Quaternion();
const xBez=(o,a,b,c,d,u)=>{const v=1-u,A=v*v*v,B=3*v*v*u,C=3*v*u*u,D2=u*u*u;o.set(a[0]*A+b[0]*B+c[0]*C+d[0]*D2,a[1]*A+b[1]*B+c[1]*C+d[1]*D2,a[2]*A+b[2]*B+c[2]*C+d[2]*D2);return o};
const xL3=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
const xL4=(A,B,k)=>A.map((p,n)=>xL3(p,B[n],k));
function waterArms(a,q){const on=false;
 if(!q.wA){if(!on)return;mkWArms(q)}const W=q.wA;W.S.visible=W.Cy.visible=on;
 /* the real arms are hidden while the water arms are out */
 if(!on){q.aL.visible=q.aR.visible=true;return}
 /* stand (0) <-> ride (1) */
 const tg=0;W.wm+=(tg-W.wm)*.18;if(Math.abs(tg-W.wm)<.01)W.wm=tg;const m=W.wm,e=m*m*(3-2*m),thin=.35+.65*Math.abs(2*e-1);
 if((m>.5)!=(W.prev>.5)&&GQ!='low')pt(a.x,a.y+3,a.z,16,'#5fc8ff',.6,.6,24,1.1);W.prev=m;
 q.aL.visible=q.aR.visible=true;
 const L=2.4*e,bob=Math.sin(fr*.25)*.15*e;q.body.position.y+=L+bob;
 if(e>.3){q.lL.rotation.x+=(.35-q.lL.rotation.x)*.3;q.lR.rotation.x+=(-.15-q.lR.rotation.x)*.3}
 /* strike: each punch uses a different arm */
 const pu=a.act=='punch',dd=pu?D(a):null;if(pu&&(a.t<W.last||W.last<0))W.cnt++;W.last=pu?a.t:-1;
 const sv=pu?(a.t<dd.h?Math.pow(a.t/dd.h,.7):Math.max(0,1-(a.t-dd.h)/(dd.d-dd.h))):0,cm=W.cnt%4;
 if(pu&&a.t==dd.h&&GQ!='low'){const v=new T.Vector3(0,2.6,7.4);q.root.localToWorld(v);pt(v.x,v.y,v.z,10,'#bfeeff',.6,.5,22,1.1);ring(v.x,v.y,v.z,'#5fc8ff')}
 const gd=a.gdA||0,ge=gd*gd*(3-2*gd),by=q.body.position.y;
 for(let i=0;i<XAN;i++){const right=i<3,j=i%3,sh=right?q.aL.position:q.aR.position,sg=sh.x>=0?1:-1,
   S0=[sh.x,sh.y+by-.1,sh.z],Sy=S0[1],w=Math.sin(fr*.05+i*1.3),w2=Math.sin(fr*.035+i*2.1);
  /* standing: a circle of water arms rising from the ground around him, tips curling outward */
  const ga=i*Math.PI/3+Math.PI/6,dx=Math.sin(ga),dz=Math.cos(ga),tx=dz,tz=-dx,hs=.85+.25*((i*7)%3)/2;
  let P=[[dx*2.1,0,dz*2.1],[dx*3.4,1.8*hs,dz*3.4],[dx*(2.3+.3*w)+tx*.5*w,5.2*hs,dz*(2.3+.3*w)+tz*.5*w],[dx*(3.7+.4*w)+tx*.9*w2,5.6*hs+.5*w2,dz*(3.7+.4*w)+tz*.9*w2]];
  /* guard: the circle closes into a dome over him */
  if(ge>.001){const pg=ga+fr*.015,gx=Math.sin(pg),gz=Math.cos(pg),gw=Math.sin(fr*.12+i)*.25;
   P=xL4(P,[[gx*2.1,0,gz*2.1],[gx*3.9,2.6,gz*3.9],[gx*(3.1+gw)+gz*.8,6,gz*(3.1+gw)-gx*.8],[gx*.6,7.4+gw,gz*.6]],ge)}
  /* standing strike: front right, front left, then the two side arms slam down from above */
  const sS=pu&&sv>0&&e<.5&&((cm%3==0&&i==0)||(cm%3==1&&i==5)||(cm%3==2&&(i==1||i==4)));
  if(sS){const sx=i==0||i==1?.5:-.5,top=cm%3==2;P=xL4(P,top?[P[0],[dx*2.4,6.5,dz*2.4],[sx*2,8,2.6],[sx,.6,7.4]]:[P[0],[dx*3,3,dz*3],[sx*3,4.4,3],[sx*.6,2.4,7.4]],sv)}
  /* riding: three arms from each shoulder reach down to the ground around him and step */
  const pr=sg*(.5+j*1.0),rx=Math.sin(pr),rz=Math.cos(pr);
  if(e>.001){const st=fr*.28+(i%2)*Math.PI+i*.4,lift=Math.max(0,Math.sin(st))*1.3,slide=Math.cos(st)*.6;
   let Rp=[S0,[S0[0]+rx*1.6,Sy+2,S0[2]+rz*1.6],[rx*4.2,Sy+1.6+.3*Math.sin(fr*.08+i),rz*4.2],[rx*5.6,lift,rz*5.6+slide]];
   if(pu&&sv>0&&j==0&&((cm%2==0)==right))Rp=xL4(Rp,[S0,[S0[0]+sg*1.2,Sy+1.4,1.2],[sg*1.8,Sy+1,3.6],[sg*.3,2.6,7.8]],sv);
   /* in the middle of the change the water gathers between the ground and his shoulders */
   const mk=1-Math.abs(2*e-1),mid=[[S0[0]*1.3,Sy*.5,0],[S0[0]*1.4,Sy*.6,0],[S0[0]*1.4,Sy*.7,0],[S0[0]*1.3,Sy*.8,0]];P=xL4(xL4(P,Rp,e),mid,mk*.6)}
  const useS=sS||(pu&&sv>0&&e>=.5&&j==0&&((cm%2==0)==right));
  const R0=(.55+(.33-.55)*e)*thin*(useS?1.15:1);
  for(let k=0;k<XAS;k++){const u=k/(XAS-1);xBez(W.P[k],P[0],P[1],P[2],P[3],u);W.R[k]=R0*(1-u*(.78-.1*e))*(1+.08*Math.sin(fr*.2+i+k*.6))}
  for(let k=0;k<XAS;k++){XWD.position.copy(W.P[k]);XWD.quaternion.identity();XWD.scale.setScalar(W.R[k]);XWD.updateMatrix();W.S.setMatrixAt(i*XAS+k,XWD.matrix);
   if(k<XAS-1){const p0=W.P[k],p1=W.P[k+1];XWV.subVectors(p1,p0);const l=XWV.length()||.001;XWV.multiplyScalar(1/l);XWQ.setFromUnitVectors(XWU,XWV);XWD.position.addVectors(p0,p1).multiplyScalar(.5);XWD.quaternion.copy(XWQ);const r=(W.R[k]+W.R[k+1])*.5;XWD.scale.set(r,l,r);XWD.updateMatrix();W.Cy.setMatrixAt(i*(XAS-1)+k,XWD.matrix)}}}
 W.S.instanceMatrix.needsUpdate=W.Cy.instanceMatrix.needsUpdate=true;
 if(GQ!='low'&&fr%4==0){const v=new T.Vector3().copy(W.P[XAS-1]);q.root.localToWorld(v);pt(v.x,v.y,v.z,1,'#d4f4ff',.05,.1,18,.6)}}
