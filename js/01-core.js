const T=THREE,rnd=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* graphics quality: high / mid / low (low = the old look, for weak phones). Visual only, never changes the match */
const QN={high:'عالية',mid:'متوسطة',low:'منخفضة (للهواتف الضعيفة)'};
let GQ=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||matchMedia('(pointer:coarse)').matches?'mid':'high';try{const v=localStorage.getItem('magiGfx');if(QN[v])GQ=v}catch(e){}
const R=new T.WebGLRenderer({antialias:GQ!='low'&&(devicePixelRatio||1)<2,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.setSize(innerWidth,innerHeight);document.body.prepend(R.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,innerWidth/innerHeight,.1,300);
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
let AR=42;const C=c=>new T.Color(c),skyA=C('#243b63'),skyB=C('#d98a5a'),skyC=C('#0a1428'),grA=C('#2f6a5c'),grB=C('#b8601f'),grC=C('#1a2434'),skyR=C('#6a0b14'),grG=C('#707075');
scene.background=C(skyA);scene.fog=new T.Fog(skyA,60,150);
scene.add(new T.HemisphereLight('#ffe3c0','#4d6a34',.82));
const sun=new T.DirectionalLight('#ffd9a0',.85);sun.position.set(-30,40,20);scene.add(sun,sun.target);
{const c=sun.shadow.camera;c.left=c.bottom=-36;c.right=c.top=36;c.near=1;c.far=130;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;sun.shadow.normalBias=.04}
const back=new T.DirectionalLight('#9fc4ff',.38);back.position.set(30,14,-30);scene.add(back);
var dr={ema:16.7,cnt:0,scale:1};
function setGfx(q){GQ=q;dr.scale=1;dr.cnt=0;R.setPixelRatio(q=='low'?.55:Math.min(devicePixelRatio||1,q=='high'?1.5:1.25));R.setSize(innerWidth,innerHeight);R.domElement.style.imageRendering=q=='low'?'pixelated':'auto';sun.castShadow=q=='high';back.visible=q!='low';
 const b=document.getElementById('gq');b.textContent='⚙️ الرسوم: '+QN[q]}
document.getElementById('gq').onclick=()=>{const k=Object.keys(QN),q=k[(k.indexOf(GQ)+1)%3];try{localStorage.setItem('magiGfx',q)}catch(e){}setGfx(q)};
setGfx(GQ);
const M=c=>new T.MeshLambertMaterial({color:c});
const gm=M(grA),ground=new T.Mesh(new T.CircleGeometry(95,40),gm);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const rim=new T.Mesh(new T.RingGeometry(AR,AR+.6,48),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.25}));rim.rotation.x=-Math.PI/2;rim.position.y=.03;scene.add(rim);
const cm=M('#c9a47e');
const inst=(geo,mat,n,fn)=>{const m=new T.InstancedMesh(geo,mat,n),o=new T.Object3D();for(let i=0;i<n;i++){fn(o,i);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;scene.add(m)};
inst(new T.BoxGeometry(26,1,12),cm,14,(o,i)=>{const a=i/14*6.28,h=14+rnd()*14;o.position.set(Math.sin(a)*98,h/2-2,Math.cos(a)*98);o.rotation.y=a;o.scale.y=h});
const fm=M('#f5c518'),fg=new T.BoxGeometry(.35,.35,.35);
inst(fg,fm,140,o=>{const a=rnd()*6.28,r=Math.sqrt(rnd())*85;o.position.set(Math.sin(a)*r,.18,Math.cos(a)*r)});
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const WINK=new T.MeshBasicMaterial({color:'#9fe8ff',side:T.BackSide,transparent:true,opacity:.6,depthWrite:false});
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:2});
const glowS=(c,o,w,h,add)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,opacity:o,depthWrite:false,blending:add===0?T.NormalBlending:T.AdditiveBlending}));m.scale.set(w,h,1);return m};
/* a narrow glaring eye: low inner corner, high outer corner, slit pupil, heavy dark brow */
const DG=new T.CircleGeometry(1,24);
