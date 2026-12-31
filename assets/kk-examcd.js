/* kk-examcd: countdown to the first-semester math exam (Oman) - shown on grade home pages 5-12 */
(function(){
var m=location.pathname.match(/\/grade(\d+)/);if(!m)return;var g=+m[1];if(g<5||g>12)return;
var T=g===12?Date.UTC(2026,11,31,4,0,0):Date.UTC(2026,11,19,20,0,0);/* g12: Thu 31 Dec 2026 08:00 Muscat (UTC+4) - OFFICIAL (MOE 9 Dec 2026); others: Sun 20 Dec 2026 00:00 */
var END={5:'٢٧',6:'٢٧',7:'٢٧',8:'٢٧',9:'٢٩',10:'٢٩',11:'٣١'};
var D='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/\d/g,function(d){return D[+d]})}
function box(){var d=document.createElement('div');d.id='kkExamCd';d.className='card center';d.style.cssText='border:2px solid #f2b72a;background:linear-gradient(135deg,#0b2a4a,#1f5aa6);color:#fff;margin:0 0 12px;padding:14px 10px';return d}
function draw(d){var ms=T-Date.now();var end=g===12?'تنتهي الاختبارات يوم ١٨ يناير ٢٠٢٧':(END[g]?'تنتهي الاختبارات يوم '+END[g]+' ديسمبر ٢٠٢٦':'');
var head='<div style="font-size:18px;font-weight:800;color:#f2b72a">⏳ العدّ التنازلي لاختبار الرياضيات</div>';
var note=g===12?'<div style="font-size:13px;opacity:.9;margin-top:8px">حسب الجدول الرسمي المعتمد من وزارة التعليم ✅</div><div style="font-size:13px;opacity:.9;margin-top:2px">'+end+'</div>':'<div style="font-size:13px;opacity:.9;margin-top:8px">حسب الجدول المتداول، بانتظار الوزارة</div><div style="font-size:13px;opacity:.9;margin-top:2px">'+end+'</div>';
if(ms<=0){d.innerHTML=head+'<div style="font-size:20px;font-weight:800;margin:8px 0">بدأت اختبارات الفصل الأول، بالتوفيق 🌟</div>'+note;return}
var s=Math.floor(ms/1000),dd=Math.floor(s/86400),hh=Math.floor(s%86400/3600),mm=Math.floor(s%3600/60),ss=s%60;
function cell(n,l){return '<div style="flex:1;background:rgba(255,255,255,.14);border-radius:12px;padding:8px 2px"><div style="font-size:24px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums">'+ar(n)+'</div><div style="font-size:13px">'+l+'</div></div>'}
d.innerHTML=head+'<div style="font-size:14px;margin:4px 0 8px">'+(g===12?'الخميس ٣١ ديسمبر ٢٠٢٦ · من ٨ إلى ١١ صباحًا':'الأحد ٢٠ ديسمبر ٢٠٢٦ · الفصل الدراسي الأول')+'</div><div style="display:flex;gap:8px;direction:rtl">'+cell(dd,'يوم')+cell(hh,'ساعة')+cell(mm,'دقيقة')+cell(ss,'ثانية')+'</div>'+note}
function isHome(){var h=location.hash;return !h||h==='#'||h==='#home'}
function place(){var app=document.getElementById('app');var ex=document.getElementById('kkExamCd');
if(!isHome()||!app){if(ex)ex.remove();return}
if(!ex){ex=box();draw(ex);app.insertBefore(ex,app.firstChild)}else if(ex.parentNode!==app){app.insertBefore(ex,app.firstChild)}}
function tick(){var ex=document.getElementById('kkExamCd');if(ex)draw(ex)}
function start(){var app=document.getElementById('app');if(!app)return;place();
new MutationObserver(function(){if(isHome()&&!document.getElementById('kkExamCd'))place()}).observe(app,{childList:true});
window.addEventListener('hashchange',function(){setTimeout(place,60)});(function loop(){tick();setTimeout(loop,1000-Date.now()%1000+15)})();document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()});window.addEventListener('pageshow',tick);window.addEventListener('focus',tick)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();