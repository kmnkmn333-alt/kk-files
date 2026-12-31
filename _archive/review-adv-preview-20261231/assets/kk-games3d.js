/* kk-games3d.js — تعميم عينة الألعاب المجسمة المعتمدة على صفحات عُماني
   يحقن مشهدًا مجسمًا (جبال/نخيل/كأس) في قسم الألعاب فقط، ويعلّم بطاقات
   الألعاب والدروس كبلاطات، ويشجّع بكونفيتي عند الفوز إن ظهر.
   لا يغيّر أي نص أو سؤال أو رمز موجود، ولا يضيف أرقامًا غربية.
   يُحمَّل مع kk-games3d.css. آمن مع صفحات SPA التي تعيد الرسم. */
(function(){
'use strict';
if(window.__kkGames3d)return;
window.__kkGames3d = true;
var reduced = window.matchMedia &&
window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var CHEERS = [
'برافو عليك يا بطل! 🏆',
'عاش يا وحش الرياضيات! ⭐',
'ممتاز! أنت بطل الألعاب! 🎉',
'رائع! كمل كده يا بطل! 🔥'
];
var WIN_RE = /(مذهل|بطل اللعبة|نجمة اللعبة|فزت|أحسنت|برافو|وصلت للهدف|وصلت الكنز|إجابة صحيحة)/;
var TILE_SEL = '.lcard,.gcard,.tile,.pcard,.sm-lesson,.gm,[data-gm],' +
'a[href*="#game"],a[href*="game/"],.games button,.games a';
var lastCheer = 0,cheerIdx = 0,rafPending = false;
/* ---------- المشهد المجسم ---------- */
function stageHTML(){
var stars = '',i;
for(i = 0;i < 5;i++){
stars += '<span class="kk-g3d-star" style="inset-inline-start:' +
(16 + i * 16)+ '%">⭐</span>';
}
return '<div class="kk-g3d-sun"></div>' +
'<div class="kk-g3d-cloud" style="top:32px;inset-inline-end:15%"></div>' +
'<div class="kk-g3d-cloud" style="top:82px;inset-inline-start:24%;transform:scale(.7)"></div>' +
'<div class="kk-g3d-mtn kk-g3d-m2"></div>' +
'<div class="kk-g3d-mtn kk-g3d-m3"></div>' +
'<div class="kk-g3d-mtn kk-g3d-m1"></div>' +
'<div class="kk-g3d-palm" style="inset-inline-start:4%">🌴</div>' +
'<div class="kk-g3d-palm" style="inset-inline-start:15%;font-size:46px;animation-delay:-2s">🌴</div>' +
'<div class="kk-g3d-cubes">' +
'<div class="kk-g3d-cube"><i></i><i></i><i></i></div>' +
'<div class="kk-g3d-cube"><i></i><i></i><i></i></div>' +
'<div class="kk-g3d-cube"><i></i><i></i><i></i></div></div>' +
'<div class="kk-g3d-ground"></div><div class="kk-g3d-track"></div>' +
stars +
'<div class="kk-g3d-goal">🏆</div>' +
'<div class="kk-g3d-hero">🏆</div>';
}
function gamesContainer(){
return document.getElementById('app')||
document.querySelector('main')||
document.querySelector('.wrap')|| document.body;
}
function isGamesView(){
if(/#games?\b/.test(location.hash || ''))return true;
if(document.querySelector('.games,.gm,#gbox,[data-gm]'))return true;
return false;
}
function syncStage(){
var stage = document.querySelector('.kk-g3d-stage');
if(!isGamesView()){
if(stage)stage.remove();
return;
}
if(stage)return;
var box = gamesContainer();
stage = document.createElement('div');
stage.className = 'kk-g3d-stage';
stage.setAttribute('aria-hidden','true');
stage.innerHTML = stageHTML();
var anchor = box.querySelector('.lgrid,.games,.cards,.cards2');
if(anchor && anchor.parentNode)anchor.parentNode.insertBefore(stage,anchor);
else if(box.firstChild)box.insertBefore(stage,box.firstChild);
else box.appendChild(stage);
}
/* ---------- تعليم البطاقات كبلاطات (كلاس فقط) ---------- */
function tagTiles(root){
var nodes =(root || document).querySelectorAll(TILE_SEL),i;
for(i = 0;i < nodes.length;i++){
if(!nodes[i].classList.contains('kk-g3d-tile')){
nodes[i].classList.add('kk-g3d-tile');
}
}
}
function apply(){
rafPending = false;
tagTiles(document);
syncStage();
}
function schedule(){
if(rafPending)return;
rafPending = true;
if(window.requestAnimationFrame)requestAnimationFrame(apply);
else setTimeout(apply,60);
}
/* ---------- كونفيتي وتشجيع عند الفوز ---------- */
function confetti(count){
if(reduced || !document.body)return;
var c = document.createElement('canvas');
c.className = 'kk-g3d-confetti';
c.setAttribute('aria-hidden','true');
document.body.appendChild(c);
var x = c.getContext('2d');
c.width = window.innerWidth;c.height = window.innerHeight;
var cols = ['#f7c14b','#38bdf8','#f472b6','#4ade80','#ffffff'],ps = [],i;
for(i = 0;i < count;i++){
ps.push({
x:Math.random()* c.width,
y:-20 - Math.random()* c.height * 0.4,
w:6 + Math.random()* 7,h:9 + Math.random()* 9,
vy:2.4 + Math.random()* 3.4,vx:-1.6 + Math.random()* 3.2,
r:Math.random()* 6.28,vr:-0.12 + Math.random()* 0.24,
col:cols[i % cols.length]
});
}
var t = 0;
(function frame(){
x.clearRect(0,0,c.width,c.height);
ps.forEach(function(p){
p.y += p.vy;p.x += p.vx;p.r += p.vr;
x.save();x.translate(p.x,p.y);x.rotate(p.r);
x.fillStyle = p.col;x.fillRect(-p.w / 2,-p.h / 2,p.w,p.h);
x.restore();
});
if(++t < 170)requestAnimationFrame(frame);
else c.remove();
})();
}
function cheer(){
var now = Date.now();
if(now - lastCheer < 4000)return;
lastCheer = now;
confetti(160);
var el = document.querySelector('.kk-g3d-cheer');
if(!el){
el = document.createElement('div');
el.className = 'kk-g3d-cheer';
el.setAttribute('role','status');
el.setAttribute('aria-live','polite');
document.body.appendChild(el);
}
el.textContent = CHEERS[cheerIdx % CHEERS.length];
cheerIdx++;
/* إعادة تشغيل الحركة */
el.classList.remove('kk-g3d-show');
void el.offsetWidth;
el.classList.add('kk-g3d-show');
setTimeout(function(){el.classList.remove('kk-g3d-show');},3200);
}
function inGamesContext(node){
if(/#games?\b/.test(location.hash || ''))return true;
return !!(node && node.closest &&
node.closest('#gbox,.games,.kk-g3d-stage,[data-gm]'));
}
function watchWins(){
if(!window.MutationObserver || !document.body)return;
var mo = new MutationObserver(function(muts){
var i,j,node,text;
for(i = 0;i < muts.length;i++){
/* إجابة صحيحة داخل لعبة: رشقة صغيرة بلا رسالة */
if(muts[i].type === 'attributes'){
node = muts[i].target;
if(node.classList &&
(node.classList.contains('right')|| node.classList.contains('correct'))&&
inGamesContext(node))confetti(60);
continue;
}
for(j = 0;j < muts[i].addedNodes.length;j++){
node = muts[i].addedNodes[j];
if(node.nodeType !== 1)continue;
if(node.classList &&(node.classList.contains('kk-g3d-stage')||
node.classList.contains('kk-g3d-cheer')||
node.classList.contains('kk-g3d-confetti')))continue;
text = node.textContent || '';
if(text.length < 400 && WIN_RE.test(text)&&
!(node.closest && node.closest('nav,header,footer'))){
cheer();
return;
}
}
}
schedule();
});
mo.observe(document.body,{
childList:true,subtree:true,
attributes:true,attributeFilter:['class']
});
}
function init(){
apply();
watchWins();
window.addEventListener('hashchange',schedule);
}
if(document.readyState === 'loading'){
document.addEventListener('DOMContentLoaded',init);
}else{
init();
}
/* واجهة صغيرة للاختبار/التعميم اليدوي عند الحاجة */
window.kkGames3d ={refresh:schedule,celebrate:cheer};
})();