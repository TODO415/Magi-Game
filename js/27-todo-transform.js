// ===== مشهد تحوّل TODO: دوائر وأطياف + لهب أزرق، وعكسه عند انتهاء التحول (شكلي فقط) =====
{const L=110,P2=Math.PI*2;
const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);x.strokeStyle='#cfeeff';x.fillStyle='#fff';x.shadowColor='#4fb0ff';x.shadowBlur=8;
 [[58,3,[18,7]],[50,1,[]],[43,2,[4,5]]].forEach(([r,w,d])=>{x.lineWidth=w;x.setLineDash(d);x.beginPath();x.arc(0,0,r,0,7);x.stroke()});
 x.setLineDash([]);x.beginPath();x.arc(0,-24,7,0,7);x.fill();x.lineCap='round';x.strokeStyle='#fff';
 const L=(w,p)=>{x.lineWidth=w;x.beginPath();p.forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.stroke()};
 L(13,[[0,-12],[0,8]]);L(6,[[-22,-2],[-7,-12],[7,-12],[22,-18]]);L(7,[[-2,9],[-9,34]]);L(7,[[2,9],[11,32]]);
 return new T.CanvasTexture(c)})();
const am=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:2,depthWrite:false,blending:T.AdditiveBlending});
function build(q){const G=new T.Group(),rings=[],discs=[],fire=[];q.body.parent.add(G);
 [[1.5,.14],[2.6,.08],[3.9,.22],[5.2,.1],[6.3,.16]].forEach(([r,w],k)=>{const g=new T.Group();g.position.y=.14+k*.02;G.add(g);rings.push(g);
  for(let n=0;n<3;n++){const m=new T.Mesh(new T.RingGeometry(r,r+w,24,1,n*P2/3,P2/3*(k%2?.8:.62)),am('#bfe6ff',.8));m.rotation.x=-Math.PI/2;g.add(m)}});
 for(let k=0;k<12;k++){const s=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));G.add(s);discs.push(s)}
 const cone=new T.ConeGeometry(1,1,6,1,true);cone.translate(0,.5,0);
 for(let k=0;k<16;k++){const m=new T.Mesh(cone,am(['#1f55ff','#39a8ff','#bfeaff'][k%3],.5));G.add(m);fire.push(m)}
 return q.tdTF={G,rings,discs,fire}}
const p0=pose;pose=function(a){const q=a&&a.r;
 if(q&&q.tdTL){q.body.position.y-=q.tdTL;q.tdTL=0}
 p0(a);
 if(!a||a.ch!='TODO'||!q||!q.tdSpParts)return;
 const on=a.tdAwkT>0;
 if(q.tdWas!=null&&on!=q.tdWas){q.tdT0=fr;q.tdDir=on}
 q.tdWas=on;
 const t=q.tdT0==null?L:fr-q.tdT0;
 if(t>=L||t<0){if(q.tdTF)q.tdTF.G.visible=false;return}
 const F=q.tdTF||build(q),k=t/L,env=Math.min(1,k*5,(1-k)*5),burn=Math.pow(Math.sin(Math.PI*k),.8);
 F.G.visible=true;
 /* الجسم يتبدّل في ذروة اللهب */
 const spirit=k<.5?!q.tdDir:q.tdDir;
 if(q.tdHuman)q.tdHuman.forEach(g=>g.visible=!spirit);
 q.tdSpParts.forEach(g=>g.visible=spirit);
 if(q.staff)q.staff.visible=!spirit&&k>.6;
 q.tdTL=env*1.7-(on?q.tdLift||0:0);q.body.position.y+=q.tdTL;
 F.rings.forEach((g,i)=>{g.rotation.y=fr*.02*(i%2?1:-1)*(1+i*.2);g.scale.setScalar(.2+.8*Math.min(1,k*4));g.children.forEach(m=>m.material.opacity=env*.8)});
 F.discs.forEach((s,i)=>{const out=i%2,an=i/12*P2+fr*.012*(out?-1:1),r=out?6:4.4,sc=(out?2.3:1.9)*Math.min(1,Math.max(0,k*5-i*.06));
  s.position.set(Math.cos(an)*r,(out?4.2:1.6)+Math.sin(fr*.05+i)*.3,Math.sin(an)*r);s.scale.set(sc,sc,1);s.material.opacity=env});
 F.fire.forEach((m,i)=>{const an=i*2.4+fr*.05,r=i<4?.15:.5+(i%4)*.22,f=.75+.25*Math.sin(fr*.4+i*1.7);
  m.position.set(Math.cos(an)*r,q.tdTL*.5+(i%3)*.2,Math.sin(an)*r);
  m.scale.set((i<4?1.25:.55)*burn,(i<4?6.8:3+(i%5)*.6)*burn*f,(i<4?1.25:.55)*burn);m.material.opacity=(i<4?.55:.45)*burn});
 if(fr%3==0)pt(a.x,a.y+2,a.z,2,i3(),.5,1,30,1.2);
 if(t==L>>1){ring(a.x,a.y+2.5,a.z,'#ffffff');ring(a.x,a.y+.3,a.z,'#39a8ff');flash=2;shake=Math.max(shake,.6)}};
const i3=()=>Math.random()<.5?'#39a8ff':'#dff4ff'}
