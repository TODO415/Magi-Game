/* ===== Blood Moon domain (water form) ===== */
const BM={moon:null,glow:null,a:0};
{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(100,96,10,128,128,128);gr.addColorStop(0,'#ff4a52');gr.addColorStop(.6,'#d0121e');gr.addColorStop(1,'#7a0710');x.fillStyle=gr;x.fillRect(0,0,256,256);
 for(let i=0;i<26;i++){x.fillStyle='rgba(70,0,8,'+(.15+Math.random()*.25)+')';x.beginPath();x.arc(Math.random()*256,Math.random()*256,6+Math.random()*22,0,6.283);x.fill()}
 const mm=new T.Mesh(new T.SphereGeometry(24,32,24),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),fog:false,transparent:true,opacity:0}));mm.position.set(34,62,-190);
 const gl=glowS('#ff1a2c',0,170,170);gl.material.fog=false;gl.position.set(34,62,-192);mm.visible=gl.visible=false;cam.add(mm,gl);scene.add(cam);BM.moon=mm;BM.glow=gl}
{const renderM=render;render=function(){renderM();
 [[g,'hg'],[s,'hsb']].forEach(([f,id])=>{const u=document.getElementById(id);if(!u||!f)return;const bx=f.ch=='TODO'&&f.bx>0?Math.min(f.bx,f.hp):0;if(bx>0){const p=bx/Math.max(1,f.hp)*100;u.style.background=id=='hg'?'linear-gradient(90deg,#3ddc5a '+(100-p)+'%,#e0102a '+(100-p)+'%)':'linear-gradient(90deg,#e0102a '+p+'%,#3ddc5a '+p+'%)';u._r=1}else if(u._r){u.style.background='';u._r=0}});
 [g,s].forEach(f=>{if(!f||f.ch!='TODO'||f.clone||!f.r||!f.r.wv)return;const bl=f.bl||0,q=f.r;if(bl<=0&&!q.btint)return;q.btint=bl>0;const tint=m=>{if(!m.material)return;const c0=m.userData.c0||(m.userData.c0=m.material.color.clone()),lum=(c0.r+c0.g+c0.b)/3;BT.copy(BA).lerp(BB,lum);m.material.color.copy(c0).lerp(BT,bl)};q.wv.forEach(w=>w.traverse(tint));q.bub.forEach(tint)});
{const P0=me?s:g,bz=$('bz'),hd=!!(P0&&(P0.ch=='BODY'||(P0.ch=='TODO'&&!P0.water)));if(hd){bz.style.display='none';bz.dataset.hid=1}else if(bz.dataset.hid){bz.style.display='';delete bz.dataset.hid}}BM.a+=(((wt>0||bloodAny())?1:0)-BM.a)*.05;BMN();const v=BM.a>.01;BM.moon.visible=BM.glow.visible=v;if(v){BM.moon.material.opacity=BM.a;BM.glow.material.opacity=.7*BM.a*(.85+.15*Math.sin(fr*.05))}}}
/* Abdelah's sword rings keep winding around the blade */
{const p3=pose;pose=function(a){p3(a);const q=a.r;if(!q||!q.srings)return;q.srings.forEach(R=>{const t=fr*.06+R.ph;R.gp.position.y=-2.7+Math.sin(t)*1.9;R.gp.rotation.y=fr*.12*R.dir;R.gp.rotation.x=Math.sin(t*.7)*.4;R.gp.rotation.z=Math.cos(t*.8)*.4;const w=.8+.5*Math.sin(t+1.2);R.gp.scale.set(w,1,w)})}}
/* ---------- painted textures for the transformed 4th strike (volcanic colours) ---------- */
const SWART=(()=>{let sd=7;const R=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(sd-1)/2147483646*(b-a)};
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 const poly=(x,pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
 const spike=(x,x0,y0,x1,y1,w,col)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;poly(x,[[x0,y0],[x0+dx*.3+nx,y0+dy*.3+ny],[x1,y1],[x0+dx*.3-nx,y0+dy*.3-ny]],col)};
 /* 1) the giant flame blade: hilt at the bottom, a torn plume of fire rising along it, crossed spikes at the guard */
 function blade(seed){sd=seed;const[c,x]=cv(512,1024),hy=900,cx=256;
  const gl=x.createRadialGradient(cx,hy-40,10,cx,hy-40,240);gl.addColorStop(0,'rgba(255,190,70,.8)');gl.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=gl;x.fillRect(0,0,512,1024);
  const plume=(wid,top,col,jag)=>{const L=[],Rr=[],N=26;for(let i=0;i<=N;i++){const u=i/N,y=hy-(hy-top)*u,w=wid*Math.pow(Math.sin(Math.PI*Math.min(.97,u*.82+.04)),.8);
     const tl=i%2?R(1,1+jag):R(.55,.85),tr=i%2?R(.55,.85):R(1,1+jag);L.push([cx-w*tl,y-(tl>1?R(20,80):0)]);Rr.push([cx+w*tr,y-(tr>1?R(20,80):0)])}poly(x,L.concat([[cx+R(-30,30),top-40]],Rr.reverse()),col)};
  plume(165,70,'#a50f04',.55);plume(128,90,'#e8300a',.45);plume(92,115,'#ff7a12',.4);plume(52,150,'#ffc23a',.35);
  x.globalCompositeOperation='destination-out';for(let i=0;i<34;i++){const y=R(90,hy-190),s=R(-1,1),px=cx+s*R(55,150);spike(x,px,y+R(20,60),px+s*R(10,45),y-R(20,70),R(5,15),'#000')}
  x.globalCompositeOperation='source-over';
  for(let i=0;i<70;i++){const s=R()<.5?-1:1,y=R(60,hy-80),px=cx+s*R(100,235);spike(x,px,y,px+s*R(4,24),y-R(14,50),R(2,7),['#b51405','#ff5a10','#3a0d06','#ff9a20'][i%4])}
  x.strokeStyle='rgba(255,176,80,.7)';x.lineWidth=3;for(let i=0;i<9;i++){const s=i%2?1:-1,y=R(350,760);x.beginPath();x.moveTo(cx+s*30,y+90);x.quadraticCurveTo(cx+s*R(120,200),y,cx+s*R(190,250),y-R(90,220));x.stroke()}
  /* crossed spikes */
  [-1,1].forEach(s=>{spike(x,cx-s*20,hy+14,cx+s*232,hy-205,20,'#8e0d04');spike(x,cx,hy-4,cx+s*205,hy-182,10,'#ff5a10');spike(x,cx,hy,cx-s*120,hy+100,12,'#b51405')});
  spike(x,cx,hy+40,cx,70,22,'#ffd257');spike(x,cx,hy+20,cx,150,9,'#fffbe8');
  const co=x.createRadialGradient(cx,hy,2,cx,hy,80);co.addColorStop(0,'rgba(255,255,240,1)');co.addColorStop(.4,'rgba(255,215,90,.85)');co.addColorStop(1,'rgba(255,100,0,0)');x.fillStyle=co;x.fillRect(cx-90,hy-90,180,180);
  return c}
 /* 2) side view of the flying cut: long streak ending in a curved cleaver head, torn black rock around it */
 function wave(seed){sd=seed;const[c,x]=cv(1024,512);
  for(let i=0;i<26;i++){const y=R(60,450),x0=R(20,520);spike(x,x0+R(220,460),y,x0,y+R(-30,30),R(2,5),i%3?'rgba(200,20,4,.85)':'#120605')}
  for(let i=0;i<40;i++){const u=R(.15,1),px=120+u*720,py=256+R(-1,1)*(40+u*170);spike(x,px+R(30,110),py+R(-20,20),px-R(20,70),py+R(-35,35),R(8,24),i%4?'#140706':'#3d0b05')}
  const head=(k,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(20,256);x.quadraticCurveTo(520,256-50*k,760,256-105*k);x.quadraticCurveTo(815,256-200*k,720,256-236*k);
    x.quadraticCurveTo(905,256-225*k,968,256-60*k);x.quadraticCurveTo(1015,256+90*k,905,256+232*k);x.quadraticCurveTo(900,256+120*k,770,256+86*k);x.quadraticCurveTo(520,256+40*k,20,256);x.fill()};
  x.shadowColor='#ff3a08';x.shadowBlur=38;head(1,'#a80c02');x.shadowBlur=0;head(.8,'#f02f08');head(.52,'#ff7a12');
  x.lineCap='round';[['#ff9a20',30],['#ffe08a',15],['#fffdf0',6]].forEach(([col,w])=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(150,256);x.quadraticCurveTo(620,266,880,330);x.quadraticCurveTo(975,285,930,150);x.quadraticCurveTo(880,70,780,45);x.stroke()});
  for(let i=0;i<22;i++){const px=R(300,900),py=256+R(-130,130);spike(x,px,py,px-R(30,80),py+R(-12,12),R(5,11),['#ff5a10','#ffc23a','#8e0d04'][i%3])}
  return c}
 /* 3) the same cut seen head-on: a big torn crescent */
 function crescent(seed){sd=seed;const[c,x]=cv(512,512);
  const arc=(r,th,col,jag)=>{const O=[],I=[],N=34;for(let i=0;i<=N;i++){const u=i/N,an=Math.PI*(1.08+.84*u),w=Math.sin(Math.PI*u),j=i%2?R(0,jag):0;O.push([256+Math.cos(an)*(r+j*w),330+Math.sin(an)*(r+j*w)]);I.push([256+Math.cos(an)*(r-th*w),330+Math.sin(an)*(r-th*w)])}poly(x,O.concat(I.reverse()),col)};
  for(let i=0;i<30;i++){const an=Math.PI*R(1.08,1.92),r=R(200,235);spike(x,256+Math.cos(an)*(r-40),330+Math.sin(an)*(r-40),256+Math.cos(an)*(r+R(10,70)),330+Math.sin(an)*(r+R(10,70)),R(6,15),i%3?'#140706':'#b51405')}
  x.shadowColor='#ff3a08';x.shadowBlur=34;arc(218,128,'#a80c02',38);x.shadowBlur=0;arc(212,98,'#f02f08',24);arc(205,66,'#ff7a12',14);arc(198,38,'#ffd257',6);arc(194,14,'#fffdf0',0);
  return c}
 /* 4) white-hot impact star */
 function star(){sd=99;const[c,x]=cv(512,512);
  for(let i=0;i<44;i++){const an=i*.1428+R(-.05,.05),r=R(110,250);spike(x,256,256,256+Math.cos(an)*r,256+Math.sin(an)*r,R(6,18),['#140706','#c01002','#ff6a10'][i%3])}
  for(let i=0;i<20;i++){const an=i*.314+R(-.08,.08),r=i%2?R(60,95):R(130,180);spike(x,256,256,256+Math.cos(an)*r,256+Math.sin(an)*r,R(7,13),'#fffdf0')}
  const g=x.createRadialGradient(256,256,4,256,256,62);g.addColorStop(0,'#fff');g.addColorStop(.6,'rgba(255,245,200,.95)');g.addColorStop(1,'rgba(255,170,40,0)');x.fillStyle=g;x.fillRect(180,180,152,152);
  return c}
 return{blade,wave,crescent,star}})();

/* ---------- Abdelah basic attack: 4-hit swordsman combo (kesa / rising cut / spin / leaping cleave) ---------- */
const SWC=[{d:18,h:7,dm:7,r:5.6,lg:.34},{d:18,h:7,dm:8,r:5.6,lg:.34},{d:26,h:12,dm:10,r:6,lg:.28},{d:36,h:18,dm:16,r:6.6,lg:.45},{d:56,h:30,dm:16,r:10,lg:.3}];
/* index 4 = the transformed (beast) version of the 4th strike */
function swI(a){return a.sc==3&&a.swB?4:a.sc||0}
/* input: combo counter, press buffering, forward step */
{const u0=upd;upd=function(a,b,i){
 if(a.ch!='BODY'||cs)return u0(a,b,i);
 const free=!a.fly&&!a.frz&&a.stun<=0;
 if(!free)a.sq=0;
 if(a.sq&&!a.act&&free)i=Object.assign({},i,{punch:1});
 const was=a.act,t0=a.t;u0(a,b,i);
 if(a.act=='punch'){
  if(was!='punch'){a.sc=fr-(a.slast===undefined?-999:a.slast)<45?((a.sc||0)+1)%4:0;a.sq=0;a.swB=a.beast?1:0}
  else if(i.punch&&a.t>=3)a.sq=1;
  a.slast=fr;
  const S=SWC[swI(a)];
  if(swI(a)==4&&a.t<S.h&&a.t!=t0&&free){const an=rnd()*6.28,r=1+rnd()*4;pt(a.x+Math.sin(an)*r,.3,a.z+Math.cos(an)*r,2,rnd()<.6?'#ff4a10':'#ffd23c',.06,.7,24,1.3);if(a.t%8==2){ring(a.x,.3,a.z,'#ff5a14');shake=Math.max(shake,.25)}}
  if(was=='punch'&&a.t!=t0&&a.t>2&&a.t<=S.h&&free&&b&&!b.fly){const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1;
   a.yaw=Math.atan2(dx,dz);if(d>3.4&&d<11){const m=Math.min(S.lg,d-3.4);a.x+=dx/d*m;a.z+=dz/d*m;bnd(a);if(a.t%3==0)dust(a.x,a.z,2)}}
 }
 swvStep(a,b)}}
/* damage and impact */
/* the flying volcanic cut */
function swvStep(a,b){const v=a.swv;if(!v)return;const sp=1.7*(ice&&a.ch!='TODO'?.125:1),fX=Math.sin(v.yaw),fZ=Math.cos(v.yaw);
 if(v.star&&++v.star.t>16)v.star=null;
 if(v.done){if(!v.star)a.swv=null;return}
 v.x+=fX*sp;v.z+=fZ*sp;v.d+=sp;v.t++;
 if(v.t%2==0){const s=rnd()<.5?-1:1,x=v.x+fZ*s*rnd()*2,z=v.z-fX*s*rnd()*2;pt(x,.3,z,3,rnd()<.6?'#ff4a10':'#ffd23c',.2,.8,26,1.4);pt(x,.3,z,1,'#2a1410',.3,.7,30,1.3)}
 if(v.t%7==0){ring(v.x,.3,v.z,'#ff5a14');dust(v.x,v.z,4)}
 if(b&&!v.hit){const dx=b.x-v.x,dz=b.z-v.z,al=dx*fX+dz*fZ;
  if(al<sp&&al>-4&&Math.abs(dx*fZ-dz*fX)<4&&Math.abs(b.y-v.y)<6){v.hit=1;mult=1.5;const hp=hurt(b,14);mult=1;
   v.star={x:b.x,y:b.y+3,z:b.z,t:0};ring(b.x,b.y+2.5,b.z,'#ffd23c');pt(b.x,b.y+2.5,b.z,22,'#ff6a1a',1.1,.7,28,1.5);debris(b.x,b.z,10);shake=Math.max(shake,.9);flash=Math.max(flash,3);
   if(hp){hs=Math.max(hs,10);launch(b,fX,fZ,.8,.55);b.ball=40}}}
 if(v.d>44||Math.hypot(v.x,v.z)>AR+3){v.done=1;pt(v.x,2,v.z,14,'#ff6a1a',.9,.7,26,1.4)}}
function swHit(a,b){const i=swI(a),c=a.sc||0,S=SWC[i],fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01;
 if(c==3){const gx=a.x+fX*4.2,gz=a.z+fZ*4.2;shake=Math.max(shake,.8);ring(gx,.3,gz,'#ff5a14');ring(gx,.8,gz,'#ffd23c');debris(gx,gz,9);if(!ice)crater(gx,gz);
  for(let k=0;k<9;k++){const u=2.5+k*.9;pt(a.x+fX*u,.3,a.z+fZ*u,3,k%2?'#ff4a10':'#ffd23c',.12,.5+k*.07,24,1.4)}
  a.swf={x:a.x,z:a.z,yaw:a.yaw,t:40}}
 if(i==4){a.swv={x:a.x+fX*5,z:a.z+fZ*5,y:a.y,yaw:a.yaw,d:0,t:0,hit:0};shake=1.2;flash=Math.max(flash,4);bigFx(a.x+fX*6,a.z+fZ*6);[1,3].forEach(y=>ring(a.x+fX*5,y,a.z+fZ*5,'#ff7a1a'))}
 if(!(d<S.r&&!b.fly&&Math.abs(a.y-b.y)<3.5))return;
 fpP=1;const hp=hurt(b,S.dm);fpP=0;
 if(a.swv&&i==4){a.swv.hit=1;a.swv.star={x:b.x,y:b.y+3,z:b.z,t:0}}
 ring(b.x,b.y+2.8,b.z,c==3?'#ffd23c':'#ff9a4a');
 if(!hp)return;
 pt(b.x,b.y+2.8,b.z,c==3?16:8,'#ffd23c',.9,.5,20,1.1);
 if(c==3){hs=Math.max(hs,9);flash=Math.max(flash,2);launch(b,dx,dz,.5,.42)}
 else{if(c==2)hs=Math.max(hs,6);b.stun=c==2?18:15;b.vx=dx/d*.1;b.vz=dz/d*.1}}
{const f0=fire0;fire0=function(a,b,n){
 if(a.ch=='BODY'&&n=='punch'&&!(FP.on&&FP.ring==1&&FP.rt>8&&a!==FP.own&&b===FP.own&&Math.hypot(a.x-FP.x,a.z-FP.z)<FR_R+3.2))return swHit(a,b);
 return f0(a,b,n)}}
/* animation: blade follows real swing arcs, with a lava trail built from the same curve */
{const V=(x,y,z)=>new T.Vector3(x,y,z).normalize(),Q=()=>new T.Quaternion(),DN3=new T.Vector3(0,-1,0),ease=x=>x*x*(3-2*x);
 /* A = arm directions, S = blade directions (x>0 = his sword side): start, impact, end */
 const K=[
  {A:[V(.7,.35,-.35),V(.15,-.2,1),V(-.55,-.7,.45)],S:[V(.5,.85,-.45),V(.05,.05,1),V(-.95,-.45,.05)],ln:[-.12,.2,.26],tw:[.55,0,-.6],lg:[-.35,.45]},
  {A:[V(-.55,-.65,.45),V(.2,-.15,1),V(.85,.4,.05)],S:[V(-.95,-.45,-.1),V(-.05,0,1),V(.7,.75,-.3)],ln:[.25,.12,-.14],tw:[-.6,0,.55],lg:[.3,-.3]},
  {A:[V(1,-.1,-.25),V(1,-.1,.15),V(1,-.15,.25)],S:[V(.9,.05,-.45),V(1,0,.15),V(.9,-.05,.45)],ln:[.08,.16,.12],tw:[0,0,0],lg:[-.55,.55]},
  {A:[V(.15,.8,-.55),V(0,.45,.9),V(0,-.65,.75)],S:[V(.1,.25,-1),V(0,.85,.55),V(0,-.08,1)],ln:[-.34,.08,.24],tw:[.15,0,0],lg:[-.9,.65]}];
 K[4]={A:[V(.15,.9,-.4),K[3].A[1],K[3].A[2]],S:[V(.1,.8,-.6),V(0,.8,.6),K[3].S[2]],ln:K[3].ln,tw:K[3].tw,lg:K[3].lg};
 const sl=(a,b,t)=>{const q=Q().setFromUnitVectors(a,b);return a.clone().applyQuaternion(Q().slerp(q,t))};
 const path=(P,u)=>u<.5?sl(P[0],P[1],u*2):sl(P[1],P[2],u*2-1);
 /* everything about the swing as a pure function of the attack frame */
 function frame(i,t,sg){const k=K[i],S=SWC[i],c=Math.min(i,3),h=S.h,s0=c==3?h-4:h-3,s1=c==2?h+7:c==3?h+1:h+3;
  const u=clamp((t-s0)/(s1-s0),0,1),mir=v=>(v.x*=sg,v),A=mir(path(k.A,u)),B=mir(path(k.S,u));
  const n=mir(k.S[0].clone().cross(k.S[1]).add(k.S[1].clone().cross(k.S[2])));if(n.lengthSq()<.01)n.set(0,1,0);n.normalize();
  const tri=P=>u<.5?P[0]+(P[1]-P[0])*u*2:P[1]+(P[2]-P[1])*(u*2-1);
  let spin=0,hop=0;
  if(c==2){const w=clamp(t/s0,0,1);spin=t<s0?sg*.55*Math.sin(w*Math.PI/2):sg*.55-sg*(Math.PI*2+.55)*ease(u)}
  if(c==3)hop=t<h?Math.sin(clamp((t-2)/(h-2),0,1)*Math.PI)*2.6:0;
  const inW=clamp(t/Math.max(3,s0*.75),0,1),out=clamp((t-s1-(S.d-s1)*.35)/((S.d-s1)*.65),0,1),w=ease(inW)*(1-ease(out));
  return{A,B,n,w,spin:spin+sg*tri(k.tw)*(1-ease(out)),lean:tri(k.ln)*w,legL:k.lg[0]*w,legR:k.lg[1]*w,hop,s0,s1}}
 const basis=(dir,n)=>{const y=dir.clone().negate(),z=n.clone().addScaledVector(y,-n.dot(y)).normalize(),x=y.clone().cross(z);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
 const NS=22,mkTrail=(par,col)=>{const g2=new T.BufferGeometry(),pos=new Float32Array(NS*3*3),cl=new Float32Array(NS*3*3),ix=[];
  for(let i=0;i<NS-1;i++)for(let r=0;r<2;r++){const a=i*3+r,b=a+3;ix.push(a,b,a+1,a+1,b,b+1)}
  g2.setAttribute('position',new T.BufferAttribute(pos,3));g2.setAttribute('color',new T.BufferAttribute(cl,3));g2.setIndex(ix);
  const m=new T.Mesh(g2,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));m.frustumCulled=false;m.visible=false;par.add(m);return m};
 const C=[new T.Color('#8a0600'),new T.Color('#ff5a10'),new T.Color('#ffe9a0')],CB=[new T.Color('#c01000'),new T.Color('#ff8a1a'),new T.Color('#ffffff')];
 const fissure=()=>{const g3=new T.Group();g3.visible=false;const add=(x,z,w,l,ry,col)=>{const m=new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({color:col,transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false,side:2}));m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,ry,0);m.position.set(x,0,z);g3.add(m)};
  let x=0,z=2;for(let k=0;k<6;k++){const nx=(k%2?.45:-.45)*(k<5?1:0),nz=z+1.4,l=Math.hypot(nx-x,1.4),ry=Math.atan2(nx-x,1.4),w=1.1-k*.14;add((x+nx)/2,(z+nz)/2,w,l+.2,ry,'#ff4a10');add((x+nx)/2,(z+nz)/2,w*.35,l+.2,ry,'#ffe08a');x=nx;z=nz}
  scene.add(g3);return g3};
 /* painted planes (textures are drawn once) */
 let ART=null;const POOL=[];
 const art=()=>{if(ART)return ART;const tx=c=>new T.CanvasTexture(c);return ART={blade:[11,23,41].map(n=>tx(SWART.blade(n))),wave:tx(SWART.wave(5)),cres:tx(SWART.crescent(3)),star:tx(SWART.star())}};
 const plane=(par,map,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:2,fog:false}));par.add(m);return m};
 const mkBlade=sword=>{const g5=new T.Group();g5.visible=false;sword.add(g5);g5.userData.m=[0,Math.PI/2].map(ry=>{const h=new T.Group();h.rotation.y=ry;g5.add(h);const m=plane(h,art().blade[0],8,15);m.rotation.z=Math.PI;m.position.y=-5.7;return m});return g5};
 const mkWave=()=>{const A=art(),w=new T.Group();w.visible=false;scene.add(w);
  const side=plane(w,A.wave,20,10);side.rotation.y=-Math.PI/2;side.position.set(0,4,-7);
  const flat=plane(w,A.wave,20,7);flat.rotation.order='YXZ';flat.rotation.set(-Math.PI/2,-Math.PI/2,0);flat.position.set(0,1.4,-7);
  const c1=plane(w,A.cres,13,13);c1.position.set(0,3.2,2.6);c1.rotation.z=-.6;
  const c2=plane(w,A.cres,10,10);c2.position.set(0,3,.6);c2.rotation.z=-.6;
  const st=plane(scene,A.star,1,1);st.visible=false;st.material.depthTest=false;return{w,side,flat,c1,c2,st}};
 const worldFx=a=>{const n=a===g?0:1;let P=POOL[n];
  if(P&&P.own!==a){P.f.visible=false;if(P.v){P.v.w.visible=P.v.st.visible=false}P.own=a}
  if(a.ch!='BODY')return;if(!P)P=POOL[n]={own:a,f:fissure(),v:null};
  const F=a.swf;if(F&&F.t>0){F.t--;P.f.visible=true;P.f.position.set(F.x,.14,F.z);P.f.rotation.y=F.yaw;P.f.children.forEach(m=>m.material.opacity=Math.min(1,F.t/22))}else P.f.visible=false;
  const v=a.swv;if(v&&!P.v)P.v=mkWave();const W=P.v;if(!W)return;
  W.w.visible=!!v&&!v.done;W.st.visible=!!(v&&v.star);
  if(W.w.visible){const fo=clamp((44-v.d)/10,0,1),gr=clamp(.55+v.t*.12,0,1),fl3=1+.07*Math.sin(fr*1.3);W.w.position.set(v.x,v.y,v.z);W.w.rotation.y=v.yaw;W.w.scale.set(gr*fl3,gr*fl3,gr);[W.side,W.flat,W.c1,W.c2].forEach((m,k)=>m.material.opacity=fo*(k==3?.7:1))}
  if(W.st.visible){const k=v.star.t/16;W.st.position.set(v.star.x,v.star.y,v.star.z);W.st.scale.setScalar(4+13*Math.sqrt(k));W.st.material.opacity=1-k*k;W.st.lookAt(cam.position);W.st.rotateZ(v.star.t*.05)}};
 const p0=pose;pose=function(a){p0(a);const q=a.r;if(!q)return;worldFx(a);if(a.ch!='BODY'||!q.sword)return;
  if(!q.swt)q.swt=mkTrail(q.root);
  const on=a.act=='punch'&&!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn;
  if(!on){q.swt.visible=false;if(q.swg)q.swg.visible=false;
   if(q.swOn){q.swOn=0;q.sword.rotation.set(-1.9,0,0);q.aR.rotation.set(-.4,0,0);q.body.rotation.y=0}return}
  q.swOn=1;
  const i4=swI(a),c=a.sc||0,sh=q.aR.position,sg=sh.x<0?-1:1,f=frame(i4,a.t,sg);
  /* transformed: the blade erupts into a giant torn flame */
  if(i4==4){if(!q.swg)q.swg=mkBlade(q.sword);const S=SWC[4],gk=ease(clamp((a.t-3)/(S.h-12),0,1)),out=clamp((a.t-S.h-8)/14,0,1),k=gk*(1-out*.5),pl=1+.06*Math.sin(fr*.9);
   q.swg.visible=k>.02;q.swg.scale.set(k*pl,k,k*pl);const map=art().blade[(fr/4|0)%3];q.swg.userData.m.forEach(m=>{m.material.map=map;m.material.opacity=1-out})}
  else if(q.swg)q.swg.visible=false;
  const ra=Q().setFromEuler(new T.Euler(-.4,0,0)),rs=Q().setFromEuler(new T.Euler(-2.3,0,0));
  const qa=ra.slerp(Q().setFromUnitVectors(DN3,f.A),f.w),qs=rs.slerp(basis(f.B,f.n),f.w);
  q.aR.quaternion.copy(qa);q.sword.quaternion.copy(qa.clone().invert().multiply(qs));
  q.body.rotation.set(f.lean,f.spin,0);q.body.position.y=f.hop;
  q.lL.rotation.x=f.legL;q.lR.rotation.x=f.legR;
  /* left hand: joins the hilt for the cleave, otherwise swings back for balance */
  q.aL.rotation.x=c==3?q.aR.rotation.x*.9:(c==2?-.2:.35)*f.w;
  /* trail: resample the last few frames of this same swing */
  const tr=q.swt,head=Math.min(a.t,f.s1),tail=Math.max(f.s0,a.t-(c==2?5:4));
  if(head-tail<=.05){tr.visible=false;return}
  tr.visible=true;const P=tr.geometry.attributes.position,CL=tr.geometry.attributes.color,cols=a.beast?CB:C,by=q.body.position.y;
  for(let i=0;i<NS;i++){const u=i/(NS-1),g4=frame(i4,tail+(head-tail)*u,sg),e=Q().setFromEuler(new T.Euler(g4.lean,g4.spin,0));
   const hand=new T.Vector3(sh.x,sh.y,sh.z).addScaledVector(g4.A,1.8),fade=u*u*(a.t>f.s1?clamp(1-(a.t-f.s1)/4,0,1):1);
   [[1.6,0,.25],[4,1,.8],[i4==4?12:a.beast?6.6:5.7,2,1]].forEach(([len,ci,k],r)=>{const v=hand.clone().addScaledVector(g4.B,len).applyQuaternion(e);v.y+=by+(g4.hop-f.hop);
    const n=i*3+r;P.setXYZ(n,v.x,v.y,v.z);CL.setXYZ(n,cols[ci].r*fade*k,cols[ci].g*fade*k,cols[ci].b*fade*k)})}
  P.needsUpdate=CL.needsUpdate=true}}

/* ---------- Volc Rush merged with the sword: charge with a forward thrust, carry the opponent on the blade, blast him away ---------- */
const SRUSH={d:48,h:34,go:10,sp:1.0,reach:7};
/* painted lava lance around the blade (tip on the right) */
function vrArt(){const c=document.createElement('canvas');c.width=1024;c.height=384;const x=c.getContext('2d');let sd=31;const R=(a,b)=>{sd=(sd*16807)%2147483647;return a+(sd-1)/2147483646*(b-a)};
 const poly=(p,col)=>{x.fillStyle=col;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fill()};
 for(let i=0;i<34;i++){const y=192+R(-1,1)*R(30,165),x1=R(380,860),l=R(180,520);poly([[x1,y-R(2,6)],[x1+R(30,70),y],[x1,y+R(2,6)],[x1-l,y]],['#b51405','#ff5a10','#1a0806','#ffc23a'][i%4])}
 const lance=(h,back,col)=>poly([[1018,192],[800,192-h],[760,192-h*.45],[560,192-h*.8],[590,192-h*.3],[back,192],[590,192+h*.3],[560,192+h*.8],[760,192+h*.45],[800,192+h]],col);
 x.shadowColor='#ff3a08';x.shadowBlur=30;lance(122,40,'#a80c02');x.shadowBlur=0;lance(88,130,'#f02f08');lance(56,230,'#ff7a12');lance(28,320,'#ffd257');lance(10,380,'#fffdf0');
 x.lineCap='round';[['#ff5a10',16],['#fff0c0',6]].forEach(([col,w])=>{x.strokeStyle=col;x.lineWidth=w;[[880,170],[760,140]].forEach(([px,r])=>{x.beginPath();x.moveTo(px-70,192-r);x.quadraticCurveTo(px+60,192,px-70,192+r);x.stroke()})});
 return c}
/* gameplay (runs inside the deterministic update) */
{const u0=upd;upd=function(a,b,i){
 if(a.ch!='BODY'||cs)return u0(a,b,i);
 const was=a.act,t0=a.t;u0(a,b,i);
 if(a.act!='y')return;
 if(was!='y'){a.yc=0;a.yg=0;return}
 if(a.t==t0||a.fly||a.frz>0||a.stun>0||!b)return;
 if(a.t<SRUSH.go){a.yaw=Math.atan2(b.x-a.x,b.z-a.z);const an=rnd()*6.28;pt(a.x+Math.sin(an)*3,.3,a.z+Math.cos(an)*3,2,rnd()<.6?'#ff4a10':'#ffd23c',.08,.6,18,1.2);return}
 if(a.t==SRUSH.go){a.yaw=Math.atan2(b.x-a.x,b.z-a.z);shake=Math.max(shake,.5);ring(a.x,.4,a.z,'#ffd23c');ring(a.x,2.5,a.z,'#ff5a14');dust(a.x,a.z,8)}
 if(a.t>=SRUSH.h||a.yg)return;
 const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),near=()=>{const dx=b.x-a.x,dz=b.z-a.z,al=dx*fX+dz*fZ;return al>-1&&al<SRUSH.reach&&Math.abs(dx*fZ-dz*fX)<3.2&&Math.abs(a.y-b.y)<3.5&&!b.fly};
 const caught=()=>{if(a.yc||a.yg||!near())return;const g0=b.gdOn;mult=a.beast?1.5:1;const hp=hurt(b,6);mult=1;
  if(hp){a.yc=1;hs=Math.max(hs,7);shake=Math.max(shake,.6);flash=Math.max(flash,2);ring(b.x,b.y+2.8,b.z,'#ffd23c');pt(b.x,b.y+2.8,b.z,16,'#ffd23c',1,.6,22,1.2)}
  else if(g0){a.yg=1;b.vx=fX*.55;b.vz=fZ*.55;b.x+=fX*1.5;b.z+=fZ*1.5;bnd(b);hs=Math.max(hs,6)}};
 caught();
 if(a.yg)return;
 a.x+=fX*SRUSH.sp;a.z+=fZ*SRUSH.sp;bnd(a);
 caught();
 if(a.yc){
  if(b.fly||b.hp<=0){a.yc=0;return}
  const k=5.6*Math.max(1,a.sz);b.x=a.x+fX*k;b.z=a.z+fZ*k;bnd(b);b.vx=b.vz=0;b.act='';b.t=0;b.stun=Math.max(b.stun,4);b.gdOn=0;
  pt(b.x,b.y+2.5,b.z,3,rnd()<.5?'#ff5a14':'#ffd23c',.5,.3,16,1.1);pt(b.x,.3,b.z,3,'#3a2420',.3,.5,26,1.3);
  /* slammed into the arena edge: blast right away */
  if(Math.hypot(b.x,b.z)>(vt>0?VLIM:AR)-1.2)a.t=SRUSH.h-1}
 pt(a.x-fX*1.5,.3,a.z-fZ*1.5,3,rnd()<.6?'#ff4a10':'#ffd23c',.15,.6,22,1.4);if(a.t%4==0){dust(a.x,a.z,3);ring(a.x,.3,a.z,'#ff5a14')}}}
/* the final push at the end of the charge */
{const f0=fire0;fire0=function(a,b,n){
 if(a.ch!='BODY'||n!='y')return f0(a,b,n);
 const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),dx=b.x-a.x,dz=b.z-a.z,al=dx*fX+dz*fZ;
 shake=Math.max(shake,.5);ring(a.x+fX*6,2.6,a.z+fZ*6,'#ff7a1a');pt(a.x+fX*6,2.6,a.z+fZ*6,10,'#ff6a1a',.9,.5,22,1.3);
 if(a.yg||b.fly)return;
 if(!a.yc&&!(al>-1&&al<SRUSH.reach+1&&Math.abs(dx*fZ-dz*fX)<3.2&&Math.abs(a.y-b.y)<3.5))return;
 if(!hurt(b,a.yc?12:18))return;
 b.stun=0;b.ball=60;launch(b,fX,fZ,1.05,.3);hs=Math.max(hs,11);shake=1.1;flash=Math.max(flash,4);
 a.vstar={x:b.x-fX,y:b.y+2.8,z:b.z-fZ,at:fr};[1.2,2.8,4.4].forEach(y=>ring(b.x,y,b.z,y>2&&y<4?'#ffd23c':'#ff5a14'));debris(b.x,b.z,12);if(!ice)crater(b.x,b.z);bigFx(b.x,b.z);a.yc=0}}
/* animation */
{const V=(x,y,z)=>new T.Vector3(x,y,z).normalize(),Q=()=>new T.Quaternion(),DN3=new T.Vector3(0,-1,0),ease=x=>x*x*(3-2*x),POOL=[];let LT=null,ST=null;
 const basis=(dir,n)=>{const y=dir.clone().negate(),z=n.clone().addScaledVector(y,-n.dot(y)).normalize(),x=y.clone().cross(z);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
 const plane=(par,map,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:2,fog:false}));par.add(m);return m};
 const mk=()=>{if(!LT){LT=new T.CanvasTexture(vrArt());ST=new T.CanvasTexture(SWART.star())}const g5=new T.Group();g5.visible=false;scene.add(g5);
  const side=plane(g5,LT,17,6.4);side.rotation.y=-Math.PI/2;const flat=plane(g5,LT,17,6.4);flat.rotation.order='YXZ';flat.rotation.set(-Math.PI/2,-Math.PI/2,0);
  const st=plane(scene,ST,1,1);st.visible=false;st.material.depthTest=false;return{g:g5,side,flat,st}};
 const p0=pose;pose=function(a){p0(a);const q=a.r;if(!q)return;const n=a===g?0:1;let P=POOL[n];
  if(P&&P.own!==a){P.g.visible=P.st.visible=false;P.own=a}
  if(a.ch!='BODY'||!q.sword)return;
  const S=a.vstar,k=S?(fr-S.at)/16:9;if(P){P.st.visible=k>=0&&k<1;if(P.st.visible){P.st.position.set(S.x,S.y,S.z);P.st.scale.setScalar(5+13*Math.sqrt(k));P.st.material.opacity=1-k*k;P.st.lookAt(cam.position)}P.g.visible=false}
  const on=a.act=='y'&&!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn;
  if(!on){if(q.swY){q.swY=0;if(a.act!='punch'){q.sword.rotation.set(-1.9,0,0);q.aR.rotation.set(-.4,0,0);q.body.rotation.y=0}}return}
  q.swY=1;if(!P){P=POOL[n]=Object.assign(mk(),{own:a})}
  const t=a.t,sg=q.aR.position.x<0?-1:1,w=ease(clamp(t/(SRUSH.go-3),0,1)),f=ease(clamp((t-SRUSH.go+2)/4,0,1)),out=ease(clamp((t-SRUSH.h-6)/(SRUSH.d-SRUSH.h-6),0,1)),wt2=w*(1-out);
  const lean=(-.18+.6*f)*wt2,mix=(p,r)=>new T.Vector3(p.x+(r.x-p.x)*f,p.y+(r.y-p.y)*f,p.z+(r.z-p.z)*f).normalize();
  /* chambered at the hip, then driven straight forward (tilted up to cancel the body lean) */
  const A=mix(V(.55*sg,-.55,-.65),V(.12*sg,.1,1)),B=mix(V(.1*sg,.05,1),V(0,Math.max(0,lean)*.8,1));
  const qa=Q().setFromEuler(new T.Euler(-.4,0,0)).slerp(Q().setFromUnitVectors(DN3,A),wt2),qs=Q().setFromEuler(new T.Euler(-2.3,0,0)).slerp(basis(B,new T.Vector3(1,0,0)),wt2);
  q.aR.quaternion.copy(qa);q.sword.quaternion.copy(qa.clone().invert().multiply(qs));
  q.body.rotation.set(lean,sg*(.5-.75*f)*wt2,0);q.body.position.y=-.35*wt2;
  q.lL.rotation.x=(-.5-.5*f)*wt2;q.lR.rotation.x=(.4+.55*f)*wt2;q.aL.rotation.x=(-.6+1.6*f)*wt2;
  if(q.swt)q.swt.visible=false;
  const k2=clamp((t-SRUSH.go+1)/4,0,1)*clamp((SRUSH.h+7-t)/7,0,1);
  if(k2>0){const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),pl=(a.beast?1.35:1)*(1+.07*Math.sin(fr*1.4));P.g.visible=true;P.g.position.set(a.x+fX*2.5+fZ*sg*.9,a.y+2.4,a.z+fZ*2.5-fX*sg*.9);P.g.rotation.y=a.yaw;P.g.scale.set(pl,pl,k2*(1+.05*Math.sin(fr*.9)));P.side.material.opacity=P.flat.material.opacity=k2}}
/* Abdelah guards with the sword: blade held diagonally across the body, free hand bracing it, recoil and sparks on every blocked hit */
{const p0=pose;pose=function(a){p0(a);const q=a.r;if(!q||a.ch!='BODY'||!q.sword)return;
  q.shield.visible=false;if(q.vsh)q.vsh.visible=false;
  const on=a.gdOn&&!a.fly&&!a.frz&&a.stun<=0;
  if(!on){q.blkHit=0;q.blkGp=a.gp;
   if(q.blk){q.blk=0;q.aL.rotation.set(q.aL.rotation.x,0,0);if(a.act!='punch'&&a.act!='y'){q.sword.rotation.set(-1.9,0,0);q.aR.rotation.set(-.4,0,0);q.body.rotation.set(0,0,0)}}return}
  if(a.gp<q.blkGp-.5){q.blkHit=10;const v=new T.Vector3(0,3.2,1.9);q.root.localToWorld(v);pt(v.x,v.y,v.z,14,'#fff3a0',.9,.5,18,.8);pt(v.x,v.y,v.z,8,'#ff7a1a',.7,.4,20,1)}
  q.blkGp=a.gp;
  q.blk=(q.blk||0)+(1-(q.blk||0))*.4;const w=q.blk,k=(q.blkHit>0?q.blkHit--:0)/10,sg=q.aR.position.x<0?-1:1;
  const rest=Q().setFromEuler(new T.Euler(-.4,0,0)),rs=Q().setFromEuler(new T.Euler(-2.3,0,0));
  const qa=rest.clone().slerp(Q().setFromUnitVectors(DN3,V(-.35*sg,-.45,.82-.35*k)),w),
   qs=rs.slerp(basis(V(-.71*sg,.7,.1-.25*k),new T.Vector3(0,0,1)),w);
  q.aR.quaternion.copy(qa);q.sword.quaternion.copy(qa.clone().invert().multiply(qs));
  q.aL.quaternion.copy(new T.Quaternion().slerp(Q().setFromUnitVectors(DN3,V(.12*sg,.33+.15*k,.94-.3*k)),w));
  q.body.rotation.set((.1-.28*k)*w,0,0);q.body.position.y=-.12*w;
  q.lL.rotation.x=(-.35-.1*k)*w;q.lR.rotation.x=(.32+.15*k)*w}}
}
