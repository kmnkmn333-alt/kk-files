(function(){if(window.__kk3)return;window.__kk3=1;
var cfgEl=document.getElementById('kk3cfg');if(!cfgEl)return;var cfg=JSON.parse(cfgEl.textContent);var LK=!!window.kkS2Lock;if(LK)cfg.items=cfg.items.filter(function(x){return x.g!=='exams'});
var app=document.getElementById('app'),nav=document.getElementById('nav');if(!app||!nav)return;
var G={lessons:{ico:'📘',name:'الدروس',cls:'l',sub:'شرح وتدريب على كل درس'},games:{ico:'🎮',name:'الألعاب',cls:'g',sub:'العب وتحدَّ وتعلّم'},exams:{ico:'📝',name:'الاختبارات والملخصات',cls:'e',sub:'اختبر نفسك وراجع'}};
var cnt={lessons:0,games:0,exams:0},first={};cfg.items.forEach(function(x){if(cnt[x.g]!=null){cnt[x.g]++;if(!first[x.g])first[x.g]=x.h}});
function gh(k){return(cnt[k]===1&&first[k].charAt(0)==='#')?first[k]:'#k-'+k}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
var ar=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
var bar=document.createElement('div');bar.id='kk3bar';
['lessons','games','exams'].forEach(function(k){var g=G[k];if(LK&&k==='exams'){bar.insertAdjacentHTML('beforeend','<a class="'+g.cls+'" data-g="exams" aria-disabled="true" role="link" tabindex="-1"><i class="ic">'+g.ico+'</i><b>'+g.name+'</b><small>تحت التحديث والإصلاح</small></a>');return}bar.insertAdjacentHTML('beforeend','<a class="'+g.cls+'" href="'+gh(k)+'" data-g="'+k+'"><i class="ic">'+g.ico+'</i><b>'+g.name+'</b><small>'+(cnt[k]>1?ar(cnt[k])+' أقسام':'ابدأ')+'</small></a>')});
var mini=document.createElement('div');mini.id='kk3mini';
cfg.items.filter(function(x){return x.g==='other'}).forEach(function(x){mini.insertAdjacentHTML('beforeend','<a href="'+esc(x.h)+'" data-h="'+esc(x.h)+'"><span>'+x.i+'</span>'+esc(x.t)+'</a>')});
var back=document.createElement('div');back.id='kk3back';back.hidden=true;
back.innerHTML='<button type="button" id="kk3bk">→ رجوع</button><span class="tb"><a href="'+gh('lessons')+'" data-g="lessons" title="الدروس">📘</a><a href="'+gh('games')+'" data-g="games" title="الألعاب">🎮</a><a href="'+gh('exams')+'" data-g="exams" title="الاختبارات والملخصات">📝</a><a class="h" href="#home">🏠 الرئيسية</a></span>';
var hold=document.createElement('div');hold.id='kk3hold';
nav.parentNode.insertBefore(back,nav);nav.parentNode.insertBefore(bar,nav);nav.parentNode.insertBefore(mini,nav);nav.parentNode.insertBefore(hold,nav);
var krasa=document.getElementById('kk-krasa');if(krasa)hold.appendChild(krasa);var krasaD=document.getElementById('kk-krasa-days');if(krasaD)hold.appendChild(krasaD);
var navCount=0,lastG=null,goingBack=false;
function groupOf(h){h=h||'';if(/^#k-(lessons|games|exams)$/.test(h))return h.slice(3);
if(/^#(lessons|solids|h\d+|l\d+)$/.test(h))return 'lessons';
if(/^#(games|game\d+(-\w+)?)$/.test(h))return 'games';
if(/^#(exams|review|final|sums?\d*(-.*)?|msum|papers|paper.*|abk.*|bkq|kparent|exam\d+)$/.test(h))return 'exams';return null}
function renderHub(g){var info=G[g];if(krasa&&krasa.parentNode!==hold)hold.appendChild(krasa);if(krasaD&&krasaD.parentNode!==hold)hold.appendChild(krasaD);
var items=cfg.items.filter(function(x){return x.g===g});
var html='<div class="kk3hub"><div class="kk3hd '+info.cls+'"><i class="ic">'+info.ico+'</i><div><h2>'+info.name+'</h2><p>'+info.sub+'</p></div></div>';
var secs=[],map={};items.forEach(function(x){var s=x.sec||'';if(!(s in map)){map[s]=[];secs.push(s)}map[s].push(x)});
secs.forEach(function(s){if(s)html+='<div class="kk3sec">'+esc(s)+'</div>';
map[s].forEach(function(x){var ext=/^https?:/.test(x.h)||x.h.indexOf('../notes')===0;html+='<a class="kk3c" href="'+esc(x.h)+'"'+(/^https?:/.test(x.h)?' target="_blank" rel="noopener"':'')+'><i class="ci">'+x.i+'</i><span class="ct"><b>'+esc(x.t)+'</b>'+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</span><span class="ar">‹</span></a>'})});
html+='<div id="kk3slot"></div></div>';app.innerHTML=html;
if(g==='exams'&&(krasa||krasaD)){var sl=document.getElementById('kk3slot');sl.parentNode.insertBefore(document.createElement('div'),sl);if(krasaD){if(krasa){var s0=document.createElement('div');s0.className='kk3sec';s0.textContent='كتيب مراجعة الوحدة';sl.appendChild(s0);sl.appendChild(krasa)}var sec=document.createElement('div');sec.className='kk3sec';sec.textContent='كراسة سؤال من كل درس';sl.appendChild(sec);sl.appendChild(krasaD)}else{var sec=document.createElement('div');sec.className='kk3sec';sec.textContent='كراسة سؤال من كل درس';sl.appendChild(sec);sl.appendChild(krasa)}}
window.scrollTo(0,0)}
function hideDupHome(){var urls={};cfg.items.forEach(function(x){urls[x.h]=1});
app.querySelectorAll('a').forEach(function(a){var h=a.getAttribute('href');if(h&&urls[h]&&!a.closest('#kkfb-box'))a.classList.add('kk3-dup')});
app.querySelectorAll('.row').forEach(function(r){var vis=[].filter.call(r.children,function(c){return !c.classList.contains('kk3-dup')});if(!vis.length)r.classList.add('kk3-dup')});
if(!app.querySelector('.kk3start')){var d=document.createElement('div');d.className='kk3start';d.innerHTML=LK?'👆 <b>اختر من الأيقونات:</b> الدروس أو الألعاب. قسم الاختبارات والملخصات تحت التحديث والإصلاح.':'👆 <b>اختر من الأيقونات الثلاث:</b> الدروس، الألعاب، أو الاختبارات والملخصات. كل شيء في الصف تجده داخلها.';app.insertBefore(d,app.firstChild)}}
function sync(){var h=location.hash||'';var g=groupOf(h);var isHome=(h===''||h==='#home');
if(/^#k-(lessons|games|exams)$/.test(h)){renderHub(h.slice(3))}else{if(krasa&&krasa.parentNode!==hold)hold.appendChild(krasa);if(krasaD&&krasaD.parentNode!==hold)hold.appendChild(krasaD)}
if(isHome){hideDupHome()}
if(g)lastG=g;
var act=(g||(isHome?null:lastG));
document.querySelectorAll('#kk3bar a,#kk3back .tb a[data-g]').forEach(function(a){a.classList.toggle('on',a.dataset.g===act)});
mini.querySelectorAll('a').forEach(function(a){a.classList.toggle('on',(a.dataset.h===h)||(isHome&&a.dataset.h==='#home'))});
back.hidden=isHome;document.body.classList.toggle('kk3-nb',!isHome);
setTimeout(function(){var y=isHome?0:Math.max(0,Math.round(app.getBoundingClientRect().top+window.pageYOffset-62));window.scroll(0,y)},60)}
window.addEventListener('hashchange',function(){if(goingBack){goingBack=false}else{navCount++}setTimeout(sync,0)});
document.getElementById('kk3bk').addEventListener('click',function(){var h=location.hash||'';
if(navCount>0){navCount--;goingBack=true;history.back();return}
var g=groupOf(h);if(g&&!/^#k-/.test(h)){location.hash='#k-'+g}else{location.hash='#home'}});
setTimeout(sync,0);
var mo=new MutationObserver(function(){var h=location.hash||'';
if(/^#k-(lessons|games|exams)$/.test(h)){if(!app.querySelector('.kk3hub'))renderHub(h.slice(3))}
else if(h===''||h==='#home'){hideDupHome()}});
mo.observe(app,{childList:true});
})();
/* kk-ops-2026-12-16: (1) إخفاء روابط كراسة أيام ٥-١٠ غير الموجودة (الموجود ١-٤ فقط)
   (2) بطاقة ظاهرة «ملخصات وكراسات الفصل الثاني — قيد المراجعة» بلا رابط في صفحات فصل ثانٍ */
(function(){
function fixKrasa(){
document.querySelectorAll('a[href]').forEach(function(a){
var h=a.getAttribute('href')||'';
var m=h.match(/krasa%2F[0-9a-z]+-(\d+)\.pdf/i)||h.match(/\/krasa\/[0-9a-z]+-(\d+)\.pdf/i);
if(m&&+m[1]>4){var c=a.closest('div,li,section')||a;c.style.display='none';a.setAttribute('data-kk-ops-hidden','krasa-day-'+m[1]);}
});
}
function reviewCard(){
if(!window.kkS2Lock||document.getElementById('kkS2ReviewCard'))return;
var host=document.body;
var d=document.createElement('div');d.id='kkS2ReviewCard';
d.setAttribute('style','margin:14px auto;max-width:720px;padding:16px 18px;border:2px solid #f0b429;background:#fff8e6;color:#7a5a00;border-radius:16px;font:800 18px/1.7 Tajawal,system-ui,sans-serif;text-align:center');
d.textContent='🔒 ملخصات وكراسات الفصل الثاني — قيد المراجعة';
var anchor=document.querySelector('header')||host.firstChild;host.insertBefore(d,anchor?anchor.nextSibling:host.firstChild);
}
function run(){try{fixKrasa();reviewCard()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,600);setTimeout(run,1800);
window.addEventListener('hashchange',function(){setTimeout(run,300)});
new MutationObserver(function(){fixKrasa()}).observe(document.documentElement,{childList:true,subtree:true});
})();