/* ===== بعد المباراة: إعادة المباراة / ملجأ الصقيع / خروج ===== */
window.RM={me:0,them:0};
(function(){
const $$=id=>document.getElementById(id);
const d=document.createElement('div');d.id='pm';
d.style.cssText='display:none;position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);transform:translateX(-50%);z-index:8;text-align:center;direction:rtl;font:700 15px system-ui;color:#fff;background:#0b1530ee;border:2px solid #9fe6ff;border-radius:16px;padding:10px 14px;max-width:94vw';
const bs='font:800 16px system-ui;color:#fff;border:2px solid #fff;border-radius:12px;padding:8px 14px;margin:3px;width:auto;';
d.innerHTML='<div id="pmt" style="min-height:22px;margin-bottom:6px"></div><div style="display:flex;flex-wrap:wrap;justify-content:center"><button id="pmr" style="'+bs+'background:#1f8a4c">🔁 إعادة المباراة</button><button id="pms" style="'+bs+'background:#1c5a8a">🏔 ملجأ الصقيع</button><button id="pmx" style="'+bs+'background:#8a2a2a">🚪 خروج</button></div>';
document.body.appendChild(d);
['pointerdown','pointerup','click'].forEach(n=>d.addEventListener(n,e=>e.stopPropagation()));
let shown=0,pmCh='';
const live=()=>!!(room&&room.in&&link&&link.open);
function chk(){if(RM.me&&RM.them&&room&&!room.role)doRematch()}
function doRematch(){if(!live())return;RM.me=RM.them=0;if(window.launchPvp)window.launchPvp()}
window.reqRematch=function(){if(!live()){if(window.shToast)shToast('⚠ صديقك غير متصل',2.5);return}
 RM.me=RM.me?0:1;send({rm:RM.me});chk()};
window.onRm=function(v){RM.them=v?1:0;if(RM.them&&!RM.me&&window.inWorld&&window.shToast)shToast('🔁 صديقك يريد إعادة المباراة',3);chk()};
window.pmHide=function(){d.style.display='none';shown=0};
$$('pmr').onclick=()=>window.reqRematch();
$$('pms').onclick=()=>{if(!room||typeof window.shEnter!='function')return;window.pmHide();window.shEnter(pmCh,room.code)};
$$('pmx').onclick=()=>{window.pmHide();RM.me=RM.them=0;TR=0;$('tx').style.display='none';netEnd();clear();sel.style.display='flex';msg.innerHTML=''};
setInterval(()=>{if(!room){RM.me=RM.them=0}
 const on=!!(net&&over>70&&!window.inWorld&&room);
 if(!on){if(shown)window.pmHide();return}
 if(!shown){shown=1;d.style.display='block';try{pmCh=(me?s:g).ch}catch(e){pmCh='TODO'}}
 $$('pmt').textContent=!live()?'⚠ صديقك غير متصل':RM.them&&!RM.me?'🔁 صديقك يريد إعادة المباراة!':RM.me?'⏳ بانتظار قبول صديقك…':'انتهت المباراة';
 $$('pmr').textContent=RM.me?'إلغاء الطلب':RM.them?'✔ قبول وإعادة المباراة':'🔁 إعادة المباراة'},250);
})();
