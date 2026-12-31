/* kk-ready: "جاهزيتك للامتحان" per lesson, from this device's practice history (no server, no AI) */
(function(){
var PAGE=location.pathname.replace(/index\.html$/,''),HK='kkh_'+PAGE,app=document.getElementById('app');
if(!app)return;
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function hist(){try{return JSON.parse(localStorage.getItem(HK))||[]}catch(e){return[]}}
function ready(L,h){var a=(h||hist()).filter(function(r){return r.L==L&&r.n}).slice(-3);if(!a.length)return null;var v=0;a.forEach(function(r){v+=r.s/r.n});return Math.round(v/a.length*100)}
function band(p){return p>=85?['#19b7a3','ممتاز، أنت جاهز']:p>=60?['#f0b429','جيد، زِد التدريب']:['#ef6b6b','راجع الدرس وأعد التدريب']}
if(!document.getElementById('kkrdy-css')){var st=document.createElement('style');st.id='kkrdy-css';
st.textContent='.kkrdy{margin:10px 0;padding:10px 12px;border-radius:14px;border:2px solid var(--c,#f0b429);background:rgba(255,255,255,.06);text-align:center;font-weight:800;font-size:16px;line-height:1.7;unicode-bidi:plaintext}.kkrdy .b{height:9px;border-radius:9px;background:rgba(127,127,127,.28);margin:6px auto 2px;max-width:260px;overflow:hidden}.kkrdy .b i{display:block;height:100%;background:var(--c,#f0b429)}.kkrdy-c::after,.kkpc::after{content:attr(data-p) "٪";unicode-bidi:isolate;direction:rtl;white-space:nowrap}.kkrdy small{display:block;font-weight:600;font-size:13px;opacity:.85}.kkrdy-c{display:inline-block;margin-top:4px;padding:1px 10px;border-radius:999px;font-size:14px;font-weight:800;border:1.5px solid var(--c,#f0b429);letter-spacing:0}';
document.head.appendChild(st)}
function card(L,fresh){var p=ready(L),h='';var c=document.createElement('div');c.className='kkrdy';c.setAttribute('data-rdy',L);
if(p==null){c.style.setProperty('--c','#8aa3ad');c.innerHTML='📊 جاهزيتك للامتحان في هذا الدرس<small>أنهِ تدريبًا واحدًا لتعرف نسبتك</small>';return c}
var b=band(p);c.style.setProperty('--c',b[0]);
c.innerHTML='📊 جاهزيتك للامتحان في هذا الدرس: <b class="kkpc" data-p="'+ar(p)+'"></b><div class="b"><i style="width:'+p+'%"></i></div>'+b[1]+'<small>من آخر محاولاتك في هذا الدرس، محفوظة على هذا الجهاز</small>';return c}
var busy=false,mo=null;
function paint(){if(busy)return;busy=true;if(mo)mo.disconnect();try{
var h=hist();
// portal cards
app.querySelectorAll('a.lcard[href^="#h"]').forEach(function(a){var L=a.getAttribute('href').slice(2),p=ready(L,h),s=a.querySelector('.s'),o=a.querySelector('.kkrdy-c');
if(p==null){if(o)o.remove();return}var b=band(p);
if(!o){o=document.createElement('span');o.className='kkrdy-c';if(s)s.parentNode.appendChild(o);else return}
o.style.setProperty('--c',b[0]);var tx=ar(p);if(o.getAttribute('data-p')!==tx)o.setAttribute('data-p',tx);if(!o.firstChild)o.textContent='جاهزيتك '});
// lesson hub
var m=/^#h(\d+)$/.exec(location.hash);
if(m&&!app.querySelector('.kkrdy[data-rdy="'+m[1]+'"]')){var top=app.querySelector('.card.center');if(top)top.parentNode.insertBefore(card(m[1]),top.nextSibling)}
}finally{busy=false;if(mo){mo.takeRecords();mo.observe(app,{childList:true,subtree:true})}}}
var t=0;mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(paint,60)});mo.observe(app,{childList:true,subtree:true});
// after finishing a practice or exam: show the new readiness on the result screen
var SP=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){SP.apply(this,arguments);if(k===HK){try{var a=JSON.parse(v),r=a[a.length-1];if(!r)return;
setTimeout(function(){var old=app.querySelector('.kkrdy[data-rdy="'+r.L+'"][data-fresh]');if(old)old.remove();var c=card(r.L);c.setAttribute('data-fresh','1');
var f=app.firstElementChild;if(f)app.insertBefore(c,f.nextSibling);else app.appendChild(c);try{c.scrollIntoView({block:'nearest'})}catch(e){}},450)}catch(e){}}};
addEventListener('hashchange',function(){setTimeout(paint,80)});setTimeout(paint,300);
})();