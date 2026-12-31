(function(){
var X=window.EXAM,K='kx-'+X.id,$=function(i){return document.getElementById(i)};
var D='٠١٢٣٤٥٦٧٨٩',L=['أ','ب','ج','د','هـ'];
function ar(n){return String(n).replace(/\d/g,function(d){return D[d]})}
function load(){try{return JSON.parse(localStorage.getItem(K))||null}catch(e){return null}}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var S=load(),cur=0,app=$('app'),tick=null;
var N=X.items.length,TOTAL=X.items.reduce(function(s,x){return s+x.m},0);
function fmt(sec){if(sec<0)sec=0;var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return ar((h<10?'0':'')+h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s)}
function left(){return Math.round(S.start+X.minutes*60000-Date.now())/1000|0}
function durTxt(m){var h=Math.floor(m/60),r=m%60;if(!r)return h==1?'ساعة':h==2?'ساعتان':ar(h)+' ساعات';var hh=h==0?'':(h==1?'ساعة':h==2?'ساعتان':ar(h)+' ساعات');return hh?hh+(r==30?' ونصف':' و'+ar(r)+' دقيقة'):ar(r)+' دقيقة'}
function head(){return '<div class="mh"><div class="l">سلطنة عُمان<br>وزارة التربية والتعليم</div><div class="lg">منصة<br>الأستاذ<br>خالد</div><div class="r">'+X.sem+'<br>'+X.grade+'</div></div>'}
function start(){
var mcn=X.items.filter(function(x){return x.t=='mc'}).length;
app.innerHTML='<div class="wrap"><div class="paper">'+head()+'<h1>'+X.title+'</h1><div class="sub">'+X.subtitle+'</div>'+
'<table class="info"><tr><td>زمن الاختبار</td><td>'+durTxt(X.minutes)+'</td></tr><tr><td>الدرجة الكلية</td><td>'+ar(TOTAL)+' درجة</td></tr><tr><td>عدد الأسئلة</td><td>'+ar(N)+' سؤالاً ('+ar(mcn)+' اختيار من متعدد، '+ar(N-mcn)+' مقالي)</td></tr><tr><td>المسموح به</td><td>الآلة الحاسبة، المسطرة، المنقلة</td></tr></table>'+
'<ul class="ins"><li>أجب عن جميع الأسئلة. درجة كل سؤال مكتوبة بجانب رقمه.</li><li>الاختيار من متعدد يُصحَّح تلقائيًا بعد التسليم.</li><li>المقالي: حلّ على ورقتك، ثم اضغط «حللت السؤال». بعد التسليم يظهر نموذج الإجابة وتصحّح لنفسك.</li><li>يمكنك وضع علامة «للمراجعة» والرجوع إليها. يبدأ المؤقت عند الضغط على «ابدأ».</li></ul>'+
(S&&!S.done?'<button class="btn big ok" id="go">متابعة المحاولة (باقي '+fmt(left())+')</button><button class="btn big g" id="new">محاولة جديدة</button>':S&&S.done?'<button class="btn big" id="rv">عرض نتيجة المحاولة السابقة</button><button class="btn big g" id="new">محاولة جديدة</button>':'<button class="btn big ok" id="go">ابدأ الامتحان</button>')+
'<img class="qr" alt="" src="'+X.qr+'"><div class="foot">'+'khaled-math.surge.sh'+'</div></div></div>';
var g=$('go'),n=$('new'),r=$('rv');
if(g)g.onclick=function(){if(!S||S.done)S={start:Date.now(),a:{},f:{},p:{},done:false,self:{}};save();run()};
if(n)n.onclick=function(){S={start:Date.now(),a:{},f:{},p:{},done:false,self:{}};save();run()};
if(r)r.onclick=function(){result()};
if(g&&S&&!S.done)g.onclick=function(){run()};
}
function ansd(i){var it=X.items[i];return it.t=='mc'?S.a[i]!=null:!!S.p[i]}
function run(){
cur=0;app.innerHTML='<div class="top"><button id="mp">الأسئلة</button><div class="pg" id="pg"></div><div class="tm" id="tm"></div></div><div class="wrap"><div id="qa"></div></div><div class="map" id="map"><div class="sh" id="sh"></div></div>';
$('mp').onclick=function(){openMap()};
$('map').onclick=function(e){if(e.target.id=='map')$('map').classList.remove('on')};
clearInterval(tick);tick=setInterval(function(){var l=left(),t=$('tm');if(!t){clearInterval(tick);return}t.textContent=fmt(l);t.className='tm'+(l<300?' lo':'');if(l<=0){clearInterval(tick);submit(true)}},1000);
show(0)}
function show(i){
cur=i;var it=X.items[i],h='';
$('tm').textContent=fmt(left());$('pg').textContent='سؤال '+ar(i+1)+' من '+ar(N);
h+='<div class="q"><div class="qh"><span class="qn">'+ar(i+1)+'</span><span class="mk">['+ar(it.m)+(it.m==1?' درجة':it.m==2?' درجتان':it.m<11?' درجات':' درجة')+']</span></div><div class="qt">'+it.q+(it.html||'')+'</div>';
if(it.t=='mc'){it.opts.forEach(function(o,k){h+='<button class="opt'+(S.a[i]===k?' sel':'')+'" data-k="'+k+'"><b>'+L[k]+'</b><span>'+o+'</span></button>'})}
else{h+='<div class="work"><i>مكان الحل على ورقتك</i></div><button class="chk'+(S.p[i]?' on':'')+'" id="pc">'+(S.p[i]?'✔ ':'☐ ')+'حللت السؤال</button>'}
h+='<button class="btn fl g'+(S.f[i]?' on':'')+'" id="fl">'+(S.f[i]?'⚑ علامة المراجعة مفعّلة':'⚑ للمراجعة')+'</button></div>';
h+='<div class="nav"><button class="btn g" id="pv"'+(i==0?' disabled style="opacity:.4"':'')+'>السابق</button>'+(i<N-1?'<button class="btn" id="nx">التالي</button>':'<button class="btn or" id="fin">إنهاء وتسليم</button>')+'</div>';
$('qa').innerHTML=h;window.scrollTo(0,0);
[].forEach.call(document.querySelectorAll('.opt'),function(b){b.onclick=function(){var k=+b.dataset.k;if(S.a[i]===k)delete S.a[i];else S.a[i]=k;save();show(i)}});
var pc=$('pc');if(pc)pc.onclick=function(){S.p[i]=!S.p[i];save();show(i)};
$('fl').onclick=function(){S.f[i]=!S.f[i];save();show(i)};
if(i>0)$('pv').onclick=function(){show(i-1)};
if($('nx'))$('nx').onclick=function(){show(i+1)};
if($('fin'))$('fin').onclick=function(){openMap(true)};
}
function openMap(fin){
var a=0,f=0,c='';for(var i=0;i<N;i++){var d=ansd(i);if(d)a++;if(S.f[i])f++;c+='<button class="cell'+(S.f[i]?' f':d?' a':'')+(i==cur?' cur':'')+'" data-i="'+i+'">'+ar(i+1)+'</button>'}
var h='<b>خريطة الأسئلة</b><div class="lg2"><span class="a">تمت الإجابة ('+ar(a)+')</span><span class="f">للمراجعة ('+ar(f)+')</span><span class="n">بلا إجابة ('+ar(N-a)+')</span></div><div class="grid">'+c+'</div>';
if(N-a>0)h+='<div class="ins">باقي '+ar(N-a)+' سؤالاً بلا إجابة.</div>';
h+='<button class="btn big rd" id="sub">تسليم الامتحان</button><button class="btn big g" id="cl">رجوع للامتحان</button>';
$('sh').innerHTML=h;$('map').classList.add('on');
[].forEach.call(document.querySelectorAll('.cell'),function(b){b.onclick=function(){$('map').classList.remove('on');show(+b.dataset.i)}});
$('cl').onclick=function(){$('map').classList.remove('on')};
$('sub').onclick=function(){if(confirm('هل تريد تسليم الامتحان الآن؟'))submit()};
}
function submit(){S.done=true;S.end=Date.now();save();clearInterval(tick);result()}
function mcScore(){var s=0;X.items.forEach(function(it,i){if(it.t=='mc'&&S.a[i]===it.ci)s+=it.m});return s}
function wrScore(){var s=0;X.items.forEach(function(it,i){if(it.t=='wr')s+=S.self[i]||0});return s}
function result(){
var m=mcScore(),w=wrScore(),t=m+w,pc=Math.round(t/TOTAL*100),h='';
var wd=X.items.filter(function(it,i){return it.t=='wr'&&S.self[i]==null}).length;
var msg=pc>=90?'ممتاز! أداء رائع':pc>=75?'جيد جدًا، استمر':pc>=50?'جيد، راجع الأسئلة التي أخطأت فيها':'راجع الدروس وأعد المحاولة، أنت قادر';
h+='<div class="wrap"><div class="paper">'+head()+'<h1>نتيجة '+X.title+'</h1><div class="sc"><div class="big">'+ar(t)+' / '+ar(TOTAL)+'</div><div>'+ar(pc)+'٪ — '+msg+'</div><div class="sub">الاختيار من متعدد: '+ar(m)+' · المقالي (تصحيح ذاتي): '+ar(w)+(wd?' · لم تصحّح بعد '+ar(wd)+' سؤالاً مقاليًا':'')+'</div></div>'+
'</div>';
X.items.forEach(function(it,i){
h+='<div class="q"><div class="qh"><span class="qn">'+ar(i+1)+'</span><span class="mk">['+ar(it.m)+(it.m==1?' درجة':it.m==2?' درجتان':' درجات')+']</span></div><div class="qt">'+it.q+(it.html||'')+'</div>';
if(it.t=='mc'){it.opts.forEach(function(o,k){var c=k==it.ci?' right':(S.a[i]===k?' wrong':'');h+='<div class="opt'+c+'"><b>'+L[k]+'</b><span>'+o+'</span></div>'});
h+='<div class="ans"><h4>'+(S.a[i]==null?'لم تجب. ':S.a[i]===it.ci?'إجابتك صحيحة ✔ ':'إجابتك خاطئة ✘ ')+'الإجابة الصحيحة: '+L[it.ci]+'</h4><div class="why">'+it.why+'</div></div>'}
else{h+='<div class="ans"><h4>نموذج الإجابة</h4><div>'+it.a+'</div><div class="why">'+it.why+'</div></div><div><b>درجتك في هذا السؤال:</b><div class="sb noprint" data-i="'+i+'">';
for(var d=0;d<=it.m;d++)h+='<button data-v="'+d+'" class="'+(S.self[i]===d?'on':'')+'">'+ar(d)+'</button>';h+='</div></div>'}
h+='</div>'});
h+='<div class="nav noprint"><button class="btn" onclick="window.print()">طباعة / حفظ PDF</button><button class="btn g" id="again">محاولة جديدة</button></div><div class="foot">منصة الأستاذ خالد كمال · '+'khaled-math.surge.sh'+'</div></div>';
app.innerHTML=h;window.scrollTo(0,0);
[].forEach.call(document.querySelectorAll('.sb'),function(g){[].forEach.call(g.children,function(b){b.onclick=function(){S.self[+g.dataset.i]=+b.dataset.v;save();var y=window.scrollY;result();window.scrollTo(0,y)}})});
$('again').onclick=function(){S=null;localStorage.removeItem(K);start()};
}
if(S&&!S.done&&left()<=0){S.done=true;save()}
start();
})();