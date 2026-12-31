/* ===== قفل مؤقت: الشخصيات غير المكتملة + إخفاء World Boss ===== */
(function(){
const st=document.createElement('style');
st.textContent=".card.lk{position:relative}.card.lk>button{filter:grayscale(1) brightness(.45);pointer-events:none;cursor:not-allowed}.card.lk .ab{display:none!important}.lkb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-8deg);background:#d98a00;color:#111;border:2px solid #fff;border-radius:10px;padding:4px 10px;font:900 13px system-ui;direction:rtl;white-space:nowrap;z-index:2;pointer-events:none;box-shadow:0 2px 8px #000a}";
document.head.appendChild(st);
['cH','cY'].forEach(id=>{const b=document.getElementById(id);if(!b)return;b.onclick=null;b.disabled=true;
 const c=b.closest('.card');c.style.setProperty('display','none','important')});
const wb=document.querySelectorAll('#mm button');wb.forEach(b=>{if(b.textContent.indexOf('Beta Magi World')>-1)b.style.display='none'});
})();
