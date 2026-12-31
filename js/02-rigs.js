/* ---------- rigs ---------- */
/* boxes are darker towards the bottom (soft shading); every main part gets a black cartoon outline (a slightly bigger shell seen from inside) */
const INK=new T.MeshBasicMaterial({color:'#0c0710',side:T.BackSide}),GEO={};
const shade=g=>{g.computeBoundingBox();const p=g.attributes.position,a=g.boundingBox.min.y,h=g.boundingBox.max.y-a||1,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=.72+.34*(p.getY(i)-a)/h;c[i*3]=c[i*3+1]=c[i*3+2]=v}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const boxG=(w,h,d)=>GEO[w+','+h+','+d]||(GEO[w+','+h+','+d]=shade(new T.BoxGeometry(w,h,d)));
const inkG=(w,h,d)=>GEO['i'+w+','+h+','+d]||(GEO['i'+w+','+h+','+d]=new T.BoxGeometry(w+.14,h+.14,d+.14));
/* sky eyes: the frost burst itself hangs in the night sky as an eye (ragged frosted edge, radial frost, white veins) with a deep black space pupil that looks at the opponent */
const SKE=[],EYT=(()=>{const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return new T.CanvasTexture(c)};let sd=7;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const body=(()=>{let sd=23;const vr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const S=512,cvs=document.createElement('canvas');cvs.width=cvs.height=S;const x=cvs.getContext('2d'),c=S/2,R=S*.44;
 const edge=[];for(let k=0;k<=180;k++){const an=k/180*6.2832;edge.push(R*(.92+.025*Math.sin(an*5+1)+.025*Math.sin(an*11+2)+.03*Math.sin(an*23)+.04*(vr()-.5)))}edge[180]=edge[0];
 x.save();x.beginPath();edge.forEach((r,k)=>{const an=k/180*6.2832;x[k?'lineTo':'moveTo'](c+Math.cos(an)*r,c+Math.sin(an)*r)});x.closePath();x.clip();
 let g=x.createRadialGradient(c,c,0,c,c,R);g.addColorStop(0,'rgba(235,245,255,.95)');g.addColorStop(.25,'rgba(185,210,230,.8)');g.addColorStop(.75,'rgba(140,168,192,.62)');g.addColorStop(1,'rgba(200,220,236,.8)');x.fillStyle=g;x.fillRect(0,0,S,S);
 for(let k=0;k<900;k++){const an=vr()*6.2832,r0=vr()*R*.3,r1=r0+R*(.15+vr()*.75);x.strokeStyle='rgba('+(vr()<.5?'255,255,255':'170,195,215')+','+(.05+vr()*.18)+')';x.lineWidth=.6+vr()*2.2;x.beginPath();x.moveTo(c+Math.cos(an)*r0,c+Math.sin(an)*r0);x.lineTo(c+Math.cos(an+(vr()-.5)*.03)*r1,c+Math.sin(an+(vr()-.5)*.03)*r1);x.stroke()}
 for(let k=0;k<500;k++){const an=vr()*6.2832,d=Math.sqrt(vr())*R,px=c+Math.cos(an)*d,py=c+Math.sin(an)*d,rr=2+vr()*10;x.fillStyle='rgba('+(vr()<.6?'240,248,255':'90,115,140')+','+(.06+vr()*.14)+')';x.beginPath();x.ellipse(px,py,rr*2,rr*.7,an,0,6.2832);x.fill()}
 x.restore();
 for(let k=0;k<3200;k++){const kk=vr()*180|0,an=kk/180*6.2832+(vr()-.5)*.03,u=.84+vr()*.22,d=edge[kk]*u,rr=(.6+vr()*5*vr())*(1-Math.abs(u-.97)*4.5);if(rr<=0)continue;x.fillStyle='rgba(240,246,252,'+((u<1?.35:.2)+vr()*.5)+')';x.beginPath();x.ellipse(c+Math.cos(an)*d,c+Math.sin(an)*d,rr*(1+vr()*2),rr,an+vr()*3,0,6.2832);x.fill()}
 x.save();x.beginPath();edge.forEach((r,k)=>{const an=k/180*6.2832;x[k?'lineTo':'moveTo'](c+Math.cos(an)*r*.97,c+Math.sin(an)*r*.97)});x.clip();x.lineCap='round';for(let k=0;k<26;k++){let an=vr()*6.2832,d=R*(.08+vr()*.2),px=c+Math.cos(an)*d,py=c+Math.sin(an)*d;x.strokeStyle='rgba(255,255,255,'+(.25+vr()*.35)+')';x.lineWidth=1+vr()*1.5;x.beginPath();x.moveTo(px,py);
  const L=5+vr()*7|0;for(let q=0;q<L;q++){an+=(vr()-.5)*.5;const st=R*(.05+vr()*.08);px+=Math.cos(an)*st;py+=Math.sin(an)*st;x.lineTo(px,py);if(vr()<.3){x.moveTo(px,py);const b=an+(vr()<.5?1:-1)*(.5+vr()*.7);x.lineTo(px+Math.cos(b)*st*.8,py+Math.sin(b)*st*.8);x.moveTo(px,py)}}x.stroke()}
 x.restore();g=x.createRadialGradient(c,c,0,c,c,R*.22);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S,S);
 x.lineCap='round';x.lineJoin='round';
  const vein=(px,py,an,len,w,dep)=>{x.lineWidth=w;x.strokeStyle='rgba(255,255,255,'+(.45+.4*w/3)+')';x.beginPath();x.moveTo(px,py);let L=len;while(L>0){an+=(vr()-.5)*.6;const st=6+vr()*10;px+=Math.cos(an)*st;py+=Math.sin(an)*st;x.lineTo(px,py);L-=st;
    if(dep<3&&vr()<.16){x.stroke();vein(px,py,an+(vr()<.5?1:-1)*(.4+vr()*.6),L*.6,Math.max(.6,w*.6),dep+1);x.lineWidth=w;x.beginPath();x.moveTo(px,py)}}x.stroke()};
  for(let k=0;k<14;k++){const an=k/14*6.2832+(vr()-.5)*.3;vein(c+Math.cos(an)*R*.3,c+Math.sin(an)*R*.3,an,R*(.45+vr()*.25),2.4+vr()*1.2,0)}
  return new T.CanvasTexture(cvs)})();
 const iris=cv(256,256,(x,W)=>{const c=W/2,g=x.createRadialGradient(c,c,0,c,c,c);g.addColorStop(0,'#000000');g.addColorStop(.7,'#010104');g.addColorStop(.9,'#080a14');g.addColorStop(1,'rgba(10,14,26,0)');x.fillStyle=g;x.fillRect(0,0,W,W)});
 const stars=k=>cv(256,256,(x,W)=>{const c=W/2;for(let q=0;q<(k?40:60);q++){const an=r()*6.28,d=Math.sqrt(r())*c*.8,px=c+Math.cos(an)*d,py=c+Math.sin(an)*d,sz=r()<.12?1.6:.7;x.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';x.beginPath();x.arc(px,py,sz,0,6.28);x.fill()}
  if(!k){x.strokeStyle='rgba(220,225,240,.2)';x.lineWidth=.8;for(let q=0;q<3;q++){let px=c+(r()-.5)*c,py=c+(r()-.5)*c;x.beginPath();x.moveTo(px,py);for(let z=0;z<3;z++){px+=(r()-.5)*50;py+=(r()-.5)*50;x.lineTo(px,py)}x.stroke()}}});
 return{body,iris,s0:stars(0),s1:stars(1)}})();
function mkSkyEye(sd,size){const e=new T.Group(),k=new T.Group();k.scale.set(sd*size,size,1);e.add(k);let n=0;
 const mt=(map,op)=>new T.MeshBasicMaterial({map,color:'#ffffff',transparent:true,opacity:op,fog:false,depthWrite:false,side:2});
 const BG=new T.PlaneGeometry(2.27,2.27);
 const w=new T.Mesh(BG,mt(EYT.body,1));w.renderOrder=++n;k.add(w);
 const w2=new T.Mesh(BG,mt(EYT.body,.28));w2.position.z=.002;w2.scale.setScalar(.97);w2.rotation.z=1.3;w2.renderOrder=++n;k.add(w2);
 const ir=new T.Group();ir.position.z=.006;ir.scale.setScalar(.4);k.add(ir);const IG=new T.PlaneGeometry(2,2),CG=new T.CircleGeometry(.8,40);
 const ib=new T.Mesh(IG,mt(EYT.iris,1));ib.renderOrder=++n;const s0=new T.Mesh(CG,mt(EYT.s0,.9));s0.position.z=.002;s0.renderOrder=++n;const s1=new T.Mesh(CG,mt(EYT.s1,.7));s1.position.z=.003;s1.scale.setScalar(.8);s1.renderOrder=++n;
 const hal=new T.Mesh(new T.RingGeometry(1.05,1.09,64),new T.MeshBasicMaterial({color:'#f2f6ff',transparent:true,opacity:.4,fog:false,depthWrite:false,side:2}));hal.scale.y=.22;hal.rotation.z=-.08;hal.position.z=.004;hal.renderOrder=++n;
 ir.add(ib,s0,s1,hal);
 const q={e,w,w2,pu:ir,s0,s1,hal,sd,ph:SKE.length*1.7,lx:0,ly:0};SKE.push(q);return q}
function skyEyeAnim(){SKE.forEach(q=>{q.w.rotation.z=fr*.0008+q.ph;q.w2.rotation.z=1.3-fr*.0013;q.w2.material.opacity=.22+.08*Math.sin(fr*.012+q.ph);q.s0.rotation.z=fr*.0012;q.s1.rotation.z=-fr*.002;q.hal.rotation.z=-.08+Math.sin(fr*.01+q.ph)*.05;q.w.material.color.setScalar(.92+.08*Math.sin(fr*.015+q.ph));q.pu.position.x+=(q.lx*q.sd-q.pu.position.x)*.05;q.pu.position.y+=(q.ly-q.pu.position.y)*.05})}
function mkSpirit(o,cat){
 cat.rotation.order='YXZ';
 const sph=new T.SphereGeometry(1,12,8),cyl=new T.CylinderGeometry(1,1,1,6),ring=new T.RingGeometry(.55,1,14,1,0,5.2),disc=new T.CircleGeometry(1,12);
 const heart=(()=>{const h=new T.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.65,-.05,-.45,.5,0,.22);h.bezierCurveTo(.45,.5,.65,-.05,0,-.5);return new T.ShapeGeometry(h)})();
 const mat=(c,op,add,bs,dw)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,fog:false,depthWrite:!!dw,side:bs||T.DoubleSide,blending:add?T.AdditiveBlending:T.NormalBlending});
 /* every static part sharing a material is merged into one mesh (a few draw calls instead of ~70) */
 const batcher=par=>{const bk=new Map(),tmp=new T.Object3D(),v=new T.Vector3();return{add(geo,m,p,sc,r){tmp.position.set(p?p[0]:0,p?p[1]:0,p?p[2]:0);tmp.scale.set(sc?sc[0]:1,sc?sc[1]:1,sc?sc[2]:1);tmp.rotation.set(r?r[0]:0,r?r[1]:0,r?r[2]:0);tmp.updateMatrix();let b=bk.get(m);if(!b)bk.set(m,b=[]);b.push([geo,tmp.matrix.clone()])},
  flush(){bk.forEach((arr,m)=>{const P=[],I=[];let off=0;arr.forEach(([geo,mx])=>{const pos=geo.attributes.position,idx=geo.index;for(let k=0;k<pos.count;k++){v.fromBufferAttribute(pos,k).applyMatrix4(mx);P.push(v.x,v.y,v.z)}if(idx)for(let k=0;k<idx.count;k++)I.push(idx.getX(k)+off);else for(let k=0;k<pos.count;k++)I.push(k+off);off+=pos.count});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);par.add(new T.Mesh(g,m))})}}};
 o.flk=[];o.spFl=[];o.spTail=[];o.spForm=[];
 const form=P=>{
  const G=new T.Group();cat.add(G);o.spForm.push(G);
  const mc={},M=(...a)=>{const k=a.join();return mc[k]||(mc[k]=mat(...a))};
  const BA=batcher(G),add=(geo,m,p,sc,r)=>BA.add(geo,m,p,sc,r);
  const B=M(P.body,P.bo,0,0,1),Bi=M(P.belly,.75),RM=M(P.rim,.6,0,T.BackSide),MK=M(P.mark,.95);
  const part=(p,sc)=>{add(sph,B,p,sc);add(sph,RM,p,sc.map(v=>v*1.17))};
  part([0,0,0],[.3,.37,.26]);part([0,.52,.1],[.41,.37,.37]);
  add(sph,Bi,[0,-.02,.12],[.19,.26,.17]);
  [-1,1].forEach(v=>{
   add(new T.ConeGeometry(.13,.62,4).translate(0,.31,0),B,[v*.34,.6,.04],null,[0,0,-v*1.25]);
   add(new T.ConeGeometry(.07,.38,4).translate(0,.19,0),B,[v*.17,.82,.02],null,[0,0,-v*.3]);
   add(cyl,B,[v*.36,.06,.14],[.05,.4,.05],[-.6,0,-v*.9]);add(sph,B,[v*.52,-.1,.28],[.09,.09,.09]);
   add(cyl,B,[v*.15,-.36,.12],[.075,.36,.075],[-.9,0,0]);add(sph,B,[v*.15,-.52,.3],[.1,.07,.14]);
   const ex=v*.165,ey=.56,ez=.445,ry=v*.3;
   add(disc,M(P.eyeRim,.95),[ex,ey,ez-.003],[.118,.158,1],[0,ry,0]);
   add(disc,M(P.eye,1),[ex,ey,ez],[.095,.135,1],[0,ry,0]);
   if(P.slit)add(disc,M('#2a1a00',1),[ex,ey,ez+.002],[.02,.115,1],[0,ry,0]);
   else add(disc,M('#ffffff',1),[ex+v*.01,ey+.035,ez+.002],[.045,.065,1],[0,ry,0]);
   const gl=glowS(P.eyeGlow,.8,.6,.6);gl.position.set(ex,ey,ez+.03);G.add(gl);
  });
  add(disc,M('#0a2a5a',.95),[.04,.37,.455],[.055,.04,1],[0,.1,0]);
  [[.02,.04,.272,.1,0],[.14,-.18,.225,.08,.5],[-.13,.2,.24,.07,-.4],[0,.8,.4,.07,0],[-.29,.45,.3,.06,-.8],[.29,.45,.3,.06,.8]].forEach(([x,y,z,sc,ry],k)=>add(ring,MK,[x,y,z],[sc,sc,1],[0,ry,k*1.3]));
  if(P.shards){const HM=M(P.hair,.95,0,0,1);[[-.32,.2,-.25,.14],[.34,.12,-.22,.11],[0,.3,-.34,.16],[-.1,-.15,-.3,.1]].forEach(([x,y,z,r])=>add(new T.OctahedronGeometry(r,0),HM,[x,y,z],[.7,1.5,.7],[.3,.5,.2]))}
  BA.flush();
  /* hair: two merged groups that flicker out of phase */
  const HM2=M(P.hair,.95,0,0,1);
  [0,1].forEach(w=>{const fg=new T.Group();fg.position.set(0,.75,0);G.add(fg);o.spFl.push(fg);const FB=batcher(fg);
   P.flame.forEach(([x,y,z,h,wd,rx,rz],k)=>{if(k%2==w)FB.add(new T.ConeGeometry(wd,h,P.facets).translate(0,h/2,0),HM2,[x,y-.75,z],null,[rx,0,rz])});FB.flush()});
  /* long curled tail ending in a heart (one swaying group, 3 draw calls) */
  const tg=new T.Group();tg.position.set(0,-.22,-.2);G.add(tg);o.spTail.push(tg);const BT=batcher(tg);
  const cv=new T.CatmullRomCurve3([[0,0,0],[0,-.22,-.3],[.06,-.6,-.4],[.3,-.86,-.22],[.58,-.8,.08],[.7,-.52,.2]].map(q=>new T.Vector3(q[0],q[1],q[2])));
  BT.add(new T.TubeGeometry(cv,14,.05,5,false),B);BT.add(new T.TubeGeometry(cv,14,.078,5,false),RM);
  BT.add(heart,B,[.7,-.45,.22],[.26,.26,1],[0,.5,.35]);BT.add(heart,M(P.rim,.55),[.7,-.45,.2],[.36,.36,1],[0,.5,.35]);BT.flush();
  const g1=glowS(P.glow,.6,2.8,2.8);g1.position.set(0,.2,0);G.add(g1);const g2=glowS(P.rim,.45,1.5,1.5);g2.position.set(0,.3,0);G.add(g2);
  for(let k=0;k<4;k++){const m=new T.Mesh(P.drop?new T.SphereGeometry(.055,6,5):new T.OctahedronGeometry(.07,0),M(P.flake,.95));G.add(m);o.flk.push(m)}
 };
 form({body:'#a9e6ff',bo:.97,belly:'#e6fbff',rim:'#e9fcff',mark:'#ffffff',hair:'#d8f6ff',facets:4,shards:1,eye:'#ffd814',eyeRim:'#fff3a0',slit:1,eyeGlow:'#ffe14a',glow:'#7fd8ff',flake:'#ffffff',flame:[[-.2,.84,0,.5,.09,-.5,.4],[-.08,.9,-.02,.62,.1,-.7,.15],[.06,.9,-.04,.66,.1,-.8,-.1],[.18,.86,-.02,.52,.09,-.55,-.35],[0,.8,-.2,.55,.12,-1.2,0],[-.3,.7,-.12,.45,.08,-1.0,.7],[.3,.7,-.12,.45,.08,-1.0,-.7]]});
 form({body:'#1f8cf0',bo:.9,belly:'#4fc3ff',rim:'#7ff4ff',mark:'#e8ffff',hair:'#3fd0ff',facets:6,drop:1,eye:'#f2ffff',eyeRim:'#7fe8ff',slit:0,eyeGlow:'#aef6ff',glow:'#2f9cff',flake:'#9fe8ff',flame:[[-.2,.84,0,.55,.1,-.5,.4],[-.08,.9,-.02,.7,.11,-.7,.15],[.06,.9,-.04,.74,.11,-.8,-.1],[.18,.86,-.02,.58,.1,-.55,-.35],[0,.8,-.2,.6,.13,-1.2,0],[-.3,.7,-.12,.5,.09,-1.0,.7],[.3,.7,-.12,.5,.09,-1.0,-.7],[-.22,-.1,-.2,.5,.08,-1.3,.5],[.2,-.1,-.2,.5,.08,-1.3,-.5]]});
 o.spForm[1].visible=false;
}
/* water form: a spinning water tornado replaces the legs */
const TOR={};
function torTex(){if(TOR.tex)return TOR.tex;const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#5cbcff');g.addColorStop(.5,'#2f8fe8');g.addColorStop(1,'#1566c8');x.fillStyle=g;x.fillRect(0,0,256,128);
 x.strokeStyle='rgba(255,255,255,.8)';for(let k=0;k<9;k++){const y=k*14+6;x.lineWidth=2+k%3;x.beginPath();x.moveTo(0,y+8);x.bezierCurveTo(70,y-12,150,y+24,256,y+8);x.stroke()}
 x.strokeStyle='rgba(10,60,150,.5)';for(let k=0;k<7;k++){const y=k*18+12;x.lineWidth=3;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+14,170,y-12,256,y);x.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,1);return TOR.tex=t}
function mkTornado(o,root){
 const G=new T.Group();G.visible=false;root.add(G);o.tor=G;o.torR=[];
 const bodyM=TOR.bm||(TOR.bm=new T.MeshBasicMaterial({map:torTex(),transparent:true,opacity:.85,side:2,depthWrite:false}));
 const foamM=TOR.fm||(TOR.fm=new T.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:.9,depthWrite:false}));
 const puddleM=TOR.pm||(TOR.pm=new T.MeshBasicMaterial({color:'#2f9cff',transparent:true,opacity:.5,depthWrite:false,side:2}));
 const gc=TOR.gc||(TOR.gc=new T.CylinderGeometry(1.3,.38,2.2,18,1,true)),gp=TOR.gp||(TOR.gp=new T.CircleGeometry(1.7,22));
 const cone=new T.Mesh(gc,bodyM);cone.position.y=1.1;G.add(cone);o.torC=cone;
 const pd=new T.Mesh(gp,puddleM);pd.rotation.x=-Math.PI/2;pd.position.y=.05;G.add(pd);
 const arc=(key,r,tube,len,y,sp)=>{const geo=TOR[key]||(TOR[key]=new T.TorusGeometry(r,tube,5,24,len));const m=new T.Mesh(geo,foamM);m.rotation.x=Math.PI/2;const h=new T.Group();h.position.y=y;h.add(m);G.add(h);o.torR.push({h,s:sp})};
 for(let n=0;n<7;n++){const f=n/6,y=.3+f*1.85,r=.38+.418*y+.06;arc('a'+n,r,.08+f*.05,4+((n*37)%10)*.2,y,.2-f*.09+(n%2)*.03)}
 arc('g1',1.35,.07,5,.08,-.12);arc('g2',1.8,.05,3.4,.07,.09);
}
/* ---------- Abdelah transformation cinematic ---------- */
const TFN=180,tfE=x=>x*x*(3-2*x),tfC=(v,a,b)=>Math.max(a,Math.min(b,v));
function crackGeo(seed,R,w0,nm){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647,P=[];
 const seg=(x0,z0,x1,z1,w,w2)=>{const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;P.push(x0+nx*w,0,z0+nz*w,x0-nx*w,0,z0-nz*w,x1+nx*w2,0,z1+nz*w2,x0-nx*w,0,z0-nz*w,x1-nx*w2,0,z1-nz*w2,x1+nx*w2,0,z1+nz*w2)};
 const walk=(x,z,an,wr,d)=>{for(let n=0;n<30&&wr>.1&&Math.hypot(x,z)<R;n++){const L=R*(.07+r()*.08),a2=an+(r()-.5)*1.1,x1=x+Math.sin(a2)*L,z1=z+Math.cos(a2)*L,w2=wr*.84;seg(x,z,x1,z1,w0*wr,w0*w2);if(d<2&&r()<.3)walk(x1,z1,a2+(r()<.5?-1:1)*(.5+r()*.6),wr*.65,d+1);x=x1;z=z1;an=a2;wr=w2}};
 for(let k=0;k<nm;k++)walk(0,0,k*6.283/nm+r()*.4,1,0);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));return g}
function mkTfx(){const G=new T.Group(),H=28,X={g:G},M=(c,o,bl,sd)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:bl?T.AdditiveBlending:T.NormalBlending,depthWrite:false,side:sd||2});
 G.visible=false;scene.add(G);
 const tx=(()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,90,20,0)');gr.addColorStop(.4,'rgba(255,110,30,.6)');gr.addColorStop(1,'rgba(255,238,175,1)');x.fillStyle=gr;x.fillRect(0,0,4,128);return new T.CanvasTexture(c)})();
 const cyl=(rt,rb,h,sg,hs,jit)=>{const g2=new T.CylinderGeometry(rt,rb,h,sg,hs,true),p=g2.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),an=Math.atan2(z,x),n=1+jit*(Math.sin(an*5+y*.45)*.6+Math.sin(an*9-y*.8)*.4);p.setX(i,x*n);p.setZ(i,z*n)}g2.translate(0,-h/2,0);return g2};
 X.top=new T.Group();X.top.position.y=H;G.add(X.top);
 X.shell=new T.Mesh(cyl(4.6,5.4,H,22,14,.16),M('#0a0204',.94));X.rim=new T.Mesh(cyl(4.95,5.75,H,22,14,.16),M('#ff5a14',.55,1,1));X.top.add(X.shell,X.rim);
 X.fl=[[3.5,1.4,17,'#ffffff',.95],[4.4,2.3,21,'#ff8a1a',.8],[5.1,3.1,24,'#ff4a10',.55]].map(([rb,rt,h,c,o],k)=>{const g2=cyl(rt,rb,h,k?9:7,6,.3);g2.translate(0,h,0);const m=new T.Mesh(g2,new T.MeshBasicMaterial({map:tx,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:2}));m.userData.o=o;G.add(m);return m});
 X.pool=new T.Mesh(new T.CircleGeometry(7,32),new T.MeshBasicMaterial({map:glowTex,color:'#ff9a2a',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));X.pool.rotation.x=-Math.PI/2;X.pool.position.y=.07;G.add(X.pool);
 X.sp=[];for(let k=0;k<18;k++){const m=new T.Mesh(new T.ConeGeometry(.55,2.8,4).translate(0,1.4,0),new T.MeshBasicMaterial({color:'#0a0204'})),an=k*.349+(k%2)*.1,r=5.2+(k%3)*.5;m.position.set(Math.sin(an)*r,0,Math.cos(an)*r);m.rotation.set(Math.cos(an)*.5,0,-Math.sin(an)*.5);m.userData.h=.7+(k%4)*.3;m.visible=false;G.add(m);X.sp.push(m)}
 X.rp=[0,1,2].map(()=>{const m=new T.Mesh(new T.RingGeometry(.93,1,56),M('#ffd2a0',.7,1));m.rotation.x=-Math.PI/2;m.position.y=.1;G.add(m);return m});
 X.bu=[];for(let k=0;k<14;k++){const m=new T.Mesh(new T.SphereGeometry(1,10,8),M(k%3?'#ff6a1a':'#ffb43c',.9,1)),h=new T.Mesh(new T.SphereGeometry(.28,6,5),M('#fff2c0',.9,1));h.position.set(-.38,.4,.55);m.add(h);m.visible=false;G.add(m);X.bu.push(m)}
 X.rift=new T.Group();X.rift.position.y=H-1.5;X.rift.visible=false;G.add(X.rift);
 const vd=new T.Mesh(new T.CircleGeometry(27,44),M('#06010a',.9));vd.rotation.x=Math.PI/2;X.rift.add(vd);
 X.cr1=new T.Mesh(crackGeo(7,27,1.5,9),M('#5a0a0a',.95));X.cr1.position.y=-.1;X.cr2=new T.Mesh(crackGeo(7,27,.5,9),M('#ff6a1a',.95,1));X.cr2.position.y=-.2;X.rift.add(X.cr1,X.cr2);
 X.rg=glowS('#ff3a10',0,1,1);X.rg.position.y=H-3;G.add(X.rg);
 X.gc=new T.Mesh(crackGeo(23,12,.32,10),M('#ff6a1a',.9,1));X.gc.position.y=.09;X.gc.visible=false;G.add(X.gc);
 return X}
function tfxUp(a,q){const X=q.tfx,on=a.act=='tf'&&a.ch=='BODY';X.g.visible=on;if(!on)return;
 const t=a.t,E=tfE,c=tfC,fl=1+.05*Math.sin(fr*.5),r1=E(c((t-22)/48,0,1)),e2=E(c((t-58)/36,0,1)),im=E(c((t-94)/16,0,1)),con=1-.6*E(c((t-146)/30,0,1)),br=E(c((t-150)/30,0,1));
 X.g.position.set(a.x,0,a.z);
 X.rift.visible=r1>.01;X.rift.scale.set(.06+.94*r1,1,.06+.94*r1);X.rift.rotation.y=fr*.0015;X.cr2.material.opacity=(.8+.2*Math.sin(fr*.4))*r1;
 X.rg.visible=r1>.01;X.rg.material.opacity=Math.min(1,(.5+.25*Math.sin(fr*.3)+br*.25)*r1);X.rg.scale.set(34*r1+1,34*r1+1,1);
 X.top.visible=e2>.01;X.top.scale.set(con*fl,Math.max(.001,e2),con*fl);X.top.rotation.y=fr*.01;X.rim.material.opacity=Math.min(1,.45+.2*Math.sin(fr*.35)+br*.35);
 X.fl.forEach((m,k)=>{m.visible=im>.01;const w=con*(1+.07*Math.sin(fr*.3+k*2));m.scale.set(w,Math.max(.001,im*(1+.05*Math.sin(fr*.4+k))),w);m.rotation.y=fr*(k%2?-.03:.02);m.material.opacity=m.userData.o*(.85+.15*Math.sin(fr*.5+k))});
 X.pool.visible=e2>.3;X.pool.scale.setScalar((.4+.6*e2)*con*(1+.05*Math.sin(fr*.4)));X.pool.material.opacity=Math.min(1,(.5+.4*im)*(1+br*.3));
 X.sp.forEach((m,k)=>{m.visible=im>.01;m.scale.set(1,Math.max(.001,m.userData.h*im*con*(.85+.15*Math.sin(fr*.3+k))),1)});
 X.rp.forEach((m,k)=>{const u=(fr*.016+k/3)%1,r=2.5+u*13;m.visible=t>8;m.scale.set(r,r,1);m.material.opacity=(1-u)*(.25+.5*Math.max(r1,e2))*(1-br*.7)});
 X.bu.forEach((m,k)=>{m.visible=e2>.92;const sp=.04+(k%3)*.018,y=2+((fr*sp+k*3.7)%24),an=k*2.4+fr*.012*(k%2?1:-1),rr=(1.1+(k%4)*.75)*con;m.position.set(Math.sin(an)*rr,y,Math.cos(an)*rr);m.scale.setScalar((.32+(k%5)*.11)*(.9+.1*Math.sin(fr*.3+k)))});
 X.gc.visible=im>.01;X.gc.scale.set(Math.max(.01,im),1,Math.max(.01,im));X.gc.material.opacity=.7+.3*Math.sin(fr*.3)}
function tfEnd(a){a.beast=1;a.beastT=900;flash=6;shake=.8;hs=14;ring(a.x,.4,a.z,'#ff7a1a');ring(a.x,2,a.z,'#ffd23c');ring(a.x,4,a.z,'#ff4a10');pt(a.x,1,a.z,30,'#ff6a1a',1.2,.8,40,1.6);bigFx(a.x,a.z)}
function tfSim(a){const t=a.t,x=a.x,z=a.z;
 if(t>=TFN){tfEnd(a);return}
 if(t<44&&t%3==0){const an=rnd()*6.28,r=1.5+rnd()*5;pt(x+Math.sin(an)*r,.3,z+Math.cos(an)*r,2,rnd()<.6?'#ff4a10':'#ffd23c',.1,.9,34,1.3)}
 if(t>=20&&t<TFN-24&&t%16==0){ring(x,.3,z,'#ff5a14');shake=Math.max(shake,t>=58?.4:.2)}
 if(t>=34&&t<TFN-10&&t%2==0&&a.r&&a.r.sword){const v=new T.Vector3(0,-2.6,0);a.r.sword.localToWorld(v);pt(v.x,v.y,v.z,1,rnd()<.5?'#ff7a1a':'#ffd23c',.1,.1,14,.9)}
 if(t==94){shake=1.1;flash=3;ring(x,.4,z,'#ffd23c');ring(x,.4,z,'#ff5a14');pt(x,.5,z,40,'#ff6a1a',1.5,.9,40,1.7)}
 if(t>94&&t<TFN-16&&t%3==0){const an=rnd()*6.28,r=rnd()*7;pt(x+Math.sin(an)*r,.3,z+Math.cos(an)*r,1,rnd()<.5?'#ff7a1a':'#ffd23c',.1,.8+rnd(),38,1.4)}
 if(t>=TFN-24&&t%4==0){const an=rnd()*6.28,r=6+rnd()*4;pt(x+Math.sin(an)*r,1+rnd()*4,z+Math.cos(an)*r,1,'#ffd23c',0,.1,16,1.1)}}
function tfCam(cx,cz){const f=[g,s].find(f=>f&&f.act=='tf'&&f.ch=='BODY');if(!f)return;const t=f.t,k=tfE(tfC(t/26,0,1))*(1-tfE(tfC((t-TFN+16)/16,0,1)));if(k<=0)return;
 const dx=cam.position.x-f.x,dz=cam.position.z-f.z,l=Math.hypot(dx,dz)||1,d2=21-5*tfE(tfC((t-100)/60,0,1)),L=(a,b)=>a+(b-a)*k;
 cam.position.set(L(cam.position.x,f.x+dx/l*d2),L(cam.position.y,2.2),L(cam.position.z,f.z+dz/l*d2));
 cam.lookAt(L(cx,f.x),L(2.4,3+11*tfE(tfC((t-18)/70,0,1))),L(cz,f.z))}
let TFV;function tfV(){TFV=TFV||document.getElementById('tfv');if(!TFV)return;const f=g&&[g,s].find(f=>f&&f.act=='tf'&&f.ch=='BODY');let v=0;if(f){const t=f.t;v=tfE(tfC(t/46,0,1))*(1-tfE(tfC((t-TFN+14)/14,0,1)))}TFV.style.opacity=v}
function rig(ch){const root=new T.Group(),body=new T.Group();root.add(body);const mats=[];
 const ink=[],fine=[];
 const mt=(col,hair,keep)=>{const m=new T.MeshLambertMaterial({color:col,vertexColors:true});mats.push({m,o:C(col),i:keep?C(col):hair?C('#fff'):C('#cfeeff').lerp(C(col),.2)});return m};
 const line=(m,geo,sc)=>{const l=new T.Mesh(geo,INK);if(sc)l.scale.setScalar(sc);m.add(l);ink.push(l);return m};
 const mesh=(geo,mat,p,par)=>{const m=new T.Mesh(geo,mat);m.position.set(...p);m.castShadow=true;(par||body).add(m);return m};
 const bx=(w,h,d,col,p,par,hair)=>line(mesh(boxG(w,h,d),mt(col,hair),p,par),inkG(w,h,d));
 /* small details: no outline, hidden in low quality */
 const dt=(w,h,d,col,p,par,rz,keep)=>{const m=mesh(boxG(w,h,d),mt(col,0,keep),p,par);m.castShadow=false;if(rz)m.rotation.z=rz;fine.push(m);return m};
 const spike=(r,h,col,p,rx,rz,hair,par)=>{const geo=shade(new T.ConeGeometry(r,h,4)),m=line(mesh(geo,mt(col,hair),p,par),geo,1.18);m.rotation.set(rx,0,rz);return m};
 const B=ch=='BODY',sk=ch=='BODY'?'#b63438':'#f0c8a0',su=B?sk:'#ece3cf',pa=B?'#4a0a10':'#2b3d63',ha=B?'#5a0a10':'#dbe7ff',hy='#f6f9ff';
 bx(B?1.6:1.5,1.8,B?.88:.8,su,[0,2.55,0]);
 if(B){bx(1.5,.42,.84,sk,[0,3.28,0]);[-1,1].forEach(v=>{bx(.72,.66,.8,sk,[v*.9,3.18,0]);dt(.5,.36,.06,'#a92d32',[v*.38,3.1,.45])});
  bx(1.72,.34,.96,'#2b1b14',[0,1.72,0]);dt(1.74,.06,.98,'#c9a23a',[0,1.84,0]);bx(.32,.26,.14,'#2b1b14',[.42,1.66,.5])}else bx(1.56,.36,.87,'#2b3d63',[0,1.84,0]);
 
 /* face */
 if(!B)bx(1.05,1.05,1.05,sk,[0,3.95,0]);
 if(!B){const ey=4;[-.25,.25].forEach(v=>{mesh(boxG(.3,.22,.04),mt('#ffffff'),[v,ey,.535]);mesh(boxG(.15,.19,.04),mt(B?'#5a0a10':'#1f9bff',0,1),[v*.88,ey-.01,.56]);if(!B)mesh(boxG(.045,.18,.03),mt('#06285a',0,1),[v*.88,ey-.01,.585]);dt(.05,.06,.02,'#ffffff',[v*.88+.04,ey+.04,.59],0,0,1);});
  if(!B)[-.25,.25].forEach(v=>dt(.34,.07,.05,'#6a7494',[v,4.17,.56],0,v>0?.16:-.16,1));
  if(B)dt(.15,.22,.1,'#e3b68e',[0,ey-.19,.56]);
  [-.57,.57].forEach(v=>dt(.12,.28,.24,sk,[v,ey-.05,0]))}
 if(!B){const lock=(pts,col,z,ry,x)=>{const sh=new T.Shape();pts.forEach(([u,v],i)=>i?sh.lineTo(u,v):sh.moveTo(u,v));
   const g0=new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false});g0.computeBoundingBox();const c=g0.boundingBox.getCenter(new T.Vector3()),geo=shade(g0.translate(-c.x,-c.y,-c.z)),
   m=mesh(geo,mt(col,1),[ry?x:c.x,c.y,ry?z-c.x*Math.sin(ry):z],body);if(ry)m.rotation.y=ry;line(m,geo,1.035);return m};
  /* soft layered white hair: dome, swept bangs, wavy side locks, flicked nape */
  bx(1.15,.55,1.15,ha,[0,4.6,-.04],0,1);
  [[[[-.05,4.93],[-.5,4.72],[-.57,4.3],[-.66,4.05],[-.4,4.3],[-.22,4.6]],hy,.56],
   [[[0,4.93],[-.3,4.62],[-.4,4.3],[-.34,4.1],[-.2,4.42],[.08,4.7]],ha,.585],
   [[[.04,4.92],[-.08,4.55],[-.06,4.22],[.05,3.93],[.09,4.35],[.22,4.68]],hy,.61],
   [[[.05,4.92],[.2,4.55],[.22,4.2],[.33,4.34],[.4,4.62]],ha,.58],
   [[[.08,4.93],[.5,4.72],[.55,4.38],[.68,4.02],[.42,4.28],[.3,4.62]],hy,.565]].forEach(([p,c,z])=>lock(p,c,z,0,0));
  [-1,1].forEach(v=>{[[[[-.55,4.66],[-.05,4.66],[-.2,4.05],[-.48,3.5],[-.38,4.1]],hy,.58],[[[-.1,4.6],[.45,4.6],[.42,4.0],[.68,3.5],[.18,3.86]],ha,.6],[[[-.3,4.55],[.2,4.55],[.02,3.95],[.08,3.42],[-.18,3.9]],'#b9cdf2',.57]].forEach(([p,c,x])=>lock(p,c,0,v*1.5708,v*x))});
  [-.45,-.15,.15,.45].forEach((x,k)=>spike(.17,.7,k%2?hy:ha,[x,3.55,-.62],Math.PI-.35,x*.9,1));
  [[-.62,4.75,-.1,1.15],[.64,4.72,-.1,-1.2],[-.2,5.04,-.1,.55],[.25,5.0,-.2,-.8]].forEach(([x,y,z,r])=>spike(.09,.42,hy,[x,y,z],-.2,r,1))}
 /* hair */
  /* Abdelah head: tapered jaw, calm half-lidded eyes, shaggy dark-red hair with long loose bangs */
  if(B){
   const poly=(pts,depth,col,z,hair,ry,x,edge)=>{const sh=new T.Shape();pts.forEach(([u,v],i)=>i?sh.lineTo(u,v):sh.moveTo(u,v));
    const g0=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false});g0.computeBoundingBox();const c=g0.boundingBox.getCenter(new T.Vector3()),geo=shade(g0.translate(-c.x,-c.y,-c.z)),
     m=mesh(geo,mt(col,hair),[ry?x:c.x,c.y,ry?z-c.x*Math.sin(ry):z],body);if(ry)m.rotation.y=ry;if(edge)line(m,geo,edge);return m};
   const h2='#4a0a12',h3='#86141f';
   /* black flame-shaped tattoos (torso, back, arms, cheeks) */
   {const ink2='#1d0508',flame=[[-.5,-.14],[-.3,0],[-.1,.07],[.06,.1],[.04,.21],[.15,.09],[.31,.08],[.5,-.03],[.27,.02],[.08,-.015],[.15,-.15],[-.04,-.035],[-.27,-.07]];
    const tat=(par,u,v,z,w,h,rot,m,ry)=>{const c=Math.cos(rot),n=Math.sin(rot),sh=new T.Shape();flame.forEach(([a,b],i)=>{const x=a*w*(m||1),y=b*h,X=u+x*c-y*n,Y=v+x*n+y*c;i?sh.lineTo(X,Y):sh.moveTo(X,Y)});
     const o2=mesh(shade(new T.ExtrudeGeometry(sh,{depth:.014,bevelEnabled:false})),mt(ink2,0,1),[0,0,0],par);o2.castShadow=false;if(ry){o2.rotation.y=ry;o2.position.x=Math.sin(ry)*z}else o2.position.z=z};
    [-1,1].forEach(v=>{
     [[.45,3.14,.482,.76,.8,.5],[.62,2.66,.442,.95,.75,1.22],[.34,2.34,.442,.82,.75,-.7],[.55,2.06,.442,.6,.7,.8]].forEach(([x,y,z,w,h,r])=>tat(body,v*x,y,z,w,h,v*r,v));
     [[.42,3.05,.9,.85,.55],[.38,2.45,1.0,.85,-.75]].forEach(([x,y,w,h,r])=>tat(body,v*x,y,-.456,w,h,v*r,v));
    tat(body,v*.4,3.78,.512,.3,.3,v*.75,v);tat(body,v*.34,3.65,.512,.22,.22,v*.55,v)});
   }
   /* face with a narrow chin */
   poly([[-.52,4.56],[.52,4.56],[.53,3.92],[.42,3.7],[.15,3.51],[-.15,3.51],[-.42,3.7],[-.53,3.92]],1.02,sk,0,0,0,0,1.07);
   /* eyes: lowered upper lid, dark red iris */
   [-1,1].forEach(v=>{const x=v*.25;mesh(boxG(.27,.14,.04),mt('#ece6e2',0,1),[x,4.02,.515]);mesh(boxG(.13,.14,.04),mt('#5a1a1e',0,1),[x-v*.02,4.02,.53]);mesh(boxG(.055,.07,.03),mt('#14060a',0,1),[x-v*.02,4.015,.548]);
    mesh(boxG(.03,.03,.02),mt('#ffffff',0,1),[x+.015,4.045,.56]);mesh(boxG(.33,.045,.05),mt('#1c0b10',0,1),[x,4.1,.535]).rotation.z=v*.05;mesh(boxG(.22,.018,.04),mt('#6e171c',0,1),[x,3.935,.52]);
    mesh(boxG(.27,.035,.04),mt(h2,1),[x,4.24,.515]).rotation.z=v*.04;
    /* ears and earrings */
    bx(.11,.24,.2,sk,[v*.57,3.98,0]);mesh(boxG(.05,.07,.07),mt('#26232b',0,1),[v*.64,3.86,.03])});
   mesh(boxG(.045,.045,.03),mt('#b3121f',0,1),[.67,3.86,.03]);
   mesh(boxG(.045,.13,.03),mt('#8e2327',0,1),[.015,3.86,.515]);mesh(boxG(.17,.028,.03),mt('#3c080c',0,1),[0,3.685,.515]);
   /* hair volume */
   bx(1.14,.24,1.1,ha,[0,4.64,-.02],0,1);
   {const geo=shade(new T.SphereGeometry(.66,9,4,0,6.2832,0,1.5708)),m=line(mesh(geo,mt(ha,1),[0,4.7,-.04]),geo,1.05);m.scale.set(1,.55,.98)}
   bx(1.16,1.04,.24,h2,[0,4.09,-.56],0,1);
   /* bangs: curved locks swept from an off-centre parting, over one eye, forehead showing on the other side */
   [[[[.22,4.88],[-.16,4.84],[-.42,4.6],[-.52,4.22],[-.68,3.78],[-.38,4.12],[-.2,4.44],[.02,4.68]],.56,ha],
    [[[.22,4.86],[-.04,4.74],[-.22,4.46],[-.26,4.15],[-.42,3.86],[-.08,4.24],[.08,4.58]],.585,h3],
    [[[.24,4.84],[.06,4.62],[-.02,4.36],[-.03,4.08],[-.12,3.84],[.1,4.24],[.19,4.62]],.605,ha],
    [[[-.14,4.86],[-.52,4.74],[-.62,4.36],[-.58,3.92],[-.46,4.34],[-.3,4.62]],.545,h2],
    [[[.16,4.88],[.44,4.8],[.56,4.5],[.56,4.12],[.66,3.72],[.42,4.2],[.34,4.56]],.57,ha],
    [[[.22,4.84],[.34,4.6],[.4,4.28],[.3,3.88],[.45,4.22],[.44,4.62]],.595,h2],
    [[[.3,4.86],[.6,4.74],[.64,4.34],[.54,4.5]],.53,h3]].forEach(([p,z,c])=>poly(p,.035,c,z,1,0,0,1.05));
   /* flicks at the jaw and nape */
   [[[[-.5,4.1],[-.66,3.7],[-.94,3.46],[-.68,3.52],[-.56,3.26],[-.4,3.8]],-.2,ha],
    [[[.48,4.1],[.66,3.68],[.74,3.3],[.56,3.54],[.4,3.8]],-.22,ha],
    [[[-.45,3.9],[-.6,3.5],[-.8,3.2],[-.52,3.36],[-.3,3.75]],-.42,h2]].forEach(([p,z,c])=>poly(p,.07,c,z,1,0,0,1.06));
   /* side locks and shaggy nape */
   [-1,1].forEach(v=>{[[[[-.5,4.75],[-.12,4.75],[-.36,3.62]],ha,.6],[[[-.2,4.7],[.2,4.7],[.0,4.08]],h2,.59],[[[.08,4.6],[.5,4.6],[.44,3.5]],ha,.585]].forEach(([p,c,x])=>poly(p,.05,c,0,1,v*1.5708,v*x,1.06))});
   [[-.56,3.5,-.42,-.55],[-.34,3.34,-.56,-.25],[-.1,3.42,-.62,-.05],[.14,3.32,-.62,.1],[.38,3.42,-.56,.3],[.56,3.54,-.42,.55]].forEach(([x,y,z,r],k)=>spike(.15,.75,k%2?h2:ha,[x,y,z],Math.PI-.3,r,1));
   /* two curved horns */
   [-1,1].forEach(v=>{const P=[[.34,4.72],[.6,5.0],[.76,5.34],[.74,5.74]],R=[.2,.145,.085,.005],C=['#7c0f1d','#8d1a4e','#a8247f'];
    for(let k=0;k<3;k++){const [x0,y0]=P[k],[x1,y1]=P[k+1],geo=shade(new T.CylinderGeometry(R[k+1],R[k],Math.hypot(x1-x0,y1-y0)+.05,5)),m=line(mesh(geo,mt(C[k],0,1),[v*(x0+x1)/2,(y0+y1)/2,.2],body),geo,1.1);m.rotation.z=-v*Math.atan2(x1-x0,y1-y0)}
    spike(.09,.34,'#8d1a4e',[v*.76,5.02,.2],0,-v*1.15,0,body)});
   /* loose wisps sticking out of the crown */
   [[[[-.08,4.99],[-.36,5.18],[-.7,5.1],[-.38,5.09],[-.22,4.96]],0],
    [[[.02,5.0],[.1,5.22],[.36,5.32],[.21,5.18],[.17,5.0]],-.08],
    [[[.3,4.96],[.58,5.06],[.76,4.88],[.54,4.97],[.36,4.89]],.05],
    [[[-.48,4.82],[-.72,4.82],[-.86,4.62],[-.66,4.73],[-.5,4.68]],.1],
    [[[.5,4.74],[.74,4.66],[.82,4.38],[.68,4.57],[.5,4.58]],-.1]].forEach(([p,z],k)=>poly(p,.03,k%2?h3:ha,z,1));
  }
  if(!B){bx(1.16,1.05,.22,ha,[0,3.98,-.55],0,1);
  }
 /* TODO silver hair, never tied: shoulder length normally, down the whole back when awakened / water */
 let hairs=null;
 if(!B){const chain=(y,z,list)=>{const root0=new T.Group();body.add(root0);const js=[];let par=root0,ph=0;list.forEach(([w,h,d],k)=>{const j=new T.Group();j.position.set(0,k?-ph:y,k?0:z);par.add(j);bx(w,h,d,ha,[0,-h/2,0],j,1);[-.24,.22].forEach(q=>dt(w*.12,h*.92,d+.03,hy,[q*w,-h/2,0],j));js.push(j);par=j;ph=h});return{g:root0,js,end:par,h:ph}};
  const mid=chain(4.45,-.67,[[1.24,.75,.22],[1.2,.45,.18]]),long=chain(4.45,-.68,[[1.28,.95,.2],[1.4,.95,.18],[1.26,.85,.15]]);
  [-.4,0,.4].forEach(x=>spike(.2,.36,ha,[x,-.56,0],Math.PI,0,1,mid.end));
  [-.42,0,.42].forEach((x,k)=>spike(.22,k==1?.65:.48,ha,[x,-1.0,0],Math.PI,0,1,long.end));
  [-.62,.62].forEach(v=>{bx(.2,.7,.22,ha,[v,3.55,.18],mid.g,1);bx(.2,1.7,.22,ha,[v,3.1,.2],long.g,1)});
  mid.g.scale.set(1,.55,1);long.g.visible=false;hairs=[mid,long]}
 /* armour layers (BODY) / robe trim and cloak (TODO) */
 let cape=null;
 if(B){dt(.06,.9,.06,'#2b1b14',[-.3,1.2,.47]);dt(.06,.9,.06,'#2b1b14',[.3,1.2,.47])}
  else{const NV='#2b3d63',IV='#ece3cf',SL='#a9a69c';
   /* high open collar with silver edge */
   [-1,1].forEach(v=>{bx(.3,.3,.16,IV,[v*.4,3.45,.36]).rotation.z=-v*.25;dt(.32,.05,.18,SL,[v*.43,3.6,.37],0,-v*.25,1);dt(.05,.3,.18,NV,[v*.24,3.45,.37],0,-v*.25,1)});
   /* front closure and silver scroll embroidery */
   dt(.07,1.5,.04,NV,[0,2.65,.42],0,0,1);[3.15,2.88,2.61,2.34].forEach(y=>dt(.2,.05,.05,SL,[0,y,.43],0,0,1));
   [-1,1].forEach(v=>{[[.16,3.2,.34,.6],[.42,3.12,.34,-.35],[.55,2.9,.28,1.2],[.3,2.78,.3,.9],[.2,2.5,.34,1.35],[.42,2.36,.22,-.6],[.6,2.2,.3,.45]].forEach(([x,y,w,r])=>dt(w,.045,.03,SL,[v*x,y,.42],0,v*r,1))});
   /* wide navy belt with a silver buckle */
   bx(1.62,.38,.93,NV,[0,1.86,0]);[1.99,1.73].forEach(y=>dt(1.64,.04,.95,SL,[0,y,0],0,0,1));dt(.5,.26,.05,SL,[0,1.86,.48],0,0,1);dt(.3,.13,.05,NV,[0,1.86,.5],0,0,1);
   /* short pointed coat skirt, open at the front */
   [-1,1].forEach(v=>{bx(.56,.62,.1,IV,[v*.52,1.39,.42]).rotation.z=v*.1;bx(.34,.34,.1,IV,[v*.64,1.05,.42]).rotation.z=.785;dt(.06,.85,.04,SL,[v*.3,1.34,.49],0,v*.3,1);dt(.3,.045,.04,SL,[v*.56,1.3,.49],0,v*.7,1);bx(.1,.75,.82,IV,[v*.8,1.34,-.02]).rotation.z=v*.1});
   bx(1.5,.7,.1,IV,[0,1.36,-.44])}
  const limb=(w,h,col,px,py,hand,shoe)=>{const p=new T.Group();p.position.set(px,py,0);body.add(p);bx(w,h,w,col,[0,-h/2,0],p);
  if(hand){const fs=B?w*1.05:w*.9;bx(fs,fs,fs,sk,[0,-h-.1,0],p)}if(shoe)bx(w+.1,.35,1.1,'#222',[0,-h+.1,.2],p);return p};
 const aw=B?.6:.5,ax=B?1.12:1,lw=B?.72:.6;
 const o={ink,fine,cape,hairs,root,body,aL:limb(aw,B?1.7:1.5,B?sk:su,-ax,3.3,1),aR:limb(aw,B?1.7:1.5,B?sk:su,ax,3.3,1),lL:limb(lw,1.8,pa,-.5,1.8,0,1),lR:limb(lw,1.8,pa,.5,1.8,0,1),mats};
 if(B){[o.lL,o.lR].forEach(p=>{bx(.86,.95,.9,pa,[0,-1.25,0],p);dt(.05,1.5,.05,'#2e0508',[0,-.95,.46],p)});
  if(B){const flame=[[-.5,-.14],[-.3,0],[-.1,.07],[.06,.1],[.04,.21],[.15,.09],[.31,.08],[.5,-.03],[.27,.02],[.08,-.015],[.15,-.15],[-.04,-.035],[-.27,-.07]],
   tat=(par,u,y0,z,w,h,rot,m,ry)=>{const c=Math.cos(rot),n=Math.sin(rot),sh=new T.Shape();flame.forEach(([a,b],i)=>{const x=a*w*m,y=b*h,X=u+x*c-y*n,Y=y0+x*n+y*c;i?sh.lineTo(X,Y):sh.moveTo(X,Y)});
    const o2=mesh(shade(new T.ExtrudeGeometry(sh,{depth:.014,bevelEnabled:false})),mt('#1d0508',0,1),[0,0,0],par);o2.castShadow=false;if(ry){o2.rotation.y=ry;o2.position.x=Math.sin(ry)*z}else o2.position.z=z};
   [o.aL,o.aR].forEach((p,i)=>{const v=i?1:-1;[[-.48,1.25],[-1.18,-1.2]].forEach(([y,r],k)=>{const m=k%2?-v:v;tat(p,0,y,.302,.95,.8,r*m,m);tat(p,0,y-.12,-.316,.95,.8,r*m,m);tat(p,0,y-.05,.302,.95,.8,r*m,m,v*1.5708)})})}
  [0,1].forEach(k=>dt(.64,.1,.64,'#c01822',[0,-1.55-k*.12,0],o.aR));dt(.06,.7,.06,'#c01822',[.2,-1.95,.3],o.aR,.3);
  o.sword=new T.Group();o.sword.position.set(0,-1.8,0);o.sword.rotation.x=-1.9;o.aR.add(o.sword);
  const sm=c=>new T.MeshBasicMaterial({color:c}),sb=(g2,c,y)=>{const m=new T.Mesh(g2,sm(c));m.position.y=y;o.sword.add(m);return m};
  sb(new T.BoxGeometry(.22,.8,.22),'#3a2418',0);sb(new T.SphereGeometry(.18,6,5),'#7a2a10',.5);
  o.sword.children.slice().forEach(m=>{m.castShadow=true;const p=m.geometry.parameters;m.geometry.type=='BoxGeometry'?line(m,inkG(p.width,p.height,p.depth)):line(m,m.geometry,1.15)});
  /* lava blade: long curved needle, dark rim, glowing yellow core, burst at the guard, two rings wound around it */
  const bsh=(k,lk)=>{const pr=[[.55,.3],[1.2,.62],[2,.7],[3.2,.5],[4.4,.22],[5.6,0]],cx=y=>.2*Math.pow(y/5.6,2),sh=new T.Shape();
   sh.moveTo(cx(.55*lk)-.3*k,-.55*lk);pr.slice(1).forEach(([y,w])=>sh.lineTo(cx(y*lk)-w*k,-y*lk));for(let n=pr.length-2;n>=0;n--){const [y,w]=pr[n];sh.lineTo(cx(y*lk)+w*k,-y*lk)}sh.closePath();return sh};
  const bg=(k,lk,d)=>{const g2=new T.ExtrudeGeometry(bsh(k,lk),{depth:d,bevelEnabled:false});g2.translate(0,0,-d/2);return g2};
  const bm2=(geo,col,add,op)=>{const m=new T.Mesh(geo,add?new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false}):sm(col));o.sword.add(m);return m};
  bm2(bg(1,1,.14),'#241012');bm2(bg(.8,.97,.17),'#c0200a');o.core=bm2(bg(.5,.92,.2),'#ffb12a');o.hot=bm2(bg(.2,.88,.22),'#fff2b8');
  o.glow=[[1.6,.3,.2],[2.3,.34,.09]].map(([k,d,op])=>{const m=bm2(bg(k,1.04,d),'#ff5a14',1,op);return{m,op}});
  {const up=new T.Vector3(0,1,0),cy=-.62,ctr=bm2(new T.SphereGeometry(.3,10,8),'#ff8a2a',1,.9);ctr.position.y=cy;bm2(new T.SphereGeometry(.16,8,6),'#fff2b8').position.y=cy;
   [[0,1.5],[30,1.1],[60,1.3],[90,1.6],[120,1.3],[150,1.1],[180,1.5],[210,1.0],[330,1.0]].forEach(([deg,len])=>{const an=deg*Math.PI/180,d=new T.Vector3(Math.cos(an),Math.sin(an),0);
    [['#241012',.12,1,0],['#ff8a2a',.07,.9,1]].forEach(([c,r,f,ad])=>{const m=bm2(new T.ConeGeometry(r,len*f,4),c,ad,.85);m.position.set(d.x*len*f/2,cy+d.y*len*f/2,0);m.quaternion.setFromUnitVectors(up,d)})});
   [1,-1].forEach(v=>{const m=bm2(new T.ConeGeometry(.1,.9,4),'#241012');m.position.set(0,cy,v*.45);m.rotation.x=v*Math.PI/2})}
  {const m=bm2(new T.ConeGeometry(.13,.8,4),'#241012');m.position.y=.95}
  o.srings=[[0,.85,'#c01010',0,1],[2.4,1.0,'#ff6a1a',1,-1]].map(([ph,r,col,ad,dir])=>{const gp=new T.Group(),m=new T.Mesh(new T.TorusGeometry(r,.055,5,30),ad?new T.MeshBasicMaterial({color:col,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}):sm(col));m.rotation.x=Math.PI/2;gp.add(m);o.sword.add(gp);return{gp,ph,dir,r}});
  const gl=(op,col)=>new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false});
  o.halo=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ff6a1a',transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false}));o.halo.position.y=-2.8;o.sword.add(o.halo);
  o.sl=new T.PointLight('#ff6a1a',0,9);o.sl.position.set(0,-2.6,1.4);o.aR.add(o.sl);
  o.lvm=[[],[],[],[]];const ov=(w,h,d,y,par,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:'#ff5a14',transparent:true,opacity:.5,depthWrite:false}));m.position.y=y;m.visible=false;par.add(m);o.lvm[k].push(m)};
  ov(.98,1.9,1.0,-.9,o.lL,0);ov(.98,1.9,1.0,-.9,o.lR,0);ov(aw*1.3,1.95,aw*1.3,-.95,o.aL,1);ov(aw*1.3,1.95,aw*1.3,-.95,o.aR,1);ov(1.85,2.1,1.08,2.6,body,2);ov(1.14,1.14,1.14,4.05,body,3);
  o.bst=new T.Group();body.add(o.bst);
  o.tf=buildTF(o,body);
/* dragon-human fusion (beast form): dragon wings, horns, tail, claws, glowing eyes */
  const dM=c=>new T.MeshLambertMaterial({color:c,side:2}),dV=(a,b,c)=>new T.Vector3(a,b,c),dO=dM('#4a070c'),dL=addM('#ff7a1a',.85);
  const dBone=(par,p0,p1,th,mat)=>{const d=dV(p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]),m=new T.Mesh(new T.BoxGeometry(th,th,d.length()),mat);m.position.set((p0[0]+p1[0])/2,(p0[1]+p1[1])/2,(p0[2]+p1[2])/2);m.quaternion.setFromUnitVectors(dV(0,0,1),d.normalize());par.add(m);return m};
  o.mag=new T.Group();root.add(o.mag);o.magB=[];for(let k=0;k<30;k++){const m=new T.Mesh(new T.SphereGeometry(.22+(k%4)*.08,7,5),new T.MeshBasicMaterial({color:k%3?'#ff4a10':'#ffb428',transparent:true,opacity:.95,depthWrite:false}));m.visible=false;o.mag.add(m);o.magB.push({m,a0:k*2.399,h:.5+(k%5)*.9,r:4+(k%3)*1.4})}
  o.vsh=new T.Group();o.vsh.visible=false;scene.add(o.vsh);o.vshR=[];for(let k=0;k<12;k++){const r0=new T.Mesh(new T.DodecahedronGeometry(.45+(k%3)*.15,0),new T.MeshLambertMaterial({color:k%2?'#2a1210':'#3a1a14'})),lv=new T.Mesh(new T.DodecahedronGeometry(.3+(k%3)*.1,0),sm('#ff4a10'));lv.scale.setScalar(1.15);r0.add(lv);lv.position.set(.12,.08,.12);o.vsh.add(r0);o.vshR.push({m:r0,an:k*.5236,y:(k%3-1)*1.6})}
  o.vsh.add(glowS('#ff4a10',.55,9,9));
  /* beast eruption: giant aura while charging, then a fire pillar with shock rings, a mushroom cap and glowing cracks */
  o.aura=glowS('#ff5a14',0,1,1);o.aura.visible=false;scene.add(o.aura);o.aura2=glowS('#ffd23c',0,1,1);o.aura2.visible=false;scene.add(o.aura2);
  o.nk=new T.Group();o.nk.visible=false;scene.add(o.nk);{const N={};
   N.pil=new T.Mesh(new T.CylinderGeometry(1.5,2.4,1,14,1,true).translate(0,.5,0),addM('#ff8a1a',.7));N.core=new T.Mesh(new T.CylinderGeometry(.6,1,1,10,1,true).translate(0,.5,0),addM('#fff2c0',.95));
   N.rings=[3,7,12,18].map((y,k)=>{const m=new T.Mesh(new T.TorusGeometry(1,.16,6,40),addM(k%2?'#ffb43c':'#ff6a1a',.85));m.rotation.x=Math.PI/2;m.userData.y=y;return m});
   N.cap=new T.Mesh(new T.SphereGeometry(1,16,8),addM('#ff7a1a',.6));N.cl=new T.Mesh(new T.TorusGeometry(1,.35,8,36),new T.MeshBasicMaterial({color:'#6a2a12',transparent:true,opacity:.75,depthWrite:false}));N.cl.rotation.x=Math.PI/2;
   N.cr=[];for(let k=0;k<18;k++){const m=new T.Mesh(new T.BoxGeometry(1,.06,.22+(k%3)*.1).translate(.5,0,0),addM('#ffd23c',.9));m.rotation.y=k*.349+(k%2)*.12;m.position.y=.12;N.cr.push(m)}
   N.bg=glowS('#ff7a1a',.7,30,30);N.bg.position.y=6;N.lt=new T.PointLight('#ff7a1a',0,60);N.lt.position.y=6;
   o.nk.add(N.pil,N.core,...N.rings,N.cap,N.cl,...N.cr,N.bg,N.lt);o.nkP=N}o.tfx=mkTfx();o.tfg=o.tfx.g;
  o.dcore=glowS('#ff6a1a',.7,2.6,2.6);o.dcore.position.set(0,2.6,.7);o.dcore.visible=false;o.bst.add(o.dcore)}
 else{[o.aL,o.aR].forEach(p=>{bx(.62,.45,.66,'#ece3cf',[0,-.75,0],p);bx(.74,.34,.82,'#ece3cf',[0,-1.05,-.04],p);bx(.86,.28,.98,'#ece3cf',[0,-1.3,-.08],p);dt(.89,.06,1.01,'#a9a69c',[0,-1.2,-.08],p,0,1);dt(.8,.12,.9,'#f8f5ec',[0,-1.49,-.08],p,0,1)});
   [o.lL,o.lR].forEach(p=>{bx(.68,.85,.7,'#1b1d24',[0,-1.3,0],p);bx(.74,.13,.76,'#2e3240',[0,-.86,0],p);[-1.05,-1.25,-1.45].forEach((y,k)=>{dt(.3,.045,.03,'#a9a69c',[0,y,.36],p,.35,1);dt(.3,.045,.03,'#a9a69c',[0,y,.36],p,-.35,1)});bx(.72,.22,.34,'#2b3d63',[0,-1.72,.62],p)});
   /* ice spear (shared by the hand model and the spinning guard) */
  const spear=par=>{
   bx(.17,4.8,.17,'#8fcdf0',[0,-.2,0],par);[1.5,.3,-.9,-2.0].forEach(y=>dt(.25,.1,.25,'#e8fbff',[0,y,0],par));bx(.3,.55,.3,'#5fa8dd',[0,0,0],par);
   spike(.46,3.1,'#dff6ff',[0,3.75,0],0,0,0,0,par);dt(.06,1.5,.64,'#ffffff',[0,3.15,0],par);dt(.64,1.5,.06,'#cdeeff',[0,3.15,0],par);
   [-1,1].forEach(v=>{spike(.2,1.25,'#bfeeff',[v*.4,2.6,0],0,-v*.75,0,par);spike(.14,.8,'#9fe3ff',[v*.3,1.8,0],0,-v*1.9,0,par)});
   spike(.22,1,'#9fe3ff',[0,-3.1,0],0,Math.PI,0,par);
   const gl=glowS('#8fe4ff',.16,1.6,1.6);gl.position.set(0,3.4,0);par.add(gl)};
  const st=o.staff=new T.Group();st.position.set(0,-1.6,0);o.aR.add(st);const wood=o.wood=new T.Group();st.add(wood);spear(wood);
  o.tip=new T.Object3D();o.tip.position.set(0,5.3,0);wood.add(o.tip);
  /* water strikes (water form): flowing crescents with white foam, like the reference sheet */
  const wM=(c,o2)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o2,side:2,depthWrite:false});
  const wave=(r1,r2,s0,l0)=>{const G=new T.Group(),d=r2-r1;[[r1,r2,'#1c6fd6',.88,0],[r1+d*.22,r2-d*.3,'#4fbfff',.9,.03],[r1+d*.42,r2-d*.55,'#a8e8ff',.85,.05],[r2-d*.14,r2+d*.06,'#ffffff',.95,.06],[r1-d*.03,r1+d*.1,'#e8fbff',.8,.06]].forEach(([a1,a2,c,op,z])=>{const m=new T.Mesh(new T.RingGeometry(a1,a2,36,1,s0,l0),wM(c,op));m.position.z=z;m.userData.op=op;G.add(m)});return G};
  o.wv=[];{const w0=new T.Group();w0.position.y=2.6;const i0=wave(1.6,3.8,0,3.4);i0.rotation.x=-Math.PI/2;w0.add(i0);body.add(w0);o.wv.push(w0);
   const w1=new T.Group();w1.position.set(.3,2.8,.6);w1.rotation.y=Math.PI/2;const i1=wave(1.8,4,0,2.6);w1.add(i1);body.add(w1);o.wv.push(w1);w1.userData.in=i1;
   const w2=new T.Group();w2.position.y=2.4;const i2=wave(.8,2.8,Math.PI*.15,Math.PI*.7);i2.rotation.x=-Math.PI/2;const i3=wave(.5,2,Math.PI*.2,Math.PI*.6);i3.rotation.x=-Math.PI/2;i3.position.set(0,.9,-1.2);w2.add(i2,i3);body.add(w2);o.wv.push(w2);
   o.wv.forEach(w=>{w.visible=false;w.userData.t=0})}
  /* guard: snowflakes that gather into a shield (normal), a flowing water shield (water form) */
  o.ish=new T.Group();o.ish.visible=false;scene.add(o.ish);o.fl=[];{const fm=wM('#e8fbff',.95),fb=wM('#9fe3ff',.9),N=34;
   for(let k=0;k<N;k++){const f=new T.Group(),sz=.35+(k%3)*.12;[0,1.047,2.094].forEach(r=>{const m=new T.Mesh(new T.BoxGeometry(sz*2,.07,.05),k%4?fm:fb);m.rotation.z=r;f.add(m);[-1,1].forEach(sd=>{const t=new T.Mesh(new T.BoxGeometry(sz*.5,.05,.05),fm);t.position.x=sd*sz*.65;t.rotation.z=.8;m.add(t)})});
    const y=1-2*(k+.5)/N,rr=Math.sqrt(1-y*y),an=k*2.39996,P=new T.Vector3(Math.cos(an)*rr,y,Math.sin(an)*rr).multiplyScalar(3.4),S=P.clone().normalize().multiplyScalar(8+(k%5)).add(new T.Vector3((k%3-1)*2,(k%4)*.8,((k+1)%3-1)*2));
    f.userData={P,S,sp:(k%2?1:-1)*(.03+(k%5)*.01)};o.ish.add(f);o.fl.push(f)}
   o.ishB=new T.Mesh(new T.IcosahedronGeometry(3.45,1),new T.MeshBasicMaterial({color:'#bfeeff',transparent:true,opacity:0,depthWrite:false,wireframe:false}));o.ish.add(o.ishB);
   o.ishW=new T.Mesh(new T.IcosahedronGeometry(3.5,1),new T.MeshBasicMaterial({color:'#ffffff',wireframe:true,transparent:true,opacity:0}));o.ish.add(o.ishW)}
  o.wsh=new T.Group();o.wsh.visible=false;scene.add(o.wsh);{o.wshS=[[3.5,'#1c6fd6',.32],[3.15,'#4fbfff',.22]].map(([r,c,op])=>{const m=new T.Mesh(new T.SphereGeometry(r,20,14),wM(c,op));m.userData.op=op;o.wsh.add(m);return m});
   o.wshR=[[3.55,0],[3.45,1.1],[3.4,2.1],[3.6,.55]].map(([r,t],k)=>{const g2=new T.Group();g2.rotation.set(t,k*.8,0);const m=new T.Mesh(new T.TorusGeometry(r,.13,6,40,4.4),wM(k%2?'#ffffff':'#a8e8ff',.9));const f2=new T.Mesh(new T.TorusGeometry(r,.28,6,40,3.6),wM('#3fa8ff',.55));g2.add(m,f2);o.wsh.add(g2);return g2})}
  /* guard: the spear spins in front of him like a propeller inside a ring of frost */
  o.gsp=new T.Group();o.gsp.visible=false;scene.add(o.gsp);o.gspS=new T.Group();o.gsp.add(o.gspS);
  {const sp=new T.Group();sp.rotation.z=-Math.PI/2;sp.position.x=-.68;sp.scale.setScalar(.8);o.gspS.add(sp);spear(sp);
   const sw=new T.Mesh(new T.RingGeometry(.8,4.6,28,1,0,1.5),addM('#9fe3ff',.1));sw.position.z=-.05;o.gspS.add(sw);const sw2=new T.Mesh(sw.geometry,sw.material);sw2.rotation.z=Math.PI;sw2.position.z=-.05;o.gspS.add(sw2)}
  /* swing trails */
  const thr=new T.Mesh(new T.ConeGeometry(.35,6.4,6).rotateX(Math.PI/2),addM('#d8f2ff',.2));thr.position.set(.9,3.1,4);thr.visible=false;body.add(thr);
  const hsw=new T.Mesh(new T.RingGeometry(2.6,5,30,1,3.41,2.6),addM('#d8f2ff',.18));hsw.rotation.x=-Math.PI/2;hsw.position.set(0,3,0);hsw.visible=false;body.add(hsw);
  const ris=new T.Mesh(new T.RingGeometry(2.4,4.8,30,1,1,3.2),addM('#d8f2ff',.18));ris.position.set(0,2.6,.6);ris.rotation.set(0,Math.PI/2,0);ris.visible=false;body.add(ris);
  o.trails=[thr,hsw,ris];
  /* awakened: glowing eyes, frost crystals, cold aura */
  const fz=o.fx=new T.Group();fz.visible=false;body.add(fz);
  [-.25,.25].forEach(v=>{const e=new T.Mesh(new T.BoxGeometry(.32,.23,.06),new T.MeshBasicMaterial({color:'#8fe4ff'}));e.position.set(v,4.01,.6);e.rotation.z=v>0?.14:-.14;const h=glowS('#1e8cff',1,1.15,.85);h.position.set(v,4.01,.7);fz.add(e,h)});
  const cr=new T.MeshBasicMaterial({color:'#d4f6ff',transparent:true,opacity:.85});
  [[-1.05,3.8,-.1,.6,.9],[-.8,3.85,-.3,.35,.6],[1.05,3.8,-.1,-.6,.9],[.8,3.85,-.3,-.35,.6]].forEach(([x,y,z,r,h])=>{const m=new T.Mesh(new T.ConeGeometry(.17,h,4),cr);m.position.set(x,y,z);m.rotation.z=r;fz.add(m)});
  const au=glowS('#7fd8ff',.24,5.2,7.4);au.position.y=2.7;fz.add(au);
  /* water spirit: inner core and bubbles circling the body */
  const wa=o.wa=new T.Group();wa.visible=false;body.add(wa);const core=glowS('#8fe8ff',.55,1.9,2.4);core.position.set(0,2.7,.5);wa.add(core);
  o.bub=[0,1,2,3,4,5].map(i=>{const m=new T.Mesh(new T.SphereGeometry(.13+(i%3)*.05,8,6),bm('#bfeeff',.7));wa.add(m);return m});
  /* spirit: a floating blue light */
  o.sp=new T.Group();scene.add(o.sp);const cat=new T.Group();o.cat=cat;o.sp.add(cat);o.cw=[];mkSpirit(o,cat);
  o.se=[-1,1].map(v=>{const e=mkSkyEye(v,1).e;e.visible=false;o.sp.add(e);return e})}
 if(!B)mkTornado(o,root);
 if(!B){o.we=new T.Group();o.we.visible=false;body.add(o.we);[-.25,.25].forEach(v=>{const e=new T.Mesh(new T.BoxGeometry(.26,.22,.14),new T.MeshBasicMaterial({color:'#fff'}));e.position.set(v,4,.58);const h=new T.Mesh(new T.SphereGeometry(.3,8,6),bm('#fff',.35));h.position.copy(e.position);o.we.add(e,h)})}
 o.wtb=new T.Mesh(new T.SphereGeometry(3.2,18,12),new T.MeshBasicMaterial({color:'#3fa8ff',transparent:true,opacity:.42,depthWrite:false}));o.wtb.position.y=2.9;o.wtb.visible=false;root.add(o.wtb);{const r2=new T.Mesh(new T.SphereGeometry(3.25,18,12),new T.MeshBasicMaterial({color:'#e8fbff',wireframe:true,transparent:true,opacity:.18}));o.wtb.add(r2)}
 const sh=new T.Mesh(new T.CircleGeometry(1.7,20),new T.MeshBasicMaterial({color:0,map:glowTex,transparent:true,opacity:.55,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.04;scene.add(sh);o.sh=sh;
 o.ice=new T.Mesh(new T.BoxGeometry(3.4,5.8,3.4),new T.MeshBasicMaterial({color:'#9fe3ff',transparent:true,opacity:.5}));o.ice.visible=false;scene.add(o.ice);o.ball=new T.Mesh(new T.SphereGeometry(3.7,14,10),new T.MeshBasicMaterial({color:'#ff5a14',transparent:true,opacity:.6,depthWrite:false}));o.ball.visible=false;scene.add(o.ball);o.orb=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:'#ff7a20',transparent:true,opacity:.85}));o.orb.visible=false;scene.add(o.orb);o.shield=new T.Mesh(new T.SphereGeometry(3.6,14,10),new T.MeshBasicMaterial({color:'#8fd0ff',transparent:true,opacity:.3,depthWrite:false}));o.shield.visible=false;scene.add(o.shield);
 scene.add(root);return o}
/* merge static parts: same parent and colour become one mesh, outlines become one mesh per parent */
function joinGeo(items){const out=new T.BufferGeometry(),gs=items.map(([geo,mx])=>(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(mx));
 ['position','normal','color'].forEach(n=>{if(!gs.every(q=>q.attributes[n]))return;const a=new Float32Array(gs.reduce((t,q)=>t+q.attributes[n].array.length,0));let at=0;gs.forEach(q=>{a.set(q.attributes[n].array,at);at+=q.attributes[n].array.length});out.setAttribute(n,new T.BufferAttribute(a,3))});return out}
/* ---------- Abdelah transformation skin: hooded obsidian lava-knight (volcanic colours), keeps his own single sword ---------- */
const TFG={},TFM={};let TFSTAR=null;
const tfBox=(w,h,d)=>TFG['b'+w+','+h+','+d]||(TFG['b'+w+','+h+','+d]=new T.BoxGeometry(w,h,d));
const tfCone=(r,h,n)=>TFG['c'+r+','+h+','+n]||(TFG['c'+r+','+h+','+n]=new T.ConeGeometry(r,h,n));
function tfMats(){if(TFM.obs)return TFM;const L=c=>new T.MeshLambertMaterial({color:c,side:2}),B=c=>new T.MeshBasicMaterial({color:c,side:2});
 Object.assign(TFM,{obs:L('#130609'),mar:L('#3b0b10'),cru:L('#7c1710'),bas:L('#2d1d1b'),hood:L('#1b080c'),void:new T.MeshBasicMaterial({color:'#020102'}),
  hot:addM('#ff6a1a',.95),gold:addM('#ffc43a',.95),eye:new T.MeshBasicMaterial({color:'#fff4c0'}),
  cl:['#240709','#6a120e','#c7300c','#ff7a1c','#ffc23c'].map(B),fl:['#ff4a10','#ff8a1c','#ffc23c','#ffe9a0'].map(c=>addM(c,.9))});
 TFM.stm=[TFM.obs,TFM.obs,TFM.mar,TFM.cl[2],TFM.cl[3]];return TFM}
function tfStar(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,42);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,200,90,.55)');g.addColorStop(1,'rgba(255,100,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 x.fillStyle='#fff';x.beginPath();x.moveTo(64,2);x.quadraticCurveTo(68,60,126,64);x.quadraticCurveTo(68,68,64,126);x.quadraticCurveTo(60,68,2,64);x.quadraticCurveTo(60,60,64,2);x.fill();return new T.CanvasTexture(c)}
function buildTF(o,body){
 const M=tfMats(),low=GQ=='low',tf={roots:[],rib:[],skirt:[],star:[],eyeG:[],on:0,sp:0};
 const add=(par,geo,mat,p,r)=>{const m=new T.Mesh(geo,mat);m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0]||0,r[1]||0,r[2]||0);par.add(m);return m};
 const root=par=>{const g=new T.Group();g.visible=false;par.add(g);tf.roots.push(g);return g};
 const B=root(body),AL=root(o.aL),AR=root(o.aR),LL=root(o.lL),LR=root(o.lR);
 /* cloth ribbon: a chain of joints that flutters; root pitch pi/2 = streaming backwards, yaw spreads it sideways */
 const rib=(par,pos,rot,n,w,len,mats,th,ph,amp)=>{const rg=new T.Group();rg.rotation.order='YXZ';rg.position.set(pos[0],pos[1],pos[2]);rg.rotation.set(rot[0],rot[1],rot[2]);par.add(rg);
  const js=[];let p=rg;for(let i=0;i<n;i++){const j=new T.Group();if(i)j.position.y=-len;p.add(j);const ww=+(w*(1-.75*i/n)).toFixed(3);
   add(j,tfBox(ww,+(len*1.08).toFixed(3),th),mats[Math.min(mats.length-1,Math.floor(i*mats.length/n))],[0,-len/2,0]);js.push(j);p=j}tf.rib.push({js,ph,amp});return rg};
 /* chest, belt, sash */
 add(B,tfBox(1.76,1.98,1.04),M.obs,[0,2.52,0]);
 add(B,tfBox(1.82,.36,1.1),M.mar,[0,1.72,0]);add(B,tfBox(.34,.3,.08),M.gold,[0,1.72,.58]);
 {const sg=new T.Group();sg.position.set(0,2.55,.54);sg.rotation.z=.55;B.add(sg);add(sg,tfBox(.36,2.5,.07),M.cru,[0,0,0]);[-.19,.19].forEach(x=>add(sg,tfBox(.05,2.5,.08),M.hot,[x,0,.005]))}
 [[-.45,2.9,.05,.6,-.3],[.5,2.2,.05,.5,.4],[-.3,2.1,.04,.45,.2],[.35,3.15,.04,.4,-.5]].forEach(([x,y,w,h,r])=>add(B,tfBox(w,h,.03),M.hot,[x,y,.54],[0,0,r]));
 add(B,new T.CylinderGeometry(.8,1.0,.5,8),M.cru,[0,3.55,0]);
 /* front cloth + torn skirt */
 add(B,tfBox(.9,1.3,.06),M.mar,[0,1.02,.55],[.1,0,0]);add(B,tfBox(.94,.05,.08),M.gold,[0,1.62,.56]);[-.3,0,.3].forEach(x=>add(B,tfCone(.15,.3,4),M.mar,[x,.34,.56],[Math.PI,0,0]));
 for(let k=0;k<12;k++){const a=k/12*6.283,bk=-Math.cos(a),h=+(1.1+.35*Math.max(0,bk)+(k%2)*.2).toFixed(2),pv=new T.Group();pv.position.set(Math.sin(a)*.62,1.66,Math.cos(a)*.62);pv.rotation.y=a;B.add(pv);
  const inn=new T.Group();pv.add(inn);add(inn,tfCone(.34,h,4),k%3?M.obs:M.mar,[0,-h/2,0],[Math.PI,0,0]);add(inn,tfCone(.12,.45,4),M.hot,[0,-h+.1,0],[Math.PI,0,0]);tf.skirt.push({inn,bk,k})}
 /* hood with a black void face and glaring eyes */
 {const hd=new T.Mesh(new T.SphereGeometry(1,12,9,Math.PI/2+.85,Math.PI*2-1.7),M.hood);hd.scale.set(.98,1.08,1.02);hd.position.set(0,4.2,-.06);B.add(hd);
  add(B,new T.SphereGeometry(.6,10,8),M.void,[0,4.04,.27]).scale.set(.9,1,.62);
  add(B,tfCone(.62,1.7,6),M.hood,[0,5.25,-.2],[-.32,0,0]);
  [-1,1].forEach(v=>{add(B,tfBox(.36,.1,.03),M.eye,[v*.25,4.06,.68],[0,0,v*.28]);add(B,tfBox(.5,.2,.02),M.hot,[v*.25,4.06,.685],[0,0,v*.28]);
   const gs=glowS('#ffb030',.75,.95,.6);gs.position.set(v*.25,4.06,.76);B.add(gs);tf.eyeG.push(gs)})}
 /* four-point glints (forehead + chest) */
 if(!TFSTAR)TFSTAR=tfStar();
 [[0,4.98,.3,2.1,0],[0,2.95,.62,1.7,2]].forEach(([x,y,z,s,ph])=>{const sp=new T.Sprite(new T.SpriteMaterial({map:TFSTAR,color:'#ffd9a0',transparent:true,opacity:.95,depthWrite:false,blending:T.AdditiveBlending}));sp.scale.set(s,s,1);sp.position.set(x,y,z);B.add(sp);tf.star.push({sp,s,ph})});
 /* big scarf, torn black streamers, flame hair */
 [-1,1].forEach(v=>rib(B,[v*.5,3.55,-.45],[1.3,-v*.5,0],5,.8,.8,M.cl,.07,v*1.2,.18));
 for(let k=0;k<(low?4:8);k++){const v=k%2?1:-1,j=k>>1;rib(B,[v*(.5+j*.25),3.3-j*.35,-.5],[1.35+(j%2)*.25,-v*(.35+j*.3),0],5,+(.26+(j%3)*.06).toFixed(2),+(.75+j*.12).toFixed(2),M.stm,.05,k*1.3,.22)}
 for(let k=0;k<(low?2:4);k++)rib(B,[(k-1.5)*.25,5.3,-.25],[Math.PI-.55,-(k-1.5)*.35,0],4,.4,.6,M.fl,.05,k*1.7,.3);
 /* arms: sleeves, gauntlets, shoulder armour (bigger on the left) */
 [[AL,-1,1],[AR,1,.8]].forEach(([G,v,s])=>{
  add(G,tfBox(.76,1.3,.76),M.obs,[0,-.78,0]);add(G,tfBox(.84,.72,.84),M.bas,[0,-1.36,0]);add(G,tfBox(.88,.07,.88),M.hot,[0,-1.02,0]);add(G,tfBox(.64,.62,.64),M.obs,[0,-1.86,0]);
  [[.2,-.7],[-.18,-.55]].forEach(([x,y])=>add(G,tfBox(.05,.6,.02),M.hot,[x,y,.39],[0,0,x*1.5]));
  const P=new T.Group();P.position.set(v*.1,.3,0);P.rotation.z=-v*.3;G.add(P);
  add(P,tfBox(+(1.2*s).toFixed(2),.3,+(1.2*s).toFixed(2)),M.bas,[0,0,0]);add(P,tfBox(+(1.0*s).toFixed(2),.3,+(1.0*s).toFixed(2)),M.obs,[0,.28,0]);add(P,tfBox(+(1.24*s).toFixed(2),.06,+(1.24*s).toFixed(2)),M.hot,[0,-.16,0]);
  [0,1,2].forEach(i=>add(P,tfCone(+(.13*s).toFixed(2),+((.75-i*.12)*s).toFixed(2),4),M.obs,[v*(.2+i*.3)*s,.5,0],[0,0,-v*(.2+i*.3)]))});
 /* legs: greaves, knee spikes, boots */
 [LL,LR].forEach(G=>{add(G,tfBox(.84,1.0,.9),M.obs,[0,-1.32,.02]);add(G,tfBox(.9,.08,.94),M.hot,[0,-.86,.02]);add(G,tfBox(.06,.7,.02),M.hot,[0,-1.3,.48]);add(G,tfCone(.13,.5,4),M.bas,[0,-.95,.5],[Math.PI/2,0,0]);add(G,tfBox(.82,.3,1.3),M.bas,[0,-1.72,.2])});
 return tf}
function tfUp(a,q,el0){const tf=q.tf,on=!!a.beast&&el0>58;
 if(!on){if(tf.on){tf.on=0;tf.roots.forEach(r=>r.visible=false)}return}
 if(!tf.on){tf.on=1;tf.roots.forEach(r=>r.visible=true)}
 const u=clamp((el0-58)/34,0,1),s=.25+.75*(1-Math.pow(1-u,3));tf.roots.forEach(r=>r.scale.setScalar(s));
 const to=a.fly?1.1:a.y>0?.8:(a.mv>.05||a.dsh>0)?.55:.08;tf.sp+=(to-tf.sp)*.15;
 tf.rib.forEach(({js,ph,amp})=>js.forEach((j,i)=>{j.rotation.x=(i?tf.sp*.18:tf.sp*.5)+Math.sin(fr*.11-i*.9+ph)*amp*(.5+i*.25);j.rotation.z=Math.sin(fr*.07-i*.7+ph)*amp*.6}));
 tf.skirt.forEach(({inn,bk,k})=>{inn.rotation.x=-.25-tf.sp*.35*(.5+.5*Math.max(0,bk))+Math.sin(fr*.12+k)*.06});
 tf.star.forEach(({sp,s:s0,ph})=>{const kk=1+.18*Math.sin(fr*.15+ph);sp.scale.set(s0*kk,s0*kk,1);sp.material.rotation=Math.sin(fr*.03+ph)*.15});
 tf.eyeG.forEach((g,i)=>g.material.opacity=.7+.2*Math.sin(fr*.2+i));
 if(GQ!='low'&&fr%6==0)pt(a.x+(rnd()-.5)*3,a.y+1+rnd()*3.5,a.z+(rnd()-.5)*3,1,rnd()<.5?'#ff7a1a':'#ffd23c',.1,.25,22,.7)}

function mergeRig(o){const refs=new Set(),seen=new Set(),scan=v=>{if(!v||typeof v!='object'||seen.has(v))return;seen.add(v);if(v.isObject3D){refs.add(v);return}if(Array.isArray(v)||v.constructor===Object)Object.values(v).forEach(scan)};
 for(const k in o)if(!['ink','fine','mats'].includes(k))scan(o[k]);
 const ink=new Set(o.ink),fine=new Set(o.fine),info=new Map(o.mats.map(e=>[e.m,e])),groups=[],gone=new Set(),goneM=new Set();
 o.root.traverse(n=>{if(n!==o.sword)groups.push(n)});
 groups.forEach(par=>{if(o.sword)for(let p=par;p;p=p.parent)if(p===o.sword)return;
  const byCol=new Map(),lines=new Map(),add=(map,k,v)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(v)};
  par.children.forEach(m=>{const e=m.isMesh&&info.get(m.material);if(!e||refs.has(m)||!m.visible||!m.children.every(c=>ink.has(c)&&!refs.has(c)))return;
   add(byCol,[e.o.getHex(),e.i.getHex(),m.castShadow,fine.has(m),m.layers.mask].join(),m)});
  byCol.forEach(list=>{list.forEach(m=>{m.updateMatrix();m.children.forEach(c=>{c.updateMatrix();add(lines,c.layers.mask,[c,m.matrix.clone().multiply(c.matrix)])})});
   const first=list[0],M2=new T.Mesh(joinGeo(list.map(m=>[m.geometry,m.matrix])),first.material);M2.castShadow=first.castShadow;M2.layers.mask=first.layers.mask;par.add(M2);
   if(fine.has(first))fine.add(M2);list.forEach(m=>{par.remove(m);gone.add(m);m.children.forEach(c=>gone.add(c));if(m!==first)goneM.add(m.material)})});
  lines.forEach((list,mask)=>{const L2=new T.Mesh(joinGeo(list.map(([c,mx])=>[c.geometry,mx])),INK);L2.layers.mask=mask;par.add(L2);ink.add(L2)})});
 o.ink=[...ink].filter(m=>!gone.has(m));o.fine=[...fine].filter(m=>!gone.has(m));o.mats=o.mats.filter(e=>!goneM.has(e.m));return o}
const mkF=(x,z,ch,ai,pre)=>({x,z,y:0,vx:0,vz:0,vy:0,yaw:0,hp:120,act:'',t:0,stun:0,fly:0,spin:0,cd:[0,0,0],rest:0,mv:0,ch,ai,size:1,sz:1,jp:0,frz:0,iceT:0,iceA:0,domUsed:0,ix:0,iz:0,gp:60,gb:0,gdOn:0,lava:0,lst:0,beast:0,beastT:0,xc:0,swT:0,zb:0,beamT:0,ball:0,em:0,ep:0,orbS:.5,vUsed:0,clones:2,cl:null,slow:0,water:0,revived:0,top:6,r:pre||ownRig(ch)});
function ownRig(ch){const n=scene.children.length,r=mergeRig(rig(ch));r.own=scene.children.slice(n);return r}
const A={punch:{d:16,h:6},x:{d:26,h:11},y:{d:42,h:20},z:{d:54,h:28},d:{d:64,h:24}};
const D=a=>a.ch=='TODO'&&a.act=='spc'?{d:9999,h:9999}:a.ch=='TODO'&&a.act=='spt'?{d:26,h:8}:a.ch=='TODO'&&a.act=='drain'?{d:112,h:9999}:a.ch=='Hidaya'&&a.act=='punch'?(a.hc==3?{d:30,h:14}:a.hc==2?{d:24,h:10}:{d:16,h:6}):a.ch=='Hidaya'&&a.act=='x'?{d:50,h:14}:a.ch=='Hidaya'&&a.act=='y'?{d:142,h:8}:a.ch=='Hidaya'&&a.act=='z'?{d:34,h:12}:a.ch=='Hidaya'&&a.act=='c'?{d:62,h:24}:a.ch=='Aquila'&&a.act=='punch'?{d:26,h:12}:a.ch=='Aquila'&&a.act=='x'?{d:36,h:14}:a.ch=='BODY'&&a.act=='tf'?{d:TFN,h:9999}:a.ch=='BODY'&&a.act=='punch'?SWC[swI(a)]:a.ch=='BODY'&&a.act=='y'?SRUSH:a.ch=='BODY'&&a.act=='x'?{d:44,h:24}:a.ch=='BODY'&&a.act=='c'?(a.cB?{d:150,h:9999}:{d:46,h:12}):a.ch=='BODY'&&a.act=='z'?(a.beast?{d:200,h:90}:{d:75,h:2}):A[a.act];
const PZ={tdrain:[[0,0,0],[0,0,0]],tspc:[[0,0,0],[0,0,0]],tspt:[[0,0,0],[0,0,0]],tc:[[0,0,0],[0,0,0]],punch:[[.4,.3,0],[.4,-1.55,.25]],bx:[[0,2.2,-.3],[0,-1.4,.3]],by:[[-1.4,-1.5,.5],[-1.5,-1.5,.7]],bz:[[-1,-1,-.2],[-1.55,-1.55,.2]],bc:[[-2.6,-2.9,-.25],[-.5,-.35,.55]],
 tx:[[0,-2.8,-.3],[0,.3,.6]],ty:[[.3,-1,-.2],[.3,-1.55,.35]],tz:[[-2.6,-2.6,0],[-2.6,-2.6,0]],td:[[-2.6,-2.6,-.2],[-2.6,-2.6,-.2]]};
let TR=0,MODE=0;const DN=c=>c=='BODY'?'Abdelah':c;let g,s,fr=0,hs=0,shake=0,zf=1,zfT=1,zT=0,fx=0,fz=0,fw=0,stage=0,stT=0,ice=0,flash=0,over=0,intro=0,aiT=0,aiM=1,aiA=.5,aiS=1,camA=0;
const dom={on:0,r:0};let skyOp=0,mult=1;
