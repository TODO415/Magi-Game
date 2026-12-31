/* ===== Beta Magi World: TODO explores the frost kingdom (part 1: the world itself) ===== */
(()=>{
const W=new T.Scene(),wc=new T.PerspectiveCamera(62,innerWidth/innerHeight,.1,900);
W.background=C('#0b1733');W.fog=new T.FogExp2('#142a52',.0055);
W.add(new T.HemisphereLight('#c8e6ff','#2a4470',1.05));
const mn=new T.DirectionalLight('#e4f2ff',.75);mn.position.set(-60,90,40);W.add(mn);
const sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
let sd=7;const rs=()=>(sd=sd*16807%2147483647)/2147483647;
/* frozen lakes, snow dunes (flat near spawn and inside lakes) */
const VL=[[0,-45],[150,60],[-170,-120],[-60,230],[240,-210],[-300,130],[90,-340]];
const LK=[[-45,-30,15],[55,-62,20],[-22,72,13],[82,36,17],[-92,22,19],[220,150,24],[-250,-40,22],[10,-230,20],[-200,300,26],[330,40,22],[150,-120,16]].map(([x,z,r])=>({x,z,r}));
function H(x,z){let h=Math.sin(x*.045+1)*Math.cos(z*.04)*2.2+Math.sin(z*.11+x*.07)*.7+Math.cos(x*.13-z*.09)*.35,m=sm(24,44,Math.hypot(x,z));for(const [a,b] of VL)m=Math.min(m,sm(18,32,Math.hypot(x-a,z-b)));for(const l of LK)m=Math.min(m,sm(l.r,l.r+9,Math.hypot(x-l.x,z-l.z)));return h*m}
const onLake=(x,z)=>LK.some(l=>Math.hypot(x-l.x,z-l.z)<l.r+1);
{const g=new T.PlaneGeometry(1080,1080,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),a=C('#9dbde0'),b=C('#f4faff'),c=new T.Color();
 for(let i=0;i<p.count;i++){const h=H(p.getX(i),p.getZ(i));p.setY(i,h);c.copy(a).lerp(b,clamp(.5+h*.2+(rs()-.5)*.12,0,1));col.set([c.r,c.g,c.b],i*3)}
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();W.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true})))}
const lm=new T.MeshPhongMaterial({color:'#86d6f5',emissive:'#0b3a66',shininess:120,specular:'#ffffff',transparent:true,opacity:.88});
LK.forEach(l=>{const m=new T.Mesh(new T.CircleGeometry(l.r,32),lm);m.rotation.x=-Math.PI/2;m.position.set(l.x,.07,l.z);W.add(m);
 const r=new T.Mesh(new T.RingGeometry(l.r-.2,l.r+2,32),new T.MeshBasicMaterial({color:'#e9f8ff',transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));r.rotation.x=-Math.PI/2;r.position.set(l.x,.09,l.z);W.add(r)});
/* small mountains of different sizes (solid) + a tall ring around the world */
const MT=[],rk=new T.MeshLambertMaterial({color:'#7088ad'}),cp=new T.MeshLambertMaterial({color:'#f6fbff'});
for(let n=0,t=0;n<56&&t<2000;t++){const a=rs()*6.283,d=40+rs()*410,x=Math.sin(a)*d,z=Math.cos(a)*d,r=4+rs()*5.5;
 if(VL.some(([a,b])=>Math.hypot(x-a,z-b)<26+r)||LK.some(l=>Math.hypot(x-l.x,z-l.z)<l.r+r+4)||MT.some(m=>Math.hypot(x-m.x,z-m.z)<(m.r+r)*1.1))continue;
 const h=5+rs()*11,sg=5+(rs()*3|0),y=H(x,z),ro=rs()*6;
 const m=new T.Mesh(new T.ConeGeometry(r,h,sg),rk);m.position.set(x,y+h/2-.6,z);m.rotation.y=ro;
 const c=new T.Mesh(new T.ConeGeometry(r*.46,h*.4,sg),cp);c.position.set(x,y+h*.8-.6,z);c.rotation.y=ro;W.add(m,c);MT.push({x,z,r});n++}
const dm=new T.MeshLambertMaterial({color:'#4a6290'});
for(let i=0;i<68;i++){const a=i/68*6.283,r=26+rs()*20,h=40+rs()*40,x=Math.sin(a)*536,z=Math.cos(a)*536;
 const m=new T.Mesh(new T.ConeGeometry(r,h,6),dm);m.position.set(x,h/2-4,z);const c=new T.Mesh(new T.ConeGeometry(r*.42,h*.38,6),cp);c.position.set(x,h*.8-4,z);W.add(m,c)}
/* glowing ice crystals */
{const cr=new T.MeshLambertMaterial({color:'#9fe6ff',emissive:'#2a7fb8'}),og=new T.OctahedronGeometry(1);
 for(let n=0,t=0;n<200&&t<1000;t++){const x=(rs()-.5)*920,z=(rs()-.5)*920,d=Math.hypot(x,z);if(d<26||d>480||VL.some(([a,b])=>Math.hypot(x-a,z-b)<20)||onLake(x,z)||MT.some(m=>Math.hypot(x-m.x,z-m.z)<m.r+1))continue;
  const k=.5+rs()*.7,m=new T.Mesh(og,cr);m.scale.set(k,k*(1.6+rs()*1.4),k);m.position.set(x,H(x,z)+k*1.2,z);m.rotation.y=rs()*3;W.add(m);n++}}
/* sky: stars, moon, aurora (follows the player) */
const sky=new T.Group();W.add(sky);
{const n=700,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rs()*6.283,e=.08+rs()*1.4,d=420;p.set([Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d,Math.cos(a)*Math.cos(e)*d],i*3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const s=new T.Points(g,new T.PointsMaterial({color:'#fff',size:2,sizeAttenuation:false,fog:false}));s.frustumCulled=false;sky.add(s)}
/* giant shadow cat on the horizon with the cracked moon above it */
{const R=Math.random;
 const cc=document.createElement('canvas');cc.width=512;cc.height=768;const X=cc.getContext('2d'),oc=document.createElement('canvas');oc.width=512;oc.height=768;let x=oc.getContext('2d');
 const fur=(cx,cy,rx,ry,a0,a1,n,len)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+R()*.6)/n,px=cx+Math.cos(a)*rx,py=cy+Math.sin(a)*ry,l=len*(.5+R()*.9),w=.09+R()*.06,tw=(R()-.5)*.5;
  x.beginPath();x.moveTo(cx+Math.cos(a-w)*rx*.97,cy+Math.sin(a-w)*ry*.97);x.lineTo(px+Math.cos(a+tw)*l,py+Math.sin(a+tw)*l);x.lineTo(cx+Math.cos(a+w)*rx*.97,cy+Math.sin(a+w)*ry*.97);x.fill()}};
 const gr=x.createLinearGradient(0,60,0,768);gr.addColorStop(0,'#33468c');gr.addColorStop(.5,'#26356f');gr.addColorStop(1,'#1b2655');
 x.fillStyle=gr;
 x.beginPath();x.ellipse(256,600,205,250,0,0,6.283);x.fill();               /* body */
 fur(256,600,205,250,Math.PI*1.02,Math.PI*1.98,26,46);                      /* shaggy shoulders */
 x.beginPath();x.ellipse(256,330,128,112,0,0,6.283);x.fill();               /* head */
 fur(256,345,128,112,Math.PI*.15,Math.PI*.85,16,40);                       /* mane under the head */
 fur(256,330,128,112,Math.PI*.9,Math.PI*1.25,7,34);fur(256,330,128,112,Math.PI*1.75,Math.PI*2.1,7,34);
 [1,-1].forEach(d=>{const X0=v=>256+d*(v-256);x.beginPath();x.moveTo(X0(136),292);x.lineTo(X0(150),150);x.lineTo(X0(160),82);x.lineTo(X0(172),148);x.lineTo(X0(246),236);x.fill()});   /* pointed ears with tufts */
 X.shadowColor='#6f8ad8';X.shadowBlur=22;X.drawImage(oc,0,0);X.shadowBlur=0;x=X;x.globalCompositeOperation='lighter';
 [206,306].forEach(ex=>{let b=x.createLinearGradient(0,0,0,560);b.addColorStop(0,'rgba(230,230,90,0)');b.addColorStop(.45,'rgba(240,235,110,.55)');b.addColorStop(.58,'rgba(250,245,140,.75)');b.addColorStop(1,'rgba(230,230,90,0)');
  x.fillStyle=b;x.fillRect(ex-3,0,6,560);x.globalAlpha=.35;x.fillRect(ex-7,40,14,480);x.globalAlpha=1;
  const e=x.createRadialGradient(ex,330,0,ex,330,46);e.addColorStop(0,'#ffffff');e.addColorStop(.25,'#fff36a');e.addColorStop(.55,'rgba(240,220,60,.45)');e.addColorStop(1,'rgba(240,220,60,0)');x.fillStyle=e;x.fillRect(ex-46,284,92,92)});
 const cat=new T.Mesh(new T.PlaneGeometry(270,405),new T.MeshBasicMaterial({map:new T.CanvasTexture(cc),transparent:true,fog:false,depthWrite:false,opacity:.93}));
 cat.position.set(0,92,-640);cat.renderOrder=-2;sky.add(cat);
 const mc=document.createElement('canvas');mc.width=mc.height=512;const m=mc.getContext('2d');
 m.strokeStyle='#ffffff';m.fillStyle='#f4f8ff';m.lineJoin='miter';
 for(let i=0;i<14;i++){const a=i/14*6.283+R()*.3,r1=150,r2=r1+40+R()*80;m.beginPath();m.moveTo(256+Math.cos(a)*r1,256+Math.sin(a)*r1);
  let px=256+Math.cos(a)*r1,py=256+Math.sin(a)*r1;for(let k=1;k<=4;k++){const rr=r1+(r2-r1)*k/4,aa=a+(R()-.5)*.25;px=256+Math.cos(aa)*rr;py=256+Math.sin(aa)*rr;m.lineTo(px,py)}m.lineWidth=1+R()*1.5;if(R()<.5)m.stroke();
  m.beginPath();m.moveTo(256+Math.cos(a-.07)*(r1+4),256+Math.sin(a-.07)*(r1+4));m.lineTo(256+Math.cos(a)*(r1+18+R()*26),256+Math.sin(a)*(r1+18+R()*26));m.lineTo(256+Math.cos(a+.07)*(r1+4),256+Math.sin(a+.07)*(r1+4));m.fill()}
 const mg2=m.createRadialGradient(215,215,20,256,256,152);mg2.addColorStop(0,'#9aa0b6');mg2.addColorStop(.7,'#6c7189');mg2.addColorStop(1,'#4f5470');
 m.fillStyle=mg2;m.beginPath();m.arc(256,256,150,0,6.283);m.fill();
 m.fillStyle='rgba(60,64,90,.45)';[[200,300,22],[310,210,16],[290,330,12],[180,200,9],[340,290,8]].forEach(([cx,cy,r])=>{m.beginPath();m.arc(cx,cy,r,0,6.283);m.fill()});
 m.strokeStyle='rgba(235,240,255,.7)';m.lineWidth=1.5;for(let i=0;i<5;i++){m.beginPath();let px=256+(R()-.5)*120,py=256+(R()-.5)*120;m.moveTo(px,py);for(let k=0;k<4;k++){px+=(R()-.5)*70;py+=(R()-.5)*70;m.lineTo(px,py)}m.stroke()}
 const moon=new T.Mesh(new T.PlaneGeometry(210,210),new T.MeshBasicMaterial({map:new T.CanvasTexture(mc),transparent:true,fog:false,depthWrite:false}));
 moon.position.set(0,350,-640);moon.renderOrder=-2;const mg=glowS('#c8d6ff',.45,330,330);mg.material.fog=false;mg.position.set(0,350,-650);sky.add(mg,moon);
 /* drifting rock shards around the moon */
 const sg=new T.TetrahedronGeometry(1),sm2=new T.MeshBasicMaterial({color:'#3c4668',fog:false});
 for(let i=0;i<22;i++){const r=new T.Mesh(sg,sm2),k=2+R()*5;r.scale.set(k,k*1.3,k);r.position.set((R()-.5)*300,200+R()*260,-620+R()*20);r.rotation.set(R()*3,R()*3,R()*3);sky.add(r)}}
const ac=document.createElement('canvas');ac.width=8;ac.height=64;{const x=ac.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(80,255,200,0)');g.addColorStop(.35,'rgba(90,255,190,.55)');g.addColorStop(1,'rgba(120,120,255,0)');x.fillStyle=g;x.fillRect(0,0,8,64)}
const am=new T.MeshBasicMaterial({map:new T.CanvasTexture(ac),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false,opacity:.7});
const AU=[0,1,2].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(420,70,48,1),am);m.position.set(Math.sin(i*2.1)*150,130,Math.cos(i*2.1)*150);m.rotation.y=i*2.1+Math.PI;sky.add(m);return m});
/* spirit villages: blue fire in the middle, hollow ice columns as homes */
const bs=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1,side:2});
const hg=new T.CylinderGeometry(2.4,2.7,5.6,18,1,true,.65,6.283-1.3),rg=new T.ConeGeometry(3,3.2,8),fg=new T.CircleGeometry(2.6,18),lg=new T.TorusGeometry(2.55,.16,6,18,6.283-1.3);
const wallM=new T.MeshLambertMaterial({color:'#a8e4ff',emissive:'#1d5c8c',transparent:true,opacity:.5,side:2,depthWrite:false}),roofM=new T.MeshLambertMaterial({color:'#7cc8f2',emissive:'#123f66'}),floorM=bs('#4f8fc4'),trimM=bs('#2f78c0');
const flg=new T.ConeGeometry(1,1,7),flm=[bs('#1560ff',.75),bs('#35b8ff',.8),bs('#e4fbff')],stg=new T.DodecahedronGeometry(.55),stm=new T.MeshLambertMaterial({color:'#3d5272'});
const HS=[],VG=VL.map(([vx_,vz_])=>{const grp=new T.Group();W.add(grp);const y=H(vx_,vz_),flames=[[1.3,3.2],[.9,2.4],[.5,1.5]].map(([r,h],i)=>{const m=new T.Mesh(flg,flm[i]);m.scale.set(r,h,r);m.position.set(vx_,y+h/2,vz_);grp.add(m);return{m,h,r}});
 const gl=glowS('#2a8cff',.9,11,11);gl.position.set(vx_,y+2,vz_);grp.add(gl);
 for(let i=0;i<9;i++){const m=new T.Mesh(stg,stm);m.position.set(vx_+Math.sin(i*.698)*2,y+.2,vz_+Math.cos(i*.698)*2);grp.add(m)}
 const homes=[0,1,2,3,4,5].map(i=>{const a=i/6*6.283+.3,x=vx_+Math.sin(a)*14,z=vz_+Math.cos(a)*14,f=a+Math.PI,g=new T.Group();g.position.set(x,H(x,z),z);g.rotation.y=f;
  const wl=new T.Mesh(hg,wallM);wl.position.y=2.8;const rf=new T.Mesh(rg,roofM);rf.position.y=7.2;const fl=new T.Mesh(fg,floorM);fl.rotation.x=-Math.PI/2;fl.position.y=.12;g.add(wl,rf,fl);
  const tr=new T.Mesh(lg,trimM);tr.rotation.set(Math.PI/2,0,Math.PI/2+.65);tr.position.y=5.6;g.add(tr);grp.add(g);HS.push({x,z});return{x,z,f}});
 return{x:vx_,z:vz_,grp,flames,gl,homes,ev:'',et:8+rs()*14}});
/* winged spirits */
const ws=new T.Shape();ws.moveTo(0,0);ws.quadraticCurveTo(.35,.75,1.15,.6);ws.quadraticCurveTo(1,.1,.55,.05);ws.quadraticCurveTo(.8,-.35,0,-.12);
const wg=new T.ShapeGeometry(ws),wm=bs('#7fd4ff',.92),wo=bs('#1763c4'),bg=new T.SphereGeometry(.45,12,10),og=new T.SphereGeometry(.53,12,10),eg=new T.SphereGeometry(.08,6,5),em=bs('#06285a'),om=new T.MeshBasicMaterial({color:'#1763c4',side:1});
const SP=[],scol=['#45c8ff','#8ae9ff','#6f9dff','#b8f4ff'];
function spirit(v,i,bx,bz){const gr=new T.Group(),col=scol[i%4];gr.add(new T.Mesh(bg,new T.MeshBasicMaterial({color:col,fog:false})),new T.Mesh(og,om));
 [-.16,.16].forEach(x=>{const e=new T.Mesh(eg,em);e.position.set(x,.08,.43);gr.add(e)});
 const wings=[-1,1].map(d=>{const p=new T.Group();p.position.set(d*.4,.05,-.15);p.scale.x=d;const o=new T.Mesh(wg,wo);o.scale.set(1.16,1.22,1);o.position.z=-.02;p.add(o,new T.Mesh(wg,wm));gr.add(p);return p});
 const gl=glowS(col,.55,2.4,2.4);gr.add(gl);(v?v.grp:W).add(gr);
 SP.push({gr,wings,v,i,bx,bz,x:bx,z:bz,y:H(bx,bz)+2.5,yaw:0,ph:rs()*6.28,st:i<6&&i%2?'home':'roam',tm:3+rs()*12,flap:0})}
VG.forEach(v=>{for(let i=0;i<8;i++)spirit(v,i,v.x+Math.sin(i*.785)*7,v.z+Math.cos(i*.785)*7)});
[[10,-18],[-30,20],[70,20],[-90,-60],[40,130],[190,-40],[-200,60],[120,220],[-120,-250],[280,100],[-340,-100],[0,360],[200,-330],[-60,-140]].forEach(([x,z],i)=>spirit(null,i,x,z));
function spiritStep(dt){
 VG.forEach(v=>{v.grp.visible=Math.hypot(P.x-v.x,P.z-v.z)<230;
  if((v.et-=dt)<=0){v.ev=v.ev?'':(Math.random()<.5?'ring':'play');v.et=v.ev?11:15+Math.random()*20}
  v.flames.forEach((f,i)=>{const k=1+Math.sin(t*(9+i*3)+i+v.x)*.16;f.m.scale.set(f.r*(2-k),f.h*k,f.r*(2-k));f.m.rotation.y=t*(i+1)});v.gl.scale.setScalar(11+Math.sin(t*7+v.z)*1.2)});
 SP.forEach(q=>{const v=q.v;if(v&&!v.grp.visible)return;let tx,ty,tz,face=null,rest=0;
  if(!v){const a=t*.18+q.ph;tx=q.bx+Math.cos(a)*14+Math.sin(a*2.3)*5;tz=q.bz+Math.sin(a*1.3)*14;ty=H(tx,tz)+2.8+Math.sin(t*1.4+q.ph)*.8}
  else if(v.ev=='ring'){const a=q.i/8*6.283+t*.6;tx=v.x+Math.cos(a)*6;tz=v.z+Math.sin(a)*6;ty=H(v.x,v.z)+4.6}
  else if(v.ev=='play'){const a=t*2.2+q.i*.785;tx=v.x+Math.cos(a)*(3+Math.sin(t+q.i)*2);tz=v.z+Math.sin(a)*(3+Math.cos(t*1.3+q.i)*2);ty=H(v.x,v.z)+6+Math.sin(t*3+q.i*2)*1.8}
  else{if((q.tm-=dt)<=0){q.st=q.st=='home'||q.i>5?'roam':'home';q.tm=7+Math.random()*14}
   if(q.st=='home'){const h=v.homes[q.i],dx=Math.sin(h.f),dz=Math.cos(h.f),d=Math.hypot(q.x-h.x,q.z-h.z);
    if(d>4.2){tx=h.x+dx*3.6;tz=h.z+dz*3.6;ty=H(h.x,h.z)+2}else{tx=h.x;tz=h.z;ty=H(h.x,h.z)+.85;face=h.f;rest=d<.6}}
   else{const a=t*.25*(q.i%2?1:-1)+q.ph,rr=5+(q.i%4)*1.6;tx=v.x+Math.cos(a)*rr;tz=v.z+Math.sin(a)*rr;ty=H(tx,tz)+2.6+Math.sin(t*1.5+q.ph)*.7}}
  const k=1-Math.exp(-dt*1.8),mx=(tx-q.x)*k,mz=(tz-q.z)*k;q.x+=mx;q.z+=mz;q.y+=(ty-q.y)*k;
  const want=face!==null?face:Math.hypot(mx,mz)>.01?Math.atan2(mx,mz):q.yaw;q.yaw+=Math.atan2(Math.sin(want-q.yaw),Math.cos(want-q.yaw))*Math.min(1,dt*6);
  q.flap+=dt*(rest?2.5:16);const w=rest?-.35+Math.sin(q.flap)*.1:Math.sin(q.flap+q.ph)*.75;
  q.wings.forEach((p,j)=>p.rotation.set(0,(j?1:-1)*.35,(j?1:-1)*w));q.gr.position.set(q.x,q.y+Math.sin(t*2+q.ph)*(rest?.06:.15),q.z);q.gr.rotation.y=q.yaw})}
/* the player: TODO (same model as the fights) */
let P=mkF(0,0,'TODO',0);W.add(P.r.root,P.r.sh);
const pLt=new T.PointLight('#a8dcff',.9,30);W.add(pLt);
const SN=(()=>{const n=GQ=='low'?250:650,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rs()-.5)*70;p[i*3+1]=rs()*32-6;p[i*3+2]=(rs()-.5)*70}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(g,new T.PointsMaterial({color:'#fff',size:.28,transparent:true,opacity:.85,depthWrite:false}));m.frustumCulled=false;W.add(m);return m})();
/* ---- state, controls, HUD ---- */
let WM=0,cy=0,pv=0,fp=0,vx=0,vz=0,vy=0,jo=0,spr=0,jmp=0,lock=0,t=0,lt=performance.now(),lf=0;
const st0=document.createElement('style');st0.textContent='.wb{pointer-events:auto;width:clamp(44px,13vh,62px);aspect-ratio:1;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:rgba(10,30,60,.55);color:#fff;font:bold clamp(18px,5vh,26px) system-ui;display:flex;align-items:center;justify-content:center;touch-action:none}.wb.on{background:rgba(120,200,255,.55)}#wui small{font:600 12px system-ui;opacity:.9}';document.head.appendChild(st0);
const ui=document.createElement('div');ui.id='wui';ui.style.cssText='display:none;position:fixed;inset:0;z-index:4;pointer-events:none;color:#fff;direction:rtl;text-shadow:0 1px 3px #000';
ui.innerHTML='<div style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);text-align:center;font:900 16px monospace;letter-spacing:.08em;direction:ltr">🌍 Beta Magi World<br><small id="wsp"></small><br><small id="wvw"></small></div>'+
'<div style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:calc(env(safe-area-inset-right,0px) + 12px);display:flex;gap:8px"><div class="wb" id="wq">✖</div></div>'+
'<div style="position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);right:calc(env(safe-area-inset-right,0px) + 14px);display:flex;gap:12px;align-items:flex-end"><div class="wb" id="wv">👁</div><div class="wb" id="wa">👊</div><div class="wb" id="ws">🏃</div><div class="wb" id="wj" style="width:clamp(56px,17vh,76px)">⤒</div></div>';
ui.insertAdjacentHTML('beforeend','<div class="wb" id="wl" style="position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);left:calc(env(safe-area-inset-left,0px) + 14px)">🔒</div>');
document.body.appendChild(ui);
const $w=id=>document.getElementById(id);
const toggleView=()=>{fp=!fp;wc.fov=fp?74:62;wc.updateProjectionMatrix();$w('wvw').textContent=fp?'منظور الشخص الأول':'منظور الشخص الثالث'};
$w('ws').addEventListener('pointerdown',e=>{e.preventDefault();spr=!spr;$w('ws').classList.toggle('on',!!spr)});
$w('wj').addEventListener('pointerdown',e=>{e.preventDefault();jmp=1});
$w('wl').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();lock=!lock;$w('wl').classList.toggle('on',!!lock)});
$w('wq').addEventListener('pointerdown',e=>{e.preventDefault();leave()});
let lp=null;
document.addEventListener('pointerdown',e=>{if(!WM||e.target.closest('.wb')||e.clientX<innerWidth*.42)return;lp={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!lp||e.pointerId!=lp.id)return;cy-=(e.clientX-lp.x)*.0055;pv=clamp(pv-(e.clientY-lp.y)*.004,-.9,1.2);lp.x=e.clientX;lp.y=e.clientY});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(lp&&e.pointerId==lp.id)lp=null}));
{const v=$w('wv');v.style.cssText='position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:calc(env(safe-area-inset-right,0px) + 32px + 2*clamp(44px,13vh,62px));width:clamp(36px,10vh,48px)';ui.appendChild(v)}
addEventListener('resize',()=>{wc.aspect=innerWidth/innerHeight;wc.updateProjectionMatrix()});
function enter(ch){startChar(ch);if(!DS)netJoin();dsMode();WM=1;window.inWorld=1;clear();$w('sel').style.display='none';$w('msg').innerHTML='';['hud','pad'].forEach(i=>$w(i).style.display='none');ui.style.display='block';
 P.x=P.z=0;P.yaw=Math.PI;cy=0;pv=0;vx=vz=vy=jo=0;fp=0;toggleView();lt=performance.now();$w('wsp').textContent='✨ الأرواح الصغيرة: '+SP.length}
function leave(){netLeave();WM=0;window.inWorld=0;ui.style.display='none';['hud','pad'].forEach(i=>$w(i).style.display='');K.mx=K.my=0;$w('sel').style.display='flex'}
const wbtn=document.createElement('button');wbtn.textContent='🌍 Beta Magi World';wbtn.style.cssText='background:#1c5a8a;width:auto;margin:6px 0;font:bold 15px system-ui;direction:rtl;color:#fff;border:3px solid #fff;border-radius:14px;padding:8px 16px';
wbtn.onclick=()=>{DSG=0;showGate()};$w('tp').parentNode.appendChild(wbtn);
/* ---- per-frame update ---- */
function upd(){const n=performance.now(),dt=Math.min(.05,(n-lt)/1000);lt=n;t+=dt;fr+=dt*60;camA=cy;
 let jx=(K.mx||0)+((KD.d||KD.arrowright?1:0)-(KD.a||KD.arrowleft?1:0)),jy=(K.my||0)+((KD.s||KD.arrowdown?1:0)-(KD.w||KD.arrowup?1:0));
 const jl=Math.hypot(jx,jy);if(jl>1){jx/=jl;jy/=jl}
 const run=spr||KD.shift,sp=jl>.12&&!wDead?(run?34:17)*(P.gdOn?.35:1):0,c=Math.cos(cy),s=Math.sin(cy),dx=c*jx+s*jy,dz=-s*jx+c*jy,kk=1-Math.pow(1-(onLake(P.x,P.z)?.05:.22),dt*60);
 vx+=(dx*sp*Math.min(1,jl)-vx)*kk;vz+=(dz*sp*Math.min(1,jl)-vz)*kk;P.x+=vx*dt;P.z+=vz*dt;
 for(const h of HS){const d=Math.hypot(P.x-h.x,P.z-h.z)||.01;if(d<3.5){P.x=h.x+(P.x-h.x)/d*3.5;P.z=h.z+(P.z-h.z)/d*3.5}}
 for(const m of MT){const d=Math.hypot(P.x-m.x,P.z-m.z)||.01,lim=m.r*.8+1.3;if(d<lim){P.x=m.x+(P.x-m.x)/d*lim;P.z=m.z+(P.z-m.z)/d*lim}}
 const wr=Math.hypot(P.x,P.z);if(wr>470){P.x*=470/wr;P.z*=470/wr}
 const gy=H(P.x,P.z),spd=Math.hypot(vx,vz);
 if(jo<=0&&(jmp||KD[' '])){vy=19;jo=.01}jmp=0;if(jo>0){vy-=55*dt;jo+=vy*dt;if(jo<=0){jo=0;vy=0}}
 const tg=fp||lock?cy+Math.PI:spd>1.5?Math.atan2(vx,vz):P.yaw,da=Math.atan2(Math.sin(tg-P.yaw),Math.cos(tg-P.yaw));P.yaw+=da*Math.min(1,dt*12);
 P.y=gy+jo;P.mv=spd>1.5?(spd>24?.5:.3):0;bossPush();posew(P);P.r.root.visible=!fp&&!wDead;P.r.sh.visible=true;P.r.sh.position.set(P.x,gy+.1,P.z);P.r.sh.scale.setScalar(clamp(1-jo*.06,.4,1));
 pLt.position.set(P.x,P.y+5,P.z);sky.position.set(P.x,0,P.z);
 if(fp){const e=P.y+4.7,cp_=Math.cos(pv);wc.position.set(P.x,e,P.z);wc.lookAt(P.x-Math.sin(cy)*cp_,e+Math.sin(pv),P.z-Math.cos(cy)*cp_)}
 else{const el=clamp(.3-pv,.03,1.25),d=lock?9:11.5,tx=P.x+(lock?Math.cos(cy)*2.2:0),ty=P.y+(lock?4.2:3.6),tz=P.z-(lock?Math.sin(cy)*2.2:0),ce=Math.cos(el);let X=tx+Math.sin(cy)*ce*d,Z=tz+Math.cos(cy)*ce*d,Y=ty+Math.sin(el)*d;Y=Math.max(Y,H(X,Z)+1.2);wc.position.set(X,Y,Z);wc.lookAt(tx,ty,tz)}
 worldGame(dt,spd);spiritStep(dt);
 AU.forEach((m,k)=>{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin((i%49)*.3+t*.5+k*2)*14);p.needsUpdate=true});am.opacity=.55+.2*Math.sin(t*.7);
 {const p=SN.geometry.attributes.position,a=p.array;for(let i=0;i<a.length;i+=3){a[i]+=Math.sin(t+i)*.4*dt;a[i+1]-=3.2*dt;
   if(a[i]-P.x>35)a[i]-=70;else if(a[i]-P.x<-35)a[i]+=70;if(a[i+2]-P.z>35)a[i+2]-=70;else if(a[i+2]-P.z<-35)a[i+2]+=70;if(a[i+1]<gy-3)a[i+1]+=32}p.needsUpdate=true}}
/* ===== Beta Magi World: ice boss + character codes + online play + combat ===== */
/* غيّر الأكواد من هنا (الكود : الشخصية) */
const CODES={'TODO-9X4K':'TODO','AKILA-3M7Q':'Aquila','ABD-5R2W':'BODY'};
const NAMES={TODO:'تودو',Aquila:'أكيلا',BODY:'عبد الله',Hidaya:'هداية'};
let TOPIC='magi-world-todo-v1/room1',PMAX=120,BMAX=3000,LX=-150,LZ=150,BR=7.5;
const myId=Math.random().toString(36).slice(2,9);
let SHL=0,SOLO=0,myCh='TODO',joinT=0,cli=null,peers={},wDead=0,deadT=0,inv=0,noHit=0,atkId=0,hitDone=0,DS=0,DSG=0,wAtk=0,sendT=0,hudT=0,flashT=0,tstT=0,novaHit=0,lastAtk=-9;
const adiff=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* ---- HUD ---- */
ui.insertAdjacentHTML('beforeend',
'<div id="wboss" style="display:none;position:absolute;top:calc(env(safe-area-inset-top,0px) + 78px);left:50%;transform:translateX(-50%);width:min(72vw,430px);text-align:center"><div style="font:800 14px system-ui">❄ ملك الصقيع — زعيم الجليد</div><div style="height:13px;border:2px solid #fff;border-radius:8px;background:#102040;overflow:hidden"><div id="wbf" style="height:100%;width:100%;background:linear-gradient(90deg,#4fc3ff,#b9f0ff)"></div></div><small id="wbt"></small></div>'+
'<div style="position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);left:50%;transform:translateX(-50%);width:min(34vw,240px);text-align:center"><div style="height:12px;border:2px solid #fff;border-radius:8px;background:#401020;overflow:hidden"><div id="wpf" style="height:100%;width:100%;background:linear-gradient(90deg,#ff5f6d,#ffb36b)"></div></div><small id="wpt"></small></div>'+
'<div id="wtoast" style="position:absolute;top:34%;left:50%;transform:translateX(-50%);font:900 20px system-ui;text-align:center;opacity:0;transition:opacity .3s;max-width:80vw"></div>'+
'<div id="won" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 60px);left:calc(env(safe-area-inset-left,0px) + 12px);font:700 12px system-ui;direction:rtl;text-align:right"></div>'+
'<div id="wdir" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:calc(env(safe-area-inset-left,0px) + 12px);font:800 14px system-ui;direction:rtl"></div>'+
'<div id="wred" style="position:absolute;inset:0;background:radial-gradient(transparent 40%,rgba(255,0,0,.6));opacity:0;transition:opacity .25s"></div>');
const toast=(s,ms)=>{const e=$w('wtoast');e.textContent=s;e.style.opacity=1;tstT=ms||3};
$w('wa').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();wAtk=1});
$w('wv').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();toggleView()});
addEventListener('keydown',e=>{if(WM&&e.key.toLowerCase()=='v'&&!(document.activeElement&&document.activeElement.tagName=='INPUT'))toggleView()});
/* ---- code gate ---- */
const gate=document.createElement('div');gate.style.cssText='display:none;position:fixed;inset:0;z-index:9999;background:rgba(5,15,40,.93);align-items:center;justify-content:center;direction:rtl;font-family:system-ui';
gate.innerHTML='<div style="background:#0f2a52;border:3px solid #9fe6ff;border-radius:18px;padding:22px;width:min(88vw,360px);text-align:center;color:#fff"><div style="font:900 20px system-ui;margin-bottom:6px">🌍 Beta Magi World</div><div style="font:600 14px system-ui;margin-bottom:12px;opacity:.85">أدخل كود شخصيتك</div><input id="wcode" autocomplete="off" autocapitalize="characters" spellcheck="false" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:2px solid #9fe6ff;background:#08183a;color:#fff;font:800 20px monospace;text-align:center;direction:ltr;text-transform:uppercase"><div id="wgerr" style="min-height:22px;margin:8px 0;color:#ffb0b0;font:700 13px system-ui"></div><button id="wgo" style="background:#1c7ac8;color:#fff;border:2px solid #fff;border-radius:12px;padding:10px 22px;font:800 16px system-ui;margin:0 4px">دخول</button><button id="wgx" style="background:#444;color:#fff;border:2px solid #fff;border-radius:12px;padding:10px 18px;font:800 16px system-ui;margin:0 4px">رجوع</button></div>';
document.body.appendChild(gate);
const gin=$w('wcode');['keydown','keyup','keypress'].forEach(n=>gin.addEventListener(n,e=>e.stopPropagation()));
function showGate(msg){gate.style.display='flex';$w('wgerr').textContent=msg||'';try{gin.value=localStorage.getItem('magiWorldCode')||''}catch(e){}setTimeout(()=>gin.focus(),50)}
function tryGate(){const c=gin.value.trim().toUpperCase(),ch=CODES[c];if(!ch||DSG&&ch!='TODO'){$w('wgerr').textContent=DSG?'❌ هذا العالم بكود تودو فقط':'❌ الكود غير صحيح';return}
 try{localStorage.setItem('magiWorldCode',c)}catch(e){}gate.style.display='none';DS=DSG;if(DSG)enterShelter(ch,'SOLO',1);else enter(ch)}
$w('wgo').onclick=tryGate;$w('wgx').onclick=()=>gate.style.display='none';gin.addEventListener('keydown',e=>{if(e.key=='Enter')tryGate()});
/* ---- the player model follows the code that was entered ---- */
function startChar(ch){myCh=ch||'TODO';W.remove(P.r.root,P.r.sh);unrig(P);
 P=mkF(0,0,myCh,0);W.add(P.r.root,P.r.sh);P.hp=PMAX;P.stun=0;wDead=0;inv=0;noHit=0;lastAtk=-9;P.sc=0;P.hc=0;skReset()}
/* pose() of some characters looks at the two fighters g and s; in the world the boss plays the enemy */
function posew(f){const og=g,os=s;g=f;s={x:B.x,y:0,z:B.z,sz:1,fly:0,stun:0};try{pose(f);const q_=f.r;if(q_.we)q_.we.visible=!!f.water;if(f.water)waterTint(q_,0)}catch(e){}finally{g=og;s=os}}
/* ---- small particle pool, shards, rings ---- */
const PP=[];{const gg=new T.BoxGeometry(.5,.5,.5);for(let i=0;i<70;i++){const m=new T.Mesh(gg,new T.MeshBasicMaterial({color:'#fff',transparent:true}));m.visible=false;W.add(m);PP.push({m,l:0,vx:0,vy:0,vz:0})}}
function burst(x,y,z,n,col,sp){for(let i=0;i<n;i++){const p=PP.find(q=>q.l<=0);if(!p)return;p.l=.6+Math.random()*.6;p.vx=(Math.random()-.5)*sp;p.vz=(Math.random()-.5)*sp;p.vy=Math.random()*sp*.8;p.m.material.color.set(col);p.m.position.set(x,y,z);p.m.visible=true}}
const SHD=[];{const gg=new T.ConeGeometry(1.1,5.2,5);gg.rotateX(Math.PI/2);const m0=new T.MeshBasicMaterial({color:'#ff2d1e',fog:false}),hg=new T.SphereGeometry(1.7,8,6),hm=new T.MeshBasicMaterial({color:'#ff9a2a',transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,fog:false});for(let i=0;i<40;i++){const m=new T.Mesh(gg,m0);m.add(new T.Mesh(hg,hm));m.visible=false;W.add(m);SHD.push({m,on:0,x:0,z:0,dx:0,dz:0,l:0})}}
const ringM=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.5,depthWrite:false,depthTest:false,side:2});
const mkRing=(c,disc)=>{const m=new T.Mesh(disc?new T.CircleGeometry(1,40):new T.RingGeometry(.93,1,56),ringM(c));m.rotation.x=-Math.PI/2;m.visible=false;m.renderOrder=5;W.add(m);return m};
const telS=mkRing('#ff6a5a',1),telN=mkRing('#ff6a5a',0),novaR=mkRing('#9fefff',0),shkR=mkRing('#ffffff',0);
let nova={on:0,x:0,z:0,r:0},shk={on:0,x:0,z:0,r:0};
/* ---- the boss ---- */
const B={x:LX,z:LZ,yaw:Math.PI*.75,hp:BMAX,st:'sleep',ph:0,cd:[0,3,10],fired:0,wt:0,lastHp:BMAX,fl:0};
const BO=(()=>{const G=new T.Group();
 const iceM=new T.MeshPhongMaterial({color:'#cfefff',emissive:'#1b5f95',shininess:100,specular:'#ffffff',transparent:true,opacity:.94,flatShading:true});
 const darkM=new T.MeshPhongMaterial({color:'#6fb6e8',emissive:'#103c66',flatShading:true});
 const coreM=new T.MeshBasicMaterial({color:'#7fe8ff'}),eyeM=new T.MeshBasicMaterial({color:'#2a4a6a'});
 const M=(gm,m,x,y,z,p)=>{const o=new T.Mesh(gm,m);o.position.set(x,y,z);(p||G).add(o);return o};
 const legs=[-1,1].map(d=>{const p=new T.Group();p.position.set(d*3.2,7,0);G.add(p);M(new T.CylinderGeometry(2.1,2.8,7,6),darkM,0,-3.5,0,p);M(new T.BoxGeometry(4.8,1.8,6.5),iceM,0,-6.1,1.2,p);return p});
 const tor=new T.Group();tor.position.y=7;G.add(tor);
 M(new T.BoxGeometry(8,3,5),darkM,0,.6,0,tor);
 const chest=M(new T.DodecahedronGeometry(6),iceM,0,8,0,tor);chest.scale.set(1.2,1.1,.85);
 for(let i=0;i<9;i++){const sp=M(new T.ConeGeometry(1.1,4+(i%3)*2,5),iceM,((i%3)-1)*3.4,8+Math.floor(i/3)*3-1,-4.4,tor);sp.rotation.x=-1.1}
 const core=M(new T.OctahedronGeometry(1.4),coreM,0,8,4.6,tor);const gl=glowS('#6fe0ff',.8,8,8);gl.position.set(0,8,5);tor.add(gl);
 [-1,1].forEach(d=>{M(new T.IcosahedronGeometry(3.3,0),darkM,d*7.6,12.6,0,tor);for(let i=0;i<3;i++){const sp=M(new T.ConeGeometry(.9,3.6,5),iceM,d*(7.6+i*.9),15.4+i*.2,(i-1)*1.4,tor);sp.rotation.z=-d*(.35+i*.18)}});
 const head=new T.Group();head.position.set(0,16.6,.4);tor.add(head);
 M(new T.IcosahedronGeometry(3,0),iceM,0,0,0,head);M(new T.BoxGeometry(3.4,1.4,2.6),darkM,0,-2.3,1,head);
 [-1,1].forEach(d=>M(new T.SphereGeometry(.55,8,6),eyeM,d*1.2,.4,2.6,head));
 for(let i=0;i<7;i++){const a=(i/7-.5)*2.6,sp=M(new T.ConeGeometry(.7,3.4+(i%2)*1.6,5),iceM,Math.sin(a)*2.6,2.6,-.2,head);sp.rotation.z=-a*.7}
 for(let i=0;i<5;i++){const sp=M(new T.ConeGeometry(.45,2.6+(i%2),5),iceM,(i-2)*.7,-3.4,1.6,head);sp.rotation.x=Math.PI}
 const arm=d=>{const p=new T.Group();p.position.set(d*7.8,12.6,0);tor.add(p);M(new T.CylinderGeometry(1.7,2.1,6,6),iceM,0,-3,0,p);const f=new T.Group();f.position.y=-6;p.add(f);M(new T.CylinderGeometry(2.1,2.4,6,6),darkM,0,-3,0,f);M(new T.IcosahedronGeometry(3,0),iceM,0,-7,0,f);for(let i=0;i<4;i++){const sp=M(new T.ConeGeometry(.7,2.2,5),iceM,Math.sin(i*1.57)*1.8,-8.4,Math.cos(i*1.57)*1.8,f);sp.rotation.x=Math.PI}return p};
 const armL=arm(-1),armR=arm(1);
 const aura=glowS('#4fc3ff',.35,46,46);aura.position.y=12;G.add(aura);
 return{G,legs,tor,head,armL,armR,core,coreM,eyeM,iceM,aura,last:'sleep'}})();
W.add(BO.G);
/* lair: ice pillars + a light beam so it can be seen from far away */
const LAIR=new T.Group();W.add(LAIR);
{const y0=H(LX,LZ),pm=new T.MeshLambertMaterial({color:'#9fe6ff',emissive:'#2a7fb8'});
 for(let i=0;i<10;i++){const a=i/10*6.283,x=LX+Math.sin(a)*34,z=LZ+Math.cos(a)*34,h=10+(i%3)*5,m=new T.Mesh(new T.ConeGeometry(2.6,h,5),pm);m.position.set(x,H(x,z)+h/2-.6,z);LAIR.add(m)}
 const lb=new T.Mesh(new T.CylinderGeometry(1.2,3,230,12,1,true),new T.MeshBasicMaterial({color:'#6fd8ff',transparent:true,opacity:.28,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false}));lb.position.set(LX,y0+115,LZ);LAIR.add(lb)}
/* ---- networking (public MQTT relay, same idea as Room PVP) ---- */
const pub=o=>{o.i=myId;if(cli&&cli.connected)cli.publish(TOPIC,JSON.stringify(o),{qos:0})};
const isHost=()=>{const n=Date.now();for(const k in peers)if(n-peers[k].last<3500&&k<myId)return false;return true};
function netJoin(){joinT=Date.now();peers={};if(cli){try{cli.end(true)}catch(e){}cli=null}
 if(typeof mqtt=='undefined'){toast('⚠ لا يوجد اتصال — لعب فردي');return}
 try{cli=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:3000,connectTimeout:8000});
  cli.on('connect',()=>cli.subscribe(TOPIC));cli.on('message',(t_,b)=>onMsg(b));cli.on('error',()=>{})}catch(e){cli=null}}
function netLeave(){skClear();try{pub({k:'bye'});if(cli)cli.end(true)}catch(e){}cli=null;for(const k in peers)dropRemote(peers[k]);peers={};nova.on=0;SHD.forEach(s_=>{s_.on=0;s_.m.visible=false});[telS,telN,novaR,shkR].forEach(m=>m.visible=false)}
function onMsg(buf){let m;try{m=JSON.parse(buf.toString())}catch(e){return}if(!WM||!m||m.i==myId)return;
 if(m.k=='p'){if(!NAMES[m.c])return;const p=peers[m.i]||(peers[m.i]={});p.c=m.c;p.x=m.x;p.y=m.y;p.z=m.z;p.w=m.w;p.m=m.m;p.a=m.a;p.h=m.h;p.j=m.j;p.q=m.q||0;p.g=m.g;p.wt=m.wt;p.it=m.it;p.bt=m.bt;p.st=m.st>=0?m.st|0:-1;p.last=Date.now();
  if(!SHL&&m.c==myCh&&(m.j<joinT||(m.j==joinT&&m.i<myId))){leave();showGate('⚠ هذه الشخصية مستخدمة الآن من لاعب آخر')}}
 else if(m.k=='b'){if(!isHost())applyBoss(m)}
 else if(m.k=='ev')bossEv(m);
 else if(m.k=='summon'){if(isHost()&&m.c=='TODO'&&B.st=='dead'&&[m.x,m.z,m.w].every(Number.isFinite)&&Math.abs(m.x)<480&&Math.abs(m.z)<480)summonBoss(m.x,m.z,m.w)}
 else if(m.k=='slow'){if(isHost()&&Number.isFinite(m.d))B.sl=Math.max(B.sl||0,Math.min(8,m.d))}
 else if(m.k=='sk'){if(NAMES[m.c]&&typeof m.n=='string'&&m.n.length<4&&[m.x,m.z,m.w,m.tx,m.tz].every(Number.isFinite)){try{skFx({n:m.n,x:m.x,z:m.z,w:m.w,tx:m.tx,tz:m.tz,own:0})}catch(er){}}}
 else if(m.k=='hit'){if(isHost())applyHit(m.d)}
 else if(m.k=='chat'){if(NAMES[m.c]&&typeof m.t=='string')chatRecv(m.i,m.c,m.t.slice(0,80))}
 else if(m.k=='bye'&&peers[m.i]){dropRemote(peers[m.i]);delete peers[m.i]}}
function applyBoss(m){B.tx=m.x;B.tz=m.z;B.tw=m.w;B.hp=m.hp;if(m.s!=B.st){if(B.st=='dead'){B.x=m.x;B.z=m.z;B.yaw=m.w}B.st=m.s;B.ph=m.p}}
/* ---- remote players ---- */
function nameTag(txt){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 34px system-ui';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#0b2a52';x.lineWidth=6;x.strokeText(txt,128,42);x.fillText(txt,128,42);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));sp.scale.set(8,2,1);return sp}
function dropRemote(p){if(p.f){shRm(p.f.r);W.remove(p.f.r.root,p.f.r.sh);unrig(p.f);p.f=null}if(p.tag){W.remove(p.tag);p.tag=null}}
function remotes(dt,dtf){const now=Date.now();
 for(const k in peers){const p=peers[k];if(now-p.last>5000){dropRemote(p);delete peers[k];continue}
  if(!p.f){try{p.f=mkF(p.x,p.z,p.c,0)}catch(e){delete peers[k];continue}W.add(p.f.r.root,p.f.r.sh);shW(p.f.r);p.tag=nameTag(NAMES[p.c]);W.add(p.tag);p.ac=p.a;p.f.x=p.x;p.f.z=p.z;p.f.y=p.y;p.f.yaw=p.w}
  const f=p.f,kk=Math.min(1,dt*12);f.x+=(p.x-f.x)*kk;f.z+=(p.z-f.z)*kk;f.y+=(p.y-f.y)*kk;f.yaw+=adiff(p.w-f.yaw)*kk;f.mv=p.m||0;f.hp=p.h;f.gdOn=p.g?1:0;f.water=p.wt?1:0;f.iceT=p.it?1:0;f.beast=p.bt?1:0;f.beastT=775;f.swB=p.bt?1:0;
  if(p.a!=p.ac){p.ac=p.a;f.act='punch';f.t=0;f.sc=f.hc=p.q;f.r.cmb2=p.q}
  if(f.act){f.t+=dtf;const d=D(f);if(!d||f.t>=d.d){f.act='';f.t=0}}
  const ay=f.y,rel=ay-H(f.x,f.z);f.y=rel>.6?rel:0;posew(f);f.y=ay;f.r.root.position.y=ay;
  const dead=p.h<=0;f.r.root.visible=!dead;f.r.sh.visible=!dead;f.r.sh.position.set(f.x,H(f.x,f.z)+.1,f.z);p.tag.position.set(f.x,ay+8.6,f.z);p.tag.visible=!dead}}
/* ---- combat: player ---- */
function hurt(d,fx_,fz_){if(wDead||inv>0)return;P.hp=Math.max(0,P.hp-d);inv=.5;noHit=0;flashT=.35;P.stun=8;
 const dx=P.x-fx_,dz=P.z-fz_,l=Math.hypot(dx,dz)||1;vx+=dx/l*24;vz+=dz/l*24;
 if(P.hp<=0){wDead=1;deadT=5;P.act='';toast('💀 سقطت! ستعود بعد قليل',4)}}
function hitBoss(d){if(DS||SHL)return;burst(B.x+(P.x-B.x)*.7,H(B.x,B.z)+6,B.z+(P.z-B.z)*.7,8,'#d8f6ff',14);B.fl=.12;if(isHost())applyHit(d);else pub({k:'hit',d})}
function applyHit(d){if(B.st=='dead')return;B.hp=Math.max(0,B.hp-d);if(B.st=='sleep')go('roar');if(B.hp<=0){go('dead');bossSend()}}
const comboIdx=()=>myCh=='BODY'?(P.sc||0):myCh=='Aquila'?(P.r.cmb2||0):myCh=='Hidaya'?(P.hc||0):(P.r.cmb||0);
function playerAttack(dtf){
 if((wAtk||K.punch)&&!P.act&&!wDead&&P.stun<=0&&!P.gdOn){
  const now=performance.now()/1000,chain=now-lastAtk<.8;lastAtk=now;
  if(myCh=='BODY'){P.sc=chain?((P.sc||0)+1)%4:0;P.swB=P.beast?1:0}
  else if(myCh=='Aquila')P.r.cmb2=chain?((P.r.cmb2||0)+1)%4:0;
  else if(myCh=='Hidaya')P.hc=chain?((P.hc||0)+1)%4:0;
  P.act='punch';P.t=0;hitDone=0;atkId++;
  const dx=B.x-P.x,dz=B.z-P.z;if(!DS&&B.st!='dead'&&Math.hypot(dx,dz)<BR+16)P.yaw=Math.atan2(dx,dz)}
 wAtk=0;K.punch=0;
 if(P.stun>0)P.stun=Math.max(0,P.stun-dtf);
 if(P.act){P.t+=dtf;const d=D(P)||{d:16,h:6};
  if(!hitDone&&P.t>=d.h){hitDone=1;const up=myCh=='BODY'&&P.beast;if(B.st!='dead'&&Math.hypot(B.x-P.x,B.z-P.z)<BR+(up&&P.sc==3?14:9)){const c=comboIdx();hitBoss(up&&c>=3?60:Math.round((10+(c>=3?16:c==2?8:c==1?4:0))*(up?1.5:1)));if(up&&c>=3){burst(B.x,H(B.x,B.z)+6,B.z,24,'#ff7a1a',30);shk={on:1,x:P.x+Math.sin(P.yaw)*6,z:P.z+Math.cos(P.yaw)*6,r:2}}}}
  if(P.t>=d.d){P.act='';P.t=0}}}
/* ---- boss events (run on every phone) ---- */
function bossEv(e){const y=H(e.x,e.z);
 if(e.n=='slam'){shk={on:1,x:e.x,z:e.z,r:2};burst(e.x,y+1.5,e.z,34,'#bfeaff',28);
  if(!wDead&&Math.hypot(P.x-e.x,P.z-e.z)<e.r&&P.y-H(P.x,P.z)<2.2)hurt(28,e.x,e.z)}
 else if(e.n=='shards'){e.a.forEach(a=>{const sh=SHD.find(q=>!q.on);if(!sh)return;sh.on=1;sh.x=e.x;sh.z=e.z;sh.dx=Math.sin(a)*44;sh.dz=Math.cos(a)*44;sh.l=2.4;sh.m.rotation.y=a;sh.m.visible=true})}
 else if(e.n=='nova'){nova={on:1,x:e.x,z:e.z,r:4};novaHit=0;burst(e.x,y+2,e.z,30,'#9fefff',30)}}
const emit=e=>{bossEv(e);pub(Object.assign({k:'ev'},e))};
const bossSend=()=>pub({k:'b',x:+B.x.toFixed(2),z:+B.z.toFixed(2),w:+B.yaw.toFixed(2),hp:Math.round(B.hp),s:B.st,p:+B.ph.toFixed(2)});
function go(st_){B.st=st_;B.ph=0;B.fired=0;bossSend()}
/* ---- boss brain (only the host phone runs it) ---- */
function bossSim(dt){if(B.sl>0){B.sl-=dt;dt*=.4}B.ph+=dt;const en=B.hp<BMAX*.35,now=Date.now();
 if(B.st=='dead')return;
 const L=[];if(!wDead)L.push({x:P.x,z:P.z});for(const k in peers){const p=peers[k];if(p.h>0&&now-p.last<3000)L.push({x:p.x,z:p.z})}
 let tg=null,td=1e9;L.forEach(o=>{const d=Math.hypot(o.x-B.x,o.z-B.z);if(d<td){td=d;tg=o}});
 if(B.st=='sleep'){if(tg&&td<95)go('roar');return}
 if(B.st=='roar'){if(B.ph>1.6)go('walk');return}
 B.cd=B.cd.map(v=>v-dt);
 if(!tg||td>230){const dx=LX-B.x,dz=LZ-B.z,d=Math.hypot(dx,dz);B.hp=Math.min(BMAX,B.hp+BMAX*dt*.15);
  if(d<3){B.hp=BMAX;go('sleep')}else{B.x+=dx/d*20*dt;B.z+=dz/d*20*dt;B.yaw+=adiff(Math.atan2(dx,dz)-B.yaw)*Math.min(1,dt*4);if(B.st!='walk')B.st='walk'}return}
 const want=Math.atan2(tg.x-B.x,tg.z-B.z),turn=B.st=='walk'?(en?3.5:2.6):1.2;B.yaw+=adiff(want-B.yaw)*Math.min(1,dt*turn);
 if(B.st=='walk'){
  if(td>10.5){const sp=en?19:13;B.x+=Math.sin(B.yaw)*sp*dt;B.z+=Math.cos(B.yaw)*sp*dt}
  if(td<15&&B.cd[0]<=0){B.cd[0]=en?3:4.5;go('slam')}
  else if(B.cd[2]<=0&&td<70){B.cd[2]=en?14:20;go('nova')}
  else if(td>24&&td<90&&B.cd[1]<=0){B.cd[1]=en?4:6;go('shoot')}}
 else if(B.st=='slam'){if(B.ph>.9&&!B.fired){B.fired=1;emit({n:'slam',x:B.x+Math.sin(B.yaw)*12,z:B.z+Math.cos(B.yaw)*12,r:16})}if(B.ph>1.8)go('walk')}
 else if(B.st=='shoot'){if(B.ph>.6&&!B.fired){B.fired=1;const n=en?11:7,a=[];for(let i=0;i<n;i++)a.push(+(B.yaw+(i-(n-1)/2)*(.9/(n-1))).toFixed(3));emit({n:'shards',x:B.x+Math.sin(B.yaw)*6,z:B.z+Math.cos(B.yaw)*6,a})}if(B.ph>1.4)go('walk')}
 else if(B.st=='nova'){if(B.ph>1.2&&!B.fired){B.fired=1;emit({n:'nova',x:B.x,z:B.z})}if(B.ph>2.4)go('walk')}
 for(const m of MT){const d=Math.hypot(B.x-m.x,B.z-m.z)||.01,lim=m.r*.8+BR;if(d<lim){B.x=m.x+(B.x-m.x)/d*lim;B.z=m.z+(B.z-m.z)/d*lim}}}
/* ---- boss look ---- */
function bossAnim(dt){const G=BO.G,st=B.st,ph=B.ph,k=Math.min(1,dt*10),en=B.hp<BMAX*.35;
 if(!B.fl&&B.lastHp>B.hp)B.fl=.12;B.lastHp=B.hp;
 if(B.tx!==undefined&&!isHost()){const kk=Math.min(1,dt*10);B.x+=(B.tx-B.x)*kk;B.z+=(B.tz-B.z)*kk;B.yaw+=adiff(B.tw-B.yaw)*kk}
 if(!isHost())B.ph+=dt;
 if(st!==BO.last){if(st=='dead'){burst(B.x,H(B.x,B.z)+10,B.z,60,'#bfeaff',40);toast('🏆 هُزم زعيم الجليد!',3)}
  else if(BO.last=='dead'){G.scale.set(1,1,1);G.visible=true}else if(st=='roar')toast('❄ استيقظ زعيم الجليد!',3);BO.last=st}
 G.position.set(B.x,H(B.x,B.z),B.z);G.rotation.y=B.yaw;

 if(st=='dead'){[telS,telN].forEach(m=>m.visible=false);
  /* ينحني لتودو ويشكره ثم يختفي */
  let td=null;if(myCh=='TODO'&&!wDead)td=P;else for(const k2 in peers){const q=peers[k2];if(q.c=='TODO'&&q.h>0){td=q;break}}
  if(td)G.rotation.y=Math.atan2(td.x-B.x,td.z-B.z);
  const bw=ph>.6?1:0;BO.tor.rotation.x+=((bw?.85:0)-BO.tor.rotation.x)*k;BO.head.rotation.x+=((bw?.45:0)-BO.head.rotation.x)*k;
  BO.armL.rotation.x+=(.25-BO.armL.rotation.x)*k;BO.armR.rotation.x+=(.25-BO.armR.rotation.x)*k;BO.armL.rotation.z+=(-.2-BO.armL.rotation.z)*k;BO.armR.rotation.z+=(.2-BO.armR.rotation.z)*k;
  BO.legs.forEach(l=>l.rotation.x+=(0-l.rotation.x)*k);BO.coreM.color.set('#7fe8ff');BO.eyeM.color.set('#fff7a8');
  $w('wsay').style.display=(ph>1&&ph<6.5)?'block':'none';
  if(ph>=6.5){const u=Math.max(.01,1-(ph-6.5)/1.2);G.scale.setScalar(u);if(!BO.gone){BO.gone=1;burst(B.x,H(B.x,B.z)+10,B.z,50,'#bfeaff',34)}}
  G.visible=ph<7.7;return}
 BO.gone=0;$w('wsay').style.display='none';
 let ax=-.15,az=.05,lg=0,tc=0,hx=0,ty=0,cs_=.6,eye='#2a4a6a';
 if(st!='sleep')eye=en?'#ff9a6a':'#fff7a8';
 if(st=='walk'){B.wt+=dt*(en?7:5);lg=Math.sin(B.wt)*.6;ax=-.2-Math.sin(B.wt)*.4;ty=Math.abs(Math.sin(B.wt))*.5;cs_=1}
 else if(st=='roar'){const u=Math.min(1,ph/.5);hx=-.5*u;ax=-.6;az=1.0*u;cs_=1.8;ty=Math.sin(ph*30)*.15}
 else if(st=='slam'){if(ph<.9){const u=ph/.9;ax=-.2-2.7*u;tc=-.25*u}else{ax=-2.9+2.5*Math.min(1,(ph-.9)/.12);tc=.3}cs_=1.2}
 else if(st=='shoot'){ax=-1.4;hx=.1;cs_=1.5+Math.sin(ph*20)*.4}
 else if(st=='nova'){if(ph<1.2){const u=ph/1.2;ax=-2.8;ty=-1.5*u;cs_=1+2*u}else{ax=-.5;az=1.2;cs_=2.5}}
 const lr=(o,p,v)=>{o[p]+=(v-o[p])*k};
 lr(BO.armL.rotation,'x',ax);lr(BO.armR.rotation,'x',ax);lr(BO.armL.rotation,'z',-az);lr(BO.armR.rotation,'z',az);
 lr(BO.legs[0].rotation,'x',lg);lr(BO.legs[1].rotation,'x',-lg);lr(BO.tor.rotation,'x',tc);lr(BO.tor.position,'y',7+ty);lr(BO.head.rotation,'x',hx);
 BO.core.scale.setScalar(cs_);BO.core.rotation.y+=dt*2;BO.coreM.color.set(en?'#ff8a5a':'#7fe8ff');BO.eyeM.color.set(eye);
 if(B.fl>0){B.fl-=dt;BO.iceM.emissive.set('#9fd8ff')}else BO.iceM.emissive.set(en?'#7a2a2a':'#1b5f95');
 BO.aura.material.opacity=st=='sleep'?.15:.35;
 /* telegraphs */
 const sl=st=='slam'&&ph<.95;telS.visible=sl;if(sl){const cx=B.x+Math.sin(B.yaw)*12,cz=B.z+Math.cos(B.yaw)*12;telS.position.set(cx,H(cx,cz)+1.2,cz);telS.scale.set(16,16,1);telS.material.opacity=.25+.2*Math.sin(t*20)}
 const nv=st=='nova'&&ph<1.25;telN.visible=nv;if(nv){telN.position.set(B.x,H(B.x,B.z)+1.2,B.z);telN.scale.set(55,55,1);telN.material.opacity=.3+.25*Math.sin(t*20)}}
/* ---- projectiles / rings / particles (all phones) ---- */
function fxStep(dt){
 SHD.forEach(sh=>{if(!sh.on)return;sh.x+=sh.dx*dt;sh.z+=sh.dz*dt;sh.l-=dt;const y=H(sh.x,sh.z)+3;sh.m.position.set(sh.x,y,sh.z);if(Math.random()<.7)burst(sh.x,y,sh.z,1,'#ff7a3a',5);
  if(!wDead&&Math.hypot(P.x-sh.x,P.z-sh.z)<2.8&&Math.abs(P.y+3-y)<4){hurt(14,sh.x-sh.dx*.1,sh.z-sh.dz*.1);sh.l=0;burst(sh.x,y,sh.z,8,'#bff0ff',16)}
  if(sh.l<=0){sh.on=0;sh.m.visible=false}});
 if(nova.on){nova.r+=30*dt;novaR.visible=true;novaR.position.set(nova.x,H(nova.x,nova.z)+1.3,nova.z);novaR.scale.set(nova.r,nova.r,1);novaR.material.opacity=.8;
  if(!novaHit&&!wDead&&Math.abs(Math.hypot(P.x-nova.x,P.z-nova.z)-nova.r)<3.5&&P.y-H(P.x,P.z)<2.4){novaHit=1;hurt(22,nova.x,nova.z)}
  if(nova.r>58){nova.on=0;novaR.visible=false}}
 if(shk.on){shk.r+=45*dt;shkR.visible=true;shkR.position.set(shk.x,H(shk.x,shk.z)+1.3,shk.z);shkR.scale.set(shk.r,shk.r,1);shkR.material.opacity=Math.max(0,.8-shk.r/22);if(shk.r>20){shk.on=0;shkR.visible=false}}
 PP.forEach(p=>{if(p.l<=0)return;p.l-=dt;p.vy-=30*dt;const m=p.m;m.position.x+=p.vx*dt;m.position.y+=p.vy*dt;m.position.z+=p.vz*dt;m.material.opacity=Math.min(1,p.l*2);if(p.l<=0)m.visible=false})}
function bossPush(){if(DS||SHL||B.st=='dead')return;const d=Math.hypot(P.x-B.x,P.z-B.z)||.01;if(d<BR){P.x=B.x+(P.x-B.x)/d*BR;P.z=B.z+(P.z-B.z)/d*BR}}
/* ===== مهارات الأبطال الأربعة في عالم الزعيم ===== */
/* كل بطل: 3 مهارات (X Y Z) + اندفاع 💨. لوحة المفاتيح: U I O للمهارات و H للاندفاع */
const SKI={TODO:[['⏩','fc'],['❄','gw'],['👁','hf']],BODY:[['☄️','cm'],['🔥','mr'],['🌋','vb']],Aquila:[['🌿','bv'],['🌱','tp'],['🦅','ft']],Hidaya:[['🪨','bp'],['⛰️','ts'],['🌀','et']]};
const SKC={TODO:[4,5,25],BODY:[6,6,14],Aquila:[4,10,20],Hidaya:[5,9,25]},DCD=3;
const SKN={fc:'⏩ Frost Cross',gw:'❄ Glacier Wave',hf:'👁 Heart Of Frost — الزعيم أبطأ!',cm:'☄️ Comet Barrage',mr:'🔥 Magma Rush',vb:'🌋 Volcano Beam',bv:'🌿 Binding Vines',tp:'🌱 Thorn Plant',ft:'🦅 Falcon Traps',bp:'🪨 Boulder Push',ts:'⛰️ Triple Stones',et:'🌀 Eye Of Tremor — الزعيم أبطأ!'};
let SKQ=-1,RUSH=null,DASH=null;const SKCD=[0,0,0,0],FXL=[];
ui.insertAdjacentHTML('beforeend',`<div id="wsk" style="position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 24px + clamp(56px,17vh,76px));right:calc(env(safe-area-inset-right,0px) + 14px);display:flex;gap:12px;align-items:flex-end"><div class="wb" id="wsx"></div><div class="wb" id="wsy"></div><div class="wb" id="wsz"></div><div class="wb" id="wsd">💨</div></div>`);
const SKB=['wsx','wsy','wsz','wsd'].map(id=>$w(id));
SKB.forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();SKQ=i}));
const GCn=new T.ConeGeometry(.9,4,5),GSp=new T.SphereGeometry(1,10,8),GBx=new T.BoxGeometry(1,1,1),GDo=new T.DodecahedronGeometry(1,0),GRg=new T.RingGeometry(.93,1,48);
const fxm=(g,c,o,add)=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}));W.add(m);return m};
const fring=c=>{const m=fxm(GRg,c,.7);m.rotation.x=-Math.PI/2;m.material.side=2;m.material.depthTest=false;m.renderOrder=5;return m};
const nearB=(x,z,r)=>!DS&&B.st!='dead'&&Math.hypot(B.x-x,B.z-z)<r;
function slowBoss(d){if(DS||SHL||B.st=='dead')return;if(isHost())B.sl=Math.max(B.sl||0,d);else pub({k:'slow',d})}
function skClear(){while(FXL.length){const f=FXL.pop();f.ms.forEach(m=>{W.remove(m);m.material.dispose()})}}
function skReset(){SKQ=-1;RUSH=DASH=null;for(let i=0;i<4;i++)SKCD[i]=0;K.x=K.y=K.z=K.h=0;skClear();SKB.forEach(b=>b.dataset.v='')}
function skAim(){const live=!DS&&B.st!='dead',d=Math.hypot(B.x-P.x,B.z-P.z);let w=P.yaw,tx,tz;if(live&&d<260){w=Math.atan2(B.x-P.x,B.z-P.z);tx=B.x;tz=B.z}else{tx=P.x+Math.sin(w)*45;tz=P.z+Math.cos(w)*45}return{w,tx,tz}}
function skEmit(e){skFx(e);const q=Object.assign({k:'sk',c:myCh},e);delete q.own;pub(q)}
function castDash(){if(wDead||P.stun>0||SKCD[3]>0)return;SKCD[3]=DCD;const sp=Math.hypot(vx,vz),a=sp>1.5?Math.atan2(vx,vz):P.yaw;DASH={t:.18,a};inv=Math.max(inv,.3);burst(P.x,P.y+1,P.z,10,'#ffffff',16)}
function castSk(q){if(!SKI[myCh]||wDead||P.stun>0||SKCD[q]>0)return;const ID=SKI[myCh][q][1];SKCD[q]=SKC[myCh][q];P.act='';P.t=0;
 const a=skAim();P.yaw=a.w;if(ID=='mr')RUSH={t:.28,w:a.w};
 if(ID=='et')P.hp=Math.min(PMAX,P.hp+25);
 toast(SKN[ID],1.2);
 skEmit({n:ID,x:+P.x.toFixed(2),z:+P.z.toFixed(2),w:+a.w.toFixed(3),tx:+a.tx.toFixed(2),tz:+a.tz.toFixed(2),own:1})}
/* قذيفة تتجه نحو الزعيم: d تأخير، pre وقت الظهور قبل الانطلاق، dmg الضرر (لصاحب المهارة فقط) */
function skProj(o){const m=fxm(o.geo||GSp,o.col,.95,o.add);if(o.bx)m.scale.set(o.bx[0],o.bx[1],o.bx[2]);else m.scale.setScalar(o.sc||1);m.visible=false;let x=o.x,y=o.y,z=o.z,go_=0;const d0=o.d||0,pre=o.pre||0;
 FXL.push({ms:[m],t:0,u:(dt,t)=>{const a=t-d0;if(a<0)return;m.visible=true;
  const live=!DS&&B.st!='dead',gx=live?B.x:o.tx,gz=live?B.z:o.tz,gy=H(gx,gz)+(o.hy==null?8:o.hy);
  if(a<pre){m.position.set(x,y+(o.rise||0)*a/pre,z);m.rotation.y+=dt*5;return}
  if(!go_){go_=1;y+=o.rise||0}
  const dx=gx-x,dy=gy-y,dz=gz-z,dl=Math.hypot(dx,dy,dz)||1,s_=Math.min(dl,o.sp*dt);x+=dx/dl*s_;y+=dy/dl*s_;z+=dz/dl*s_;
  m.position.set(x,y,z);if(o.face)m.rotation.y=Math.atan2(dx,dz);else m.rotation.y+=dt*8;
  if(o.trail&&Math.random()<.7)burst(x,y,z,1,o.trail,6);
  if(Math.hypot(gx-x,gz-z)<BR+(o.hr==null?1.5:o.hr)||dl<1.5){burst(x,y,z,live?10:4,o.col,18);if(live&&o.own)hitBoss(o.dmg);return false}
  if(a>pre+(o.life||3))return false}})}
/* موجة تزحف على الأرض نحو الزعيم (جليد / كروم) */
function skWave(e,col,sp,life,dmg,slow,own){const f1=Math.sin(e.w),f2=Math.cos(e.w),ms=[];let x=e.x,z=e.z,live=1,acc=0;
 FXL.push({ms,t:0,u:(dt,t)=>{
  if(live){x+=f1*sp*dt;z+=f2*sp*dt;acc+=dt;
   if(acc>.06){acc=0;for(let k=-1;k<=1;k++){const px=x+f2*k*2.6,pz=z-f1*k*2.6,m=fxm(GCn,col,.9);m.userData.h=H(px,pz);m.position.set(px,m.userData.h+2,pz);m.userData.b=t;m.rotation.z=k*.15;ms.push(m)}}
   if(nearB(x,z,BR+4)){live=0;burst(x,H(x,z)+2,z,22,col,26);if(own){hitBoss(dmg);if(slow)slowBoss(slow)}}
   else if(t>life)live=0}
  let any=live;ms.forEach(m=>{const a=t-m.userData.b,s_=Math.max(.01,a<.12?.3+a*6:1-(a-.5)/.5);if(a>1)m.visible=false;else any=true;m.scale.set(1,s_,1);m.position.y=m.userData.h+2*s_});
  if(!any)return false}})}
/* رسم ومفعول كل مهارة — يعمل على كل الهواتف، والضرر يحسبه صاحب المهارة فقط */
function skFx(e){const own=!!e.own,sx=e.x,sz=e.z,w=e.w,tx=e.tx,tz=e.tz,fx_=Math.sin(w),fz_=Math.cos(w),g0=H(sx,sz);
 const spike=(x,z,col)=>{const m=fxm(GCn,col,.9);m.userData.h=H(x,z);m.position.set(x,m.userData.h,z);m.scale.set(1,.01,1);return m};
 const grow=(m,s_)=>{s_=Math.max(.01,s_);m.scale.set(1,s_,1);m.position.y=m.userData.h+2*s_};
 switch(e.n){
 /* ---- TODO ---- */
 case 'fc':{const ms=[],rg=fring('#bff0ff');rg.position.set(sx,g0+1.2,sz);ms.push(rg);
  for(let k=0;k<4;k++)for(let j=1;j<=5;j++){const a=w+k*Math.PI/2,m=spike(sx+Math.sin(a)*j*3.4,sz+Math.cos(a)*j*3.4,'#cfefff');m.userData.j=j;ms.push(m)}
  burst(sx,g0+1.5,sz,26,'#bfeaff',26);let hit=0;
  FXL.push({ms,t:0,u:(dt,t)=>{const r=4+t*30;rg.scale.set(r,r,1);rg.material.opacity=Math.max(0,.7-t*.5);
   ms.forEach(m=>{if(m===rg)return;const j=m.userData.j,u=Math.min(1,Math.max(0,(t-j*.04)/.15)),f=t>1.1?Math.max(0,1-(t-1.1)/.4):1;grow(m,(.2+u*(1.1+j*.15))*f)});
   if(!hit&&t>.2){hit=1;if(own&&nearB(sx,sz,BR+19)){hitBoss(55);slowBoss(3)}}
   if(t>1.5)return false}});break}
 case 'gw':skWave(e,'#cfefff',62,1.7,90,3,own);break;
 case 'dm':{const R=DMR,ms=[],d1=iceDisc(sx,sz,R,'#bfeaff',0),d2=iceDisc(sx,sz,R*.55,'#e8fbff',0),rg=fring('#ffffff');rg.position.set(sx,g0+1,sz);ms.push(d1,d2,rg);burst(sx,g0+1.5,sz,30,'#dff6ff',30);let tk=0;
  FXL.push({ms,t:0,u:(dt,t)=>{const e=Math.min(1,t/.5),f=t>DMT-1.2?Math.max(0,(DMT-t)/1.2):1;d1.scale.set(e,1,e);d2.scale.set(e,1,e);rg.scale.set(R*e,R*e,1);d1.material.opacity=.42*e*f;d2.material.opacity=.3*e*f;rg.material.opacity=.7*e*f;
   if(GQ!='low'&&Math.random()<.25){const an=Math.random()*6.283,rr=Math.sqrt(Math.random())*R;burst(sx+Math.sin(an)*rr,H(sx+Math.sin(an)*rr,sz+Math.cos(an)*rr)+.6,sz+Math.cos(an)*rr,1,'#ffffff',3)}
   if(own){tk+=dt;if(tk>.3){tk=0;if(nearB(sx,sz,R+BR*.5))slowBoss(.9)}}
   if(t>DMT)return false}});break}
 case 'fr':{const R=FRR,ms=[],rg=fring('#9fe3ff'),dk=iceDisc(sx,sz,R,'#9fe3ff',.16),sp=[];rg.position.set(sx,g0+1.2,sz);rg.scale.set(R,R,1);ms.push(rg,dk);
  for(let k=0;k<28;k++){const a_=k/28*6.2832,m=spike(sx+Math.sin(a_)*R,sz+Math.cos(a_)*R,k%2?'#e8fbff':'#9fe3ff');m.userData.k=k;ms.push(m);sp.push(m)}
  const rb={x:sx,z:sz,R,hp:FRHP};RINGS.push(rb);burst(sx,g0+1.5,sz,30,'#bfeaff',28);
  FXL.push({ms,t:0,u:(dt,t)=>{const e=Math.min(1,t/.4),lf=rb.hp>0?1:0;sp.forEach(m=>grow(m,(1.3+(m.userData.k%3)*.25)*e*lf));rg.material.opacity=.3+.4*(rb.hp/FRHP);
   if(rb.hp<=0||t>FRT){const i=RINGS.indexOf(rb);if(i>=0)RINGS.splice(i,1);burst(sx,g0+2,sz,24,'#e8fbff',26);return false}}});break}
 case 'wi':{const ms=[],bl=[];for(let k=0;k<6;k++){const x=sx+fx_*(4+k*3.6),z=sz+fz_*(4+k*3.6),m=fxm(GBx,k%2?'#7fd0ff':'#bfeaff',.7);m.scale.set(2.6,.01,2.6);m.rotation.y=w;m.userData={x,z,h:H(x,z),k};ms.push(m);bl.push(m)}
  burst(sx+fx_*4,g0+1,sz+fz_*4,14,'#bfeaff',20);let hit=0;
  FXL.push({ms,t:0,u:(dt,t)=>{bl.forEach(m=>{const U=m.userData,a_=t-U.k*.05,s_=a_<0?0:a_<.2?a_/.2:Math.max(0,1-(a_-.5)/.3);m.scale.set(2.6,Math.max(.01,s_*3),2.6);m.position.set(U.x,U.h+1.5*s_,U.z)});
   if(!hit&&t>.2){hit=1;if(own&&!DS&&B.st!='dead'){const rx=B.x-sx,rz=B.z-sz,al=rx*fx_+rz*fz_,lat=Math.abs(rx*fz_-rz*fx_);if(al>0&&al<28+BR&&lat<BR+3)hitBoss(40)}}
   if(t>.9)return false}});break}
 case 'wb':skProj({x:sx+fx_*3,y:g0+4,z:sz+fz_*3,tx,tz,col:'#3fb0ff',sc:1.5,sp:70,d:.15,pre:.15,dmg:30,own,trail:'#9fe3ff',hy:8});break;
 /* ---- عبد الله ---- */
 case 'cm':for(let i=0;i<7;i++){const o=(i-3)*1.5;skProj({x:sx+fz_*o,y:g0+5.5,z:sz-fx_*o,tx,tz,col:'#ff7a2a',sc:1.1,sp:64,d:i*.09,pre:.3,rise:2+Math.abs(i-3)*.6,dmg:9,own,trail:'#ff9a3a',hy:9})}break;
 case 'mr':{const ms=[];FXL.push({ms,t:0,u:(dt,t)=>{
   if(t<.3&&ms.length<12&&t>ms.length*.025){const k=Math.min(1,t/.28),x=sx+fx_*16*k,z=sz+fz_*16*k,m=fxm(GSp,'#ff6a1a',.9,1);m.scale.setScalar(1.8);m.position.set(x,H(x,z)+1.8,z);m.userData.b=t;ms.push(m);burst(x,H(x,z)+2,z,3,'#ffb04a',10)}
   ms.forEach(m=>{const a=t-m.userData.b;m.scale.setScalar(Math.max(.01,1.8*(1-a*1.6)));m.material.opacity=Math.max(0,.9-a*1.6)});
   if(t>.9)return false}});break}
 case 'vb':{const b1=fxm(GBx,'#ff4a12',.55,1),b2=fxm(GBx,'#ffd27a',.8,1);[b1,b2].forEach(b=>{b.position.set(sx+fx_*68,g0+4.5,sz+fz_*68);b.rotation.y=w});let n=0;burst(sx+fx_*5,g0+4,sz+fz_*5,24,'#ff8a2a',30);
  FXL.push({ms:[b1,b2],t:0,u:(dt,t)=>{const p=1+.15*Math.sin(t*40),f=t>.75?Math.max(.01,1-(t-.75)/.15):1;b1.scale.set(6*p*f,6*p*f,136);b2.scale.set(2.4*p*f,2.4*p*f,136);
   if(n<3&&t>.2+n*.25){n++;if(own&&!DS&&B.st!='dead'){const rx=B.x-sx,rz=B.z-sz,al=rx*fx_+rz*fz_,lat=Math.abs(rx*fz_-rz*fx_);if(al>0&&al<138&&lat<BR+3)hitBoss(50)}}
   if(t>.95)return false}});break}
 /* ---- أكيلا ---- */
 case 'bv':skWave(e,'#4fae3a',55,1.8,55,3,own);break;
 case 'tp':{const px=sx+Math.sin(w+1.2)*4,pz=sz+Math.cos(w+1.2)*4,gy=H(px,pz),st_=fxm(GCn,'#3f9a3a',.95),hd=fxm(GSp,'#6fcf4a',.95);burst(px,gy+1,pz,14,'#7fdc5a',16);
  for(let i=0;i<7;i++)skProj({x:px,y:gy+5.2,z:pz,tx,tz,geo:GBx,bx:[.45,.45,2.6],face:1,col:'#d6ff7a',sp:82,d:.45+i*.2,pre:0,dmg:12,own,hy:9});
  FXL.push({ms:[st_,hd],t:0,u:(dt,t)=>{const s_=t<.3?t/.3:t>2.4?Math.max(0,1-(t-2.4)/.3):1;st_.position.set(px,gy+1.6*s_,pz);st_.scale.set(1,.8*s_+.01,1);hd.position.set(px,gy+3.6*s_,pz);hd.scale.setScalar(1.5*s_+.01);
   if(t>2.8)return false}});break}
 case 'ft':{const ms=[],tr=[];for(let k=0;k<4;k++){const a=w+Math.PI/4+k*Math.PI/2,x=tx+Math.sin(a)*(BR+3),z=tz+Math.cos(a)*(BR+3),r=fring('#7fdc5a');r.position.set(x,H(x,z)+1.2,z);r.scale.set(3,3,1);ms.push(r);tr.push({x,z,r})}
  let boom=0;
  FXL.push({ms,t:0,u:(dt,t)=>{
   tr.forEach(q=>{q.r.material.opacity=boom?Math.max(0,.7-(t-1)*.7):.4+.3*Math.sin(t*14)});
   if(!boom&&t>1){boom=1;tr.forEach(q=>{burst(q.x,H(q.x,q.z)+2,q.z,16,'#6fcf4a',22);for(let j=0;j<5;j++){const a=j*1.26,x=q.x+Math.sin(a)*1.6,z=q.z+Math.cos(a)*1.6,m=spike(x,z,'#4fae3a');m.userData.b=t;ms.push(m)}
    if(own&&nearB(q.x,q.z,BR+14))hitBoss(35)})}
   if(boom)ms.forEach(m=>{if(m.userData.b){const a=t-m.userData.b;grow(m,a<.2?a*12:2.4-(a-.2)*2)}});
   if(t>2.2)return false}});break}
 /* ---- هداية ---- */
 case 'bp':{const bx=sx+fx_*6,bz=sz+fz_*6;burst(bx,H(bx,bz)+1,bz,24,'#b08a5a',24);skProj({x:bx,y:H(bx,bz)+2.6,z:bz,tx,tz,geo:GDo,sc:3.3,col:'#8a6a42',sp:48,d:.4,pre:.4,rise:1.4,dmg:75,own,trail:'#b89a6a',hy:4,hr:3});break}
 case 'ts':for(let i=0;i<3;i++){const o=(i-1)*2.4,x=sx+fx_*3+fz_*o,z=sz+fz_*3-fx_*o;
  FXL.push({ms:[],t:0,u:(dt,t)=>{if(t>=i*.45){burst(sx,g0+.8,sz,14,'#b08a5a',22);return false}}});
  skProj({x,y:g0+6,z,tx,tz,geo:GDo,sc:1.7,col:'#9c7a4c',sp:78,d:i*.45,pre:.35,rise:1.5,dmg:35,own,trail:'#b89a6a',hy:8})}break;
 case 'et':{const rg=fring('#c9a56a'),rg2=fring('#8a6a42');rg.position.set(sx,g0+1.3,sz);rg2.position.copy(rg.position);burst(sx,g0+1,sz,30,'#b08a5a',30);let hit=0;
  FXL.push({ms:[rg,rg2],t:0,u:(dt,t)=>{const r=4+t*60;rg.scale.set(r,r,1);rg2.scale.set(r*.7,r*.7,1);rg.material.opacity=rg2.material.opacity=Math.max(0,.8-t*.6);
   if(!hit&&t>.2){hit=1;if(own&&nearB(sx,sz,100))slowBoss(6)}
   if(t>1.3)return false}});break}
 }}
function skStep(dt){
 for(let i=0;i<4;i++)if(SKCD[i]>0)SKCD[i]=Math.max(0,SKCD[i]-dt);
 if(K.x){K.x=0;SKQ=0}if(K.y){K.y=0;SKQ=1}if(K.z){K.z=0;SKQ=2}if(K.h){K.h=0;SKQ=3}K.v=K.c=K.d=K.jump=0;
 SKB.forEach((b,i)=>{if(i<3)b.style.setProperty('display',SHL?'none':'','important')});if(SHL&&SKQ<3)SKQ=-1;
 if(SKQ>=0){const q=SKQ;SKQ=-1;if(q==3)castDash();else castSk(q)}
 if(DASH){const d=Math.min(dt,DASH.t);P.x+=Math.sin(DASH.a)*80*d;P.z+=Math.cos(DASH.a)*80*d;DASH.t-=dt;if(DASH.t<=0)DASH=null}
 if(RUSH){const d=Math.min(dt,RUSH.t);P.x+=Math.sin(RUSH.w)*58*d;P.z+=Math.cos(RUSH.w)*58*d;RUSH.t-=dt;inv=Math.max(inv,.1);if(RUSH.t<=0){RUSH=null;if(nearB(P.x,P.z,BR+9))hitBoss(85)}}
 for(let i=FXL.length-1;i>=0;i--){const f=FXL[i];f.t+=dt;let r;try{r=f.u(dt,f.t)}catch(er){r=false}if(r===false){f.ms.forEach(m=>{W.remove(m);m.material.dispose()});FXL.splice(i,1)}}
 for(let i=0;i<4;i++){const c=SKCD[i],b=SKB[i],v=c>0?String(Math.ceil(c)):(i<3?(SKI[myCh]?SKI[myCh][i][0]:'✖'):'💨');if(b.dataset.v!==v){b.dataset.v=v;b.textContent=v}b.style.opacity=c>0?.45:1}
 if(DS)fxStep(dt)}
ui.insertAdjacentHTML('beforeend',`<div id="wsay" style="display:none;position:absolute;top:calc(env(safe-area-inset-top,0px) + 132px);left:50%;transform:translateX(-50%);width:min(80vw,440px);box-sizing:border-box;padding:10px 14px;border:2px solid #9fe6ff;border-radius:14px;background:rgba(10,40,80,.82);text-align:center;font:800 15px system-ui;direction:rtl">❄ زعيم الجليد:<br>شكراً على منحي شرف مساعدتك سيدي تودو</div>`);
/* ===== الزعيم من كائنات تودو الجليدية: لا يعود إلا بالاستدعاء من الإعدادات ===== */
ui.insertAdjacentHTML('beforeend',`<div class="wb" id="wgear" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:calc(env(safe-area-inset-right,0px) + 20px + clamp(44px,13vh,62px))">⚙</div><div id="wset" style="display:none;position:absolute;top:calc(env(safe-area-inset-top,0px) + 20px + clamp(44px,13vh,62px));right:calc(env(safe-area-inset-right,0px) + 12px);pointer-events:auto;background:rgba(10,30,60,.92);border:2px solid #9fe6ff;border-radius:14px;padding:10px;direction:rtl;font:800 14px system-ui"><div style="margin-bottom:8px">⚙ الإعدادات</div><button id="wsum" style="pointer-events:auto;background:#1c7ac8;color:#fff;border:2px solid #fff;border-radius:10px;padding:8px 14px;font:800 14px system-ui">🧊 استدعاء زعيم الجليد</button></div>`);
$w('wgear').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const q=$w('wset');q.style.display=q.style.display=='none'?'block':'none'});
$w('wset').addEventListener('pointerdown',e=>e.stopPropagation());
$w('wsum').addEventListener('click',()=>{$w('wset').style.display='none';reqSummon()});
function summonBoss(x,z,w){B.hp=BMAX;B.sl=0;B.x=x;B.z=z;B.yaw=w;burst(x,H(x,z)+6,z,40,'#bfeaff',30);go('roar')}
function reqSummon(){
 if(DS||SHL){toast('لا يوجد زعيم في هذا العالم',2);return}
 if(myCh!='TODO'){toast('🧊 الزعيم من كائنات تودو — يستدعيه تودو فقط',3);return}
 if(B.st!='dead'){toast('الزعيم موجود بالفعل',2);return}
 const x=clamp(P.x+Math.sin(P.yaw)*45,-460,460),z=clamp(P.z+Math.cos(P.yaw)*45,-460,460),w=Math.atan2(P.x-x,P.z-z);
 if(isHost())summonBoss(x,z,w);else pub({k:'summon',c:myCh,x:+x.toFixed(1),z:+z.toFixed(1),w:+w.toFixed(2)});
 toast('🧊 تودو يستدعي زعيم الجليد',3)}
/* ---- everything per frame ---- */
function worldGame(dt,spd){const dtf=dt*60;
 if(inv>0)inv-=dt;noHit+=dt;
 if(wDead){deadT-=dt;if(deadT<=0){wDead=0;P.hp=PMAX;P.x=(Math.random()-.5)*6;P.z=(Math.random()-.5)*6;vx=vz=0;inv=2;toast('✨ عدت إلى العالم',2)}}
 else if(noHit>6&&P.hp<PMAX)P.hp=Math.min(PMAX,P.hp+4*dt);
 playerAttack(dtf);skStep(dt);
 if(DS)return;
 if(!SHL){if(isHost())bossSim(dt);bossAnim(dt)}fxStep(dt);remotes(dt,dtf);
 sendT+=dt;if(sendT>.12){sendT=0;pub({k:'p',c:myCh,x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2),w:+P.yaw.toFixed(2),m:P.mv,a:atkId,q:comboIdx(),h:Math.round(P.hp),j:joinT,g:P.gdOn?1:0,wt:P.water?1:0,it:P.iceT>0?1:0,bt:P.beast?1:0,st:P.seat>=0?P.seat:-1});if(!SHL&&isHost()&&cli)bossSend()}
 if(tstT>0){tstT-=dt;if(tstT<=0)$w('wtoast').style.opacity=0}
 if(flashT>0){flashT-=dt;$w('wred').style.opacity=Math.min(1,flashT*3)}else $w('wred').style.opacity=0;
 hudT+=dt;if(hudT>.15){hudT=0;
  const dB=Math.hypot(P.x-B.x,P.z-B.z);
  $w('wboss').style.display=(!SHL&&(B.st!='sleep'||dB<150))?'block':'none';
  $w('wbf').style.width=Math.max(0,B.hp/BMAX*100)+'%';
  $w('wbt').textContent=B.st=='dead'?'هُزم! يستدعيه تودو من ⚙':Math.ceil(B.hp)+' / '+BMAX;
  $w('wpf').style.width=Math.max(0,P.hp/PMAX*100)+'%';$w('wpt').textContent=(NAMES[myCh]||myCh)+' — '+Math.ceil(P.hp)+' / '+PMAX;
  const rel=adiff(Math.atan2(B.x-P.x,B.z-P.z)-(cy+Math.PI));
  $w('wdir').textContent='❄ الزعيم '+Math.round(dB)+'م '+(Math.abs(rel)<.35?'⬆':rel>0?'⬅':'➡');
  const names=[(NAMES[myCh]||myCh)+' (أنت)'];for(const k in peers)names.push(NAMES[peers[k].c]||peers[k].c);
  $w('won').textContent='👥 '+names.join(' ، ')}}

/* ===== عالم تودو: بلا زعيم ===== */
function dsMode(){BO.G.visible=LAIR.visible=!(DS||SHL);
 ['wboss','wdir','won'].forEach(i=>$w(i).style.display=(DS||SHL)?'none':'block');$w('wpf').parentNode.parentNode.style.display=(DS||SHL)?'none':'block'}
const dbtn=document.createElement('button');dbtn.textContent='🌍 عالم تودو';dbtn.style.cssText=wbtn.style.cssText;dbtn.onclick=()=>{DSG=1;showGate()};$w('tp').parentNode.appendChild(dbtn);
const _render=render;
render=function(){if(!WM){_render();return}upd();R.render(W,wc)};
/* ===== تودو: الصد + المجال + الدفع والحاجز + لمسة الجليد + هيئة الماء ===== */
const DMR=48,DMT=10,FRR=11,FRT=9,FRHP=100,RINGS=[];
let GK=0,FCW=0,IZQ=0,IZCD=0;
const shL=r=>[r.shield,r.ish,r.gsp,r.wsh,r.vsh,r.gsh].filter(Boolean),shW=r=>shL(r).forEach(m=>W.add(m)),shRm=r=>shL(r).forEach(m=>W.remove(m));
function iceDisc(x,z,R,col,op){const geo=new T.RingGeometry(.01,R,48,10);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(x+p.getX(i),z+p.getZ(i))+.35);p.needsUpdate=true;
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:2,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,0,z);m.renderOrder=3;W.add(m);return m}
Object.assign(SKN,{dm:'🔷 مجال الجليد — الأرض متجمدة والزعيم أبطأ!',fr:'🛡 حاجز الجليد — احمِ حلفاءك داخل الدائرة',wi:'💧 دفع الماء',wb:'🔵 كرة الماء',iz:'🧊 لمسة الجليد — ضرباتك تبطّئ الزعيم'});
shW(P.r);
/* الصد */
ui.insertAdjacentHTML('beforeend','<div id="wsk2" style="position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 34px + clamp(56px,17vh,76px) + clamp(44px,13vh,62px));right:calc(env(safe-area-inset-right,0px) + 14px);display:flex;gap:12px;align-items:flex-end"><div class="wb" id="wsi" style="display:none">🧊</div><div class="wb" id="wsb" style="display:none">🐉</div><div class="wb" id="wsg">🛡</div></div>');
const wsg=$w('wsg'),wsi=$w('wsi'),wsb=$w('wsb');let BQ=0,BCD=0;wsb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();BQ=1});addEventListener('keydown',e=>{if(WM&&e.key.toLowerCase()=='l'&&!(document.activeElement&&document.activeElement.tagName=='INPUT'))BQ=1});$w('wsk').append(wsi,wsb,wsg);['wsx','wsg','wsz','wsd','wsi','wsb','wsy'].forEach((id,i)=>$w(id).style.order=i+1);$w('wsk2').remove();
wsg.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();GK=1});['pointerup','pointercancel','pointerleave'].forEach(n=>wsg.addEventListener(n,()=>GK=0));
wsi.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();IZQ=1});
addEventListener('keydown',e=>{if(WM&&e.key.toLowerCase()=='k'&&!(document.activeElement&&document.activeElement.tagName=='INPUT'))IZQ=1});
function guardStep(dt){const dtf=dt*60;
 if(P.gb>0){P.gb-=dtf;if(P.gb<=0){P.gb=0;P.gp=25}}else if(!P.gdOn&&P.gp<60)P.gp=Math.min(60,P.gp+.15*dtf);
 P.gdOn=((GK||KD.f)&&!wDead&&P.gb<=0&&P.gp>0&&P.stun<=0&&!P.act&&!DASH&&!RUSH)?1:0}
const hurt0=hurt;
hurt=function(d,fx_,fz_){if(wDead||inv>0)return;if(P.iceS>0&&!P.water)d*=.8;
 for(const r of RINGS)if(r.hp>0&&Math.hypot(P.x-r.x,P.z-r.z)<r.R-.4){r.hp-=d;inv=.2;burst(P.x,P.y+3,P.z,6,'#e8fbff',14);return}
 if(P.gdOn&&P.hp-d*.15>0){P.gp-=d*2;P.hp=Math.max(1,P.hp-d*.15);inv=.2;noHit=0;burst(P.x,P.y+3,P.z,8,'#8fd0ff',16);
  if(P.gp<=0){P.gp=0;P.gb=150;P.gdOn=0;P.stun=45;P.act='';burst(P.x,P.y+3,P.z,20,'#ff8a8a',24)}return}
 P.gdOn=0;hurt0(d,fx_,fz_)};
/* لمسة الجليد + الحاجز: الضغط الثاني على الدفع */
const hb0=hitBoss;hitBoss=function(d){hb0(d);if(myCh=='TODO'&&!P.water&&P.iceS>0)slowBoss(2.5)};
const cs0=castSk;
castSk=function(q){
 if(myCh=='TODO'){if(P.water&&q==2)return;
  if(!P.water&&q==0&&FCW>0&&!wDead&&P.stun<=0){FCW=0;P.act='';P.t=0;const a=skAim();P.yaw=a.w;toast(SKN.fr,1.5);skEmit({n:'fr',x:+P.x.toFixed(2),z:+P.z.toFixed(2),w:+a.w.toFixed(3),tx:+a.tx.toFixed(2),tz:+a.tz.toFixed(2),own:1});return}
  const b0=SKCD[q];cs0(q);if(!P.water&&q==0&&b0<=0&&SKCD[0]>0){FCW=6;setTimeout(()=>toast('🛡 اضغط الدفع مجدداً لحاجز الحماية',2),500)}return}
 cs0(q)};
/* الحاجز يُبعد الزعيم عنه */
const bs0=bossSim;bossSim=function(dt){bs0(dt);if(B.st=='dead')return;for(const r of RINGS){if(r.hp<=0)continue;const d=Math.hypot(B.x-r.x,B.z-r.z)||.01,lim=r.R+BR*.7;if(d<lim){B.x=r.x+(B.x-r.x)/d*lim;B.z=r.z+(B.z-r.z)/d*lim}}};
/* هيئة الماء */
const sc0=startChar;startChar=function(ch){shRm(P.r);sc0(ch);shW(P.r);RINGS.length=0;FCW=0;IZQ=0;IZCD=0;GK=0;P.iceS=0;P.water=0;P.iceT=0;P.iceDone=0;P.beast=0;P.beastT=0;P.swB=0;BQ=0;BCD=0};
const nl0=netLeave;netLeave=function(){RINGS.length=0;BUB.forEach(b=>W.remove(b.sp));BUB.clear();nl0()};
const wg0=worldGame;
worldGame=function(dt,spd){guardStep(dt);wg0(dt,spd);
 if(FCW>0)FCW-=dt;if(IZCD>0)IZCD-=dt;
 const T_=myCh=='TODO',w=!!P.water;
 if(T_){SKI.TODO[0]=w?['💧','wi']:['⏩','fc'];SKI.TODO[1]=w?['🔵','wb']:['❄','gw'];SKI.TODO[2]=w?['—','']:['🔷','dm']}
 IZQ=0;if(T_&&!w&&!wDead&&!P.iceDone&&P.hp>0&&P.hp<=PMAX*.5){P.iceDone=1;P.iceS=12;P.iceT=1;toast('❄ تحول الجليد — ضرباتك تبطّئ الزعيم',3);burst(P.x,P.y+2,P.z,30,'#dff6ff',26)}if(P.hp>=PMAX*.9)P.iceDone=0;
 if(P.iceS>0){P.iceS-=dt;if(P.iceS<=0){P.iceS=0;P.iceT=0}}
 wsi.style.display='none';if(false){const v=IZCD>0?String(Math.ceil(IZCD)):'🧊';if(wsi.dataset.v!==v){wsi.dataset.v=v;wsi.textContent=v}wsi.style.opacity=IZCD>0?.45:1}
 wsg.style.opacity=P.gb>0?.4:(P.gdOn?1:.85);wsg.classList.toggle('on',!!P.gdOn);
 if(T_&&w){SKB[2].style.opacity=.2}
 /* عبد الله: تحول فوري بلا أنميشن، فقط البيسيك اتاك المطور */
 const Bd=myCh=='BODY';if(BCD>0)BCD-=dt;
 if(BQ){BQ=0;if(false&&Bd&&!P.beast&&!wDead&&BCD<=0&&P.stun<=0){P.beast=1;P.beastT=775;BCD=40;toast('🐉 تحول عبد الله — هجوم أساسي مطوّر',2.5);burst(P.x,P.y+2,P.z,26,'#ff7a1a',24)}}
 if(P.beast){P.beastT-=dt*60;if(P.beastT<=0){P.beast=0;P.beastT=0}}
 wsb.style.display='none';if(false){const v=P.beast?'🐉':BCD>0?String(Math.ceil(BCD)):'🐉';if(wsb.dataset.v!==v){wsb.dataset.v=v;wsb.textContent=v}wsb.style.opacity=(BCD>0||P.beast)?.45:1}};
$w('wsp').parentNode.style.display='none';/* إخفاء العنوان ونص المنظور وعدّاد الأرواح */
/* ===== الشات: رسائل فوق الرأس + صندوق يُظهَر ويُخفى ===== */
ui.insertAdjacentHTML('beforeend','<div class="wb" id="wchb" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);width:clamp(36px,10vh,48px)">💬</div><div id="wchat" style="display:none;position:absolute;left:calc(env(safe-area-inset-left,0px) + 8px);top:96px;width:min(46vw,320px);pointer-events:auto;direction:rtl"><div id="wclog" style="max-height:28vh;overflow-y:auto;background:rgba(5,15,40,.55);border-radius:10px 10px 0 0;padding:6px 8px;font:600 13px system-ui;text-align:right;word-break:break-word;text-shadow:0 1px 2px #000"></div><div style="display:flex;gap:4px;background:rgba(5,15,40,.7);border-radius:0 0 10px 10px;padding:4px"><input id="wcin" maxlength="80" placeholder="اكتب رسالة..." autocomplete="off" style="flex:1;min-width:0;padding:6px 8px;border-radius:8px;border:1px solid #9fe6ff;background:#08183a;color:#fff;font:600 14px system-ui;direction:rtl"><button id="wcsend" style="background:#1c7ac8;color:#fff;border:1px solid #fff;border-radius:8px;padding:0 12px;font:800 15px system-ui">➤</button></div></div>');
const wchb=$w('wchb'),wchat=$w('wchat'),wclog=$w('wclog'),wcin=$w('wcin'),BUB=new Map(),CCOL={TODO:'#9fe6ff',BODY:'#ff9a4a',Aquila:'#8fdc6a',Hidaya:'#d9b16a'};let lastChat=0,chatOpen=0;
['keydown','keyup','keypress'].forEach(n=>wcin.addEventListener(n,e=>e.stopPropagation()));
['pointerdown','pointermove','pointerup'].forEach(n=>wchat.addEventListener(n,e=>e.stopPropagation()));
function chatToggle(on){chatOpen=on==null?!chatOpen:on;wchat.style.display=chatOpen?'block':'none';$w('won').style.visibility=chatOpen?'hidden':'visible';if(chatOpen){wchb.textContent='💬';wclog.scrollTop=wclog.scrollHeight}else wcin.blur()}
wchb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();chatToggle()});
addEventListener('keydown',e=>{if(WM&&e.key=='Enter'&&document.activeElement!==wcin&&!(document.activeElement&&document.activeElement.tagName=='INPUT')){e.preventDefault();chatToggle(1);wcin.focus()}});
function chatSend(){const t=wcin.value.trim().slice(0,80),n=Date.now();if(!t||n-lastChat<800)return;lastChat=n;wcin.value='';chatRecv('me',myCh,t);pub({k:'chat',c:myCh,t})}
$w('wcsend').addEventListener('click',chatSend);wcin.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();chatSend()}});
function mkBub(t){const c=document.createElement('canvas');let x=c.getContext('2d'),fs=30;x.font='bold '+fs+'px system-ui';while(x.measureText(t).width>540&&fs>14){fs-=2;x.font='bold '+fs+'px system-ui'}
 const w=Math.min(600,Math.ceil(x.measureText(t).width)+44),h=64;c.width=w;c.height=h;x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.93)';x.strokeStyle='rgba(20,40,80,.8)';x.lineWidth=3;
 x.beginPath();x.moveTo(14,2);x.lineTo(w-14,2);x.quadraticCurveTo(w-2,2,w-2,14);x.lineTo(w-2,h-14);x.quadraticCurveTo(w-2,h-2,w-14,h-2);x.lineTo(14,h-2);x.quadraticCurveTo(2,h-2,2,h-14);x.lineTo(2,14);x.quadraticCurveTo(2,2,14,2);x.fill();x.stroke();
 x.font='bold '+fs+'px system-ui';x.direction='rtl';x.textAlign='center';x.fillStyle='#10203a';x.fillText(t,w/2,h/2+fs*.35);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false,depthWrite:false}));sp.renderOrder=9;sp.scale.set(2.4*w/h,2.4,1);return sp}
function chatRecv(id,c,t){const d=document.createElement('div'),n=document.createElement('b');n.textContent=NAMES[c]+': ';n.style.color=CCOL[c]||'#fff';d.appendChild(n);d.appendChild(document.createTextNode(t));wclog.appendChild(d);while(wclog.childNodes.length>40)wclog.removeChild(wclog.firstChild);wclog.scrollTop=wclog.scrollHeight;
 if(!chatOpen&&id!='me')wchb.textContent='💬●';
 const old=BUB.get(id);if(old){W.remove(old.sp);old.sp.material.map.dispose();old.sp.material.dispose()}const sp=mkBub(t);sp.visible=false;W.add(sp);BUB.set(id,{sp,t:6})}
function chatStep(dt){BUB.forEach((b,id)=>{b.t-=dt;if(b.t<=0){W.remove(b.sp);b.sp.material.map.dispose();b.sp.material.dispose();BUB.delete(id);return}
 if(id=='me'){b.sp.visible=!fp&&!wDead;b.sp.position.set(P.x,P.y+9.8,P.z)}else{const p=peers[id];if(p&&p.f&&p.h>0){b.sp.visible=true;b.sp.position.set(p.f.x,p.f.y+11.4,p.f.z)}else b.sp.visible=false}})}
const wg1=worldGame;worldGame=function(dt,spd){wg1(dt,spd);chatStep(dt)};
/* تخطيط مضغوط للشاشات القصيرة (المعاينة الصغيرة) حتى لا تتراكب الأزرار */
{const sk=$w('wsk'),bt=$w('wa').parentNode,gr=$w('wgear'),ws_=$w('wset'),o={sk:sk.style.bottom,bt:bt.style.bottom,gr:gr.style.right,ws:ws_.style.top};
 const W0={wj:'clamp(56px,17vh,76px)',wv:'clamp(36px,10vh,48px)',wchb:'clamp(36px,10vh,48px)'};
 function lay(){const sm=innerHeight<430,sf='env(safe-area-inset-right,0px)';
  ui.querySelectorAll('.wb').forEach(b=>{b.style.width=sm?'34px':(W0[b.id]||'');b.style.fontSize=sm?'16px':''});
  sk.style.bottom=sm?'calc(env(safe-area-inset-bottom,0px) + 48px)':o.sk;sk.style.gap=sm?'6px':'12px';
  bt.style.bottom=sm?'calc(env(safe-area-inset-bottom,0px) + 6px)':o.bt;bt.style.gap=sm?'6px':'12px';
  gr.style.right=sm?'calc('+sf+' + 54px)':o.gr;
  const v=$w('wv');v.style.right=sm?'calc('+sf+' + 96px)':'calc('+sf+' + 32px + 2*clamp(44px,13vh,62px))';
  ws_.style.top=sm?'48px':o.ws;
  $w('wchb').style.right=sm?'calc('+sf+' + 138px)':'calc('+sf+' + 40px + 2*clamp(44px,13vh,62px) + clamp(36px,10vh,48px))';$w('wchat').style.top=sm?'44px':'96px';$w('wclog').style.maxHeight=sm?'34vh':'28vh'}
 lay();addEventListener('resize',lay)}

/* ===================== ملجأ الصقيع (Frost Shelter) ===================== */
/* عالم تودو الخاص بلاعبَي المباراة: نار زرقاء، 4 كراسي جليدية، لوحة إعادة المباراة، ثعالب ثلجية وأرواح تودو */
const SHG=new T.Group();SHG.visible=false;W.add(SHG);
const CH=[];let shCode='',shLbl='',shBoardTex=null,shBoardCv=null,shAnimT=0;
const icM=new T.MeshPhongMaterial({color:'#cfefff',emissive:'#1b5f95',shininess:90,specular:'#ffffff',transparent:true,opacity:.95,flatShading:true});
const icD=new T.MeshPhongMaterial({color:'#7cc4ee',emissive:'#103c66',flatShading:true});
const snM=new T.MeshLambertMaterial({color:'#ffffff',emissive:'#33506e'});
const shBox=(g,w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
/* الأرضية: وهج + رمز ندفة ثلج */
{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);x.strokeStyle='#eaf9ff';x.lineCap='round';
 x.lineWidth=4;x.beginPath();x.arc(0,0,246,0,6.283);x.stroke();x.lineWidth=2;x.setLineDash([10,14]);x.beginPath();x.arc(0,0,214,0,6.283);x.stroke();x.setLineDash([]);
 for(let i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,196);x.stroke();x.lineWidth=3;
  [[80,40],[130,56],[168,30]].forEach(([r,l])=>{x.beginPath();x.moveTo(0,r);x.lineTo(l*.7,r+l*.7);x.moveTo(0,r);x.lineTo(-l*.7,r+l*.7);x.stroke()});x.restore()}
 const gl=new T.Mesh(new T.CircleGeometry(22,56),new T.MeshBasicMaterial({color:'#cfe8ff',transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));gl.rotation.x=-Math.PI/2;gl.position.y=.07;SHG.add(gl);
 const em=new T.Mesh(new T.CircleGeometry(19,56),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));em.rotation.x=-Math.PI/2;em.position.y=.1;SHG.add(em)}
/* النار الزرقاء */
const FF=[[1.5,3.8],[1.0,2.8],[.6,1.8]].map(([r,h],i)=>{const m=new T.Mesh(flg,flm[i]);r*=1.3;h*=1.3;m.scale.set(r,h,r);m.position.set(0,h/2,0);SHG.add(m);return{m,r,h}});
const FGL=glowS('#2a8cff',.9,22,22);FGL.position.set(0,3.2,0);SHG.add(FGL);
const FLT=new T.PointLight('#6fb4ff',1.5,75);FLT.position.set(0,6,0);SHG.add(FLT);
for(let i=0;i<10;i++){const m=new T.Mesh(stg,stm),a=i/10*6.283;m.scale.setScalar(2);m.position.set(Math.sin(a)*3.7,.6,Math.cos(a)*3.7);m.rotation.set(i,i*2,0);SHG.add(m)}
/* الكراسي الجليدية الأربعة */
for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2,x=Math.sin(a)*10,z=Math.cos(a)*10,yaw=Math.atan2(-x,-z),g=new T.Group();g.position.set(x,H(x,z),z);g.rotation.y=yaw;
 shBox(g,2.7,1.1,2.5,icD,0,.55,0);shBox(g,2.5,.28,2.3,snM,0,1.24,0);shBox(g,2.7,3.4,.6,icM,0,2.4,-1.15);
 [-1,1].forEach(d=>{shBox(g,.5,.9,2.3,icM,d*1.4,1.55,0);const sp=new T.Mesh(new T.ConeGeometry(.32,1.5+(d>0?.4:0),5),icM);sp.position.set(d*1.1,4.7,-1.15);g.add(sp)});
 const md=new T.Mesh(new T.ConeGeometry(.4,2.2,5),icM);md.position.set(0,5.1,-1.15);g.add(md);SHG.add(g);CH.push({x,z,yaw})}
/* لوحة الجليد: المباراة التالية + كود الغرفة */
{const g=new T.Group();g.position.set(0,H(0,-17),-17);g.scale.setScalar(1.35);
 [-1,1].forEach(d=>{const p=new T.Mesh(new T.ConeGeometry(.5,5,5),icM);p.position.set(d*4.6,2.5,-.3);g.add(p)});
 shBox(g,9.8,5.2,.5,icD,0,4.4,-.3);
 shBoardCv=document.createElement('canvas');shBoardCv.width=1024;shBoardCv.height=512;shBoardTex=new T.CanvasTexture(shBoardCv);
 const bp=new T.Mesh(new T.PlaneGeometry(9.2,4.6),new T.MeshBasicMaterial({map:shBoardTex}));bp.position.set(0,4.4,0);g.add(bp);
 const sp=new T.Mesh(new T.ConeGeometry(.45,2,5),icM);sp.position.set(-3.8,7.7,-.3);g.add(sp);const sp2=sp.clone();sp2.position.set(3.8,7.5,-.3);g.add(sp2);SHG.add(g)}
function shBoardDraw(){if(!shBoardCv)return;const x=shBoardCv.getContext('2d'),w=1024,h=512;
 const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#16406f');gr.addColorStop(1,'#0b2347');x.fillStyle=gr;x.fillRect(0,0,w,h);
 x.strokeStyle='#bff0ff';x.lineWidth=10;x.strokeRect(14,14,w-28,h-28);x.direction='rtl';x.textAlign='center';x.fillStyle='#ffffff';
 x.font='bold 64px system-ui';x.fillText('❄ ملجأ الصقيع ❄',w/2,110);
 x.font='bold 84px system-ui';x.fillStyle='#9fe6ff';x.fillText(SOLO?'🧪 عالم التجربة':'🔁 المباراة التالية',w/2,260);
 x.font='bold 46px system-ui';x.fillStyle='#ffffff';
 const R=window.RM||{me:0,them:0};x.fillText(SOLO?'أنت وحدك هنا — جرّب التغييرات بحرية':R.them&&!R.me?'صديقك ينتظرك! اقترب واضغط للقبول':R.me?'بانتظار قبول صديقك…':'اقترب من اللوحة واضغط للتحدي من جديد',w/2,345);
 x.font='bold 56px monospace';x.direction='ltr';x.fillStyle='#ffd66b';x.fillText(SOLO?'❄ TODO ❄':'CODE  '+shCode,w/2,445);shBoardTex.needsUpdate=true}
/* فوانيس زرقاء حول المكان */
for(let i=0;i<10;i++){const a=i/10*6.283+.2,x=Math.sin(a)*21,z=Math.cos(a)*21,y=H(x,z),g=new T.Group();g.position.set(x,y,z);
 const p=new T.Mesh(new T.CylinderGeometry(.14,.2,3.6,6),icD);p.position.y=1.8;g.add(p);const l=new T.Mesh(new T.BoxGeometry(.9,1,.9),new T.MeshBasicMaterial({color:'#c6f3ff'}));l.position.y=4.1;g.add(l);
 const gl=glowS('#7fd8ff',.65,6,6);gl.position.y=4.1;g.add(gl);SHG.add(g)}
/* أرواح تودو الصغيرة تحوم حول الملجأ */
for(let i=0;i<4;i++)spirit(null,i,0,0);
/* الثعالب الثلجية */
const fx1=new T.MeshLambertMaterial({color:'#f3faff',emissive:'#243c5a'}),fx2=new T.MeshLambertMaterial({color:'#b5ddfb',emissive:'#1b3d66'}),fxk=new T.MeshBasicMaterial({color:'#1b2a44'}),fxe=new T.MeshBasicMaterial({color:'#6fd4ff'});
function mkFox(){const g=new T.Group(),bd=new T.Group();g.add(bd);
 const M=(geo,mat,x,y,z,p)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);(p||bd).add(o);return o};
 M(new T.BoxGeometry(1,.9,1.9),fx1,0,1.15,0);M(new T.BoxGeometry(1.08,.75,.7),fx1,0,1.1,.62);
 const head=new T.Group();head.position.set(0,1.75,1.15);bd.add(head);
 M(new T.BoxGeometry(.95,.82,.85),fx1,0,0,0,head);M(new T.BoxGeometry(.5,.36,.55),fx1,0,-.17,.66,head);M(new T.BoxGeometry(.2,.15,.14),fxk,0,-.06,.96,head);M(new T.OctahedronGeometry(.11),fxe,0,.38,.43,head);
 [-1,1].forEach(d=>{const e=M(new T.ConeGeometry(.27,.8,4),fx1,d*.3,.78,-.05,head);e.rotation.z=-d*.18;const ei=M(new T.ConeGeometry(.17,.55,4),fx2,d*.3,.74,.03,head);ei.rotation.z=-d*.18;
  M(new T.BoxGeometry(.13,.18,.06),fxe,d*.26,.1,.43,head);M(new T.BoxGeometry(.3,.34,.5),fx1,d*.5,-.2,.05,head)});
 const legs=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([sx,sz])=>{const p=new T.Group();p.position.set(sx*.33,.85,sz*.62);bd.add(p);M(new T.BoxGeometry(.28,.85,.28),fx1,0,-.42,0,p);M(new T.BoxGeometry(.3,.28,.34),fx2,0,-.72,.03,p);return p});
 const tail=new T.Group();tail.position.set(0,1.3,-.9);tail.rotation.x=.55;bd.add(tail);
 const tm=M(new T.SphereGeometry(.42,8,6),fx1,0,0,-.85,tail);tm.scale.set(1,1,2.5);const tt=M(new T.SphereGeometry(.32,8,6),fx2,0,0,-1.95,tail);tt.scale.set(1,1,1.4);
 const gl=glowS('#9fe6ff',.45,2.6,2.6);gl.position.set(0,0,-2.1);tail.add(gl);
 g.scale.setScalar(1.35);SHG.add(g);return{g,bd,head,legs,tail}}
const FOX=[0,1,2].map(i=>({o:mkFox(),st:'trot',goal:'roam',ch:-1,gc:-1,x:0,z:0,y:0,yaw:0,tx:0,tz:0,tm:0,ph:i*2.1,i}));
const occ=k=>P.seat===k||Object.values(peers).some(p=>p.st===k&&Date.now()-p.last<4000);
function foxFreeChair(f){const r=[];for(let k=0;k<4;k++)if(!occ(k)&&!FOX.some(o=>o!==f&&(o.ch===k||o.gc===k)))r.push(k);return r}
function foxPick(f){f.ch=-1;f.gc=-1;const r=Math.random(),fr=foxFreeChair(f);
 if(r<.38&&fr.length){const k=fr[Math.random()*fr.length|0];f.goal='chair';f.gc=k;f.tx=CH[k].x;f.tz=CH[k].z}
 else if(r<.62){const a=((Math.random()*4|0)*Math.PI/2)+(Math.random()-.5)*.7;f.goal='fire';f.tx=Math.sin(a)*6.5;f.tz=Math.cos(a)*6.5}
 else if(r<.82){const ps=[{x:P.x,z:P.z}];for(const k in peers){const q=peers[k];if(q&&Date.now()-q.last<4000)ps.push({x:q.x,z:q.z})}
  const q=ps[Math.random()*ps.length|0];if(Math.hypot(q.x,q.z)<26){const a=Math.random()*6.283;f.goal='player';f.tx=q.x+Math.sin(a)*3.6;f.tz=q.z+Math.cos(a)*3.6;f.pl=q}else{f.goal='roam';const a=Math.random()*6.283,d=7+Math.random()*12;f.tx=Math.sin(a)*d;f.tz=Math.cos(a)*d}}
 else{f.goal='roam';const a=Math.random()*6.283,d=7+Math.random()*12;f.tx=Math.sin(a)*d;f.tz=Math.cos(a)*d}
 f.st='trot'}
FOX.forEach((f,i)=>{if(i==0){f.st='nap';f.ch=1;f.x=CH[1].x;f.z=CH[1].z;f.y=1.38;f.yaw=CH[1].yaw;f.tm=14+Math.random()*10}
 else if(i==1){f.st='sit';f.goal='fire';f.x=Math.sin(.3)*6.5;f.z=Math.cos(.3)*6.5;f.tm=10;f.yaw=Math.atan2(-f.x,-f.z)}
 else{f.x=-11;f.z=5;f.tm=0;foxPick(f)}});
function foxStep(dt){FOX.forEach(f=>{const o=f.o;f.tm-=dt;
 if(f.st=='nap'){if(occ(f.ch)||f.tm<=0){f.y=1.38;foxPick(f)}}
 else if(f.st=='trot'){const dx=f.tx-f.x,dz=f.tz-f.z,d=Math.hypot(dx,dz);
  if(d<.45){if(f.goal=='chair'){f.st='nap';f.ch=f.gc;f.gc=-1;f.x=CH[f.ch].x;f.z=CH[f.ch].z;f.yaw=CH[f.ch].yaw;f.tm=14+Math.random()*16}
   else if(f.goal=='roam'){f.st='play';f.tm=2+Math.random()*2.5}else{f.st='sit';f.tm=7+Math.random()*9}}
  else{const sp=Math.min(d/dt,f.goal=='chair'?7:6),nx=dx/d,nz=dz/d;f.x+=nx*sp*dt;f.z+=nz*sp*dt;const w=Math.atan2(nx,nz);f.yaw+=adiff(w-f.yaw)*Math.min(1,dt*9)}}
 else if(f.st=='sit'){const tx=f.goal=='player'&&f.pl?f.pl.x:0,tz=f.goal=='player'&&f.pl?f.pl.z:0;f.yaw+=adiff(Math.atan2(tx-f.x,tz-f.z)-f.yaw)*Math.min(1,dt*5);if(f.tm<=0)foxPick(f)}
 else if(f.st=='play'){f.yaw+=dt*4;if(f.tm<=0)foxPick(f)}
 const nearC=f.goal=='chair'&&f.st=='trot'&&f.gc>=0&&Math.hypot(CH[f.gc].x-f.x,CH[f.gc].z-f.z)<2.6;
 const ty=f.st=='nap'||nearC?1.38:H(f.x,f.z),hop=f.st=='play'?Math.abs(Math.sin(t*6+f.ph))*1.3:0;f.y+=(ty-f.y)*Math.min(1,dt*10);
 o.g.position.set(f.x,f.y+hop,f.z);o.g.rotation.y=f.yaw;
 const bd=o.bd,hd=o.head,tl=o.tail;bd.rotation.set(0,0,0);bd.position.set(0,0,0);bd.scale.set(1,1,1);hd.position.set(0,1.75,1.15);hd.rotation.set(0,0,0);o.legs.forEach(l=>{l.visible=true;l.rotation.x=0});
 tl.rotation.set(.55,Math.sin(t*(f.st=='sit'||f.st=='play'?7:2.5)+f.ph)*.35,0);
 if(f.st=='trot'){o.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*14+(i==0||i==3?0:Math.PI))*.8);bd.position.y=Math.abs(Math.sin(t*14))*.1}
 else if(f.st=='sit'){bd.rotation.x=-.5;bd.position.y=-.15;o.legs[2].rotation.x=-1.3;o.legs[3].rotation.x=-1.3;hd.rotation.x=.45;hd.rotation.y=Math.sin(t*.8+f.ph)*.35}
 else if(f.st=='nap'){o.legs.forEach(l=>l.visible=false);bd.position.y=-.42;bd.scale.set(1,.78+Math.sin(t*1.8+f.ph)*.03,1);hd.position.set(.55,1.38,.55);hd.rotation.set(.35,-1.25,0);tl.rotation.set(.1,1.25,0)}
 })}
/* ---- المنطق: الجلوس، التصادم، التفاعل، إعادة المباراة ---- */
const SITA=-1.42;
function sitPose(f){const q=f.r;if(!q)return;if(q.lL)q.lL.rotation.x=SITA;if(q.lR)q.lR.rotation.x=SITA;if(q.aL)q.aL.rotation.x=-.55;if(q.aR)q.aR.rotation.x=-.55;if(q.body){q.body.rotation.x=0;q.body.rotation.y=0}}
const shDist=(x,z,k)=>Math.hypot(x-CH[k].x,z-CH[k].z);
function shNearChair(rr){let b=-1,bd=rr;for(let k=0;k<4;k++){const d=shDist(P.x,P.z,k);if(d<bd&&!occ(k)){bd=d;b=k}}return b}
const shNearBoard=()=>Math.hypot(P.x,P.z+17)<8.5;
function shStand(){const c=CH[P.seat];P.seat=-1;if(c){const l=Math.hypot(c.x,c.z)||1;P.x=c.x+c.x/l*3.2;P.z=c.z+c.z/l*3.2}vx=vz=0;jmp=0}
function shAct(){if(!SHL||wDead)return;
 if(P.seat>=0){shStand();return}
 const k=shNearChair(4.5);if(k>=0){P.seat=k;vx=vz=jo=vy=0;toast('🪑 استرح… حرّك العصا أو اقفز للوقوف',2.2);return}
 if(shNearBoard()){if(SOLO)toast('🔁 اللوحة لإعادة المباريات مع صديق',2.5);else if(window.reqRematch)window.reqRematch()}}
function shLabel(){if(P.seat>=0)return'🧍 قم';if(shNearChair(4.5)>=0)return'🪑 اجلس';
 if(shNearBoard()){if(SOLO)return'';const R=window.RM||{};return R.them&&!R.me?'✔ قبول إعادة المباراة':R.me?'⏳ إلغاء الطلب':'🔁 إعادة المباراة'}return''}
ui.insertAdjacentHTML('beforeend','<div id="wint" style="display:none;position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 40px);left:50%;transform:translateX(-50%);pointer-events:auto;background:rgba(20,70,125,.9);border:2px solid #9fe6ff;border-radius:16px;padding:10px 20px;font:800 17px system-ui;touch-action:none;white-space:nowrap"></div>'+
 '<div id="wrm" style="display:none;position:absolute;top:calc(env(safe-area-inset-top,0px) + 50px);left:50%;transform:translateX(-50%);pointer-events:auto;background:rgba(160,90,10,.92);border:2px solid #ffd66b;border-radius:14px;padding:8px 16px;font:800 14px system-ui;text-align:center;max-width:78vw"></div>');
$w('wint').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();shAct()});
$w('wrm').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(window.reqRematch)window.reqRematch()});
addEventListener('keydown',e=>{if(SHL&&e.key.toLowerCase()=='e'&&!(document.activeElement&&document.activeElement.tagName=='INPUT'))shAct()});
const shCol=[{x:0,z:0,r:3.8},{x:-6.2,z:-17,r:2.4},{x:0,z:-17,r:2.4},{x:6.2,z:-17,r:2.4}];
function shPre(){if(!(P.seat>=0))return;
 const jx=(K.mx||0)+((KD.d||KD.arrowright?1:0)-(KD.a||KD.arrowleft?1:0)),jy=(K.my||0)+((KD.s||KD.arrowdown?1:0)-(KD.w||KD.arrowup?1:0));
 if(Math.hypot(jx,jy)>.5||jmp||KD[' ']||wAtk||K.punch)shStand();else{vx=vz=0}}
function shPost(){
 if(P.seat>=0){const c=CH[P.seat];if(c){P.x+=(c.x-P.x)*.25;P.z+=(c.z-P.z)*.25;P.yaw+=adiff(c.yaw-P.yaw)*.2;vx=vz=0;jo=0;vy=0;P.y=H(c.x,c.z);P.mv=0;
  const r=P.r;r.root.position.set(P.x,P.y,P.z);r.root.rotation.y=P.yaw;r.sh.position.x=P.x;r.sh.position.z=P.z;sitPose(P)}}
 else{for(let k=0;k<4;k++){const c=CH[k],d=Math.hypot(P.x-c.x,P.z-c.z)||.01;if(d<2.3){P.x=c.x+(P.x-c.x)/d*2.3;P.z=c.z+(P.z-c.z)/d*2.3}}
  for(const c of shCol){const d=Math.hypot(P.x-c.x,P.z-c.z)||.01;if(d<c.r){P.x=c.x+(P.x-c.x)/d*c.r;P.z=c.z+(P.z-c.z)/d*c.r}}}}
const upd0=upd;upd=function(){if(SHL)shPre();upd0();if(SHL)shPost()};
/* الأصدقاء الجالسون */
const rm0=remotes;remotes=function(dt,dtf){rm0(dt,dtf);if(!SHL)return;for(const k in peers){const p=peers[k];if(p.f&&p.st>=0&&CH[p.st]){sitPose(p.f);p.f.mv=0}}};
/* حركة المكان كل إطار */
const wg3=worldGame;worldGame=function(dt,spd){wg3(dt,spd);if(!SHL)return;shAnimT+=dt;
 FF.forEach((f,i)=>{const k=1+Math.sin(t*(9+i*3)+i)*.16;f.m.scale.set(f.r*(2-k),f.h*k,f.r*(2-k));f.m.rotation.y=t*(i+1)});FGL.scale.setScalar(22+Math.sin(t*7)*2);FLT.intensity=1.4+Math.sin(t*9)*.18;
 if(GQ!='low'&&Math.random()<dt*6)burst((Math.random()-.5)*2,3.5,(Math.random()-.5)*2,1,'#9fe6ff',4);
 foxStep(dt);
 const R=window.RM||{},lb=shLabel(),b=$w('wint'),key=lb+'|'+(R.me|0)+(R.them|0);if(key!==shLbl){shLbl=key;b.textContent=lb;b.style.display=lb?'block':'none';shBoardDraw()}
 const rm=$w('wrm'),link_ok=!!(room&&room.in);let txt='';
 if(R.them&&!R.me)txt='🔁 صديقك يريد إعادة المباراة — اضغط هنا للقبول';else if(R.me&&!R.them)txt='⏳ بانتظار قبول صديقك… (اضغط للإلغاء)';else if(!link_ok&&!SOLO)txt='⚠ صديقك غير متصل الآن';
 if(rm.dataset.v!==txt){rm.dataset.v=txt;rm.textContent=txt;rm.style.display=txt?'block':'none'}};
/* الدخول والخروج */
function enterShelter(ch,code,solo){
 SHL=1;SOLO=solo?1:0;DS=0;shCode=String(code||'');shLbl='\u0000';TOPIC='magi-world-todo-v1/sh-'+shCode;
 startChar(ch);P.seat=-1;if(!solo)netJoin();dsMode();WM=1;window.inWorld=1;over=0;net=null;clear();
 $w('sel').style.display='none';$w('msg').innerHTML='';['hud','pad'].forEach(i=>$w(i).style.display='none');ui.style.display='block';
 const host=!(room&&room.role);P.x=solo?0:host?-7:7;P.z=16;P.yaw=Math.PI;cy=0;pv=0;vx=vz=vy=jo=0;fp=1;toggleView();lt=performance.now();
 SHG.visible=true;shBoardDraw();toast(solo?'❄ عالم تودو — وضع التجربة (وحدك)':'❄ ملجأ الصقيع — اجلس واسترح، وتحدثا في الشات',4);
 {const d=document.createElement('div');d.style.cssText='color:#ffd66b;font-weight:800';d.textContent=solo?'❄ عالم تودو — وضع التجربة الفردية':'❄ ملجأ الصقيع — كود الغرفة: '+shCode;wclog.appendChild(d)}}
function shExit(full){if(!SHL)return;const so=SOLO;SOLO=0;
 netLeave();SHL=0;TOPIC='magi-world-todo-v1/room1';SHG.visible=false;WM=0;window.inWorld=0;ui.style.display='none';
 ['hud','pad'].forEach(i=>$w(i).style.display='');K.mx=K.my=0;$w('wint').style.display='none';$w('wrm').style.display='none';
 BO.G.visible=LAIR.visible=!DS;
 if(so){clear();$w('sel').style.display='flex';$w('msg').innerHTML=''}else if(full){netEnd();clear();$w('sel').style.display='flex';$w('msg').innerHTML=''}}
const lv0=leave;leave=function(){if(SHL)shExit(1);else lv0()};
window.shEnter=enterShelter;window.shExit=shExit;window.shToast=toast;

})();

/* ===== اختيار الخصم في القتال ضد الكمبيوتر ===== */
let OPP=null,NOPP=0;
{const startO=start;start=function(ch,o2){return startO(ch,o2||(OPP&&!NOPP?OPP:undefined))};
 const pvpO=startPvp;startPvp=function(){NOPP=1;try{return pvpO.apply(this,arguments)}finally{NOPP=0}};
 [['oA',null],['oB','BODY'],['oT','TODO'],['oQ','Aquila'],['oM','Amin']].forEach(([id,v])=>{document.getElementById(id).onclick=()=>{OPP=v;[['oA',null],['oB','BODY'],['oT','TODO'],['oQ','Aquila'],['oM','Amin']].forEach(([i2,v2])=>document.getElementById(i2).classList.toggle('on',v2===v))}})
 /* بوت أمين: يبدّل المود أحياناً فقط */
 {const ai0=ai;ai=function(){const i=ai0();if(s.ch=='Amin')i.d=rnd()<.003?1:0;return i}}}

