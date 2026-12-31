/* ===== دفاع أمين: قبضتان أمام الوجه + دائرة سحرية تنكسر عند كسر الدفاع ===== */
{const SIZE=6.6,UP=new T.Vector3(0,-1,0);let TEX=null;const live=new Set();
 function draw(inner){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.translate(512,512);
  x.strokeStyle=x.fillStyle='#ffe6ad';x.shadowColor='#ffae2b';x.shadowBlur=14;x.lineCap='round';
  const P=Math.PI*2,at=(r,u)=>[Math.sin(u*P)*r,-Math.cos(u*P)*r];
  const ring=(r,w,cx=0,cy=0)=>{x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,P);x.stroke()};
  const poly=(r,n,step,w,off=0)=>{x.lineWidth=w;x.beginPath();for(let k=0;k<=n;k++){const p=at(r,off+k*step/n);k?x.lineTo(...p):x.moveTo(...p)}x.stroke()};
  const band=(r,n,px,str)=>{x.font=px+'px serif';x.textAlign='center';x.textBaseline='middle';for(let k=0;k<n;k++){x.save();x.rotate(k/n*P);x.fillText(str[k%str.length],0,-r);x.restore()}};
  if(!inner){ring(492,9);ring(474,3);band(446,64,34,'ΑΔΘΛΞΠΣΦΨΩαβγδζηθλμξπ');ring(418,5);ring(402,2);
   for(let k=0;k<72;k++){x.lineWidth=k%6?2:6;x.beginPath();x.moveTo(...at(402,k/72));x.lineTo(...at(k%6?388:372,k/72));x.stroke()}
   poly(372,5,2,6);ring(372,3);
   for(let k=0;k<5;k++){const[px,py]=at(372,k/5);x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,62,0,P);x.fill();x.restore();
    ring(62,6,px,py);ring(46,2,px,py);x.font='52px serif';x.fillText('☉☽♁♄♃'[k],px,py)}}
  else{ring(250,6);ring(232,2);band(208,30,30,'✦ΔΘ·ΨΩ◇λ·');ring(184,4);poly(184,3,1,5);poly(184,3,1,5,.5);ring(92,5);poly(92,4,1,3);poly(92,4,1,3,.125);ring(38,8);
   x.beginPath();x.arc(0,0,14,0,P);x.fill()}
  const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
 const mat=map=>new T.MeshBasicMaterial({map,transparent:true,opacity:0,depthWrite:false,side:2});
 /* 30 شظية: كل واحدة قطعة من صورة الدائرة نفسها */
 function shards(map){const list=[];for(let ringN=0;ringN<3;ringN++)for(let k=0;k<10;k++){
   const r0=ringN/3*.5,r1=(ringN+1)/3*.5,u0=(k+ringN*.33)/10*Math.PI*2,u1=u0+Math.PI/5;
   const pts=[[r0,u0],[r1,u0],[r1,(u0+u1)/2],[r1,u1],[r0,u1]].map(([r,u])=>[Math.cos(u)*r,Math.sin(u)*r]);
   const cx=pts.reduce((s,p)=>s+p[0],0)/5,cy=pts.reduce((s,p)=>s+p[1],0)/5,pos=[],uv=[];
   for(const tri of[[0,1,2],[0,2,3],[0,3,4]])for(const n of tri){const p=pts[n];pos.push((p[0]-cx)*SIZE,(p[1]-cy)*SIZE,0);uv.push(p[0]+.5,p[1]+.5)}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   const m=new T.Mesh(geo,mat(map));m.userData={home:new T.Vector3(cx*SIZE,cy*SIZE,0),v:new T.Vector3(),w:0};list.push(m)}
  return list}
 function build(q){if(!TEX)TEX=[draw(false),draw(true)];
  const G=new T.Group(),out=new T.Mesh(new T.PlaneGeometry(SIZE,SIZE),mat(TEX[0])),inn=new T.Mesh(new T.PlaneGeometry(SIZE,SIZE),mat(TEX[1]));
  inn.position.z=.12;G.add(out,inn);const B=new T.Group();B.add(...shards(TEX[0]),...shards(TEX[1]));G.visible=B.visible=false;scene.add(G,B);
  q.amGC={G,out,inn,B,A:0,bt:0,broken:false,last:fr,posed:false};live.add(q.amGC)}
 function shatter(a,C){C.G.updateMatrixWorld(true);C.B.position.copy(C.G.position);C.B.rotation.set(0,a.yaw,0);
  C.B.children.forEach(m=>{const U=m.userData;m.position.copy(U.home);m.rotation.set(0,0,0);
   U.v.set(U.home.x*.07+(Math.random()-.5)*.12,U.home.y*.07+Math.random()*.15,.1+Math.random()*.3);U.w=(Math.random()-.5)*.4});
  C.bt=50;C.B.visible=true;C.A=0;C.G.visible=false;
  const x=C.G.position.x,y=C.G.position.y,z=C.G.position.z;pt(x,y,z,40,'#ffe6ad',1.1,.8,32,1.3);ring(x,y,z,'#ffd36a');shake=Math.max(shake,.7)}
 const pose0g=pose;pose=function(a){pose0g(a);const q=a&&a.r;if(!a||a.ch!='Amin'||!q||!q.body)return;
  if(!q.amGC)build(q);const C=q.amGC,dt=Math.max(0,Math.min(4,fr-C.last));C.last=fr;
  if(q.shield)q.shield.visible=false;
  const on=!!a.gdOn&&!a.fly&&!a.frz&&a.stun<=0&&a.hp>0;
  if(a.gb>0&&!C.broken)shatter(a,C);C.broken=a.gb>0;
  C.A=on?Math.min(1,C.A+.16*dt):Math.max(0,C.A-.2*dt);
  const e=C.A*C.A*(3-2*C.A);
  /* القبضتان أمام الوجه */
  if(on){[q.aL,q.aR].forEach(m=>{const s=m.position.x<0?-1:1,dir=new T.Vector3(s*.32-m.position.x,3.85-m.position.y,1.3).normalize();
     const from=new T.Quaternion().setFromEuler(new T.Euler(-1.4,0,0));
     m.quaternion.copy(from).slerp(new T.Quaternion().setFromUnitVectors(UP,dir),e)});
   if(q.amSword)q.amSword.visible=false;C.posed=true}
  else if(C.posed){C.posed=false;[q.aL,q.aR].forEach(m=>{m.rotation.y=0;m.rotation.z=0});if(q.amSword)q.amSword.visible=true}
  C.G.visible=C.A>.02;
  if(C.G.visible){const sz=a.sz||1;C.G.position.set(a.x+Math.sin(a.yaw)*2.7*sz,a.y+3*sz,a.z+Math.cos(a.yaw)*2.7*sz);
   C.G.rotation.set(0,a.yaw,0);C.G.scale.setScalar(sz*(.3+.7*e));C.out.rotation.z=fr*.012;C.inn.rotation.z=-fr*.025;
   const col=a.gp<20?'#ff7a6a':'#ffffff';[C.out,C.inn].forEach(m=>{m.material.color.set(col);m.material.opacity=.95*e})}
  if(C.bt>0){C.bt=Math.max(0,C.bt-dt);C.B.children.forEach(m=>{const U=m.userData;m.position.addScaledVector(U.v,dt);U.v.y-=.018*dt;m.rotation.x+=U.w*dt;m.rotation.y+=U.w*.7*dt;m.material.opacity=Math.min(1,C.bt/28)});
   C.B.visible=C.bt>0}};
 const clear0g=clear;clear=function(){live.forEach(C=>{scene.remove(C.G,C.B);[C.G,C.B].forEach(p=>p.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}}))});live.clear();return clear0g.apply(this,arguments)};
}
