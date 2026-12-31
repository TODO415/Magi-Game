// ===== هيكل جسم TODO: خصر أنحف، أطراف أرشق، أكتاف متناسقة (الألوان والملابس والرأس كما هي) =====
{const r0=rig;rig=function(ch){const o=r0(ch);if(ch!='TODO')return o;
 const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
 const slim=(m,x,z)=>{m.scale.x*=x;m.scale.z*=z;m.position.x*=x;m.position.z*=z};
 const torso=g=>g&&g.children.forEach(m=>{const y=m.position.y;if(!m.isMesh||y<1.4||y>3.45)return;
  slim(m,lerp(.72,.98,(y-1.9)/1.2),.86)}); /* ضيّق عند الخصر، عريض عند الصدر */
 const limb=(g,k)=>g&&g.children.forEach(m=>{if(m.isMesh)slim(m,k,k)});
 const P=o.tdSpParts||[];
 [o.body,P[0]].forEach(torso);
 [o.aL,o.aR,P[1],P[2]].forEach(g=>limb(g,.82));
 [o.lL,o.lR,P[3],P[4]].forEach(g=>limb(g,.83));
 [o.aL,o.aR].forEach(g=>g.position.x*=.93);
 if(o.tdCoat){o.tdCoat.sides.forEach(c=>{c.g.position.x*=.74;slim(c.g,.85,.88);c.g.position.x/=.85;c.g.position.z/=.88});o.tdCoat.back.scale.x*=.82}
 return o}}
