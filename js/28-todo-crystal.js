// ===== دفاع هيئة الروح: بلورة وحلقات نجوم بدل دوران الرمح (شكلي فقط) =====
{const P2=Math.PI*2,am=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:2,depthWrite:false,blending:T.AdditiveBlending});
const lm=(c,o)=>new T.LineBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending});
function build(q){const G=new T.Group(),C=new T.Group(),orb=[],water=[];q.body.parent.add(G);G.add(C);C.position.y=4;
 const geo=new T.OctahedronGeometry(3.7,0);C.add(new T.Mesh(geo,am('#1fb6d8',.2)),new T.LineSegments(new T.EdgesGeometry(geo),lm('#eafcff',.95)));
 /* خطوط داخلية ورؤوس مضيئة */
 const V=[[3.7,0,0],[0,0,3.7],[-3.7,0,0],[0,0,-3.7],[0,3.7,0],[0,-3.7,0]].map(v=>new T.Vector3(...v)),mid=[];
 [4,5].forEach(t=>{for(let k=0;k<4;k++)mid.push(V[t],V[k].clone().add(V[(k+1)%4]).multiplyScalar(.5))});
 C.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(mid),lm('#9fe8ff',.5)));
 const dot=new T.SphereGeometry(.17,6,5),dm=am('#fff1c8',1);V.forEach(v=>{const m=new T.Mesh(dot,dm);m.position.copy(v);C.add(m)});
 [[4.7,.35,.1],[5.1,-.3,-.25]].forEach(([r,rx,rz])=>{const tilt=new T.Group(),g=new T.Group();tilt.position.y=4;tilt.rotation.set(rx,0,rz);tilt.add(g);G.add(tilt);orb.push(g);
  const t=new T.Mesh(new T.TorusGeometry(r,.035,4,64),am('#ffd9a0',.9));t.rotation.x=Math.PI/2;g.add(t);
  for(let k=0;k<6;k++){const a=k/6*P2,pts=[[0,0],[.25,.7],[.55,.45],[.8,1.05]].map(([u,y])=>new T.Vector3(Math.cos(a+u*.5)*(r+.2),y*(k%2?1:-1),Math.sin(a+u*.5)*(r+.2)));
   g.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),lm('#ffe2b0',.7)));[1,3].forEach(i=>{const m=new T.Mesh(dot,dm);m.position.copy(pts[i]);m.scale.setScalar(.6);g.add(m)})}});
 for(let k=0;k<4;k++){const m=new T.Mesh(new T.RingGeometry(3+k*1.1,3.35+k*1.1,32,1,k*1.7,4.2),am('#1fa6c4',.4-k*.06));m.rotation.x=-Math.PI/2;m.position.y=.16+k*.02;G.add(m);water.push(m)}
 return q.tdCG={G,C,orb,water,t:0}}
const p0=pose;pose=function(a){p0(a);const q=a&&a.r;if(!a||a.ch!='TODO'||!q)return;
 const on=a.gdOn&&a.tdAwkT>0&&!a.water;
 if(!on){if(q.tdCG){q.tdCG.G.visible=false;q.tdCG.t=0}return}
 if(q.gsp)q.gsp.visible=false; /* لا دوران رمح في هيئة الروح */
 const F=q.tdCG||build(q),e=Math.min(1,++F.t/10);F.G.visible=true;
 F.C.scale.set(e,e*1.1,e);F.C.rotation.y=fr*.018;
 F.orb.forEach((g,i)=>g.rotation.y=fr*(i?-.022:.03));
 F.water.forEach((m,i)=>{m.rotation.z=fr*.02*(i%2?-1:1);m.scale.setScalar(e*(1+Math.sin(fr*.1+i)*.03))});
 if(fr%5==0)pt(a.x+(Math.random()-.5)*6,a.y+.4,a.z+(Math.random()-.5)*6,1,'#7fe8ff',.1,.5,32,.9)}}
