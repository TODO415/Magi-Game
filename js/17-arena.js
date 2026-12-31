/* ===== BG arena adapter: additive only; the original modes are untouched ===== */
(()=>{
const BG={on:0,paused:0,ch:'BODY',ko:0,streak:0,combo:0,ct:0,lock:0,self:'p1',target:null,zoom:9,pitch:.3,yaw:-Math.PI/2,msg:''};
const ROSTER={BODY:{Q:['x',0],E:['y',1],R:['d'],V:['c',3]},TODO:{Q:['x',0],E:['y',1],R:['d']},Aquila:{Q:['x',0],E:['y',1],R:['z',2]}};
const el=(tag,css,html)=>{const d=document.createElement(tag);d.style.cssText=css;d.innerHTML=html||'';document.body.appendChild(d);return d};
/* arena */
const AK=1.625;
const G=new T.Group();G.visible=false;scene.add(G);const solids=[];
function box(x,z,w,d,h,c){x*=AK;z*=AK;w*=AK;d*=AK;const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(c));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;G.add(m);solids.push({x,z,w:w/2,d:d/2,h})}
for(const k of[-1,1]){box(0,k*25,14,8,2.4,'#6b5848');for(let i=1;i<5;i++)box(k*0+6.4+i*1.2,k*25,1.2,6,2.4-i*.48,'#8a735c');
 box(k*17,k*12,3,3,7,'#a8643c');box(-k*17,k*12,6,2,1.6,'#c9a47e')}
for(let i=0;i<48;i++){const a=i/48*6.283;const m=new T.Mesh(new T.BoxGeometry(9.2,2,.8),M(i%2?'#3a4a6a':'#526690'));m.position.set(Math.sin(a)*69.5,1,Math.cos(a)*69.5);m.rotation.y=a;G.add(m)}
const grid=new T.GridHelper(96,50,'#ffffff','#ffffff');grid.position.y=.04;grid.material.transparent=true;grid.material.opacity=.15;G.add(grid);
const floorAt=(x,z,y)=>solids.reduce((f,b)=>Math.abs(x-b.x)<b.w+.6&&Math.abs(z-b.z)<b.d+.6&&b.h<=y+.7?Math.max(f,b.h):f,0);
const mine=a=>BG.on&&(a===g||a===s);
/* Arena radius is 1.625x the standard one; standard matches get the original radius back */
function sizeArena(k){AR=42*k;rim.scale.set(k,k,1);FD.scale.set(k,k,1);WT.scale.x=WT.scale.z=nightDeco.scale.x=nightDeco.scale.z=k}
/* grounding and capsule adapter: the original physics runs in height-above-floor space */
const _upd=upd;upd=function(a,b,i){if(!mine(a))return _upd(a,b,i);
 const old=a.gy||0,me=a===g;
 if(me){i=Object.assign({},i);const mx=i.mx||0,mz=i.mz||0;
  if(i.h&&!mx&&!mz){i.mx=-Math.sin(BG.yaw);i.mz=-Math.cos(BG.yaw)}}
 const cd0=a.cd?a.cd[0]:0;
 a.y-=old;_upd(a,me?aimed():b,i);const y=a.y+old;
 /* balance: Abdelah's lava charge waits 2 seconds in Arena */
 if(a.ch=='BODY'&&a.act=='x'&&a.cd[0]>cd0)a.cd[0]=120;
 /* Aquila's vines are drawn on the real foe, even when it was bound away from the aim point */
 if(me&&a.ch=='Aquila'&&a.r.cuffs){const f=near(a);if(f&&f.bind>0)a.r.cuffs.forEach((m,k)=>{m.visible=true;m.position.set(f.x,f.y+m.userData.y,f.z)})}
 if(me)for(const f of BG.foes()){const dx=a.x-f.x,dz=a.z-f.z,d=Math.hypot(dx,dz);if(d>0&&d<2.4&&Math.abs(a.gy?0:a.y-f.y)<4){a.x+=dx/d*(2.4-d)*.5;a.z+=dz/d*(2.4-d)*.5}}
 if(me&&!a.fly&&!a.stun&&!a.frz&&(!a.act||a.t==0)){
  const view=viewYaw();
  if(a.act)a.yaw=view;
  else if(BG.lock)a.yaw=view;
  else a.yaw=!a.gdOn&&(i.mx||i.mz)?Math.atan2(i.mx,i.mz):view}
 if(me)a.back=BG.lock&&!a.act&&!a.fly&&(i.mx||0)*Math.sin(a.yaw)+(i.mz||0)*Math.cos(a.yaw)<-.3
 for(const c of solids){if(c.h<=y+.7)continue;const dx=a.x-c.x,dz=a.z-c.z,ox=c.w+1-Math.abs(dx),oz=c.d+1-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)a.x+=Math.sign(dx)*ox;else a.z+=Math.sign(dz)*oz}}
 a.gy=floorAt(a.x,a.z,y);a.y=Math.max(y,a.gy);a.pT=a.gdOn?(a.pT||0)+1:0};
/* parry, dash i-frames, 4-hit finisher for fighters without a native chain */
const _hurt=hurt;hurt=function(b,d){if(!mine(b))return _hurt(b,d);const at=b===g?s:g;
 if(b.dsh>0)return 0;
 if(b.gdOn&&b.pT<12){at.stun=45;at.act='';ring(b.x,b.y+2.5,b.z,'#ffffff');hs=10;BG.msg='PARRY';BG.ct=60;return 0}
 const punch=at.act=='punch',r=_hurt(b,d);
 if(r){if(b===s){BG.combo=BG.ct>0?BG.combo+1:1;BG.ct=100;BG.msg=BG.combo>1?BG.combo+' hits':''}else BG.combo=0;
  if(punch&&at.ch!='BODY'){at.m1=fr-at.m1t<70?at.m1+1:1;at.m1t=fr;if(at.m1>=4){at.m1=0;launch(b,b.x-at.x,b.z-at.z,.7,.35)}}}
 return r};
const _step=step;step=function(){if(BG.on&&BG.paused)return false;if(BG.on)freeFlight();return _step()};
const _start=start;start=function(c,o){sizeArena(1);BG.on=0;G.visible=false;hud.style.display='none';_start(c,o)};
function fight(ch){const others=Object.keys(ROSTER).filter(c=>c!=ch);MODE=0;BG.ch=ch;start(ch,others[Math.random()*others.length|0]);
 sizeArena(AK);BG.on=1;BG.paused=0;BG.yaw=-Math.PI/2;BG.lock=0;BG.combo=BG.ct=0;BG.done=0;G.visible=true;g.x=-12.5;s.x=12.5;intro=50;menu.style.display='none';hud.style.display='block'}
function open(){BG.paused=1;if(!BG.on)setMode();backB.textContent=BG.on?'Resume':'Back';quitB.style.display=BG.on?'':'none';modes.style.display=BG.on?'none':'';menu.style.display='flex';menu.scrollTop=0;if(document.pointerLockElement)document.exitPointerLock()}
/* roster and HUD */
const menu=el('div','display:none;position:fixed;inset:0;z-index:20;background:#0b0a16;color:#fff;flex-direction:column;align-items:center;justify-content:safe center;gap:6px;font:15px system-ui;text-align:center;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:calc(env(safe-area-inset-top,0px) + 10px) calc(env(safe-area-inset-right,0px) + 12px) calc(env(safe-area-inset-bottom,0px) + 14px) calc(env(safe-area-inset-left,0px) + 12px)',
 '<h2 style="margin:0;font-size:20px">Arena roster</h2><div></div><p style="margin:0;font-size:12px;opacity:.75">WASD move, Space jump, Shift dash, click M1<br>F or right-click block/parry, Q E R skills, V Abdelah’s 4th skill<br>Middle click, Tab or T combat stance, wheel zoom, Esc roster/pause</p>');
const btn=(p,t,f)=>{const b=document.createElement('button');b.innerHTML=t;b.style.cssText='font:700 18px system-ui;margin:4px;padding:10px 16px;border-radius:8px';b.onclick=f;p.appendChild(b);return b};
Object.keys(ROSTER).forEach(c=>btn(menu.children[1],DN(c),()=>{fight(c);lockMouse()}));
const foot=document.createElement('div');menu.appendChild(foot);
const backB=btn(foot,'Resume',()=>{if(BG.on){BG.paused=0;menu.style.display='none';lockMouse()}else menu.style.display='none'});
const quitB=btn(foot,'Leave arena',()=>{sizeArena(1);BG.on=0;G.visible=false;hud.style.display=menu.style.display='none';clear();g=s=null;sel.style.display='flex';open()});
btn(sel,'⚔ Arena <span style="font:700 11px system-ui;background:#ffd66b;color:#222;border-radius:4px;padding:2px 6px">bot or online</span>',open).style.cssText='position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:auto;flex-direction:row;align-items:center;gap:8px;font:800 15px system-ui;padding:8px 12px;border:2px solid #fff;border-radius:10px;background:#6b3fa0';
const hud=el('div','display:none;position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:4;color:#fff;font:700 14px system-ui;text-shadow:1px 1px 3px #000;text-align:center;pointer-events:none;white-space:nowrap');
/* ===== manual aim: no target picking; hits come from facing, range and overlap ===== */
const viewYaw=()=>Math.atan2(-Math.sin(BG.yaw),-Math.cos(BG.yaw));
BG.foes=()=>[s];
const ahead=d=>({ph:1,x:g.x+Math.sin(g.yaw)*d,y:0,z:g.z+Math.cos(g.yaw)*d,sz:1,ch:'Aquila',fly:0,stun:0,hp:1,gp:60,slow:0});
const near=p=>BG.foes().reduce((m,f)=>!m||Math.hypot(f.x-p.x,f.z-p.z)<Math.hypot(m.x-p.x,m.z-p.z)?f:m,null);
const valid=f=>BG.foes().includes(f)&&f.hp>0&&!f.ph&&!f.koT;
const lockOn=p=>BG.foes().filter(valid).reduce((m,f)=>!m||Math.hypot(f.x-p.x,f.z-p.z)<Math.hypot(m.x-p.x,m.z-p.z)?f:m,null);
const aimY=(o,p)=>o.y+2.5+(.3-(p??.3))*14;
/* a foe counts only if it is standing where you are aiming */
const aimed=()=>{const p=ahead(14),f=near(p);return f&&Math.hypot(f.x-p.x,f.z-p.z)<4?f:p};
const inFront=f=>(f.x-g.x)*Math.sin(g.yaw)+(f.z-g.z)*Math.cos(g.yaw)>.35*Math.hypot(f.x-g.x,f.z-g.z);
const _fire0=fire0;fire0=function(a,b,n){const was=PJ.map(p=>p.on);aimFire(a,b,n);PJ.forEach((p,i)=>{if(p.on&&!was[i])p.mine=BG.on&&a===g})};
function aimFire(a,b,n){if(!BG.on||a!==g)return _fire0(a,b,n);
 const arc=n=='punch'||(a.ch=='BODY'&&n=='y');
 if(arc||(a.ch=='BODY'&&n=='c'&&a.cB)){if(n=='punch'&&a.ch=='BODY')ring(a.x+Math.sin(a.yaw)*3,2.8,a.z+Math.cos(a.yaw)*3,'#ff9a4a');
  for(const f of BG.foes())if(!arc||inFront(f))_fire0(a,f,n);return}
 _fire0(a,ahead(14),n)};
/* own projectiles and comets fly where aimed and hit whoever they touch */
function freeFlight(){for(const p of PJ)if(p.on&&(p.mine||p.own===g)){p.home=0;p.tgt=near(p)||ahead(999)}
 if(IW.on&&IW.own===g){const f=near(IW);IW.tgt=f&&Math.hypot(f.x-IW.x,f.z-IW.z)<3.4+f.sz*.5?f:{x:IW.x+Math.sin(IW.dir)*20,z:IW.z+Math.cos(IW.dir)*20,fly:1,sz:1}}
 for(const c of CM||[])if(c.on&&c.o===g){const f=near(c);c.t=f&&Math.hypot(f.x-c.x,f.y+2.5-c.y,f.z-c.z)<3.2?f:{x:c.x+c.vx*20,y:c.man?c.y+c.vy*20-2.5:-2.5,z:c.z+c.vz*20}}}
/* Arena: no TODO revival, so no water form, blood drain or water clones */
const _dieArena=die;die=function(b){if(BG.on&&b.ch=='TODO')b.revived=1;return _dieArena(b)};
/* menu: two separate Arena modes */
const picks=[...menu.children[1].children],title=menu.children[0],roster=menu.children[1];
const modes=document.createElement('div');menu.insertBefore(modes,roster);
function setMode(online){BG.online=online;title.textContent=online===undefined?'Arena':online?'Online Arena':'Arena vs Bot';
 roster.style.display=online===undefined?'none':'block';
 picks.forEach((b,n)=>{b.disabled=!!online;b.style.opacity=1;b.innerHTML=DN(Object.keys(ROSTER)[n])});if(BG.refresh)BG.refresh()}
btn(modes,'Bot Arena (Solo / AI)',()=>setMode(false));btn(modes,'Online Arena (Multiplayer / Live)',()=>setMode(true));
[...modes.children].forEach(b=>b.style.cssText+=';padding:14px;margin:4px;min-width:220px;border:2px solid #fff;border-radius:12px');
const badge=el('div','display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 6px);left:50%;transform:translateX(-50%);z-index:6;padding:3px 10px;border-radius:9px;color:#fff;font:800 12px system-ui;pointer-events:none');
const tst=el('div','display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 34px);left:50%;transform:translateX(-50%);z-index:6;padding:6px 12px;border-radius:8px;background:#000c;color:#fff;font:700 13px system-ui;pointer-events:none;text-align:center');
let tstT=0;const toast=m=>{tst.textContent=m;tst.style.display='block';clearTimeout(tstT);tstT=setTimeout(()=>tst.style.display='none',3500)};
setInterval(()=>{badge.style.display=BG.on?'block':'none';badge.textContent=BG.live?'ONLINE • LIVE':'BOT';badge.style.background=BG.live?'#c1121f':'#495057'},200);
setMode();
/* input: feeds the game's own K flags */
const cv=R.domElement,lockMouse=()=>{if(navigator.maxTouchPoints>0)return;try{const p=cv.requestPointerLock();if(p)p.catch(()=>{})}catch(e){}};
let drag=null,was=false;
addEventListener('keydown',e=>{if(!BG.on)return;const k=e.key.toLowerCase();if(k=='escape'){e.preventDefault();open();return}if(k=='tab')e.preventDefault();if(e.repeat||BG.paused)return;
 if(k=='shift')K.h=1;if(k=='t'||k=='tab')toggleLock();const m=ROSTER[BG.ch][k.toUpperCase()];if(m)K[m[0]]=1});
document.addEventListener('pointerlockchange',()=>{const now=!!document.pointerLockElement;if(was&&!now&&BG.on&&!BG.paused)open();was=now});
const toggleLock=()=>{BG.lock^=1};
/* touch must never run under pointer lock: coordinates freeze and the joystick jumps to the corner */
addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'&&document.pointerLockElement){was=false;document.exitPointerLock()}},true);
const ours=e=>BG.on&&!BG.paused&&e.pointerType=='mouse'&&!e.target.closest('button,.b,#chat');
addEventListener('pointerdown',e=>{if(!ours(e))return;e.stopPropagation();e.preventDefault();if(e.button==1){toggleLock();return}if(e.button==2){K.guard=1;return}if(was)K.punch=1;else drag={x:e.clientX,y:e.clientY,d:0}},true);
addEventListener('pointermove',e=>{if(!BG.on||BG.paused||e.pointerType!='mouse')return;let dx=e.movementX,dy=e.movementY;if(!was){if(!drag)return;dx=e.clientX-drag.x;dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.d+=Math.abs(dx)+Math.abs(dy)}BG.yaw-=dx*.003;BG.pitch=clamp(BG.pitch+dy*.0025,.05,1)},true);
addEventListener('pointerup',e=>{if(!BG.on||e.pointerType!='mouse')return;if(e.button==2)K.guard=0;else if(drag&&drag.d<8){K.punch=1;lockMouse()}drag=null},true);
addEventListener('contextmenu',e=>{if(BG.on)e.preventDefault()});
addEventListener('wheel',e=>{if(BG.on&&!BG.paused)setZoom(BG.zoom+e.deltaY*(e.deltaMode?.27:.008))});
/* crosshair: sits on the point your aimed skills fly to, turns red when a foe is there */
const xh=el('div','display:none;position:fixed;z-index:5;width:26px;height:26px;margin:-13px 0 0 -13px;pointer-events:none;color:#fff;filter:drop-shadow(0 0 2px #000)','<svg viewBox="0 0 26 26" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13" cy="13" r="6"/><path d="M13 0v7M13 19v7M0 13h7M19 13h7"/><circle cx="13" cy="13" r="1" fill="currentColor"/></svg>');
const xv=new T.Vector3();
function cross(c){let on=BG.on&&g&&!BG.paused&&c===cam&&!cs&&!FN&&!g.koT;if(on){c.updateMatrixWorld();const p=ahead(14);xv.set(p.x,g.ch=='BODY'?aimY(g,BG.pitch):g.y+2.5,p.z).project(c);on=xv.z<1;
  const r=R.domElement.getBoundingClientRect();xh.style.left=r.left+(xv.x+1)/2*r.width+'px';xh.style.top=r.top+(1-xv.y)/2*r.height+'px';
  xh.style.color=BG.foes().some(f=>Math.hypot(f.x-p.x,f.z-p.z)<4)?'#ff3b3b':'#fff'}
 xh.style.display=on?'block':'none'}
/* camera: applied just before drawing, so the original render code still runs */
const ZMIN=6,ZMAX=18,setZoom=z=>BG.zoom=clamp(z,ZMIN,ZMAX);
/* the night arena's 14 outer pillars and stones: the camera must not pass through them */
const posts=Array.from({length:14},(_,i)=>({x:Math.sin(i*Math.PI/7)*47*AK,z:Math.cos(i*Math.PI/7)*47*AK,r:(i%2?1.3:1.7)*AK,h:i%2?4+i%3*1.5+2.6:11}));
const blocked=(x,z,y)=>solids.some(b=>Math.abs(x-b.x)<b.w+.5&&Math.abs(z-b.z)<b.d+.5&&y<b.h+.4)||posts.some(q=>y<q.h&&Math.hypot(x-q.x,z-q.z)<q.r);
let zs=BG.zoom,cd=BG.zoom,camT=0;
const _draw=R.render.bind(R);R.render=(sc,c)=>{
 if(BG.on&&g&&sc===scene&&c===cam&&!cs&&!FN&&!(g.act=='tf')){
  const now=performance.now(),dt=Math.min(.1,(now-camT)/1000),ease=1-Math.exp(-dt*12);camT=now;
  camA=BG.yaw;const S=Math.sin(camA),C=Math.cos(camA),h=3.6*g.sz;zs+=(BG.zoom-zs)*ease;
  let k=1.6;while(k>0&&blocked(g.x+C*k,g.z-S*k,g.y+h))k-=.2;k=Math.max(0,k);
  const hx=g.x+C*k,hz=g.z-S*k,far=zs*Math.max(1,g.sz);
  let free=0;while(free<far){const d=Math.min(far,free+.25);if(blocked(hx+S*d,hz+C*d,g.y+h+d*BG.pitch))break;free=d}
  /* pull in at once so nothing is clipped, ease back out when the view clears */
  cd=free<cd?free:cd+(free-cd)*ease;
  cam.position.set(hx+S*cd,g.y+h+cd*BG.pitch,hz+C*cd);if(shake>0){cam.position.x+=(rnd()-.5)*shake;cam.position.y+=(rnd()-.5)*shake}
  cam.lookAt(hx-S*5,g.y+h-.6-BG.pitch*2,hz-C*5)}
 if(sc===scene)cross(c);
 _draw(sc,c)};
/* touch: lock-on button and drag-to-look; touches on the joystick zone or any button are ignored */
const lb=el('div','display:none;position:fixed;left:calc(env(safe-area-inset-left,0px) + 8px);bottom:calc(env(safe-area-inset-bottom,0px) + 8px);z-index:6;width:52px;height:52px;border-radius:50%;border:2px solid #fff8;color:#fff;font:26px system-ui;align-items:center;justify-content:center;cursor:pointer;touch-action:none;user-select:none','◎');
lb.className='b';lb.setAttribute('role','button');lb.setAttribute('aria-label','Combat stance');
lb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!BG.paused)toggleLock();paint()});
function paint(){lb.style.display=BG.on&&!BG.paused?'flex':'none';lb.style.background=BG.lock?'#ffb000':'#5c4a00';lb.style.boxShadow=BG.lock?'0 0 16px 4px #ffb000':'none';lb.style.borderColor=BG.lock?'#fff':'#ffd43b';lb.setAttribute('aria-pressed',!!BG.lock)}
/* arena-only button colours, ready/cooldown states and the Exit button */
const css=document.createElement('style');
css.textContent=[['bp','#e8590c','#ffb27a'],['bg','#6c757d','#dee2e6'],['bh','#0b8f9e','#66e8f5'],['bj','#3f37c9','#b4b0ff'],['bx','#1864d6','#8ec2ff'],['by','#2b8a3e','#8ce99a'],['bd','#7b2cbf','#d8a8ff'],['bz','#c2255c','#ff9ec0'],['bc','#6b6b00','#e6e65c'],['bt','#6d214f','#f0a3cf'],['bb','#264653','#9ad1d4']]
 .map(([id,bg,ring])=>`body.arena #${id}{background:${bg}d9;border:3px solid ${ring};box-shadow:0 0 10px 1px ${ring};text-shadow:0 1px 3px #000}body.arena #${id}.cool{border-style:dashed;box-shadow:none;filter:saturate(.7) brightness(.75);color:#fff;opacity:1!important}`).join('')
 +'body.arena .b:active{filter:brightness(1.5)}body.arena #pad{pointer-events:none}body.arena #pad .b{pointer-events:auto}';
const svg=b=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' fill='none' stroke='#fff' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'>${b}</svg>`)}") center/contain no-repeat`;
const AB='clamp(44px,12.5vh,62px)';
css.textContent+=`body.arena #pad{gap:6px;right:calc(env(safe-area-inset-right,0px) + 8px);bottom:calc(env(safe-area-inset-bottom,0px) + 8px)}body.arena #pad .b{width:${AB};position:relative}
body.arena #bt,body.arena #bb{width:${AB};bottom:calc(env(safe-area-inset-bottom,0px) + 20px + 3*${AB} + 12px)}body.arena #bt{right:calc(env(safe-area-inset-right,0px) + 8px)}body.arena #bb{right:calc(env(safe-area-inset-right,0px) + 14px + ${AB})}
body.arena #pad .b[data-s]::after{content:attr(data-s);position:absolute;top:-5px;right:-5px;min-width:18px;padding:0 3px;border-radius:9px;background:#000;border:1px solid #fff;color:#fff;font:800 12px/17px system-ui;text-align:center}
body.arena #bj,body.arena #bx.push{font-size:0!important;border-color:#fff}body.arena #bx.push{background:#0a4fb0}
body.arena #bj::before{content:'';width:62%;height:62%;background:${svg("<path d='M10 27 24 13l14 14M10 41 24 27l14 14'/>")}}
body.arena #bx.push::before{content:'';width:66%;height:66%;background:${svg("<path d='M9 8v32M17 24h24M30 12l12 12-12 12'/>")}}`;
document.head.appendChild(css);
const leaveB=[...menu.querySelectorAll('button')].find(b=>b.textContent=='Leave arena');
leaveB.style.background='#d6101f';leaveB.style.color='#fff';leaveB.style.border='2px solid #fff';
const ex=el('button','display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 54px);right:calc(env(safe-area-inset-right,0px) + 10px);z-index:6;min-width:36px;height:36px;padding:0 10px;border-radius:18px;border:2px solid #fff9;background:#a3121dcc;color:#fff;font:800 14px system-ui;cursor:pointer;touch-action:none;user-select:none','✕');
let armed=0;const disarm=()=>{clearTimeout(armed);armed=0;ex.textContent='✕'};
const askExit=()=>{if(armed){disarm();exitArena()}else{ex.textContent='Exit?';armed=setTimeout(disarm,2500)}};
ex.setAttribute('aria-label','Exit arena');
/* the menu's Leave arena button also releases the online character slot */
function exitArena(){if(!BG.on)return;leaveB.onclick();for(const k in K)K[k]=0;msg.innerHTML='';msg._h='';if(document.pointerLockElement)document.exitPointerLock();paint()}
ex.addEventListener('pointerdown',e=>e.stopPropagation());
ex.addEventListener('pointerup',e=>{const r=ex.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)askExit()});
ex.addEventListener('click',e=>{if(!e.detail)askExit()});
function states(){if(!BG.on||BG.paused)xh.style.display='none';document.body.classList.toggle('arena',!!BG.on);ex.style.display=BG.on&&!BG.paused?'block':'none';if(!BG.on||!g)return;
 const cd=i=>!!(g.cd&&g.cd[i]>0),set=(id,v)=>document.getElementById(id).classList.toggle('cool',!!v);
 set('bx',cd(0));set('by',cd(1));set('bz',cd(2));set('bc',cd(3));set('bh',g.dcd>0);set('bg',g.gb>0);
 const secs=(id,f)=>{const b=document.getElementById(id);if(f>0)b.dataset.s=Math.ceil(f/60);else delete b.dataset.s};
 ['bx','by','bz','bc'].forEach((id,i)=>secs(id,g.cd&&g.cd[i]));secs('bh',g.dcd);
 const bx=document.getElementById('bx');bx.classList.toggle('push',g.ch=='TODO'&&bx.textContent=='push');
 set('bd',g.ch=='BODY'?g.beast||!(g.lava>=100):g.ch=='TODO'?g.domUsed>=2||(g.dpf&&fr-g.dpf<=900):g.fused)}
setInterval(()=>{paint();states()},100);
cv.style.touchAction='none';let lid=null,lx=0;
addEventListener('pointerdown',e=>{if(!BG.on||BG.paused||e.pointerType=='mouse'||lid!==null||pins.size>1||e.target.closest('#zl,#pad,button,.b,#sel,#pv,#chat'))return;lid=e.pointerId;lx=e.clientX});
addEventListener('pointermove',e=>{if(e.pointerId!==lid)return;const d=(e.clientX-lx)*.006;lx=e.clientX;if(!BG.on||BG.paused)return;BG.yaw-=d});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(e.pointerId===lid)lid=null}));
/* two fingers on open screen space zoom the camera */
const pins=new Map();let gap=0;
const spread=()=>{const[p,q]=[...pins.values()];return Math.hypot(p.x-q.x,p.y-q.y)};
addEventListener('pointerdown',e=>{if(!BG.on||BG.paused||e.pointerType=='mouse'||pins.size>=2||e.target.closest('#zl,#pad,button,.b,#sel,#pv,#chat'))return;pins.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pins.size==2){gap=spread();lid=null}});
addEventListener('pointermove',e=>{const p=pins.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;if(pins.size<2||!BG.on||BG.paused)return;const d=spread();if(d>20&&gap>20)setZoom(BG.zoom*gap/d);gap=d});
addEventListener('blur',()=>{pins.clear();lid=null});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>pins.delete(e.pointerId)));
/* ===== ONLINE ARENA: always-open room, one player per character, no lobby ===== */
const FIREBASE_CONFIG={apiKey:'AIzaSyBxffA6bh-inO7iCFspERyhxTqvGE9Y0iI',authDomain:'magi-game-3670f.firebaseapp.com',databaseURL:'https://magi-game-3670f-default-rtdb.europe-west1.firebasedatabase.app',projectId:'magi-game-3670f',storageBucket:'magi-game-3670f.firebasestorage.app',messagingSenderId:'558215642713',appId:'1:558215642713:web:16127155cc069a16697b48',measurementId:'G-WXZ5DK3KZQ'};
const status=el('div','max-width:340px;font-weight:700');menu.insertBefore(status,roster);status.style.display='none';
const say=(text,bad)=>{status.textContent=text;status.style.color=bad?'#ff7b7b':'#ffd66b'};
if(FIREBASE_CONFIG.apiKey.startsWith('PASTE')||!/^https:\/\//.test(FIREBASE_CONFIG.databaseURL)){
 say('Online is off: Firebase is not configured. Set apiKey, databaseURL (https://…) and projectId in FIREBASE_CONFIG inside this file. Arena vs Bot still works.',1);
 BG.refresh=()=>{status.style.display=BG.online?'block':'none';if(BG.online)picks.forEach(b=>{b.disabled=true;b.style.opacity=.4})}}
else{
const NAMES={BODY:'عبد الله',TODO:'تودو',Aquila:'أكيلا'},uid=Math.random().toString(36).slice(2,10);
const ON={on:0,ch:null,dummy:null,peers:{},slots:{},state:{},busy:0,sent:0,last:null,spawned:0};
window.eyON=ON;
let root=null;
say('Connecting…');
const offline=picks.map(b=>b.onclick),leaveBtn=[...menu.querySelectorAll('button')].find(b=>b.textContent=='Leave arena');
function refresh(){status.style.display=BG.online?'block':'none';if(!BG.online)return;Object.keys(ROSTER).forEach((c,n)=>{const o=ON.slots[c],mineSlot=o&&o.uid==uid;const off=!root||!ON.live||!ON.loaded||!!o;picks[n].disabled=off;picks[n].style.opacity=off&&!mineSlot?.4:1;picks[n].textContent=NAMES[c]+(mineSlot?' (أنت)':o?' (مشغول)':off?'':' (متاح)')})}
BG.refresh=refresh;refresh();
const add=src=>new Promise((ok,no)=>{const x=document.createElement('script');x.src='https://www.gstatic.com/firebasejs/10.12.2/'+src;x.onload=ok;x.onerror=no;document.head.appendChild(x)});
add('firebase-app-compat.js').then(()=>add('firebase-database-compat.js')).then(()=>{
 firebase.initializeApp(FIREBASE_CONFIG);const db=firebase.database();root=db.ref('arena/default');db.ref('.info/serverTimeOffset').on('value',v=>off=v.val()||0);
 db.ref('.info/connected').on('value',v=>{ON.live=!!v.val();if(ON.live){ON.seen=1;say('Live arena')}else say(ON.seen?'Connection lost, reconnecting…':'Connecting…',ON.seen);if(!ON.live&&ON.on){leaveBtn.onclick();toast('Connection lost. You left Online Arena.')}refresh()});
 root.child('slots').on('value',v=>{ON.loaded=1;ON.slots=v.val()||{};if(ON.on&&(ON.slots[ON.ch]||{}).uid!=uid){leaveBtn.onclick();toast('Your slot was released.')}sync();refresh()},denied);
 root.child('players').on('value',v=>{ON.state=v.val()||{};sync()},denied);
}).catch(e=>{root=null;say('Firebase failed to load: '+((e&&e.message)||'the SDK script was blocked or you are offline')+'. Reload to retry.',1);refresh()});
function denied(e){ON.loaded=0;say('Database refused access ('+e.code+'). Check your Realtime Database rules, then reload.',1);refresh()}
setTimeout(()=>{if(root&&!ON.seen)say('Cannot reach the database. Check that databaseURL matches your Realtime Database and that you are online.',1)},10000);
/* remote fighters use your real rigs; they exist only while their slot and state do */
function sync(){if(!ON.on)return;
 for(const c in ROSTER){const p=ON.state[c],o=ON.slots[c],want=c!=ON.ch&&p&&o&&p.u==o.uid;let f=ON.peers[c];
  if(f&&(!want||f.u!=p.u)){if(s===f)s=ON.dummy;clearShards(f);unrig(f);delete ON.peers[c];f=null}
  if(want&&!f){f=ON.peers[c]=mkF(p.x,p.z,c,0);f.id=c;f.u=p.u}
  if(f)f.net=p}}
async function join(ch){if(!root||ON.busy)return;ON.busy=1;let got=0;
 try{const slot=root.child('slots/'+ch),r=await slot.transaction(cur=>cur===null?{uid}:undefined,undefined,false);
  if(r.committed){got=1;leave();await slot.onDisconnect().remove();await root.child('players/'+ch).onDisconnect().remove();await root.child('hits/'+ch).onDisconnect().remove();await root.child('hits/'+ch).remove();
   fight(ch);ON.on=1;ON.ch=ch;BG.foes=()=>Object.values(ON.peers);TR=1;intro=0;msg.innerHTML='';ON.dummy=s;s.x=0;s.z=400;s.ph=1;unrig(s);BG.live=1;spawn();lockMouse();toast('ONLINE: '+[...new Set([ch,...Object.keys(ON.slots)])].map(c=>NAMES[c]).join(', '));
   root.child('hits/'+ch).on('child_added',takeHit);sync()}
 }catch(e){if(got&&!ON.on)root.child('slots/'+ch).remove().catch(()=>{});say('Join failed: '+e.message,1)}ON.busy=0;refresh()}
function leave(){if(!ON.on)return;ON.on=0;const c=ON.ch;root.child('hits/'+c).off();
 /* when offline the server's onDisconnect has already freed the slot, so never queue removals */
 if(ON.live&&(ON.slots[c]||{}).uid==uid){root.child('players/'+c).remove();root.child('hits/'+c).remove();root.child('slots/'+c).remove()}
 for(const k of['slots/','players/','hits/'])root.child(k+c).onDisconnect().cancel();
 for(const k in ON.peers)unrig(ON.peers[k]);clearShards();ban.style.display='none';ON.kill=0;BG.live=0;ON.peers={};if(ON.dummy)s=ON.dummy;BG.foes=()=>[s]}
picks.forEach((b,n)=>b.onclick=()=>{if(BG.online)join(Object.keys(ROSTER)[n]);else{leave();offline[n]();toast('BOT opponent: '+DN(s.ch))}});
const oldLeave=leaveBtn.onclick;leaveBtn.onclick=()=>{leave();oldLeave()};
const _start3=start;start=function(c,o){leave();_start3(c,o)};
/* server clock, shards, banner */
let off=0;const srv=()=>Date.now()+off,SH_G=new T.BoxGeometry(.45,.45,.45),shards=[];
function shatter(f){const m=new T.MeshLambertMaterial({color:{TODO:'#cfe8ff',BODY:'#d9732e',Aquila:'#7a9a3a'}[f.ch]});for(let i=0;i<36;i++){const q=new T.Mesh(SH_G,m);q.position.set(f.x+rnd()-.5,f.y+.5+rnd()*4,f.z+rnd()-.5);scene.add(q);shards.push({q,f,x:(rnd()-.5)*.3,y:rnd()*.35,z:(rnd()-.5)*.3})}f.gone=(f.r.own||[]).filter(o=>o.parent===scene);scene.remove(...f.gone)}
function clearShards(f){for(let i=shards.length;i--;)if(!f||shards[i].f===f){scene.remove(shards[i].q);shards.splice(i,1)}}
function unshatter(f){clearShards(f);if(f.gone&&f.gone.length)scene.add(...f.gone);f.gone=null}
let last=performance.now();function shardStep(){const t=performance.now(),k=Math.min(3,(t-last)/16.7);last=t;for(const p of shards){const P=p.q.position;p.y-=.018*k;P.x+=p.x*k;P.y+=p.y*k;P.z+=p.z*k;if(P.y<.22){P.y=.22;p.y=Math.abs(p.y)*.35;p.x*=.8;p.z*=.8}p.q.rotation.x+=p.x*k;p.q.rotation.z+=p.z*k}}
const ban=el('div','display:none;position:fixed;top:22%;left:50%;transform:translateX(-50%);z-index:6;padding:8px 16px;border-radius:12px;background:#000b;color:#fff;font:800 16px system-ui;text-align:center;pointer-events:none');
const banT=el('div','');ban.appendChild(banT);const banB=el('button','pointer-events:auto;margin-top:6px','Leave arena');ban.appendChild(banB);
banB.addEventListener('pointerdown',e=>e.stopPropagation());banB.onclick=()=>exitArena();
setInterval(()=>{const t=ON.on&&g?(g.koT||ON.kill):0,left=t?Math.ceil((t+10000-srv())/1000):0;ban.style.display=left>0?'block':'none';if(left>0)banT.textContent=(g.koT?'KO: Defeated':'KO: Victory')+' · '+left+'s'},200);
function spawn(){const near0=a=>Math.min(99,...Object.values(ON.peers).map(f=>Math.hypot(f.x-Math.sin(a)*39,f.z-Math.cos(a)*39)));const a=Array.from({length:12},(_,i)=>i*.5236+rnd()*.3).sort((p,q)=>near0(q)-near0(p))[0];Object.assign(g,{koT:0,wtrap:0,prot:srv()+1800,x:Math.sin(a)*39,z:Math.cos(a)*39,y:0,gy:0,hp:120,vx:0,vz:0,vy:0,fly:0,spin:0,stun:0,frz:0,burn:0,act:'',t:0,gp:60,water:0,revived:0,iceT:0,iceDone:0,slow:0,beast:0,lava:0});ON.spawned++}
/* combat: each player owns their own HP; attackers only send what their hit did */
const _die=die;die=function(b){if(!ON.on)return _die(b);if(b!==g)return;
 if(g.koT)return;g.koT=srv();g.hp=0;g.act='';g.vx=g.vz=g.vy=0;g.fly=g.stun=g.frz=0;for(const k in K)K[k]=0;PJ.forEach(p=>{if(p.mine){p.on=0;p.m.visible=false}});if(ON.last)root.child('hits/'+ON.last).push({ko:1,at:g.koT});ON.last=null;BG.streak=0;shatter(g)};
const _hurt3=hurt;hurt=function(b,d){if(ON.on&&b===g&&!ON.net)return 0;if(!ON.on||b===g||b===g.cl)return _hurt3(b,d);if(b.ph)return 0;if(b.id){b.pd=(b.pd||0)+d*mult;hs=Math.max(hs,4)}return 1};
function takeHit(snap){const v=snap.val();snap.ref.remove();if(!ON.on)return;
 if(v.ko){BG.ko++;BG.streak++;ON.kill=v.at;return}const a=ON.peers[v.from];if(a&&v.msg){line(NAMES[v.from]+': '+String(v.msg).slice(0,80));return}if(a&&v.fx){replay(a,v);return}if(!a||g.koT||srv()<g.prot)return;s=a;const life=ON.spawned;ON.last=v.from;
 if(v.d){ON.net=1;const ok=hurt(g,v.d);ON.net=0;if(!ok)return}if(life!=ON.spawned||g.koT)return;
 if(v.fl)Object.assign(g,{fly:1,vx:v.vx,vz:v.vz,vy:v.vy,act:'',t:0});else{if(v.st){g.stun=Math.max(g.stun,v.st);g.act=''}if(v.vx||v.vz){g.vx=v.vx;g.vz=v.vz}}if(v.fz){g.frz=v.fz;g.wtrap=v.wt||0;g.act='';g.vx=g.vz=g.vy=0;g.fly=0}}
/* skills: tell the others what was cast; their copy is visual only, damage still arrives from the caster */
const cast=n=>{if(!ON.on||g.koT)return;const v={from:ON.ch,fx:n,x:g.x,y:g.y,z:g.z,w:g.yaw,pw:g.pw||0,cb:g.cB||0,hc:g.hc||0,bt:g.beast?1:0,it:g.iceT>0?1:0,ap:BG.pitch,cm:g.amCast||0};for(const id in ON.peers)root.child('hits/'+id).push(v)};
const _cast=fire;fire=function(a,b,n){if(a===g)cast(n);return _cast(a,b,n)};
const _ring=fpRing;fpRing=function(){const mine=FP.on&&FP.own===g&&!FP.ring;_ring();if(mine)cast('ring')};
function replay(f,v){Object.assign(f,{x:v.x,y:v.y,z:v.z,yaw:v.w,pw:v.pw,cB:v.cb,hc:v.hc,beast:v.bt,iceT:v.it,aimP:v.ap,amCast:v.cm||0});
 const aim={ph:1,x:v.x+Math.sin(v.w)*14,y:0,z:v.z+Math.cos(v.w)*14,sz:1,ch:'Aquila',fly:0,stun:0,hp:1,gp:60,slow:0};
 try{if(v.fx=='ring')_ring();else _cast(f,aim,v.fx)}catch(e){console.error(v.fx,e)}}
/* chat: a small icon; the last lines fade out on their own */
const chat=el('div','display:none;position:fixed;z-index:7;top:calc(env(safe-area-inset-top,0px) + 98px);right:calc(env(safe-area-inset-right,0px) + 10px);flex-direction:column;align-items:flex-end;gap:5px;font:700 13px system-ui;color:#fff');chat.id='chat';
const cbtn=(p,t,f)=>{const b=el('button','width:auto;min-width:36px;height:36px;padding:0 9px;margin:0;border-radius:18px;border:2px solid #fff9;background:#000a;color:#fff;font:700 14px system-ui',t);b.onclick=f;p.appendChild(b);return b};
const icon=cbtn(chat,'💬',()=>showChat(pan.style.display=='none'));icon.setAttribute('aria-label','Chat');
const pan=el('div','display:none;background:#000c;border-radius:12px;padding:6px;width:min(250px,60vw)');chat.appendChild(pan);
const inp=el('input','width:100%;box-sizing:border-box;padding:7px;border-radius:8px;border:1px solid #fff8;background:#111;color:#fff;font:16px system-ui');inp.maxLength=80;inp.placeholder='اكتب رسالة…';inp.dir='auto';pan.appendChild(inp);
const quick=el('div','display:flex;gap:4px;flex-wrap:wrap;margin-top:5px');pan.appendChild(quick);
['👍','GG','مستعد؟','😂'].forEach(t=>cbtn(quick,t,()=>sendChat(t)));cbtn(quick,'➤',()=>sendChat(inp.value));
const log=el('div','display:flex;flex-direction:column;align-items:flex-end;gap:3px;pointer-events:none;max-width:min(260px,60vw)');chat.appendChild(log);
function line(t){const d=el('div','background:#0009;border-radius:8px;padding:3px 8px;overflow-wrap:anywhere');d.dir='auto';d.textContent=t;log.appendChild(d);while(log.children.length>3)log.firstChild.remove();setTimeout(()=>d.remove(),6000)}
function showChat(v){pan.style.display=v?'block':'none';if(v){for(const k in K)K[k]=0;if(document.pointerLockElement){was=false;document.exitPointerLock()}inp.focus()}else inp.blur()}
let chatAt=0;function sendChat(t){t=String(t).trim().slice(0,80);if(!t||!ON.on||Date.now()-chatAt<800)return;chatAt=Date.now();for(const id in ON.peers)root.child('hits/'+id).push({from:ON.ch,msg:t}).catch(()=>{});line(NAMES[ON.ch]+': '+t);inp.value='';showChat(false)}
['keydown','keyup'].forEach(n=>inp.addEventListener(n,e=>{e.stopPropagation();if(n=='keydown'&&!e.isComposing){if(e.key=='Enter')sendChat(inp.value);if(e.key=='Escape')showChat(false)}}));
addEventListener('keydown',e=>{if(e.key=='Enter'&&ON.on&&!BG.paused&&pan.style.display=='none'){e.preventDefault();showChat(true)}});
setInterval(()=>{const on=ON.on&&!BG.paused;chat.style.display=on?'flex':'none';if(!on){if(pan.style.display!='none')showChat(false);if(!ON.on)log.textContent=''}},200);
const _upd3=upd;upd=function(a,b,i){if(ON.on&&(a!==g||g.koT))return;_upd3(a,b,i)};
const _step3=step;step=function(){if(!ON.on)return _step3();
 const peers=Object.values(ON.peers);
 /* lingering effects check one player per tick, so take turns while a beam is firing */
 s=(g.beamT>0?peers[(fr/6|0)%peers.length]:near(g))||ON.dummy;document.getElementById('sn').textContent=s.id?NAMES[s.id]:'';
 if(IW.on&&IW.own===g)IW.tgt=near(IW)||ON.dummy;
 if(g.koT&&srv()-g.koT>=10000){unshatter(g);spawn()}
 peers.forEach(f=>{f.pd=f.stun=f.fly=f.frz=f.wtrap=f.vx=f.vz=f.vy=0});
 const paused=BG.paused;BG.paused=0;const r=_step3();BG.paused=paused;over=0;
 peers.forEach(f=>{if(!g.koT&&(f.pd||f.stun||f.fly||f.frz||f.vx||f.vz))root.child('hits/'+f.id).push({wt:f.wtrap||0,from:ON.ch,d:f.pd,st:f.stun,fl:f.fly,vx:f.vx||0,vz:f.vz||0,vy:f.vy||0,fz:f.frz});
  const p=f.net,k=.4,turn=Math.atan2(Math.sin(p.w-f.yaw),Math.cos(p.w-f.yaw)),far=Math.hypot(p.x-f.x,p.z-f.z)>8;
  f.x+=(p.x-f.x)*(far?1:k);f.z+=(p.z-f.z)*(far?1:k);f.y+=(p.y-f.y)*k;f.yaw+=turn*k;
  if(f.act!=p.a){f.act=p.a;f.t=0;if(p.a&&p.a!='punch')ring(f.x,f.y+.4,f.z,'#ffb000')}else if(f.act)f.t++;
  if(p.h<f.netHp)spark(f.x,f.y+2.5,f.z,8);f.netHp=p.h; /* compare with the last value from the network, not the local one */
  Object.assign(f,{hp:p.h,mv:p.m,back:p.b,dsh:p.d,gdOn:p.g,iceT:p.it,beast:p.bt,cB:p.cb,fly:p.fl,stun:p.st,pd:0,frz:p.fz||0,wtrap:p.wt||0,ph:p.ko||p.pr?1:0,ai:0});
  if(!p.sp)f.sp=0;
  if(p.ko&&!f.koT){f.koT=p.koTimestamp;f.x=p.x;f.z=p.z;shatter(f)}else if(!p.ko&&f.koT){f.koT=0;unshatter(f);f.x=p.x;f.z=p.z}});
 const now=performance.now();if(now-ON.sent>55){ON.sent=now;const n=v=>Math.round((v||0)*100)/100;
  try{root.child('players/'+ON.ch).set({u:uid,x:n(g.x),y:n(g.y),z:n(g.z),w:n(g.yaw),a:g.act||'',m:n(g.mv),b:!!g.back,d:g.dsh>0?1:0,h:n(g.hp),g:g.gdOn?1:0,it:g.iceT>0?1:0,bt:g.beast?1:0,cb:g.cB||0,fl:g.fly||0,st:g.stun>0?1:0,fz:g.frz||0,wt:g.wtrap||0,pr:srv()<g.prot?1:0,ko:!!g.koT,koTimestamp:g.koT||0,sp:g.sp||0})}catch(e){console.error(e)}}
 sun.position.set(g.x-30,40,g.z+20);sun.target.position.set(g.x,0,g.z);return r};
/* the original renderer poses only g and s, so pose any other players here */
const _draw3=R.render;R.render=(sc,c)=>{if(sc===scene)shardStep();if(ON.on&&sc===scene)for(const f of Object.values(ON.peers)){pose(f);const q=f.r;if(q.we){q.we.visible=false;if(q.sp)q.sp.visible=f.ch=='Aquila'}}_draw3(sc,c)};
}
/* balance: transformed damage is 1.3x in Arena (1.5x elsewhere); outermost so it also covers online hits */
const _hurtBal=hurt;hurt=function(b,d){return _hurtBal(b,BG.on&&mult==1.5?d*1.3/1.5:d)};
const fireMark=fire0;fire0=function(a,b,n){if(a.ch=='Amin'&&n=='amX'){amMark(a);return}return fireMark(a,b,n)};
// درع البرق: يصد الجسدي ويخفف السحري. اللوح: يصد ما يأتي من جهته حتى يتحطم
const _hurtShield=hurt;hurt=function(b,d){
  if(b&&b.ch=='Amin'&&!(b.psT>0)){
    const at=b===g?s:g;
    if(at&&at!==b){
      if(b.amWT>0&&b.r.amWall){
        const w=b.r.amWall,yw=w.rotation.y,nx=Math.sin(yw),nz=Math.cos(yw);
        const da=(at.x-w.position.x)*nx+(at.z-w.position.z)*nz,db=(b.x-w.position.x)*nx+(b.z-w.position.z)*nz;
        if(da*db<0){
          const t=da/(da-db),hx=at.x+(b.x-at.x)*t,hz=at.z+(b.z-at.z)*t;
          if(Math.abs((hx-w.position.x)*nz-(hz-w.position.z)*nx)<8.5){
            b.amWHP-=d;dust(hx,hz,8);ring(hx,3,hz,'#c9b99a');
            if(b.amWHP<=0){b.amWT=0;w.visible=false;dust(w.position.x,w.position.z,40);shake=1}
            return 0;
          }
        }
      }
      if(b.amDT>0){
        if(/^(punch|am[1-4])$/.test(at.act)){ring(b.x,b.y+2.5,b.z,'#8fa0ff');return 0}
        d*=.5;
      }
    }
    if(!(b.amDom>0)){
      const stN=(b.amStr||[]).filter(Boolean).length;
      if(stN>0)d*=(1-Math.min(5,stN)*.03);
    }
  }
  return _hurtShield(b,d);
};
/* balance: your Aquila's Q wave and E thorns hit the real foe and bend a little when they pass close */
const bend=(from,to,max)=>from+clamp(Math.atan2(Math.sin(to-from),Math.cos(to-from)),-max,max);
const _waveBal=waveStep;waveStep=function(a,b){const W=a.wave,f=BG.on&&a===g&&W?near(a):null;if(!f)return _waveBal(a,b);
 const off=W.big?[-.3,0,.3]:[0],ang=Math.atan2(f.x-W.x,f.z-W.z),gap=Math.hypot(f.x-W.x,f.z-W.z)-W.d;
 const o=off.reduce((m,v)=>Math.abs(bend(0,ang-W.yaw-v,7))<Math.abs(bend(0,ang-W.yaw-m,7))?v:m);
 if(!W.hit&&gap>0&&gap<8&&Math.abs(Math.sin(ang-W.yaw-o))*(W.d+gap)<4.5)W.yaw=bend(W.yaw,ang-o,.012);
 return _waveBal(a,f)};
const thornTo=new T.Vector3();
/* E thorn plant: auto-aim at the nearest living foe, leading its movement */
const _plantBal=plantStep;plantStep=function(a,b){if(!BG.on||a!==g||!a.r.thorns)return _plantBal(a,b);
 for(const e of BG.foes()){const dx=e.x-(e.lx??e.x),dz=e.z-(e.lz??e.z),jump=Math.hypot(dx,dz)>2;e.ex=jump?0:(e.ex||0)*.7+dx*.3;e.ez=jump?0:(e.ez||0)*.7+dz*.3;e.lx=e.x;e.lz=e.z}
 const f=lockOn(a.plant||a);if(!f)return _plantBal(a,b);
 const steer=(q,k)=>{const p=q.m.position;let n=Math.hypot(f.x-p.x,f.z-p.z);n=Math.min(30,Math.hypot(f.x+f.ex*n-p.x,f.z+f.ez*n-p.z));
  thornTo.set(f.x+f.ex*n-p.x,f.y+2.5-p.y,f.z+f.ez*n-p.z).normalize();q.v.lerp(thornTo,k).normalize();q.m.quaternion.setFromUnitVectors(aqF,q.v)};
 const was=a.r.thorns.map(q=>q.on);a.r.thorns.forEach(q=>{if(q.on)steer(q,.08)});
 _plantBal(a,f);
 a.r.thorns.forEach((q,n)=>{if(q.on&&!was[n])steer(q,1)})};
/* Abdelah comets: manual aim along the reticle (yaw + camera pitch), no homing */
const _cmCast=cmCast;cmCast=function(a,b){_cmCast(a,b);const man=!!(BG.on&&(a===g||a.id));
 for(const c of CM)if(c.on&&c.o===a&&c.age==0&&c.d>0){c.man=man;c.of=(c.d-1)/3-3}};
const _cmStep=cmStep;cmStep=function(){for(const c of CM||[]){if(!c.on||!c.man||c.d>1)continue;const o=c.o;
  if(c.d==1){const h=new T.Vector3(0,-.3,0);if(o.r&&o.r.sword)o.r.sword.localToWorld(h);else h.set(o.x,o.y+3.4,o.z);
   const dx=o.x+Math.sin(o.yaw)*14-h.x,dy=aimY(o,o===g?BG.pitch:o.aimP)-h.y,dz=o.z+Math.cos(o.yaw)*14-h.z;
   const an=Math.atan2(dx,dz)+c.of*.02,pi=Math.atan2(dy,Math.hypot(dx,dz));
   c.vx=Math.sin(an)*Math.cos(pi)*c.spd;c.vy=Math.sin(pi)*c.spd;c.vz=Math.cos(an)*Math.cos(pi)*c.spd;
   c.go={x:h.x,z:h.z,d:Math.hypot(dx,dz),s:(.3-((o===g?BG.pitch:o.aimP)??.3))};
   c.t=o===g?{x:h.x+c.vx*20,y:h.y+c.vy*20-2.5,z:h.z+c.vz*20}:g}
  else{const q=c.go,l=Math.hypot(c.vx,c.vz);if(q&&Math.hypot(c.x-q.x,c.z-q.z)>=q.d){c.vy=q.s*l;c.go=null;if(o===g)c.t={x:c.x+c.vx*20,y:c.y+c.vy*20-2.5,z:c.z+c.vz*20}}}
  if(c.d==0&&o!==g)c.t=Math.hypot(g.x-c.x,g.y+2.5-c.y,g.z-c.z)<3.2?g:{x:c.x+c.vx*20,y:c.y+c.vy*20-2.5,z:c.z+c.vz*20}}
 _cmStep()};
/* transformed Abdelah dive: locks the nearest living foe and follows it until just before impact */
const _dgStep=dgStep;dgStep=function(a,b){if(!BG.on||a!==g)return _dgStep(a,b);
 if(a.t==1)a.dgT=null;
 if(!a.dgT||!valid(a.dgT))a.dgT=lockOn(a);
 const f=a.dgT;if(f&&a.t>76&&a.t<100){a.dgtx=f.x;a.dgtz=f.z}
 return _dgStep(a,f||b)};
/* HUD text, KO count and respawn */
setInterval(()=>{if(!BG.on||!g||BG.paused)return;if(BG.ct>0)BG.ct-=6;
 if(over&&!BG.done){BG.done=1;if(s.hp<=0){BG.ko++;BG.streak++}else BG.streak=0;setTimeout(()=>{if(BG.on)fight(BG.ch)},3500)}
 const skills=Object.entries(ROSTER[BG.ch]).map(([k,[n,i]])=>k+' '+(i==null?(n=='d'&&BG.ch=='BODY'?Math.min(100,g.lava|0)+'%':2-g.domUsed+' left'):g.cd[i]?Math.ceil(g.cd[i]/60)+'s':'ready')).join(' | ');
 const keys=matchMedia('(pointer:coarse)').matches?'':skills+' | Dash '+(g.dcd?Math.ceil(g.dcd/60)+'s':'ready')+'<br>';
 hud.innerHTML=(BG.ct>0?'<div style="font-size:26px;color:#ffd66b">'+BG.msg+'</div>':'')+keys+'KOs '+BG.ko+' | Streak '+BG.streak+(BG.lock?' | Stance':'')},100);

/* ===== Amin rock mode: the flying eye replaces the beam on Z ===== */
const net=()=>window.eyON||{on:0,peers:{}};
const EY={time:180,range:30,height:6,shield:0,fx:new Map()};
const eyTex=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);x.strokeStyle='#e8c27a';x.lineCap='round';
 const poly=(n,r,a0,w)=>{x.lineWidth=w;x.beginPath();for(let k=0;k<=n;k++){const t=a0+k*Math.PI*2/n;x[k?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}x.stroke()};
 poly(8,246,.39,10);poly(8,222,.39,4);poly(64,168,0,5);poly(4,166,0,4);poly(4,166,.785,4);
 for(let k=0;k<16;k++){x.save();x.rotate(k*Math.PI/8);x.lineWidth=6;x.beginPath();x.moveTo(-9,-211);x.lineTo(0,-181-(k%2)*8);x.lineTo(9,-211);if(k%2){x.moveTo(-11,-197);x.lineTo(11,-197)}x.stroke();x.restore()}
 return new T.CanvasTexture(c)})();
function eyMake(){const G=new T.Group(),mat=(color,o)=>new T.MeshBasicMaterial(Object.assign({color,side:2,transparent:true},o));
 const add=(geo,m,p,z)=>{const q=new T.Mesh(geo,m);q.position.z=z||0;(p||G).add(q);return q};
 const circle=add(new T.PlaneGeometry(9,9),mat('#ffffff',{map:eyTex,depthWrite:false}),G,-.6);
 const ball=add(new T.SphereGeometry(1.15,20,14),mat('#f3ead8'));ball.scale.set(1.35,.85,.7);
 add(new T.CircleGeometry(.62,24),mat('#e09a18'),G,.86);const pu=add(new T.CircleGeometry(.5,16),mat('#160e04'),G,.88);pu.scale.set(.3,1,1);
 const wings=[-1,1].map(d=>{const w=new T.Group();w.position.x=d*1.3;G.add(w);
  for(let k=0;k<3;k++){const sh=new T.Shape();sh.moveTo(0,.25-k*.35);sh.lineTo(d*(2.6-k*.5),1.2-k*.75);sh.lineTo(d*.3,-.15-k*.35);add(new T.ShapeGeometry(sh),mat(k%2?'#8a7455':'#b79a68'),w)}return w});
 const field=new T.Mesh(new T.PlaneGeometry(8,8),mat('#ffffff',{map:eyTex,depthWrite:false}));field.rotation.x=-Math.PI/2;
 const stones=Array.from({length:7},()=>new T.Mesh(new T.DodecahedronGeometry(.35,0),M('#8a7455')));
 scene.add(G,field,...stones);return{G,field,stones,circle,wings,n:0}}
const eyAll=()=>[g,s,...(net().on?Object.values(net().peers):[])].filter((f,i,l)=>f&&l.indexOf(f)==i);
function eyDraw(){
 eyAll().forEach(b=>{if(b.ey>0&&!EY.fx.has(b))EY.fx.set(b,eyMake())});
 EY.fx.forEach((E,b)=>{const live=b.ey>0&&b.hp>0&&eyAll().includes(b);
  if(!live){scene.remove(E.G,E.field,...E.stones);EY.fx.delete(b);return}
  const a=b.eyBy,dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||1,k=Math.min(1,++E.n/15,b.ey/15);
  E.G.position.set(b.x+dx/d*6,b.y+6+Math.sin(E.n*.08)*.4,b.z+dz/d*6);E.G.lookAt(b.x,b.y+2.5,b.z);E.G.scale.setScalar(Math.max(.01,k));
  E.circle.rotation.z+=.015;E.wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*Math.sin(E.n*.22)*.6);
  E.field.position.set(b.x,.2,b.z);E.field.rotation.z-=.03;E.field.material.opacity=k;
  E.stones.forEach((m,i)=>{const t=E.n*.04+i*.9;m.position.set(b.x+Math.cos(t)*3,b.y*(.3+(i%4)*.25)+Math.sin(t*2)*.4,b.z+Math.sin(t)*3);m.rotation.x+=.05;m.rotation.y+=.04})})}
function eyCast(a,b){
 ring(a.x,.3,a.z,'#e8c27a');flash=2;
 if(!b||b.ey>0||b.hp<=0||b.fly||b.gdOn||b.psT>0||b.amDom>0||Math.hypot(b.x-a.x,b.z-a.z)>EY.range)return;
 b.ey=EY.time;b.eyBy=a;b.ysh=EY.shield;b.act='';b.t=0;b.frz=0;b.vx=b.vz=b.vy=0;
 ring(b.x,.3,b.z,'#e8c27a');shake=.6;dust(b.x,b.z,10)}
const eyFire=fire0;fire0=function(a,b,n){
 if(a.ch=='Amin'&&a.amCast&&n=='amZ'){eyCast(a,net().on&&a!==g?g:b);return}
 return eyFire(a,b,n)};
/* lifted: no input, no skills, held in the air */
const eyUpd=upd;upd=function(a,b,i){
 const held=a.ey>0&&(!net().on||a===g);
 if(!held)return eyUpd(a,b,i);
 eyUpd(a,b,{mx:0,mz:0});
 a.ey--;a.act='';a.t=0;a.fly=0;a.spin=0;a.vx=a.vz=a.vy=0;a.dsh=0;a.gdOn=0;
 a.y+=(EY.height-a.y)*.12;a.stun=a.ey>0?2:0};
const eyStep=step;step=function(){
 if(net().on)Object.values(net().peers).forEach(f=>{if(f.ey>0)f.ey--});
 return eyStep()};
/* Amin cannot hurt the lifted foe; the yellow shield soaks damage first */
const eyHurt=hurt;hurt=function(b,d){
 if(!b)return eyHurt(b,d);
 const at=b===g?s:g;
 if(b.ey>0&&at&&at!==b&&at.ch=='Amin')return 0;
 const sh=b.ysh||0;
 if(!sh)return eyHurt(b,d);
 const hp=b.hp;b.hp=hp+sh;
 const r=eyHurt(b,d),lost=Math.max(0,hp+sh-b.hp),soak=Math.min(sh,lost);
 b.ysh=sh-soak;b.hp=Math.max(0,hp-(lost-soak));
 return r};
const eyClear=clear;clear=function(){
 eyAll().forEach(f=>{f.ey=0;f.ysh=0});eyDraw();eyClear()};
/* Amin's rock wall is solid for the opponent: walking, dashes, sword rush and knockback stop at it */
function amWallBlock(f,o,px,pz){
 if(!(f.amWT>0)||!f.r.amWall||o.y>11||Math.hypot(o.x-px,o.z-pz)>6)return; /* a longer jump is a teleport */
 const w=f.r.amWall,nx=Math.sin(w.rotation.y),nz=Math.cos(w.rotation.y),T0=1.7,HALF=8.6;
 const d0=(px-w.position.x)*nx+(pz-w.position.z)*nz,d1=(o.x-w.position.x)*nx+(o.z-w.position.z)*nz;
 const side=d0<0?-1:1;if(d1*side>=T0)return;
 const u=d0===d1?1:Math.max(0,Math.min(1,(d0-side*T0)/(d0-d1))),hx=px+(o.x-px)*u,hz=pz+(o.z-pz)*u;
 if(Math.abs((hx-w.position.x)*nz-(hz-w.position.z)*nx)>HALF)return;
 o.x+=(side*T0-d1)*nx;o.z+=(side*T0-d1)*nz;
 const v=(o.vx||0)*nx+(o.vz||0)*nz;if(v*side<0){o.vx-=v*nx;o.vz-=v*nz}
 if(o.ch=='BODY'&&o.act=='y'&&o.t>=SRUSH.go&&o.t<SRUSH.h)o.t=SRUSH.h-1}
{const stepBase=step;step=function(){
 const was=g&&s?[[g,s,s.x,s.z],[s,g,g.x,g.z]]:[],r=stepBase();
 if(r!==false)for(const[f,o,px,pz]of was)if((f===g||f===s)&&f.ch=='Amin'&&f.r)amWallBlock(f,o,px,pz);
 return r}}
/* Amin M1: alchemist dagger combo: diagonal slash, backhand, leaping spin, push kick */
{const P=Math.PI,
/* keys: [time, right arm x,z, left arm x,z, right leg x, left leg x, lean, twist, height, spin] */
KF=[
 [[0,-.4,.2,-.3,-.2,0,0,0,0,0,0],[.3,-2.8,.8,-.9,-.5,.25,-.35,-.12,.65,-.1,0],[.48,-.8,-.6,.5,-.8,-.55,.45,.32,-.75,-.32,0],[.75,-.45,-.7,.55,-.7,-.55,.45,.3,-.8,-.3,0],[1,-.4,.2,-.3,-.2,0,0,0,0,0,0]],
 [[0,-.5,-.6,.3,-.6,-.4,.35,.2,-.7,-.25,0],[.3,-1.45,-1,-.3,-.9,-.35,.3,.18,-.95,-.3,0],[.48,-1.55,1.35,.6,-.4,.3,-.45,.1,.8,-.2,0],[.75,-1.3,1.45,.7,-.35,.3,-.45,.08,.9,-.2,0],[1,-.4,.2,-.3,-.2,0,0,0,0,0,0]],
 [[0,-.4,.3,-.3,-.3,.3,-.3,.25,.5,-.4,0],[.2,-1.2,1,-1,-1,-.5,.2,.15,.4,.3,.6],[.5,-1.55,1.45,-1.2,-1.35,-.9,.5,0,0,1.25,4.2],[.72,-1.5,1.4,-1,-1.2,-.6,.4,.1,-.3,.6,P*2],[.86,-.6,.5,-.4,-.6,-.45,.4,.3,-.3,-.35,P*2],[1,-.4,.2,-.3,-.2,0,0,0,0,0,P*2]],
 [[0,-.5,.4,-.6,-.4,0,0,.1,-.2,-.2,0],[.26,-1,.7,-1.2,-.6,.5,-.1,.15,-.5,-.2,0],[.46,.7,.9,-1,-1,-1.75,.2,-.32,.35,.15,0],[.7,.7,.9,-.9,-1,-1.7,.2,-.3,.35,.1,0],[1,-.4,.2,-.3,-.2,0,0,0,0,0,0]]];
const sample=(k,u)=>{let i=1;while(i<k.length-1&&u>k[i][0])i++;const A0=k[i-1],B0=k[i];let t=Math.max(0,Math.min(1,(u-A0[0])/(B0[0]-A0[0])));t=t*t*(3-2*t);return A0.map((v,j)=>v+(B0[j]-v)*t)};
function dagger(q){
 const d=new T.Group(),flat=c=>new T.MeshBasicMaterial({color:c,side:2}),part=(w,h,z,c,y)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,z),flat(c));m.position.y=y;d.add(m)};
 part(.14,.46,.14,'#3a241c',-.05);part(.2,.12,.2,'#d9a531',-.32);part(.46,.12,.22,'#d9a531',.22);
 const sh=new T.Shape();sh.moveTo(-.12,.28);sh.lineTo(.14,.28);sh.quadraticCurveTo(.3,1,-.2,1.75);sh.quadraticCurveTo(-.02,1,-.12,.28);
 const bl=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false}),flat('#dfe8f2'));bl.position.z=-.03;
 bl.add(new T.LineSegments(new T.EdgesGeometry(bl.geometry),new T.LineBasicMaterial({color:'#4fc3ff'})));d.add(bl);
 d.position.set(0,-1.76,.18);d.rotation.set(P/2,P/2,0,'XYZ');q.aR.add(d);
 const arc=new T.Mesh(new T.RingGeometry(1.9,3.1,28,1,0,P*1.25),new T.MeshBasicMaterial({color:'#9fdcff',transparent:true,opacity:0,side:2,depthWrite:false,blending:T.AdditiveBlending}));
 arc.visible=false;q.root.add(arc);q.amDag=d;q.amTrail=arc}
const poseM1=pose;pose=function(a){poseM1(a);const q=a&&a.r;if(a.ch!='Amin'||!q||!q.body)return;
 const on=/^am[1-4]$/.test(a.act)&&!a.fly&&!a.frz&&a.stun<=0;
 if(!on){if(q.amKf){q.amKf=0;[q.aR,q.aL,q.lR,q.lL].forEach(m=>{m.rotation.y=0;m.rotation.z=0});q.body.rotation.z=0;q.amDag.visible=q.amTrail.visible=false;if(q.amSword)q.amSword.visible=true}return}
 if(!q.amDag)dagger(q);q.amKf=1;
 const n=+a.act[2]-1,d=D(a),u=Math.min(1,a.t/d.d),v=sample(KF[n],u),bare=a.amDom>0;
 q.aR.rotation.set(v[1],0,v[2]);q.aL.rotation.set(v[3],0,v[4]);q.lR.rotation.set(v[5],0,n<2?.16:0);q.lL.rotation.set(v[6],0,n<2?-.16:0);
 q.body.rotation.set(v[7],v[8],0);q.body.position.y=v[9];q.root.rotation.y=a.yaw+v[10];
 if(q.amBlade)q.amBlade.visible=false;if(q.amSword)q.amSword.visible=false;q.amDag.visible=!bare;
 const hit=d.h/d.d,w=(u-hit+.16)/.42,m=q.amTrail;m.visible=!bare&&n<3&&w>0&&w<1;
 if(m.visible){m.material.opacity=.75*Math.sin(w*P);
  if(n==0){m.position.set(0,2.8,.7);m.rotation.set(0,-P/2.4,-.5+w*1.2)}
  else if(n==1){m.position.set(0,2.6,0);m.rotation.set(-P/2,0,-P*.9+w*1.1)}
  else{m.position.set(0,2.8,0);m.rotation.set(-P/2,0,w*P*2)}}
}}
/* memory + load time: draw Amin's big canvases once, and free the last match's GPU resources */
{const once=fn=>{const c=new Map();return(...a)=>{const k=a[1];let m=c.get(a[0]);if(!m)c.set(a[0],m=new Map());if(!m.has(k))m.set(k,fn(...a));return m.get(k)}};
amSigil=once(amSigil);amSwirl=once(amSwirl);amHalo=once(amHalo);amRayTex=once(amRayTex);amTransmute=once(amTransmute);}
{const OWN=new WeakMap(),rigBase=rig,clearBase=clear;
rig=function(ch){const before=new Set(scene.children),o=rigBase(ch);OWN.set(o,scene.children.filter(c=>!before.has(c)));return o};
/* dispose() only releases GPU memory: anything still in use is uploaded again by itself */
const free=root=>root.traverse(n=>{if(n.geometry)n.geometry.dispose();[].concat(n.material||[]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})});
clear=function(){const before=scene.children.slice(),own=[];
[g,s].forEach(f=>{if(f)[f.r,...(f.spare||[]).map(p=>p.r)].forEach(r=>own.push(...(OWN.get(r)||[])))});
clearBase();own.forEach(x=>scene.remove(x));
new Set([...before.filter(x=>!x.parent),...own]).forEach(free)}}
/* yellow strip on the health bar */
const eyBar=id=>{const h=document.getElementById(id),m=document.createElement('div');
 m.style.cssText='position:absolute;left:0;bottom:0;height:45%;background:#ffd900;z-index:2;width:0';
 if(getComputedStyle(h.parentNode).position=='static')h.parentNode.style.position='relative';h.parentNode.appendChild(m);return m};
const eyB1=eyBar('hg'),eyB2=eyBar('hsb');
const eyRender=render;render=function(){
 eyDraw();eyRender();
 eyB1.style.width=((g&&g.ysh)||0)/1.2+'%';eyB2.style.width=((s&&s.ysh)||0)/1.2+'%';
 const P=me?s:g;if(P&&P.ch=='Amin'&&P.amMode&&sel.style.display=='none')$('bz').textContent='عين';
};
})();
