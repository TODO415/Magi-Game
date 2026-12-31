// ===== حجر الفيلسوف (Philosopher's Stone) =====
const PS={time:900,eye:130,handHp:30,handRest:180,keys:{x:'bx',y:'by',z:'bz',c:'bc'}};
const psMat=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
function psTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new T.CanvasTexture(c)}
const psSpr=(tex,w,h)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,fog:false}));m.scale.set(w,h,1);m.center.set(.5,0);return m};
const psEC=document.createElement('canvas');psEC.width=512;psEC.height=320;const psEyeT=new T.CanvasTexture(psEC);
const psV=Array.from({length:26},(_,k)=>{const a=k*.2417+Math.random()*.2;return[a,Math.random()*30-15,Math.random()*30-15,1+Math.random()*3]});
const psE={open:0,next:90,blink:0,lx:0,ly:0,tx:0,ty:0,hp:0,flinch:0};
function psDrawEye(hp){
  const E=psE,x=psEC.getContext('2d');
  if(hp<E.hp)E.flinch=18;E.hp=hp;
  if(--E.next<=0){E.blink=14;E.next=60+Math.random()*170}
  let want=1;if(E.blink>0){E.blink--;want=E.blink>5?0:1}
  if(E.flinch>0){E.flinch--;want=.25}
  E.open+=(want-E.open)*(want<E.open?.45:.16);
  if(fr%45==0){E.tx=Math.random()*90-45;E.ty=Math.random()*40-20}
  E.lx+=(E.tx-E.lx)*.25;E.ly+=(E.ty-E.ly)*.25;
  const o=Math.max(.03,E.open),lid=()=>{x.beginPath();x.moveTo(20,160);x.quadraticCurveTo(256,160-200*o,492,160);x.quadraticCurveTo(256,160+180*o,20,160);x.closePath()};
  x.clearRect(0,0,512,320);
  x.save();x.shadowColor='#ff0014';x.shadowBlur=45;x.fillStyle='#1a0003';lid();x.fill();x.restore();
  x.save();lid();x.clip();
  const g2=x.createRadialGradient(256,160,30,256,160,250);g2.addColorStop(0,'#f3d9c8');g2.addColorStop(.55,'#b4444a');g2.addColorStop(1,'#300004');x.fillStyle=g2;x.fillRect(0,0,512,320);
  x.strokeStyle='#8c000c';psV.forEach(([a,j,k,w])=>{const px=256+Math.cos(a)*245,py=160+Math.sin(a)*150;x.lineWidth=w;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo((px+256)/2+j*2,(py+160)/2+k*2,256+Math.cos(a)*92+j,160+Math.sin(a)*78+k);x.stroke()});
  const cx=256+E.lx,cy=160+E.ly,beat=1+Math.sin(fr*.15)*.04,ir=x.createRadialGradient(cx,cy,8,cx,cy,84*beat);
  ir.addColorStop(0,'#fff36a');ir.addColorStop(.35,'#ff6a00');ir.addColorStop(.75,'#c40010');ir.addColorStop(1,'#120000');
  x.fillStyle=ir;x.beginPath();x.arc(cx,cy,84*beat,0,7);x.fill();
  x.fillStyle='#000';x.beginPath();x.ellipse(cx,cy,E.flinch?30:13+Math.sin(fr*.07)*5,70,0,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(cx-30,cy-32,9,0,7);x.fill();
  x.restore();
  x.strokeStyle='#ff1624';x.lineWidth=9;lid();x.stroke();
  psEyeT.needsUpdate=true;
}
const psHandT=psTex(256,512,x=>{x.lineCap=x.lineJoin='round';
  const F=[[[128,210],[64,168],[22,92]],[[128,200],[90,108],[72,22]],[[128,196],[136,100],[142,8]],[[128,200],[176,112],[200,36]],[[128,224],[204,200],[240,140]]];
  const draw=(c,e)=>{x.strokeStyle=c;x.lineWidth=46+e;x.beginPath();x.moveTo(128,512);x.bezierCurveTo(50,400,200,310,128,215);x.stroke();
    F.forEach(([a,b,d])=>{x.lineWidth=24+e;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();x.lineWidth=13+e;x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(d[0],d[1]);x.stroke()})};
  x.shadowColor='#ff0014';x.shadowBlur=26;draw('#ff2233',10);x.shadowBlur=0;draw('#0a0002',0);});
const psW=new T.Group();psW.visible=false;scene.add(psW);
const psFloor=new T.Mesh(new T.CircleGeometry(AR+2,48),psMat('#000000',.94));psFloor.rotation.x=-Math.PI/2;psFloor.position.y=.2;psW.add(psFloor);
[-1,1].forEach(k=>{const d=new T.Mesh(new T.BoxGeometry(3.4,13,.8),new T.MeshBasicMaterial({color:'#4a4e55'}));d.position.set(k*4.6,6.5,-2.5);d.rotation.y=-k*.5;psW.add(d)});
const psDark=new T.Mesh(new T.PlaneGeometry(6,13),psMat('#000000',1));psDark.position.set(0,6.5,-3);psW.add(psDark);
const psEye=psSpr(psEyeT,11,6.9);psEye.position.set(0,3,0);psW.add(psEye);
const psHands=[];for(let k=0;k<24;k++){const h=psSpr(psHandT,3.6,7.5),a=k*2.4,r=7+(k%5)*AR*.14;h.position.set(Math.cos(a)*r,0,Math.sin(a)*r);psW.add(h);psHands.push(h)}
const psGrab=[0,1,2].map(()=>{const h=psSpr(psHandT,3.6,7);h.visible=false;scene.add(h);return h});
const psGem=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:'#c8102e'}));psGem.visible=false;scene.add(psGem);
const psShade=document.createElement('div');psShade.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;display:none;background:radial-gradient(circle,transparent 22%,rgba(20,0,0,.6) 55%,rgba(0,0,0,.96))';
const psHud=document.createElement('div');psHud.dir='rtl';psHud.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 70px);left:50%;transform:translateX(-50%);z-index:40;pointer-events:none;display:none;padding:4px 10px;border-radius:8px;background:#000b;color:#ff6b7a;font:bold 13px sans-serif;text-align:center;white-space:nowrap';
document.body.append(psShade,psHud);
let psNote='',psNoteT=0,psOld=null;
const psBlack=new T.Color('#050002');
function psDim(on){
  if(on){
    if(!psOld){psOld={f:[scene.fog.near,scene.fog.far],l:[]};scene.traverse(o=>{if(o.isLight){psOld.l.push([o,o.intensity]);o.intensity*=.22}})}
    scene.background.copy(psBlack);scene.fog.color.copy(psBlack);scene.fog.near=12;scene.fog.far=70;
  }else if(psOld){scene.fog.near=psOld.f[0];scene.fog.far=psOld.f[1];psOld.l.forEach(([o,v])=>o.intensity=v);psOld=null}
}
const psSay=(t,dur)=>{psNote=t;psNoteT=dur||240};

function psEnd(a,b,done){
  a.psT=0;a.psHandHp=0;a.psHandCd=0;a.r.root.visible=a.r.sh.visible=true;
  if(!done){
    a.psCh=0;a.psN=0; // تصفير الحجر ليتمكن أمين من إعادة فتح المجال بنجمة جديدة حتى تنجح مصادرة واحدة
    psSay('👁 تدمرت العين! يمكنك إعادة فتح المجال بنجمة جديدة');flash=5;shake=1;return;
  }
  a.psUsed=1; // يُقفل المجال نهائياً فقط بعد مصادرة مهارة واحدة
  const keys=['x','y','z'].concat(/Amin|Hidaya|Aquila/.test(b.ch)?['c']:[]);
  b.psSeal=keys[(fr+Math.round(b.hp*7))%keys.length];
  psSay('🔒 اكتمل المجال: تمت مصادرة المهارة '+b.psSeal.toUpperCase()+' من الخصم');flash=5;
}

const updPS=upd;
upd=function(a,b,i){
  if(cs||over)return updPS(a,b,i);
  if(a.psSeal){i=Object.assign({},i);i[a.psSeal]=0}
  // الخصم داخل مجال الحجر: تدمير الأيادي الساحبة (30 HP، راحة 3ث) ثم ضرب العين (130 HP)
  if(b&&b.psT>0&&!a.cl&&!a.clone){
    const d=Math.hypot(a.x,a.z)||.01;
    if(a.psCd>0)a.psCd--;
    if(a.psScd>0)a.psScd--;
    if(b.psHandHp>0){
      if(d<AR-3){a.x+=a.x/d*.28;a.z+=a.z/d*.28}
    }else if(b.psHandCd>0){
      if(--b.psHandCd<=0){
        b.psHandHp=PS.handHp;
        ring(a.x,.5,a.z,'#ff2233');pt(a.x,1.5,a.z,14,'#ff2233',.6,.6,20,1);
      }
    }
    if(!a.stun&&!a.frz&&!a.fly){
      if(b.psHandHp>0){
        let hh=0;
        if(i.punch&&!(a.psCd>0)){hh=10;a.psCd=30}
        else if((i.x||i.y||i.z)&&!(a.psScd>0)){hh=15;a.psScd=90}
        if(hh){
          b.psHandHp-=hh;ring(a.x,1.8,a.z,'#ff6b7a');pt(a.x,2,a.z,10,'#ff2233',.6,.5,18,1);shake=.3;
          if(b.psHandHp<=0){
            b.psHandHp=0;b.psHandCd=PS.handRest;
            ring(a.x,1.5,a.z,'#ffffff');pt(a.x,2,a.z,24,'#ff3344',.9,.7,26,1.2);shake=.5;
            psSay('✋ تدمرت الأيادي! تحررت لـ 3 ثوانٍ',90);
          }
        }
      }else{
        let hit=0;
        if(i.punch&&d<7&&!(a.psCd>0)){hit=10;a.psCd=30}
        else if((i.x||i.y||i.z)&&d<15&&!(a.psScd>0)){hit=15;a.psScd=90}
        if(hit){b.psEye-=hit;ring(0,4,0,'#ffffff');pt(0,5,0,14,'#ff4a55',.7,.8,26,1.2);shake=.4}
      }
    }
    if(b.psEye<=0)psEnd(b,a,false);
  }
  const mine=a.ch=='Amin'&&!a.cl&&!a.clone;
  if(mine&&a.psT>0){ // أمين داخل البوابة
    a.burn=0; updPS(a,b,{mx:0,mz:0});
    a.x=a.z=a.y=a.vx=a.vz=a.vy=0;a.fly=a.stun=a.frz=a.burn=0;a.act='';
    if(--a.psT<=0)psEnd(a,b,true);
    return;
  }
  if(mine&&a.amDom>0){ // داخل الدائرة: يُسمح بالضرب باليدين العاريتين (للشفاء فقط)، وتُعطّل المهارات
    i=Object.assign({},i,{x:0,y:0,z:0,c:0,ph:0});
  }
  const was=mine?a.amDom||0:0;
  updPS(a,b,i);
  if(!mine||a.psUsed)return;
  const now=a.amDom||0;
  if(!was&&now>0){a.psN=(a.psN||0)+1;a.amCT=a.amDT=a.amSOn=0;a.act=''}
  const cap=Math.min(100,(a.psN||0)*100);
  if(now>0){
    a.psCh=Math.min(cap,(a.psCh||0)+100/AMD.time);
    if(fr%4==0){const k=(fr%40)/40;pt(b.x+(a.x+2.5-b.x)*k,b.y+3+k*2,b.z+(a.z-b.z)*k,3,'#ff2a44',.1,.6,18,1)}
  }else if(was>0){
    a.psCh=cap;
    if(cap>=100){
      a.psT=PS.time;a.psEye=PS.eye;a.psHandHp=0;a.psHandCd=120;
      psSay('💎 مجال حجر الفيلسوف! دمّر العين قبل أن يكتمل');flash=5;shake=1.2;
    }
  }
};

const hurtPS=hurt;
hurt=function(b,d){
  if(b){const at=b===g?s:g;if(b.psT>0||(at&&at!==b&&at.amDom>0))return 0}
  return hurtPS(b,d);
};

function psHide(){psDim(false);psW.visible=psGem.visible=false;psGrab.forEach(h=>h.visible=false);psShade.style.display=psHud.style.display='none';Object.values(PS.keys).forEach(id=>{const e=document.getElementById(id);if(e)e.style.filter=''})}
const renderPS=render;
const psBx=()=>{document.getElementById('bx').style.visibility='';document.getElementById('bd').style.gridColumn=''};
render=function(){
  if(!g||!s||sel.style.display!='none'){psHide();renderPS();psBx();return}
  const P=me?s:g,dom=[g,s].find(f=>f.psT>0),am=dom||[g,s].find(f=>f.ch=='Amin'&&f.psCh>0&&!f.psUsed);
  psW.visible=!!dom;psShade.style.display=dom?'block':'none';
  psGrab.forEach(h=>h.visible=false);
  if(dom){
    dom.r.root.visible=dom.r.sh.visible=false;
    psDrawEye(dom.psEye);psEye.position.y=3+Math.sin(fr*.04)*.35;
    psHands.forEach((h,k)=>{h.scale.y=7+Math.sin(fr*.08+k)*2.5;h.material.rotation=Math.sin(fr*.05+k*2)*.4});
    const o=dom===g?s:g;
    if(dom.psHandHp>0){
      const sc=.7+.3*(dom.psHandHp/PS.handHp);
      psGrab.forEach((h,k)=>{h.visible=true;h.scale.set(3.6*sc,7*sc,1);h.position.set(o.x+Math.cos(k*2.1)*1.3,0,o.z+Math.sin(k*2.1)*1.3)});
    }
  }
  psDim(!!dom);psShade.style.opacity=dom?.85+Math.sin(fr*.1)*.15:1;
  psGem.visible=!!(am&&!dom);
  if(psGem.visible){psGem.position.set(am.x+2.8,am.y+5+Math.sin(fr*.05)*.4,am.z);const z=.5+am.psCh/160;psGem.scale.set(z*.7,z*1.3,z*.7);psGem.rotation.y=fr*.03}
  let t=dom?'👁 العين '+Math.max(0,Math.round(dom.psEye/PS.eye*100))+'%'+(dom.psHandHp>0?'  |  ✋ الأيادي '+Math.ceil(dom.psHandHp)+'/'+PS.handHp:'')+'  |  ⏳ '+Math.ceil(dom.psT/60)+'ث':am?'💎 حجر الفيلسوف '+Math.floor(am.psCh)+'%':'';
  if(psNoteT>0){psNoteT--;t+=(t?'<br>':'')+psNote}
  psHud.innerHTML=t;psHud.style.display=t?'block':'none';
  Object.keys(PS.keys).forEach(k=>{const e=document.getElementById(PS.keys[k]);if(e)e.style.filter=P.psSeal==k?'grayscale(1) brightness(.35)':''});
  renderPS();psBx();
};
const clearPS=clear;
clear=function(){psHide();psNoteT=0;clearPS()};

// ===== دائرة الملعب الحمراء: قرص متوهج + أعمدة نور + برق =====
const RD=(()=>{
  const G=new T.Group();G.visible=false;scene.add(G);
  const tex=psTex(1024,1024,x=>{
    const C=512,P=(a,r)=>[C+Math.cos(a)*r,C+Math.sin(a)*r];
    const gr=x.createRadialGradient(C,C,0,C,C,505);gr.addColorStop(0,'rgba(255,190,180,.95)');gr.addColorStop(.3,'rgba(255,40,40,.8)');gr.addColorStop(1,'rgba(150,0,10,.75)');
    x.fillStyle=gr;x.beginPath();x.arc(C,C,505,0,7);x.fill();
    x.strokeStyle='#ffd2cc';x.shadowColor='#ff0000';x.shadowBlur=18;
    const ring=(r,w,cx=C,cy=C)=>{x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()};
    ring(496,14);ring(462,6);ring(400,9);ring(385,3);ring(150,8);ring(122,3);ring(46,6);
    [3,3,5].forEach((n,t)=>{x.lineWidth=t==2?4:7;x.beginPath();for(let k=0;k<=n;k++){const a=-Math.PI/2+(t==1?Math.PI:0)+(t==2?k*2:k)*6.2832/n;x[k?'lineTo':'moveTo'](...P(a,t==2?300:385))}x.stroke()});
    for(let k=0;k<6;k++){const a=k*1.0472;ring(52,6,...P(a,335));ring(120,3,...P(a+.52,265))}
    for(let k=0;k<72;k++){const a=k*.08727;x.lineWidth=k%3?3:7;x.beginPath();x.moveTo(...P(a,468));x.lineTo(...P(a+(k%2?.03:-.02),490));x.stroke()}
  });
  const flat=(r,mat,y)=>{const m=new T.Mesh(new T.CircleGeometry(r,64),mat);m.rotation.x=-Math.PI/2;m.position.y=y;G.add(m);return m};
  flat(AR*2.2,psMat('#120002',.6),.09);
  const disc=flat(AR,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),.15);
  const bt=psTex(64,256,x=>{for(let i=0;i<64;i++){const g2=x.createLinearGradient(0,256,0,0),o=Math.sin(i/63*Math.PI)**3;g2.addColorStop(0,'rgba(255,90,80,'+o+')');g2.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g2;x.fillRect(i,0,1,256)}});
  const add=o=>new T.MeshBasicMaterial(Object.assign({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2},o));
  const beams=[];for(let k=0;k<40;k++){const a=k*.15708,h=12+(k*7%11),m=new T.Mesh(new T.PlaneGeometry(2.2+(k%3),h),add({map:bt,opacity:.4}));const r=AR*(k%4?.98:.82);m.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);m.rotation.y=Math.PI/2-a;G.add(m);beams.push(m)}
  const bg=new T.BoxGeometry(1,1,1),core=add({color:'#ffb0a8'}),halo=add({color:'#ff0000',opacity:.55});
  const bolts=[0,1,2].map(()=>{const B=new T.Group();for(let n=0;n<12;n++){const q=new T.Group(),c=new T.Mesh(bg,core),h=new T.Mesh(bg,halo);c.scale.set(.18,.18,1);h.scale.set(.7,.7,1);q.add(c,h);B.add(q)}G.add(B);return B});
  const v0=new T.Vector3(),v1=new T.Vector3();
  function zap(B){
    const a=B.userData.a,x=Math.cos(a)*AR*.95,z=Math.sin(a)*AR*.95;v0.set(x,.3,z);
    B.children.forEach((q,n)=>{const k=(n+1)/12,j=n==11?0:2.4;v1.set(x+(Math.random()-.5)*j,.3+k*30,z+(Math.random()-.5)*j);q.position.copy(v0).add(v1).multiplyScalar(.5);q.scale.z=v0.distanceTo(v1);q.lookAt(v1);v0.copy(v1)});
  }
  return{G,disc,beams,bolts,zap};
})();
const redParts=a=>['amSwitch','amGround','amBolts','amDome'].flatMap(k=>[].concat(a.r[k]||[]));
function redTint(a,on){
  redParts(a).forEach(o=>o.traverse(m=>{const c=m.material&&m.material.color;if(!c)return;
    if(on){if(!m.userData.c0)m.userData.c0=c.clone();c.set('#ff1a24')}else if(m.userData.c0){c.copy(m.userData.c0);delete m.userData.c0}}));
}
const poseRD=pose;
pose=function(a){
  poseRD(a);
  if(a.ch!='Amin'||!a.r.amArena)return;
  const on=a.amDom>0;
  redTint(a,on);
  if(!on)return;
  const q=a.r;q.amArena.visible=false;
  q.amMarks.concat(q.amLines).forEach(m=>m.material.color.set('#ff2a2a'));
};
const renderRD=render;
render=function(){
  const a=g&&s&&sel.style.display=='none'&&[g,s].find(f=>f.ch=='Amin'&&f.amDom>0);
  RD.G.visible=!!a;
  if(a){
    const fade=Math.min(1,a.amDom/60,(AMD.time-a.amDom+1)/40);
    RD.disc.scale.setScalar(.3+.7*fade);RD.disc.rotation.z=fr*.004;
    RD.beams.forEach((m,k)=>m.material.opacity=fade*(.3+.18*Math.sin(fr*.09+k*1.7)));
    RD.bolts.forEach((B,k)=>{const t=(fr+k*17)%52;B.visible=t<15;if(!B.visible)return;if(t==0||B.userData.a==null)B.userData.a=Math.random()*6.283;if(fr%3==0||t==0)RD.zap(B)});
  }
  renderRD();
};
