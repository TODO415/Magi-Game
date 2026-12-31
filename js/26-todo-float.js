// ===== هيئة الروح: طفو وحركة مثل الفيديو (بلا أجنحة) — شكلي فقط =====
{const p0=pose;pose=function(a){const q=a&&a.r;
 if(q&&q.tdLift!=null){q.body.position.y-=q.tdLift;q.body.rotation.x-=q.tdLean;q.tdLift=null}
 p0(a);
 if(!q||!q.tdSpParts||!q.tdSpParts[0].visible){if(q)q.tdPx=null;return}
 const v=q.tdPx==null?0:Math.min(1,Math.hypot(a.x-q.tdPx,a.z-q.tdPz)/.18);q.tdPx=a.x;q.tdPz=a.z;
 q.tdV=(q.tdV||0)+(v-(q.tdV||0))*.12;const m=q.tdV,s=Math.sin(fr*.07);
 q.tdLift=1.15+s*.22+m*.15;q.tdLean=.04+m*.22; /* يرتفع ويميل للأمام وهو يتحرك */
 q.body.position.y+=q.tdLift;q.body.rotation.x+=q.tdLean;
 /* رجل مرفوعة للأمام ورجل متدلية */
 q.lR.rotation.set(-.95+m*.2+Math.sin(fr*.07-1)*.09,0,-.05);
 q.lL.rotation.set(.12+m*.3+Math.sin(fr*.07-2)*.08,0,.05);
 if(!a.act&&!a.gdOn)[q.aL,q.aR].forEach(g=>{const d=Math.sign(g.position.x);g.rotation.set(m*.25+s*.05,0,d*(.32+Math.sin(fr*.07-.8)*.07))})}}
