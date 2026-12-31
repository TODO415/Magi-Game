/* on-screen error report (helps diagnose a black screen) */
(function(){let n=0;function show(m){if(n++>2)return;let d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#b00020;color:#fff;font:12px monospace;padding:6px;direction:ltr;white-space:pre-wrap;max-height:40vh;overflow:auto';d.onclick=()=>d.remove();document.body.appendChild(d)}d.textContent+=m+'\n'}
addEventListener('error',e=>show('ERR: '+e.message+' @'+(e.lineno||'')+':'+(e.colno||'')+(e.error&&e.error.stack?'\n'+e.error.stack.split('\n').slice(0,4).join('\n'):'')));
addEventListener('unhandledrejection',e=>show('REJ: '+(e.reason&&e.reason.message||e.reason)))})();
