// Karvon: paket kalkulyatori (odam soni -> transport, gidlar, internet)
(function(){
 var r=document.getElementById('ppl');if(!r)return;
 var out=document.getElementById('pplv'),lbl=JSON.parse(document.getElementById('veh-labels').textContent);
 function plan(n){var i=n<=3?0:n<=6?1:n<=17?2:3;return{v:lbl.veh[i],g:n>=25?2:1,net:(i>0?lbl.net2:lbl.net1)+(Math.ceil(n/10)>1?' ×'+Math.ceil(n/10):'')}}
 function upd(){var n=+r.value,p=plan(n);out.textContent=n;document.getElementById('rv').textContent=p.v;document.getElementById('rg').textContent=p.g;document.getElementById('rn').textContent=p.net;
  document.querySelectorAll('[data-ppl-link]').forEach(function(a){a.href=a.href.replace(/([?&]ppl=)\d+/,'$1'+n)});var h=document.getElementById('ppl-hidden');if(h)h.value=n}
 r.addEventListener('input',upd);upd();
})();
