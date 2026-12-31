/* kk-icons3d 2026-12-21 — أيقونات مجسمة متحركة عند الضغط (تعميم المصري على العماني).
   المنظور داخل كل بطاقة لوحدها (perspective() داخل transform البطاقة نفسها)،
   لا منظور على الحاوية أبدًا: لا قلب كلام ولا سحق بطاقات.
   عند الضغط الأيقونة تتحرك يمين ثم فوق ثم شمال ثم ترجع، مع طفو حي خفيف.
   لا يلمس الأسئلة ولا الإجابات ولا الألعاب ولا الجذر ولا أي محتوى. */
(function(){
"use strict";
if(window.__kkIcons3d)return;
window.__kkIcons3d = true;
var CARD = ".grades a,.tile,.lcard,.kkc,.grade,.grade-card,.role,.term,.big3 a,.lib," +
"nav.tabs a,nav.sections a,nav.icons a,.cu";
var ICON = ".ic3d,.lcard .lnum,.grade .e,.grade-card .e,.tile .ic";
var css = [
/* البطاقة: منظور داخلي صغير + ظل مجسم، بلا قلب وبلا سحق */
CARD + "{transform:perspective(700px) rotateX(5deg);" +
"box-shadow:0 6px 0 rgba(4,20,29,.45),0 14px 24px rgba(0,0,0,.32),inset 0 2px 0 rgba(255,255,255,.28);" +
"transition:transform .18s ease,box-shadow .18s ease}",
".grades a:active,.tile:active,.lcard:active,.kkc:active,.grade:active,.grade-card:active," +
".role:active,.term:active,.big3 a:active,.lib:active,nav.tabs a:active,nav.sections a:active," +
"nav.icons a:active,.cu:active{transform:perspective(700px) rotateX(1deg) translateY(4px) scale(.985);" +
"box-shadow:0 2px 0 rgba(4,20,29,.45),0 6px 12px rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.28)}",
"@media(hover:hover){" +
".grades a:hover,.tile:hover,.lcard:hover,.kkc:hover,.grade:hover,.grade-card:hover," +
"nav.tabs a:hover,nav.sections a:hover,nav.icons a:hover{" +
"transform:perspective(700px) rotateX(0deg) translateY(-3px) scale(1.015)}}",
/* الأيقونة: طفو حي + ظل */
ICON + "{display:inline-grid;place-items:center;will-change:transform;" +
"filter:drop-shadow(0 7px 5px rgba(0,0,0,.4));animation:kk-ic-float 2.8s ease-in-out infinite}",
".lcard .lnum{display:flex}",
"@keyframes kk-ic-float{0%,100%{transform:translateY(0) rotate(-2deg)}" +
"50%{transform:translateY(-6px) rotate(2deg)}}",
/* عند الضغط: يمين ← فوق ← شمال ← رجوع (حركات حية) */
"@keyframes kk-ic-press{" +
"0%{transform:translate(0,0) rotate(0deg) scale(1)}" +
"25%{transform:translate(13px,-3px) rotate(9deg) scale(1.14)}" +
"50%{transform:translate(0,-15px) rotate(-4deg) scale(1.24)}" +
"75%{transform:translate(-13px,-3px) rotate(-9deg) scale(1.14)}" +
"100%{transform:translate(0,0) rotate(0deg) scale(1)}}",
".kk-pressed .ic3d,.kk-pressed .lnum,.kk-pressed .e,.kk-pressed .ic," +
".tile:active .ic3d,.lcard:active .lnum,.grade:active .e,.grade-card:active .e{" +
"animation:kk-ic-press .62s cubic-bezier(.34,1.56,.64,1) 1!important}",
/* بطاقات بلا أيقونة منفصلة: البطاقة نفسها تتحرك يمين/فوق/شمال بلطف، الكلام لا ينقلب */
"@keyframes kk-card-press{" +
"0%{transform:perspective(700px) rotateX(5deg) translate(0,0)}" +
"25%{transform:perspective(700px) rotateX(3deg) translate(7px,-2px) rotate(.6deg)}" +
"50%{transform:perspective(700px) rotateX(0deg) translate(0,-9px) scale(1.02)}" +
"75%{transform:perspective(700px) rotateX(3deg) translate(-7px,-2px) rotate(-.6deg)}" +
"100%{transform:perspective(700px) rotateX(5deg) translate(0,0)}}",
".grades a.kk-pressed,.tile.kk-pressed,.lcard.kk-pressed,.kkc.kk-pressed,.grade.kk-pressed,.grade-card.kk-pressed,.role.kk-pressed,.term.kk-pressed,.big3 a.kk-pressed,.lib.kk-pressed,.cu.kk-pressed," +
"nav.tabs a.kk-pressed,nav.sections a.kk-pressed,nav.icons a.kk-pressed{" +
"animation:kk-card-press .62s cubic-bezier(.34,1.56,.64,1) 1!important}",
"@media(prefers-reduced-motion:reduce){" +
ICON + "{animation:none}" +
CARD + "{transition:none}" +
".kk-pressed .ic3d,.kk-pressed .lnum,.kk-pressed .e{animation:none}}",
"@media print{" + ICON + "{animation:none;filter:none}}"
].join("\n");
function inject(){
if(document.getElementById("kk-icons3d-css"))return;
var s = document.createElement("style");
s.id = "kk-icons3d-css";
s.textContent = css;
(document.head || document.documentElement).appendChild(s);
}
/* ضغطة = تشغيل تسلسل يمين/فوق/شمال كاملًا حتى لو انتقلت الصفحة بعدها */
document.addEventListener("pointerdown",function(e){
var t = e.target;
if(!t || !t.closest)return;
if(t.closest(".opts,.opt,button.opt,.kk-g3d-stage,#gbox,[data-gm]"))return;
var card = t.closest(CARD);
if(!card)return;
card.classList.remove("kk-pressed");
void card.offsetWidth;
card.classList.add("kk-pressed");
setTimeout(function(){card.classList.remove("kk-pressed");},680);
},true);
if(document.readyState === "loading"){
document.addEventListener("DOMContentLoaded",inject);
}else{
inject();
}
})();