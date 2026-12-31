// ===== شعاع أمين الكهربائي: تتبّع خفيف + خط تحذير + شكل وتأثير جديد (الضرر والتهدئة كما هي) =====
{const LOCK=29,TURN=.025;
 const casting=a=>a.ch=='Amin'&&a.act=='amZ'&&!a.amCast&&!a.fly&&!a.frz&&a.stun<=0;
 const updB=upd;upd=function(a,b,i){const sh=a.amSh||0,r=updB(a,b,i);
  if(a.ch!='Amin'||!b)return r;
  if(casting(a)&&a.t<LOCK){const d=Math.atan2(b.x-a.x,b.z-a.z)-a.yaw;a.yaw+=Math.max(-TURN,Math.min(TURN,Math.atan2(Math.sin(d),Math.cos(d))))}
  if((a.amSh||0)>sh+10){ /* إصابة */
   ['#ffffff','#5fd0ff','#2a6bff'].forEach((c,k)=>{ring(b.x,b.y+1+k*1.5,b.z,c);pt(b.x,b.y+2.5,b.z,28-k*6,c,1.5,.9,30,1.3)});
   flash=3;shake=Math.max(shake,1.2)}
  return r};
 const mat=(c,o,add)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:2,blending:add?T.AdditiveBlending:T.NormalBlending});
 const flat=(c,o,add)=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);g.translate(0,0,.5);return new T.Mesh(g,mat(c,o,add))};
 const poseB=pose;pose=function(a){poseB(a);const q=a&&a.r;if(!a||a.ch!='Amin'||!q||!q.amBeam||!q.amDome)return;
  let x=q.amB2;
  if(!x){x=q.amB2={warn:flat('#ff5a5a',.35),burn:flat('#101018',.6),ball:new T.Mesh(new T.SphereGeometry(1,16,12),mat('#bfeaff',.9,true)),t:-999,was:0};
   [x.warn,x.burn,x.ball].forEach(m=>{m.visible=false;scene.add(m);q.amDome.push(m)})}
  const wind=casting(a)&&!(a.amBT>0)&&a.t>=12&&a.t<46;
  x.warn.visible=x.ball.visible=wind;
  if(wind){const k=Math.min(1,(a.t-12)/30),o=amHand(a);
   x.warn.position.set(a.x,a.y+.15,a.z);x.warn.rotation.y=a.yaw;x.warn.scale.set(5.2,1,30);
   x.warn.material.opacity=a.t<LOCK?.18+.1*Math.sin(fr*.4):.5; /* يثبت ويغمق = تفادى الآن */
   x.ball.position.set(o.x,o.y,o.z);x.ball.scale.setScalar(.2+k*1.1+Math.sin(fr*.9)*.12);
   if(fr%2==0)pt(o.x,o.y,o.z,3,'#ffffff',.8,.4,16,.9)}
  const on=a.amBT>0;
  if(on){if(!x.was){x.t=fr;x.burn.position.set(a.x,a.y+.1,a.z);x.burn.rotation.y=a.yaw;x.burn.scale.set(1.6,1,a.amLen)}
   const c=q.amBeam.children;c[0].scale.set(.75,.75,1);c[1].scale.set(.6,.6,1);c[2].scale.set(.7,.7,1);
   /* صاعقتان حلزونيتان */
   const o=amHand(a),fX=Math.sin(a.yaw),fZ=Math.cos(a.yaw),n=15;
   for(let s=0;s<2;s++){const P=k=>{const u=a.amLen*k/n,an=k*1.1-fr*.6+s*Math.PI,R=k?1+(Math.random()-.5)*.5:0;
      return new T.Vector3(o.x+fX*u+fZ*Math.cos(an)*R,o.y+Math.sin(an)*R,o.z+fZ*u-fX*Math.cos(an)*R)};
    let p0=P(0);for(let k=0;k<n;k++){const p1=P(k+1),m=q.amArcs[s*n+k];m.position.copy(p0).add(p1).multiplyScalar(.5);m.scale.set(1.6,1.6,p0.distanceTo(p1));m.lookAt(p1);p0=p1}}}
  x.was=on;
  const age=fr-x.t;x.burn.visible=age>=0&&age<120;x.burn.material.opacity=.6*(1-age/120)}}
