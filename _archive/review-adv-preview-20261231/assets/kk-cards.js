/* kk-cards: بطاقتا «جديد: النماذج التدريبية» و«لوحة الشرف» في أعلى صفحة كل صف */
(function(){
var CSS='.kkc{display:block;margin:12px 10px;padding:16px 14px;border-radius:16px;color:#fff;text-decoration:none;text-align:start;position:relative;box-shadow:0 4px 14px rgba(0,0,0,.25);border:2px solid rgba(255,255,255,.35)}'
+'.kkc .kt{font-size:1.25em;font-weight:800;line-height:1.5;color:#fff}.kkc .ks{font-size:.95em;margin-top:4px;color:#fff;opacity:.96;line-height:1.6}'
+'.kkc .kb{position:absolute;top:-10px;inset-inline-end:12px;background:#e11d2e;color:#fff;font-weight:900;font-size:1em;padding:3px 14px;border-radius:999px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)}'
+'.kkc.kr{background:linear-gradient(135deg,#0284c7,#0e9ac7)}.kkc.kn{background:linear-gradient(135deg,#11998e,#0b6b5f)}.kkc.kh{background:linear-gradient(135deg,#5b3df5,#8a4dff)}';
var REM={'5':['/remedial/grade5/','الخامس'],'6':['/remedial/grade6/','السادس'],'7':['/remedial/grade7/','السابع'],'8':['/remedial/grade8/','الثامن']};
function remCard(){var m=location.pathname.match(/grade(\d+)\//);var r=m&&REM[m[1]];return r?'<a class="kkc kr" href="'+r[0]+'" target="_blank" rel="noopener"><div class="kt">🌟 خطط علاجية للصف '+r[1]+'</div><div class="ks">الفصل الدراسي الأول · ألعاب وتدريبات تفاعلية خطوة بخطوة</div></a>':''}
function inj(){
var app=document.getElementById('app');if(!app||!app.parentNode)return;var tk0=document.querySelector('.ticker');
var a=app.querySelector('a.lcard[href*="khaled-math-exams"]');var w=document.getElementById('kkcards');
var home=a||app.querySelector('#kcDaily');if(!home){if(w)w.style.display='none';return}
if(!document.getElementById('kkcss')){var s=document.createElement('style');s.id='kkcss';s.textContent=CSS;document.head.appendChild(s)}
if(!w){w=document.createElement('div');w.id='kkcards';
w.innerHTML=(a?'<div class="kkc kn" id="kkn" role="link" tabindex="0" style="cursor:pointer"><span class="kb">جديد</span><div class="kt">📝 نماذج الاختبارات التدريبية</div><div class="ks">العام الدراسي ٢٠٢٦ – ٢٠٢٧ · بشكل ورقة الوزارة مع الإجابات النموذجية، للمعاينة والتحميل</div></div>':'')
+remCard()+'<a class="kkc kh" href="/honor.html"><div class="kt">⭐ لوحة الشرف — نجوم الأسبوع</div><div class="ks">سجّل اسمك.. والأستاذ خالد يختار أول ٣ نجوم لكل صف كل أسبوع</div></a>';
var tk=document.querySelector('.ticker');if(tk&&tk.parentNode)tk.parentNode.insertBefore(w,tk);else app.parentNode.insertBefore(w,app)}
var n=w.querySelector('#kkn');if(n){n.setAttribute('data-h',a.getAttribute('href'));if(!n.__kk){n.__kk=1;n.addEventListener('click',function(){window.open(n.getAttribute('data-h'),'_blank','noopener')})}}w.style.display='';
}
function start(){var app=document.getElementById('app');inj();if(app&&window.MutationObserver)new MutationObserver(inj).observe(app,{childList:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();