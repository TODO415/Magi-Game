/* ===== قبة البرق لأمين: دايرة خيمياء على الأرض ← قبة كروية ← شحن من الضربات المصدودة ← انفجار ===== */
{const R0=7.5,LIFE=180,MAXC=3,BOOM_BASE=5,BOOM_PER=5,BOOM_R=10,live=new Set();
 const P2=Math.PI*2;
 const net19=()=>window.eyON||{on:0,peers:{}}; /* ON معرّف داخل الأرينا */
 /* الشحن: كل ضربة تصدها القبة (أو تخففها) = +1، بحد أدنى نصف ثانية بين كل شحنتين، بلا شحن أثناء النجمة أو الدرع */
 const hurtD=hurt;hurt=function(b,d){
  if(b&&b.ch=='Amin'&&b.amDT>0&&!(b.psT>0)&&!(b.amDom>0)&&!b.gdOn){const at=b===g?s:g;
   const real=!(net19().on&&b===g&&!net19().net);
   if(at&&at!==b&&real&&d>0&&(b.amQ||0)<MAXC&&!(fr-b.amQt<30&&fr>=b.amQt)){
    b.amQ=(b.amQ||0)+1;b.amQt=fr;pt(b.x,b.y+5,b.z,10+b.amQ*3,'#ffffff',.9,.8,22,1.1);shake=Math.max(shake,.35)}}
  return hurtD(b,d)};
 const fireD=fire0;fire0=function(a,b,n){const was=a.amDT;const r=fireD(a,b,n);
  if(a.ch=='Amin'&&a.amDT==LIFE&&was!=LIFE){a.amQ=0;a.amQt=-99}return r};
 function boom(a,foes){const c=a.amQ||0,q=Math.round(c*5/MAXC),dmg=BOOM_BASE+BOOM_PER*c;
  if(a.r&&a.r.amD2)burst(a.r.amD2,a,q);
  [.4,2.5,5].forEach(y=>{ring(a.x,a.y+y,a.z,'#8fa0ff');ring(a.x,a.y+y,a.z,'#ffffff')});
  pt(a.x,a.y+3,a.z,30+q*10,'#8fa0ff',1.6+q*.2,1.2,34,1.3);flash=2+(q>2);shake=Math.max(shake,.8+q*.2);
  for(const b of foes){if(!b||b===a||b.hp<=0)continue;const dx=b.x-a.x,dz=b.z-a.z;
   if(Math.abs(a.y-b.y)>7||Math.hypot(dx,dz)>BOOM_R)continue;
   mult=a.beast?1.5:1;const hit=hurt(b,dmg);mult=1;
   if(hit){launch(b,dx,dz,.6+q*.1,.35+q*.04);hs=Math.max(hs,6+q)}}
  a.amQ=0}
 const updD=upd;upd=function(a,b,i){const was=a.ch=='Amin'?a.amDT:0;updD(a,b,i);
  if(was==1&&a.amDT==0&&a.hp>0)boom(a,[b])};
 /* أونلاين: نسخ اللاعبين الآخرين لا يمر عليها upd، فننقص وقت قبتهم هنا للعرض فقط */
 const stepD=step;step=function(){const r=stepD();
  if(r!==false&&net19().on)for(const f of Object.values(net19().peers))if(f.ch=='Amin'&&f.amDT>0&&--f.amDT==0)boom(f,[]);
  return r};
 const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2};
 function domeMat(){return new T.ShaderMaterial({...add,uniforms:{t:{value:0},c:{value:new T.Color('#3f6bff')},o:{value:1}},
  vertexShader:'varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform float t,o;uniform vec3 c;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);float w=.5+.5*sin(p.y*22.-t*.18+sin(atan(p.z,p.x)*6.)*2.);float base=smoothstep(.16,0.,p.y);gl_FragColor=vec4(mix(c,vec3(1.),f*.45),(.10+.62*f+.07*w*w+.35*base)*o);}'})}
 function build(q){const G=new T.Group(),S=new T.Group();
  const shell=new T.Mesh(new T.SphereGeometry(1,40,20,0,P2,0,Math.PI/2),domeMat());S.add(shell);
  const bg=new T.BoxGeometry(1,1,1),core=new T.MeshBasicMaterial({...add,color:'#ffffff'}),halo=new T.MeshBasicMaterial({...add,color:'#2f5bff',opacity:.45});
  const bolts=Array.from({length:6},()=>Array.from({length:5},()=>{const m=new T.Group(),c=new T.Mesh(bg,core),h=new T.Mesh(bg,halo);c.scale.set(.08,.08,1);h.scale.set(.3,.3,1);m.add(c,h);G.add(m);return m}));
  const floor=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({...add,map:new T.CanvasTexture(amSigil()),color:'#7f9bff'}));floor.rotation.x=-Math.PI/2;floor.position.y=.18;
  /* شظايا الانفجار */
  const ico=new T.IcosahedronGeometry(1,1),p=ico.attributes.position,sm=new T.MeshBasicMaterial({...add,color:'#8fb4ff'}),B=new T.Group(),bits=[];
  for(let k=0;k<p.count;k+=3){const v=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(p,k+j));const c=v[0].clone().add(v[1]).add(v[2]).divideScalar(3);if(c.y<0)continue;
   const geo=new T.BufferGeometry().setFromPoints(v.map(x=>x.clone().sub(c).multiplyScalar(R0*.8))),m=new T.Mesh(geo,sm);m.userData.c=c.normalize();B.add(m);bits.push(m)}
  G.add(S,floor);G.visible=B.visible=false;scene.add(G,B);
  q.amD2={G,S,shell,bolts,floor,B,bits,sm,bt:0,q:0,last:fr};live.add(q.amD2)}
 function burst(C,a,q){C.B.position.set(a.x,a.y,a.z);C.bt=30;C.q=q;C.B.visible=true;
  C.bits.forEach(m=>{m.position.copy(m.userData.c).multiplyScalar(R0);m.rotation.set(0,0,0)})}
 const v0=new T.Vector3(),v1=new T.Vector3();
 const onDome=(az,el,out)=>out.set(Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az));
 function crawl(seg,k,rad,age){const az=k*2.399+fr*(k%2?.035:-.028),up=k%3==0;
  const el0=up?0:.15+((k*.37)%1)*.9,jit=()=>(Math.random()-.5)*.16;
  onDome(az,el0,v0).multiplyScalar(rad);
  seg.forEach((m,n)=>{const u=(n+1)/seg.length;onDome(az+(up?0:u*1.5)+jit(),Math.max(0,el0+(up?u*1.5:Math.sin(u*Math.PI)*.25)+jit()*.6),v1).multiplyScalar(rad);
   m.position.copy(v0).add(v1).multiplyScalar(.5);m.scale.z=v0.distanceTo(v1);m.lookAt(v1.clone().add(m.parent.position));v0.copy(v1)})}
 const poseD=pose;pose=function(a){poseD(a);const q=a&&a.r;if(!a||a.ch!='Amin'||!q||!q.amDome)return;
  q.amDome.forEach(m=>m.visible=false); /* القبة القديمة */
  if(!q.amD2){if(!(a.amDT>0))return;build(q)}
  const C=q.amD2,dt=Math.max(0,Math.min(4,fr-C.last));C.last=fr;
  C.G.visible=a.amDT>0;
  if(C.G.visible){const age=LIFE-a.amDT,c=a.amQ||0,k=c/MAXC;
   C.G.position.set(a.x,a.y,a.z);C.G.updateMatrixWorld(true);
   const draw=Math.min(1,(age+1)/14),rise=Math.max(0,Math.min(1,(age-9)/16)),e=1-Math.pow(1-rise,3);
   C.floor.scale.setScalar(R0*2.35*(.2+.8*draw));C.floor.rotation.z=fr*.02;C.floor.material.opacity=draw*.9;C.floor.material.color.set('#7f9bff').lerp(new T.Color('#ffffff'),k*.6);
   const pulse=1+Math.sin(fr*(.12+k*.3))*.012*(1+c);
   C.S.visible=rise>0;C.S.scale.set(R0*pulse,R0*Math.max(.01,e)*pulse,R0*pulse);
   const U=C.shell.material.uniforms;U.t.value=fr;U.o.value=(.75+.35*k)*(a.amDT<30&&fr%6<3?.45:1); /* تومض قبل الانفجار */
   U.c.value.set('#3f6bff').lerp(new T.Color('#b8d4ff'),k);
   const n=rise<1?0:Math.min(6,3+c);
   C.bolts.forEach((seg,j)=>{const on=j<n&&(fr+j*3)%11<8;seg.forEach(m=>m.visible=on);if(on&&(dt>0))crawl(seg,j,R0*pulse*1.01,age)});
   if(dt>0&&fr%4==0){const an=Math.random()*P2;pt(a.x+Math.cos(an)*R0,a.y+.3,a.z+Math.sin(an)*R0,2,'#8fa0ff',.3,.5,16,.8)}}
  if(C.bt>0){C.bt=Math.max(0,C.bt-dt);const sp=(30-C.bt)*(.16+C.q*.025);
   C.bits.forEach((m,j)=>{m.position.copy(m.userData.c).multiplyScalar(R0+sp);m.rotation.x+=.06*dt*(j%2?1:-1);m.rotation.y+=.05*dt});
   C.sm.opacity=C.bt/30*.7;C.B.visible=C.bt>0}};
 /* عداد الشحن */
 const hud=document.createElement('div');hud.style.cssText='display:none;position:fixed;top:30%;left:50%;transform:translateX(-50%);z-index:5;pointer-events:none;color:#dfe8ff;font:800 18px system-ui;text-shadow:0 0 8px #3f6bff,0 0 3px #000;white-space:nowrap';document.body.appendChild(hud);
 const renderD=render;render=function(){renderD();const P=g&&s?(me?s:g):null,on=P&&P.ch=='Amin'&&P.amDT>0&&sel.style.display=='none';
  hud.style.display=on?'block':'none';if(on){const c=P.amQ||0;hud.textContent='⚡ شحن القبة '+'◆'.repeat(c)+'◇'.repeat(MAXC-c)}};
 const clearD=clear;clear=function(){live.forEach(C=>{scene.remove(C.G,C.B);[C.G,C.B].forEach(p=>p.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}}))});live.clear();hud.style.display='none';
  [g,s].forEach(f=>{if(f){f.amQ=0;if(f.r)delete f.r.amD2}});return clearD.apply(this,arguments)};
}
