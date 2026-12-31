/* kk-encourage.js — طبقة تشجيع فورية موحدة للألعاب والاختبارات الإلكترونية
   تظهر جملة عربية مشجعة فور كل إجابة صحيحة أو خاطئة، بالتنويع والتدوير
   دون تكرار الجملة نفسها كل مرة. لا تغيّر أي سؤال أو رقم أو رمز أو إجابة،
   وجمل الخطأ لا تكشف الإجابة الصحيحة أبدًا. آمنة مع إعادة الرسم (SPA):
   حارس واحد يمنع التكرار، والمراقب يلتقط التغذية الراجعة الحالية فقط. */
(function(){
'use strict';
if(window.__kkEncourage)return;
if(/treasure-map/.test(location.pathname))return;
window.__kkEncourage = true;
var GOOD = [
'أحسنت يا بطل! إجابة صحيحة، واصل التألق 🌟',
'رائع! عقلك يلمع، كمّل كده يا بطل ✨',
'برافو عليك! إجابة موفقة، أنت نجم الرياضيات ⭐',
'ممتاز يا بطل! خطوة جديدة نحو القمة 🏆',
'أبدعت! تفكيرك سريع وصحيح، واصل التقدم 🚀',
'يا سلام عليك! إجابة صحيحة تليق بالأبطال 🎉',
'عاش يا بطل! كل إجابة صحيحة تقرّبك من النجمة 🌠',
'أحسنت! تركيزك رائع، حافظ على هذا الحماس 💪'
];
var TRY = [
'محاولة شجاعة يا بطل! ركّز وحاول مرة أخرى، أنت قريب 💪',
'لا بأس، الخطأ خطوة للتعلم، فكّر بهدوء وحاول من جديد 🌱',
'قريب جدًا يا بطل! خذ نفسًا وراجع خطواتك ثم جرّب ثانية ✨',
'لا تستسلم! الأبطال يتعلمون من كل محاولة، حاول مرة أخرى 🌟',
'محاولة جميلة! ركّز في السؤال جيدًا وستصل للإجابة 🎯',
'كل محاولة تقرّبك أكثر، فكّر بهدوء وجرّب من جديد 🚀',
'أنت قادر يا بطل! راجع الفكرة وحاول مرة أخرى بثقة ⭐',
'لا بأس عليك، التعلم يحتاج صبرًا، واصل المحاولة 🏆'
];
/* تدوير بلا تكرار حتى تنتهي الجمل كلها */
function bag(list){
var order = [],i = 0;
function refill(){
order = list.slice();
for(var j = order.length - 1;j > 0;j--){
var k = Math.floor(Math.random()*(j + 1));
var t = order[j];order[j] = order[k];order[k] = t;
}
i = 0;
}
refill();
return function(){
if(i >= order.length)refill();
return order[i++];
};
}
var nextGood = bag(GOOD),nextTry = bag(TRY);
var toast = null,hideTimer = null,lastKind = '',lastAt = 0;
function ensureToast(){
if(toast && document.body && document.body.contains(toast))return toast;
if(!document.getElementById('kk-enc-css')){
var st = document.createElement('style');
st.id = 'kk-enc-css';
st.textContent =
'#kk-enc{position:fixed;inset-inline:0;bottom:18px;z-index:2147483000;' +
'display:flex;justify-content:center;pointer-events:none;direction:rtl;' +
'font-family:Tajawal,system-ui,sans-serif;padding:0 12px;box-sizing:border-box}' +
'#kk-enc b{display:block;max-width:560px;text-align:center;font-size:19px;' +
'font-weight:900;line-height:1.7;color:#fff;border-radius:999px;' +
'padding:10px 22px;box-shadow:0 8px 26px rgba(0,0,0,.45);' +
'opacity:0;transform:translateY(14px) scale(.96);' +
'transition:opacity .25s ease,transform .25s ease}' +
'#kk-enc.on b{opacity:1;transform:none}' +
'#kk-enc.good b{background:linear-gradient(135deg,#12a150,#0b7a5c);' +
'border:2px solid #8cf5b4}' +
'#kk-enc.try b{background:linear-gradient(135deg,#e08a00,#c25e00);' +
'border:2px solid #ffd28a}' +
'@media print{#kk-enc{display:none!important}}' +
'@media (prefers-reduced-motion:reduce){#kk-enc b{transition:none}}';
(document.head || document.documentElement).appendChild(st);
}
toast = document.createElement('div');
toast.id = 'kk-enc';
toast.setAttribute('role','status');
toast.setAttribute('aria-live','polite');
toast.innerHTML = '<b></b>';
document.body.appendChild(toast);
return toast;
}
function show(kind){
var now = Date.now();
/* منع الازدواج: نفس النوع خلال لحظة واحدة = تشجيع واحد،
       والنوع المعاكس فورًا بعد الآخر يُكتم (بعض الألعاب تلوّن
       الاختيار الصحيح عند الخطأ فلا نحتفل بالخطأ) */
if(now - lastAt < 900)return;
lastKind = kind;lastAt = now;
if(!document.body)return;
var el = ensureToast();
el.className = 'on ' + kind;
el.firstChild.textContent = kind === 'good' ? nextGood():nextTry();
clearTimeout(hideTimer);
hideTimer = setTimeout(function(){el.className = kind;},2800);
}
window.kkEncourage = show;
var WRONG_TXT = /(إجابة خاطئة|إجابة غير صحيحة|إجابتك خاطئة|غير صحيحة|✗|❌|حاول مرة|حاول وستصل|جرّب مرة|جرب مرة|تصدّى|لم تدخل|سبقك)/;
var GOOD_TXT = /(أحسنت|إجابة صحيحة|إجابتك صحيحة|ممتاز!|برافو|أبدعت|جووول|سلة!|فزت|رائع جد|يا بطل!|✓ إجابة|✔ إجابة)/;
var RULES_TXT = /(=\s*نقطة|نقاط|قواعد|اقرأ السؤال|اضغط|اختر الإجابة الصحيحة)/;
var FB_RE = /(^|[-_ ])(fb|msg|feedback|kcm|say|result|res|toast)([-_ ]|$)/i;
function kindOf(el){
if(!el || el.nodeType !== 1)return '';
if(el.id === 'kk-enc' ||(el.closest && el.closest('#kk-enc')))return '';
var cls = ' ' +(el.className && el.className.baseVal !== undefined
? el.className.baseVal:el.className || '')+ ' ';
if(/ (wrong|no|bad|incorrect) /.test(cls))return 'try';
if(/ (correct|ok|good) /.test(cls)&& el.tagName !== 'BUTTON' ||
/ (correct|ok) /.test(cls)){
/* زر يحمل ok وحده قد يكون زر متابعة؛ نشترط نص تغذية أو سياق سؤال */
var t0 =(el.textContent || '').trim();
if(GOOD_TXT.test(t0)|| el.closest('#kkchk,.opts,.options,[class*=opt]'))return 'good';
if(/ correct /.test(cls))return 'good';
}
var isFb = FB_RE.test(el.id || '')|| FB_RE.test(cls)||
el.getAttribute && el.getAttribute('aria-live');
var txt =(el.textContent || '').trim();
if(!txt || txt.length > 220 || RULES_TXT.test(txt))return '';
if(el.closest && el.closest('[class*=rule],[class*=instr],.grules'))return '';
if(WRONG_TXT.test(txt)&&(isFb || txt.length < 140))return 'try';
if(GOOD_TXT.test(txt)&&(isFb || txt.length < 140))return 'good';
return '';
}
function scan(node,found){
if(!node || node.nodeType !== 1)return;
var k = kindOf(node);
if(k)found[k] = true;
var kids = node.querySelectorAll ? node.querySelectorAll('*'):[];
for(var i = 0;i < kids.length && i < 300;i++){
k = kindOf(kids[i]);
if(k)found[k] = true;
}
}
var startedAt = Date.now();
function boot(){
if(!document.body){setTimeout(boot,50);return;}
var mo = new MutationObserver(function(muts){
if(Date.now()- startedAt < 350)return;/* تجاهل رسم البداية */
var found ={};
muts.forEach(function(m){
if(m.type === 'attributes')scan(m.target,found);
else if(m.type === 'characterData'){
if(m.target.parentElement)scan(m.target.parentElement,found);
}else{
m.addedNodes.forEach(function(n){scan(n,found);});
if(m.target && m.target.nodeType === 1){
var k = kindOf(m.target);
if(k)found[k] = true;
}
}
});
/* الخطأ يغلب عند اجتماعهما في الدفعة نفسها */
if(found.try)show('try');
else if(found.good)show('good');
});
mo.observe(document.body,{
childList:true,subtree:true,characterData:true,
attributes:true,attributeFilter:['class']
});
}
if(document.readyState === 'loading'){
document.addEventListener('DOMContentLoaded',boot);
}else boot();
})();