(function(){
var K='8eae7a72a6cc18d4e5f5c1f0a536831cebefd42f5251bf3a',A='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',WA='5511939374607',LS='mdc_ativ';
function b32(bytes,n){var o='';for(var i=0;i<n;i++)o+=A[bytes[i]%32];return o;}
async function sha(t){return new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));}
async function hmac(m){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(K),{name:'HMAC',hash:'SHA-256'},false,['sign']);return new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(m)));}
async function rawId(){try{var D=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Device;if(D){var r=await D.getId();if(r&&r.identifier)return r.identifier;}}catch(e){}
 var x=localStorage.getItem('mdc_rid');if(!x){x=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('mdc_rid',x);}return x;}
var norm=function(c){return String(c).toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/I/g,'1');};
async function codeFor(id){var h=await hmac('MDC1:'+id);var c=b32(h,8);return c.slice(0,4)+'-'+c.slice(4);}
async function start(){
 var id0=await rawId(),h=await sha(id0),c=b32(h,8),ID=c.slice(0,4)+'-'+c.slice(4),ok=await codeFor(ID);
 var MST=['8HEM-QTYR','S7ZP-QTPC'];if(localStorage.getItem('mdc_id')!==ID){localStorage.setItem('mdc_id',ID);if(MST.indexOf(ID)>=0&&norm(localStorage.getItem(LS)||'')===norm(ok)){location.reload();return;}}
 if(norm(localStorage.getItem(LS)||'')===norm(ok))return;
 var st=document.createElement('style');st.textContent='#atv{position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0b3d2a,#0f5a3c 55%,#073021);color:#fff;font-family:Nunito,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;overflow:auto}#atv img{width:90px;border-radius:22px}#atv h1{font:700 28px Fredoka,sans-serif;margin:12px 0 4px}#atv p{margin:6px 0;max-width:340px;line-height:1.45}#atv .id{font:700 32px Fredoka,monospace;letter-spacing:3px;background:#ffffff1f;border:2px dashed #ffd23f;border-radius:16px;padding:10px 18px;margin:10px 0;color:#ffd23f}#atv button,#atv a{display:block;width:100%;max-width:340px;border:0;border-radius:16px;padding:14px;font:800 17px Nunito,sans-serif;margin:8px auto;text-decoration:none;text-align:center}#atv .wa{background:#1aa84a;color:#fff}#atv .go{background:#ffd23f;color:#1b2a22}#atv input{width:100%;max-width:340px;font:700 24px Fredoka,monospace;text-align:center;letter-spacing:3px;padding:12px;border-radius:14px;border:0;text-transform:uppercase}#atv .er{color:#ffb3ae;font-weight:800;min-height:22px}';
 document.head.appendChild(st);
 var d=document.createElement('div');d.id='atv';
 var msg=encodeURIComponent('Olá! Quero ativar o app Mestre do Chiller.\nCódigo do aparelho: '+ID);
 d.innerHTML='<img src="icon.png" alt=""><h1>Ativar Mestre do Chiller</h1><p>Este é o código do seu celular:</p><div class="id">'+ID+'</div><p>Mande esse código pelo WhatsApp. Depois do pagamento, você recebe o código de ativação.</p><a class="wa" href="https://wa.me/'+WA+'?text='+msg+'">📲 Mandar pelo WhatsApp</a><p style="margin-top:18px"><b>Já tem o código de ativação?</b></p><input id="atvc" placeholder="XXXX-XXXX" maxlength="9" autocomplete="off"><div class="er" id="atve"></div><button class="go" id="atvb">Ativar</button><p style="font-size:12px;opacity:.7;margin-top:14px">O código funciona só neste celular.</p>';
 (document.body?Promise.resolve():new Promise(function(r){document.addEventListener('DOMContentLoaded',r);})).then(function(){document.body.appendChild(d);
  document.getElementById('atvb').onclick=function(){var v=document.getElementById('atvc').value;if(norm(v)===norm(ok)){localStorage.setItem(LS,ok);d.remove();}else{document.getElementById('atve').textContent='Código inválido. Confira e tente de novo.';}};});
}
start();
})();
