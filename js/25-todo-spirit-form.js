// ===== هيئة الروح لـ TODO السابقة على الجسم الجديد =====
{const V=(x,y,z)=>new T.Vector3(x,y,z);
const dark=new T.MeshLambertMaterial({color:'#262238',emissive:'#0c0a18'}),line2=new T.MeshBasicMaterial({color:'#14111f'}),
 white=new T.MeshBasicMaterial({color:'#e9f8ff'}),blue=new T.MeshBasicMaterial({color:'#6fbcff'}),
 aura=new T.MeshBasicMaterial({color:'#2f7dff',transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending}),
 fade=new T.MeshBasicMaterial({vertexColors:true});
const add=(g,geo,m,x,y,z,rz)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(rz)o.rotation.z=rz;g.add(o);return o};
const box=(g,w,h,d,m,x,y,z,rz)=>add(g,new T.BoxGeometry(w,h,d),m,x,y,z,rz);
/* طرف داكن يتدرّج إلى أزرق ثم أبيض مضيء */
const grad=(g,w,h,d,y,from,to)=>{const geo=new T.BoxGeometry(w,h,d,1,8,1),p=geo.attributes.position,c=[],A=new T.Color('#262238'),B=new T.Color('#4f8fe0'),C=new T.Color('#e9f8ff');
 for(let i=0;i<p.count;i++){const t=from+(to-from)*(.5-p.getY(i)/h),k=A.clone();if(t<.5)k.lerp(B,Math.max(0,t*2));else k.copy(B).lerp(C,Math.min(1,t*2-1));c.push(k.r,k.g,k.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3));return add(g,geo,fade,0,y,0)};
const flame=(g,x,y,z,r,h,rx,rz,m)=>{const o=add(g,new T.ConeGeometry(r,h,4),m,x,y,z);o.rotation.set(rx,0,rz);return o};
const hand=(g,x,y,z)=>{box(g,.3,.28,.26,white,x,y,z);[-.11,0,.11].forEach(f=>box(g,.075,.34,.09,white,x+f,y-.28,z+.05,f));box(g,.08,.22,.09,white,x+.2,y-.08,z,.6)};
const r0=rig;rig=function(ch){const o=r0(ch);if(ch!='TODO'||!o.tdSpParts)return o;
 const [B,AL,AR,LL,LR]=o.tdSpParts;
 /* نزيل الجذع القديم فقط؛ الرأس والشعر والرموز والأطياف تبقى */
 B.children.slice().forEach(c=>{const p=c.position;if(c.isMesh&&Math.abs(p.x)<.01&&Math.abs(p.z)<.05&&p.y>1&&p.y<3.6)B.remove(c)});
 box(B,1.36,.86,.72,dark,0,3.0,0);box(B,1.08,.6,.64,dark,0,2.28,0);box(B,1.16,.34,.7,dark,0,1.82,0);box(B,.4,.24,.4,dark,0,3.52,0);
 [AL,AR,LL,LR].forEach(g=>g.children.slice().forEach(c=>g.remove(c)));
 [AL,AR].forEach(g=>{grad(g,.46,.95,.48,-.45,0,.15);grad(g,.48,.78,.5,-1.3,.15,1);hand(g,0,-1.82,0)});
 [LL,LR].forEach(g=>{grad(g,.5,.9,.54,-.45,0,.05);grad(g,.48,.66,.52,-1.2,.05,1);
  [[0,0,.2,.6],[.13,.08,.12,.4],[-.14,-.06,.12,.44]].forEach(([x,z,r,h])=>flame(g,x,-1.53-h/2,z,r,h,Math.PI,x,white))});
 return o}}
