/* ---------- Hidaya: earth seer (rock guard, boulder push, monolith, Eye of Tremor) ---------- */
card('abH',[['👊','Earth Combo','ضربتان باليدين، ثم ركلة ترفع الخصم في الهواء، والضربة الرابعة دعسة بالقدم من الأعلى تدفعه إلى الأرض بقوة. بدون أسلحة.'],
['X','Boulder Push','ترفع ركبتها وتدعس الأرض فيخرج جلمود صخري ضخم أمامها، ثم تدفعه بيديها نحو الخصم فيسحقه ويكسر جزءا من دفاعه. كل 5 ثوانٍ تقريبا.'],
['Y','Triple Stones','تدعس الأرض ثلاث مرات؛ مع كل دعسة تخرج كرة صخرية، وترميها على الخصم واحدة تلو الأخرى بشكل متتالٍ. كل 9 ثوانٍ.'],
['Z','Eye of Tremor','تشعر باهتزازات الأرض فترى كل شيء بطيئا لمدة 6 ثوانٍ بينما تتحرك أنت بسرعتك الطبيعية. كل 25 ثانية.'],
['C','Earthquake Stomp','زر 🌋 (أو مفتاح L): تقفز عاليا وتستدعي جلمودا تحت قدمها ثم تهبط عليه بدعسة هائلة تحطمه وتهز الملعب كله: موجة صدمة تجتاح الملعب وصخور تتطاير وتتحرك في كل مكان وضرر على مستوى الملعب بالكامل. كل 25 ثانية.'],
['🛡','Rock Guard','تجمع الصخور حولها على شكل كرة تحميها وتمتص الضرر.']],'#8a6532');
const rigH=rig;rig=function(ch){const o=rigH(ch);if(ch!='Hidaya')return o;
 if(o.staff){o.aR.remove(o.staff);o.staff=null}
 const keep=new Set();[o.shield,o.ice].forEach(g2=>g2&&g2.traverse(m=>keep.add(m)));o.root.traverse(m=>{if(!keep.has(m))m.layers.disable(0)});if(o.sp)o.sp.traverse(m=>m.layers.disable(0));
if(o.ish){scene.remove(o.ish);o.ish=null}if(o.gsp){scene.remove(o.gsp);o.gsp=null}
 const ad=(w,h,d,c,x,y,z,par,rz)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(rz)m.rotation.z=rz;m.castShadow=true;(par||o.body).add(m);return m};
 const sk='#f0c8a0',cf='#0f0f13',vs='#1c1c24',pn='#15151b',hr='#0a0a0d',sv='#c9ccd4';
 /* torso: black shirt, buttoned vest, belt, long coat */
 ad(1.5,1.8,.8,'#0c0c10',0,2.55,0);ad(.96,.22,.72,'#0c0c10',0,3.52,0);
 ad(1.56,1.15,.86,vs,0,2.15,0);[0,1,2,3,4].forEach(k=>ad(.1,.1,.04,'#34343c',.16,1.8+k*.19,.44));
 ad(1.62,.14,.9,'#060608',0,1.72,0);ad(.28,.18,.04,sv,0,1.72,.46);
 ad(.22,1.5,.12,cf,-.55,2.65,.46,0,.14);ad(.22,1.5,.12,cf,.55,2.65,.46,0,-.14);
 const pv=(x,y,z,par)=>{const g=new T.Group();g.position.set(x,y,z);(par||o.body).add(g);return g};
 const cu=pv(0,2.1,-.46),cl=pv(0,-1,0,cu),sL=pv(-.88,2.3,0),sR=pv(.88,2.3,0);
 ad(1.74,1,.14,cf,0,-.5,0,cu);ad(1.84,1.15,.14,cf,0,-.57,0,cl);ad(.26,2.1,.9,cf,0,-1.05,0,sL);ad(.26,2.1,.9,cf,0,-1.05,0,sR);
 o.cs={cu,cl,sL,sR,a:0,v:0,b:0,w:0,s:0,u:0};
 ad(.03,.55,.03,sv,-.1,3.25,.43,0,.25);ad(.03,.55,.03,sv,.1,3.25,.43,0,-.25);ad(.13,.17,.04,'#1a2a4a',0,2.98,.45);
 /* head */
 ad(1,1.1,1,sk,0,4,0);ad(.1,.16,.06,'#e4b48a',0,3.88,.53);ad(.28,.05,.03,'#8a4a40',0,3.68,.51);
 [-.23,.23].forEach(x=>{ad(.25,.15,.04,'#ffffff',x,4.02,.51);ad(.13,.15,.04,'#2b1a12',x,4.02,.535);ad(.06,.08,.03,'#050303',x,4.02,.56);ad(.36,.07,.05,hr,x,4.2,.52,0,x>0?.12:-.12)});
 /* short black hair down to the neck, side fringe */
 ad(1.14,.36,1.14,hr,0,4.65,-.03);ad(1.14,.95,.24,hr,0,4.05,-.55);[-.57,.57].forEach(x=>ad(.16,.95,.9,hr,x,4.0,-.05));
 [[-.4,4.45,.2],[-.14,4.45,.1],[.14,4.5,-.15],[.4,4.42,-.3]].forEach(([x,y,r],k)=>ad(.3,k<2?.5:.36,.1,hr,x,y,.57,0,r));
 /* arms: coat sleeves rolled up, bare forearm */
 [o.aL,o.aR].forEach(q=>{ad(.52,.85,.52,cf,0,-.42,0,q);ad(.58,.35,.58,cf,0,-.95,0,q);ad(.4,.55,.4,sk,0,-1.4,0,q);ad(.43,.42,.43,sk,0,-1.78,0,q);ad(.44,.06,.44,sv,0,-1.6,0,q)});
 /* wide black trousers */
 [o.lL,o.lR].forEach(q=>{ad(.7,1,.7,pn,0,-.5,0,q);ad(.84,.9,.84,pn,0,-1.35,.02,q);ad(.8,.2,1,'#050506',0,-1.72,.12,q)});
 const lm=(c)=>new T.MeshLambertMaterial({color:c}),G=new T.Group();G.visible=false;scene.add(G);o.hgs=G;
 for(let k=0;k<16;k++){const y=1-2*(k+.5)/16,rr=Math.sqrt(1-y*y),an=k*2.39996,m=new T.Mesh(new T.DodecahedronGeometry(.75+(k%3)*.22,0),lm(['#8a7455','#6e5a40','#9a8462'][k%3]));m.position.set(Math.cos(an)*rr,y,Math.sin(an)*rr).multiplyScalar(3.3);m.rotation.set(k,k*2,0);m.userData={P:m.position.clone(),S:new T.Vector3(Math.cos(an+1)*(8+k%4*1.6),-2.5,Math.sin(an+1)*(8+k%4*1.6))};G.add(m)}
 o.shield.material.color.set('#8a7455');
 const B1=new T.Group(),b1=new T.Mesh(new T.DodecahedronGeometry(2.3,0),lm('#b8894a'));b1.scale.set(1.25,1,1);B1.add(b1);B1.visible=false;scene.add(B1);o.rk1=B1;
 const B2=new T.Group(),b2m=new T.Mesh(new T.DodecahedronGeometry(3.4,0),lm('#b8894a'));b2m.scale.set(1.2,1.1,1.2);B2.add(b2m);B2.visible=false;scene.add(B2);o.rk2=B2;
 const C3=new T.Mesh(new T.CircleGeometry(8,24),new T.MeshBasicMaterial({color:'#3a2616',transparent:true,opacity:.55,depthWrite:false}));C3.rotation.x=-Math.PI/2;C3.position.y=.06;C3.visible=false;scene.add(C3);o.rk3=C3;
 const SG=new T.IcosahedronGeometry(1.7,1);o.st=[0,1,2].map(q=>{const m=new T.Mesh(SG,lm(['#b8894a','#a07a4a','#c9984f'][q]));m.visible=false;scene.add(m);return m});
 const mkSW=(r0,c,op)=>{const m=new T.Mesh(new T.RingGeometry(r0,1,64),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,side:2,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m};
 o.sw=mkSW(.9,'#e8c27a',.9);o.sw2=mkSW(.6,'#6e4a24',.5);
 return o};
const fireH=fire0;fire0=function(a,b,n){if(a.ch!='Hidaya')return fireH(a,b,n);
 const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw);
 if(n=='x'){const px=a.x+fX*5.2,pz=a.z+fZ*5.2;a.rk={x:px,z:pz,dx:fX,dz:fZ,t:0,hit:0};shake=.7;ring(px,.3,pz,'#c9984f');ring(a.x,.3,a.z,'#e8c27a');dust(px,pz,14);debris(px,pz,10);for(let q=0;q<6;q++){const an=q*1.05+rnd();hfx(px,.8,pz,Math.cos(an)*.35,.35+rnd()*.3,Math.sin(an)*.35,.5+rnd()*.4,40)}return}
 if(n=='y'){ring(a.x,.3,a.z,'#c9984f');return}
 if(n=='z'){a.eye=360;flash=3;ring(a.x,.3,a.z,'#e8c27a');ring(a.x,2.5,a.z,'#ffe9a8');return}
 if(n=='c'){a.zph=1;a.vy=-1;shake=.3;ring(a.x,a.y,a.z,'#e8c27a');return}
 if(n=='punch'){const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,front=(dx*fX+dz*fZ)/d,c=a.hc||0;
  if(c==3&&b.fly&&d<10){if(hurt(b,9)){b.vx=b.vz=0;b.vy=-1.1;a.sl=40;shake=.5;pt(b.x,b.y+2,b.z,12,'#c9984f',.6,.4,22,1.2)}return}
  if(b.fly||Math.abs(a.y-b.y)>3.5||d>7.5||front<.4)return;
  if(c<2){if(hurt(b,4)){pt(b.x,b.y+2.5,b.z,8,'#c9984f',.5,.4,20,1);b.stun=18}}
  else if(c==2){if(hurt(b,6)){launch(b,fX,fZ,.1,.55);shake=.4;pt(b.x,b.y+1.5,b.z,12,'#c9984f',.6,.5,24,1.2)}}
  else if(hurt(b,6)){launch(b,fX,fZ,.5,.25);shake=.4}}};
function hidBurst(x,z){ring(x,.3,z,'#c9984f');pt(x,.5,z,14,'#4a3320',.8,.7,36,1.3);dust(x,z,10)}
/* rock fragments pool (arena rocks that fly, bounce and settle) */
const HF=[];let HFfr=-1;
function hfx(x,y,z,vx,vy,vz,sc,life,col){if(!HF.length)for(let i=0;i<64;i++){const m=new T.Mesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({color:'#8a7455'}));m.visible=false;scene.add(m);HF.push({m,on:0})}
 const p=HF.find(q=>!q.on);if(!p)return;p.on=1;p.l=life;p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.sc=sc;p.rx=(rnd()-.5)*.5;p.ry=(rnd()-.5)*.5;p.b=0;p.m.material.color.set(col||['#8a7455','#6e5a40','#9a8462','#b8894a'][rnd()*4|0]);p.m.scale.setScalar(sc);p.m.position.set(x,y,z);p.m.visible=true}
function hfUpd(){if(HFfr===fr)return;HFfr=fr;for(const p of HF){if(!p.on)continue;p.l--;p.x+=p.vx;p.z+=p.vz;p.vy-=.03;p.y+=p.vy;p.m.rotation.x+=p.rx;p.m.rotation.y+=p.ry;const fl=p.sc*.7;if(p.y<fl){p.y=fl;if(p.vy<-.15&&p.b<2){p.vy=-p.vy*.4;p.vx*=.6;p.vz*=.6;p.b++}else{p.vy=0;p.vx*=.8;p.vz*=.8}}p.m.position.set(p.x,p.y,p.z);if(p.l<14)p.m.scale.setScalar(Math.max(.01,p.sc*p.l/14));if(p.l<=0){p.on=0;p.m.visible=false}}}
function hfClear(){HF.forEach(p=>{p.on=0;p.m.visible=false})}
function hidShatter(x,z,y,n){hidBurst(x,z);for(let q=0;q<n;q++){const an=rnd()*6.283,sp=.2+rnd()*.35;hfx(x,y,z,Math.cos(an)*sp,.3+rnd()*.45,Math.sin(an)*sp,.4+rnd()*.5,38)}}
function hidStep(a,b){hfUpd();
 if(a.eye>0){a.eye--;if(a.eye%20==0&&!b.fly)ring(b.x,.25,b.z,'#e8c27a')}
 /* ===== X: giant boulder rises with the stomp, then she pushes it ===== */
 const k=a.rk;if(k){k.t++;
  if(k.t==15){const dx=b.x-k.x,dz=b.z-k.z,l=Math.hypot(dx,dz)||1;k.dx=dx/l;k.dz=dz/l;shake=.6;ring(k.x,.3,k.z,'#e8c27a');dust(k.x,k.z,16);for(let q=0;q<5;q++)hfx(k.x-k.dx*1.5,2.5,k.z-k.dz*1.5,-k.dx*.25+(rnd()-.5)*.3,.3+rnd()*.3,-k.dz*.25+(rnd()-.5)*.3,.5+rnd()*.4,40)}
  if(k.t>14){k.x+=k.dx*1.35;k.z+=k.dz*1.35;
   if(k.t%2==0){pt(k.x-k.dx*3,.5,k.z-k.dz*3,5,'#dcb872',1.1,.5,28,2.4);pt(k.x-k.dx*3,.4,k.z-k.dz*3,2,'#4a3320',.8,.4,24,1.3)}
   if(k.t%6==0)ring(k.x-k.dx*2,.3,k.z-k.dz*2,'#c9984f')}
  if(k.t>14&&!k.hit&&!b.fly&&b.y<6&&!b.cl&&Math.hypot(b.x-k.x,b.z-k.z)<5.2){k.hit=1;mult=1;
   if(hurt(b,14)){launch(b,k.dx,k.dz,.75,.3);shake=.9;hs=Math.max(hs,5)}
   b.gp=Math.max(0,b.gp-10);b.gbk=300;hidShatter(k.x,k.z,2.5,10)}
  if(k.hit||k.t>70||Math.hypot(k.x,k.z)>AR+4){if(!k.hit)hidShatter(k.x,k.z,2.5,8);a.rk=null}}
 /* ===== Y: three stone balls, one stomp each, thrown one after another ===== */
 if(a.act=='y'){const ST=[8,59,110];a.stn=a.stn||[];
  while((a.ys||0)<3&&a.t>=ST[a.ys||0]){const i=a.ys||0;a.ys=i+1;const fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),lat=[-2.5,2.5,0][i],fw2=[3.8,3.8,4.8][i],ox=fX*fw2+fZ*lat,oz=fZ*fw2-fX*lat;
   a.stn[i]={i,ox,oz,x:a.x+ox,z:a.z+oz,y:-1.8,t:0,ph:0,thr:ST[i]+14,vx:0,vz:0,vy:0};
   ring(a.x+ox,.3,a.z+oz,'#c9984f');dust(a.x+ox,a.z+oz,10);debris(a.x+ox,a.z+oz,6);shake=Math.max(shake,.4)}}
 if(a.stn)a.stn.forEach((p,i)=>{if(!p)return;p.t++;
  if(p.ph==0){
   if(a.act!='y'){hidShatter(p.x,p.z,p.y+1.5,4);a.stn[i]=null;return}
   p.x=a.x+p.ox;p.z=a.z+p.oz;p.y=Math.min(3.1,-1.8+p.t*.5);
   if(a.t>=p.thr){const tx=b.x-p.x,tz=b.z-p.z,l=Math.hypot(tx,tz)||1,sp=1.9;p.ph=1;p.vx=tx/l*sp;p.vz=tz/l*sp;p.vy=((b.y+2.6)-p.y)/(l/sp);p.t=0;ring(p.x,p.y,p.z,'#e8c27a');pt(p.x,p.y,p.z,8,'#c9984f',.8,.4,22,1.2)}}
  else{p.x+=p.vx;p.z+=p.vz;p.y+=p.vy;if(p.t%2==0)pt(p.x,p.y,p.z,2,'#dcb872',.4,.2,18,1.2);
   if(!b.fly&&!b.cl&&Math.hypot(b.x-p.x,b.z-p.z)<3.2&&Math.abs(b.y+2.5-p.y)<4.2){mult=1;
    if(hurt(b,i==2?12:8)){if(i==2)launch(b,p.vx,p.vz,.55,.35);else{b.stun=Math.max(b.stun,12);b.vx=p.vx*.2;b.vz=p.vz*.2}shake=.5}
    hidShatter(p.x,p.z,p.y,7);a.stn[i]=null;return}
   if(p.t>80||p.y<.3||Math.hypot(p.x,p.z)>AR+6){hidShatter(p.x,p.z,Math.max(.5,p.y),5);a.stn[i]=null}}});
 /* ===== Z: jump, summon a boulder under her feet, stomp it => arena-wide quake ===== */
 if(a.act=='c'&&!a.zr&&!a.zs&&a.t>=12){a.zs=1;a.zr={x:a.x,z:a.z,t:0};shake=.5;ring(a.x,.3,a.z,'#c9984f');ring(a.x,.3,a.z,'#e8c27a');dust(a.x,a.z,14);debris(a.x,a.z,10)}
 if(a.zr){a.zr.t++;if(a.zr.t%4==0)pt(a.zr.x,.4,a.zr.z,4,'#dcb872',.9,.5,24,2)}
 if(a.zph&&a.act!='c'){a.zph=0;if(a.zr){hidShatter(a.zr.x,a.zr.z,2,8);a.zr=null}}
 if(a.zph==1&&a.y<=.01&&a.t>D(a).h){
  a.zph=2;a.zl=0;const sx=a.x,sz=a.z;a.zr=null;a.zw={x:sx,z:sz,r:0,hit:0,t:0};a.crt={x:sx,z:sz,t:0};
  shake=1.6;flash=4;hs=Math.max(hs,6);zfT=.7;zT=26;fx=sx;fz=sz;fw=1;
  [2,5,8,11].forEach(r=>ring(sx,.3+r*.02,sz,r%2?'#ffffff':'#c9984f'));pt(sx,.5,sz,30,'#4a3320',1.6,1.1,50,1.5);dust(sx,sz,20);
  for(let q=0;q<14;q++){const an=q*.449+rnd()*.3,sp=.35+rnd()*.5;hfx(sx,1.5,sz,Math.cos(an)*sp,.6+rnd()*.7,Math.sin(an)*sp,.8+rnd()*1.1,56)}
  for(let q=0;q<4;q++){const an=q*1.57+.5;crater(sx+Math.cos(an)*6,sz+Math.sin(an)*6)}crater(sx,sz)}
 if(a.zph==2)a.zl++;
 const w=a.zw;if(w){w.t++;w.r+=1.6;
  for(let q=0;q<2;q++){const an=rnd()*6.283,x=w.x+Math.cos(an)*w.r,z=w.z+Math.sin(an)*w.r;if(Math.hypot(x,z)<AR+1){pt(x,.4,z,3,'#dcb872',.6,.6,26,2);if(rnd()<.5)hfx(x,.6,z,(rnd()-.5)*.15,.55+rnd()*.6,(rnd()-.5)*.15,.7+rnd()*1.3,48)}}
  if(w.t%3==0)shake=Math.max(shake,.5);
  if(!w.hit&&w.r>=Math.hypot(b.x-w.x,b.z-w.z)){w.hit=1;mult=1;
   if(!b.fly&&b.y<2.6){if(hurt(b,34)){launch(b,b.x-w.x,b.z-w.z,.25,.8);b.stun=40;flash=3;ring(b.x,.3,b.z,'#ffffff');pt(b.x,.5,b.z,20,'#4a3320',1.2,.8,40,1.3);shake=1.2}}
   else if(hurt(b,12)){b.vy=Math.min(b.vy,-.5);ring(b.x,b.y,b.z,'#ffffff');shake=.8}}
  if(w.r>AR+8)a.zw=null}
 if(a.sl>0){a.sl--;if(b.y<=.3||!b.fly){a.sl=0;mult=1;hurt(b,6);b.stun=Math.max(b.stun,30);shake=.8;hs=3;ring(b.x,.3,b.z,'#c9984f');ring(b.x,.3,b.z,'#ffffff');pt(b.x,.5,b.z,20,'#4a3320',1.2,.8,40,1.3);dust(b.x,b.z,12)}}
 if(a.crt){a.crt.t++;if(a.crt.t>150)a.crt=null}}
const updH=upd;upd=function(a,b,i){
 if(a.gbk>0){a.gbk--;if(a.gp>54)a.gp=54}
 if(b&&b.ch=='Hidaya'&&b.eye>0&&a.ch!='Hidaya'&&!a.clone&&!cs){
  a.tk2=(a.tk2||0)+1;a.ib2=a.ib2||{};['jump','punch','x','y','z','d','v','c','h'].forEach(q=>{if(i[q])a.ib2[q]=1});
  if(a.tk2%5){if(!a.fly&&!a.frz&&a.stun<=0&&!a.act&&!a.dsh){const mx=i.mx||0,mz=i.mz||0;a.x+=mx*.04;a.z+=mz*.04;a.mv=Math.hypot(mx,mz);a.yaw=Math.atan2(b.x-a.x,b.z-a.z);bnd(a)}return}
  i=Object.assign({},i,a.ib2,{mx:(i.mx||0)*.2,mz:(i.mz||0)*.2});a.ib2={}}
 if(a.ch!='Hidaya')return updH(a,b,i);
 const was=a.act;updH(a,b,Object.assign({},i,{d:0}));
 if(a.act=='x'&&was!='x')a.cd[0]=280;if(a.act=='y'&&was!='y'){a.cd[1]=540;a.ys=0;a.stn=a.stn||[]}if(a.act=='z'&&was!='z')a.cd[2]=1500;if(i.c&&!a.cd[3]&&!was&&!a.act&&!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn&&!a.dsh&&!cs){a.act='c';a.t=0;a.cd[3]=1500;a.vy=.55;a.jp=1;a.zph=0;a.zs=0;a.zl=0;a.zr=null;ring(a.x,.3,a.z,'#e8c27a');dust(a.x,a.z,10)}
 if(a.act=='punch'&&was!='punch'){a.hc=fr-(a.last||-99)<50?((a.hc||0)+1)%4:0;if(a.hc==3&&b.fly)a.vy=.5}if(a.act=='punch')a.last=fr;
 hidStep(a,b)};
const poseH=pose;pose=function(a){poseH(a);if(a.ch!='Hidaya')return;const q=a.r;q.shield.visible=false;
 if(a.act=='punch'&&!a.fly&&!a.frz&&a.stun<=0&&!a.gdOn){const c=a.hc||0,d=D(a),u=a.t/d.d,w=u<d.h/d.d*.7;let aL=0,aR=0,lR=0,lean=0,tw=0;
  if(c==0){aR=w?.5:-1.7;aL=-.3;lean=w?-.1:.25;tw=w?.4:-.3}
  else if(c==1){aL=w?.5:-1.7;aR=-.3;lean=w?-.1:.25;tw=w?-.4:.3}
  else if(c==2){lR=w?.7:-1.7;aL=aR=w?.3:-.6;lean=w?.1:-.35}
  else{lR=w?-2.6:-.7;aL=w?-1.2:-.6;aR=w?.5:.3;lean=w?-.3:.5;tw=0}
  q.aL.rotation.x=aL;q.aR.rotation.x=aR;q.lR.rotation.x=lR;q.body.rotation.x=lean;q.body.rotation.y=tw}
 hidPose(a,q)};
function hidPose(a,q){if(a.fly||a.frz||a.stun>0||a.gdOn||!a.act||a.act=='punch')return;
 const t=a.t,L=(x,y,u)=>x+(y-x)*Math.max(0,Math.min(1,u));let aL=0,aR=0,lL=0,lR=0,lean=0,tw=0;
 if(a.act=='x'){
  if(t<14){const u=t/14;lR=L(0,-2.3,u*1.6);aL=L(0,-.6,u);aR=L(0,-.9,u);lean=L(0,-.22,u);tw=L(0,-.3,u)}
  else if(t<28){const u=(t-14)/5;lR=L(-2.3,-.5,u*1.5);lL=.55;aR=L(-.9,.8,u);aL=L(-.6,-1.1,u);lean=L(-.22,.3,u);tw=L(-.3,.4,u)}
  else if(t<36){const u=(t-28)/5;lR=-.5;lL=.55;aR=L(.8,-2.0,u);aL=L(-1.1,-1.8,u);lean=L(.3,.55,u);tw=L(.4,-.2,u)}
  else{const u=(t-42)/8;lR=L(-.5,0,u);lL=L(.55,0,u);aR=L(-2.0,-.2,u);aL=L(-1.8,-.2,u);lean=L(.55,0,u);tw=L(-.2,0,u)}}
 else if(a.act=='y'){const ST=[8,59,110];lL=.15;lR=-.15;aL=aR=-.3;
  ST.forEach((s0,k)=>{const dt=t-s0;
   if(dt>=0&&dt<14){const u=Math.min(1,dt/4);lL=L(.15,.5,u);lR=L(-.15,-.5,u);aL=aR=-1.15-Math.sin(dt*.5)*.1;lean=.2;
    if(dt>=9){const c=(dt-9)/5;aR=L(-1.15,.9,c);aL=L(-1.15,-1.5,c);tw=L(0,-.55,c);lean=L(.2,-.2,c)}}
   else if(dt>=14&&dt<22){const u=Math.min(1,(dt-14)/3);aR=L(.9,-2.5,u);aL=L(-1.5,.2,u);tw=L(-.55,.6,u);lean=L(-.2,.5,u);lL=.5;lR=-.5}});
  if(t>=124){const u=Math.min(1,(t-124)/18);lL=L(.5,.15,u);lR=L(-.5,-.15,u)}
  if(t>=132){const u=(t-132)/10;aR=L(-2.5,-.3,u);aL=L(.2,-.3,u);tw=L(.6,0,u);lean=L(.5,0,u)}
  ST.forEach((s0,k)=>{const dt=t-s0;if(dt>=-8&&dt<0){const u=(dt+8)/8;if(k%2)lL=L(.15,-2.2,u*1.5);else lR=L(-.15,-2.2,u*1.5)}})}
 else if(a.act=='c'){const ph=a.zph||0;
  if(ph==2){const zl=a.zl||0,u=(zl-14)/18;lL=lR=L(-.45,0,u);aL=aR=L(.25,-.1,u);lean=L(.75,0,u)}
  else if(ph==1){lR=-.9;lL=.5;aL=-1.8;aR=1.0;lean=.55}
  else if(t<6){const u=t/6;lL=lR=L(0,-.9,u);aL=aR=L(0,.9,u);lean=L(0,.5,u)}
  else{const u=(t-6)/10;aL=aR=L(.9,-2.9,u);lR=L(-.9,-2.2,u);lL=L(-.9,-.3,u);lean=L(.5,-.15,u)}}
 else return;
 q.aL.rotation.x=aL;q.aR.rotation.x=aR;q.lL.rotation.x=lL;q.lR.rotation.x=lR;q.body.rotation.x=lean;q.body.rotation.y=tw}
const eyeOv=document.createElement('div');eyeOv.style.cssText='display:none;position:fixed;inset:0;z-index:3;pointer-events:none;background:radial-gradient(ellipse at center,#0000 50%,#5a3a1088 100%);backdrop-filter:grayscale(.55) sepia(.35) contrast(1.1);-webkit-backdrop-filter:grayscale(.55) sepia(.35) contrast(1.1)';document.body.appendChild(eyeOv);
const eyeHud=document.createElement('div');eyeHud.style.cssText='display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 52px);left:calc(env(safe-area-inset-left,0px) + 12px);z-index:4;pointer-events:none;background:#000a;color:#e8c27a;border:1px solid #e8c27a;border-radius:10px;padding:4px 10px;font:bold 15px system-ui;direction:ltr';document.body.appendChild(eyeHud);
const renderH=render;render=function(){renderH();const P=me?s:g,off=P&&P.ch=='Hidaya'&&sel.style.display=='none';if(!off&&$('bc').textContent=='Earthquake')$('bc').textContent='☄️';
 [g,s].forEach(f=>{if(!f||f.ch!='Hidaya'||!f.r.hgs)return;const o=f.r,k=f.rk,m=f.mon;
  f.hga=(f.hga||0)+((f.gdOn?1:0)-(f.hga||0))*(f.gdOn?.1:.2);{const A=f.hga,on=A>.02&&f.hp>0;o.hgs.visible=on;if(on){const e=A*A*(3-2*A);o.hgs.position.set(f.x,f.y+2.7,f.z);o.hgs.rotation.set(fr*.017*e,fr*.03,0);o.hgs.children.forEach(r=>{const U=r.userData;r.position.lerpVectors(U.S,U.P,e);r.rotation.x+=.05*(1-e);r.scale.setScalar(.5+.5*e)});if(f.gdOn&&A<.9&&fr%4==0)dust(f.x+Math.sin(fr)*5,f.z+Math.cos(fr)*5,1)}}
  {const c=o.cs;if(c){if(f.px===undefined){f.px=f.x;f.pz=f.z}const dx=f.x-f.px,dz=f.z-f.pz;f.px=f.x;f.pz=f.z;const fv=dx*Math.sin(f.yaw)+dz*Math.cos(f.yaw),sp=Math.hypot(dx,dz),air=f.y>.3||f.fly?.55:0;
   const tA=clamp(fv*3.2,-.3,.8)+air+Math.sin(fr*.05)*.04;c.v+=(tA-c.a)*.09;c.v*=.8;c.a+=c.v;c.u+=((c.a*1.3)-c.b)*.07;c.u*=.8;c.b+=c.u;
   const tS=clamp(sp*1.6,0,.5)+(air?.35:0)+Math.sin(fr*.06)*.03;c.sv=(c.sv||0)+(tS-c.s)*.1;c.sv*=.8;c.s+=c.sv;
   c.cu.rotation.x=c.a;c.cl.rotation.x=c.b-c.a*.2;c.sL.rotation.z=-c.s;c.sR.rotation.z=c.s}}
  o.rk1.visible=!!k;if(k){const u=Math.min(1,k.t/14);o.rk1.scale.setScalar(1.7);o.rk1.position.set(k.x,-5+u*8.2,k.z);o.rk1.rotation.set(k.t>14?Math.sin(k.t*.5)*.08:0,Math.atan2(k.dx,k.dz),k.t>14?Math.sin(k.t*.4)*.06:0)}
  const zr=f.zr;o.rk2.visible=!!zr;if(zr){const e=Math.min(1,zr.t/12);o.rk2.position.set(zr.x,-4.2+e*e*(3-2*e)*5,zr.z);o.rk2.rotation.y=zr.t*.03}
  o.rk3.scale.setScalar(1.8);o.st.forEach((m,i)=>{const p=f.stn&&f.stn[i];m.visible=!!p;if(p){m.position.set(p.x,p.y,p.z);m.rotation.x+=.12;m.rotation.y+=.09;m.scale.setScalar(p.ph==0?Math.min(1,.4+p.t*.08):1)}});
  {const w=f.zw;o.sw.visible=o.sw2.visible=!!w;if(w){const r=Math.max(.2,w.r),op=Math.max(0,1-w.r/(AR+8));o.sw.position.set(w.x,.14,w.z);o.sw.scale.setScalar(r);o.sw.material.opacity=.9*op;o.sw2.position.set(w.x,.1,w.z);o.sw2.scale.setScalar(Math.max(.2,r*.78));o.sw2.material.opacity=.5*op}}
  o.rk3.visible=!!f.crt;if(f.crt){o.rk3.position.x=f.crt.x;o.rk3.position.z=f.crt.z;o.rk3.material.opacity=.55*Math.min(1,(150-f.crt.t)/40)}});
 if(off){$('bx').textContent='Boulder Push';$('by').textContent='Triple Stones';$('bz').textContent='Eye of Tremor';$('bc').style.display='flex';$('bc').textContent='Earthquake';['bx','by','bz'].forEach(n=>$(n).classList.add('w'));$('bz').style.display='';$('by').style.display='';bd.style.display='none'}
 const ey=off&&P.eye>0;eyeOv.style.display=ey?'block':'none';eyeHud.style.display=ey?'block':'none';if(ey)eyeHud.textContent='👁 '+(P.eye/60).toFixed(1)}
const clearH=clear;clear=function(){hfClear();[g,s].forEach(f=>{if(f&&f.ch=='Hidaya'&&f.r&&f.r.hgs)scene.remove(f.r.hgs,f.r.rk1,f.r.rk2,f.r.rk3,f.r.sw,f.r.sw2,...f.r.st)});eyeOv.style.display=eyeHud.style.display='none';clearH()};
