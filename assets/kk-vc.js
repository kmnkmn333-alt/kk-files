/* Visit counter shown at the bottom of every page. Same global counter as the home page. */
(function(){
if(window.__kkvc||window.top!==window.self)return;window.__kkvc=1;
if(document.getElementById('kcCnt')||document.getElementById('vc'))return;
function run(){
if(document.getElementById('kcCnt')||document.getElementById('vc'))return;
var en=/^en/i.test(document.documentElement.lang||'');
var K='kmn_vc_last',KEY='kmn-math-platform-launch-home',API='https://countapi.mileshilliard.com/api/v1/';
var st=document.createElement('style');
st.textContent='#kcCnt{display:block;box-sizing:border-box;clear:both;flex:0 0 100%;width:auto;text-align:center;margin:18px auto 70px;padding:8px 16px;max-width:300px;border:1px solid #c9a24a55;border-radius:14px;background:#06222e;color:#a9cbd6;font:600 15px Tajawal,Tahoma,system-ui,sans-serif;direction:'+(en?'ltr':'rtl')+'}#kcCnt b{color:#e8c36a;font-size:19px}@media print{#kcCnt{display:none!important}}';
document.head.appendChild(st);
var d=document.createElement('div');d.id='kcCnt';
d.innerHTML=(en?'\uD83D\uDC41\uFE0F Platform visits: ':'\uD83D\uDC41\uFE0F عدد زيارات المنصة: ')+'<b id="kcCntN">—</b>';
document.body.appendChild(d);
var el=document.getElementById('kcCntN');
function fmt(n){return en?String(n):String(n).replace(/\d/g,function(x){return'٠١٢٣٤٥٦٧٨٩'[x]})}
var last=null;try{last=localStorage.getItem(K)}catch(e){}
if(last)el.textContent=fmt(last);
var seen=null;try{seen=sessionStorage.getItem('kmn_vc_hit')}catch(e){}
try{var c=new AbortController();setTimeout(function(){c.abort()},8000);
fetch(API+(seen?'get':'hit')+'/'+KEY,{signal:c.signal}).then(function(r){return r.json()}).then(function(j){
if(j&&typeof j.value==='number'){el.textContent=fmt(j.value);try{localStorage.setItem(K,j.value);sessionStorage.setItem('kmn_vc_hit','1')}catch(e){}}}).catch(function(){})}catch(e){}
}
if(document.body)run();else document.addEventListener('DOMContentLoaded',run);
})();