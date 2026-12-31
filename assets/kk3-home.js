(function(){if(window.__kk3h)return;window.__kk3h=1;
var w=document.querySelector('.w');if(!w)return;
var NEWS=[
['📘','كراسة شاملة جديدة','كراسة مراجعة شاملة للصف الخامس بالأشكال الهندسية الأصلية: ٣٥ درسًا و٤٠٨ أسئلة + إضافات الامتحان التجريبي ٢٠٢٧','/grade5/'],
['🧭','تنظيم جديد','كل صف صار فيه ٣ أيقونات: الدروس، الألعاب، الاختبارات والملخصات','#grades'],
['📚','مراجعات','مراجعات نهاية الوحدات للفصل الثاني للصفوف ٨ و٩ و١٠ و١١','/grade8/s2/'],
['📘','دروس جديدة','الصف السادس، الفصل الثاني: دروس جديدة من ١٧ إلى ٢٠','/grade6/s2/'],
['🖥️','امتحان إلكتروني','امتحان إلكتروني تدريبي للصفين التاسع والحادي عشر','/grade9/exam/'],
['🧠','أسئلة فكّر','أسئلة «فكّر» للصفوف ٤ و٥ و٦ و١١ و١٢ المتقدم','/grade4/s1/think/'],
['💰','لعبة','لعبة «من سيربح المليون» للصفوف من ٥ إلى ١٢','/grade8/million/'],
['🏆','تحدي','تحدي الأسبوع: ٥ أسئلة وزارية في ٣ دقائق للصف ١٢ الأساسي','/grade12basic/w1/']
];
var sub=w.querySelector('.sub');
var box=document.createElement('section');box.id='kk3news';box.setAttribute('aria-label','آخر التحديثات');
var h='<div class="nh"><b>🔔 آخر التحديثات</b><button type="button" id="kk3nall">عرض الكل</button></div><a class="nline" id="kk3nl" href="#"></a><div class="ndots" id="kk3nd"></div><div class="nlist" id="kk3nlist" hidden>';
NEWS.forEach(function(n){h+='<a href="'+n[3]+'"><i>'+n[0]+'</i><span><em>'+n[1]+'</em>'+n[2]+'</span></a>'});
h+='</div>';box.innerHTML=h;
var hero=w.querySelector('.hero');(hero||sub).insertAdjacentElement(hero?'beforebegin':'afterend',box);
var idx=0,line=box.querySelector('#kk3nl'),dots=box.querySelector('#kk3nd');
dots.innerHTML=NEWS.map(function(_,i){return '<s></s>'}).join('');
function show(i){idx=(i+NEWS.length)%NEWS.length;var n=NEWS[idx];line.style.opacity=0;setTimeout(function(){line.href=n[3];line.innerHTML='<i>'+n[0]+'</i><span><em>'+n[1]+'</em>'+n[2]+'</span>';line.style.opacity=1;[].forEach.call(dots.children,function(d,j){d.className=j===idx?'on':''})},180)}
function kkNewsSet(D){if(!D||!D.length)return;NEWS=D;var l=box.querySelector('#kk3nlist'),t='';NEWS.forEach(function(n){t+='<a href="'+n[3]+'"><i>'+n[0]+'</i><span><em>'+n[1]+'</em>'+n[2]+'</span></a>'});l.innerHTML=t;dots.innerHTML=NEWS.map(function(){return '<s></s>'}).join('');idx=0;show(0)}
try{fetch('/assets/kk-news.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.length)kkNewsSet(j.slice(0,15))}).catch(function(){})}catch(e){}
show(0);var tm=setInterval(function(){if(box.querySelector('#kk3nlist').hidden)show(idx+1)},4500);
box.querySelector('#kk3nall').addEventListener('click',function(){var l=box.querySelector('#kk3nlist');l.hidden=!l.hidden;this.textContent=l.hidden?'عرض الكل':'إخفاء'});
// role block right under news, grades become their own view
var role=document.querySelector('div#kkRole'),prog=document.getElementById('kkProg');
if(role){box.insertAdjacentElement('afterend',role);if(prog)role.insertAdjacentElement('afterend',prog)}
var gh=document.getElementById('grades');
if(gh){var grid=gh.nextElementSibling;
var wrap=document.createElement('section');wrap.id='kk3grades';
var bar=document.createElement('div');bar.id='kk3gbar';bar.innerHTML='<button type="button" id="kk3gb">→ رجوع</button><b>🎓 الصفوف</b>';
wrap.appendChild(bar);wrap.appendChild(gh);if(grid)wrap.appendChild(grid);
(role||box).insertAdjacentElement('afterend',wrap);
var pushed=false,going=false;
function sync(){[].forEach.call(document.querySelectorAll('#kkRole button'),function(b){b.classList.add('kkIn')});var on=location.hash==='#grades';document.body.classList.toggle('kk3-gv',on);if(on)window.scrollTo(0,0)}
window.addEventListener('hashchange',function(){if(going){going=false;pushed=false}sync()});
var sb=document.querySelector('#kkRole button[data-r="s"]');
if(sb)sb.addEventListener('click',function(){pushed=true;location.hash='#grades'},true);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#grades"]');if(a){e.preventDefault();pushed=true;location.hash='#grades'}},true);
document.getElementById('kk3gb').onclick=function(){if(pushed){going=true;history.back()}else{location.hash='#home'}};
sync();
}
})();