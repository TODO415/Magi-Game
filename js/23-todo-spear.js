// ===== رمح TODO أصغر (80%) — الشكل فقط =====
{const K=.8,r0=rig;rig=function(ch){const o=r0(ch);if(ch!='TODO')return o;
 if(o.wood)o.wood.scale.multiplyScalar(K);
 if(o.tdSpearGlow){o.tdSpearGlow.scale.multiplyScalar(K)}
 if(o.gspS)o.gspS.children.forEach(c=>{if(Math.abs(c.scale.x-.8)<.001)c.scale.multiplyScalar(K)});
 return o};
 const shrink=G=>G.children.forEach(c=>{c.scale.multiplyScalar(K);c.position.multiplyScalar(K)});
 TSP.forEach(shrink);PJ.forEach(p=>{if(p.type=='tspear')shrink(p.m)})}
