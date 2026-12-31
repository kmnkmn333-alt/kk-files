(function(){if(window.__kk3s)return;window.__kk3s=1;
var p=location.pathname.replace(/index\.html$/,'');var m=p.match(/^\/(grade\d+[a-z]*)\/(s2\/)?(.*)$/);if(!m)return;
var gradeRoot='/'+m[1]+'/'+(m[2]||'');var rest=m[3];
var hub='#k-exams';if(/^(million|mult|w1|symmetry)/.test(rest))hub='#k-games';else if(/^d\d/.test(rest))hub='#k-lessons';
if(/^s1\/think/.test(rest)){gradeRoot='/'+m[1].replace(/^grade(11|12)a$/,'grade$1adv')+'/'}
var s=document.createElement('style');s.textContent='#kk3sb{position:fixed;top:8px;right:8px;z-index:2147483000;display:flex;gap:6px;direction:rtl;font-family:Tajawal,system-ui,sans-serif}#kk3sb button,#kk3sb a{display:inline-flex;align-items:center;gap:5px;font-weight:800;font-size:15px;border:0;border-radius:999px;height:40px;padding:0 15px;text-decoration:none;box-shadow:0 3px 8px rgba(0,0,0,.4);cursor:pointer}body{padding-top:54px!important}@media print{#kk3sb{display:none!important}body{padding-top:0!important}}#kk3sb button{background:#f2b72a;color:#06222e}#kk3sb a{background:#0d3445;color:#f6efdc;border:1px solid #1f5a70;font-size:13px}';
document.head.appendChild(s);
var d=document.createElement('div');d.id='kk3sb';d.innerHTML='<button type="button">→ رجوع</button><a href="'+gradeRoot+hub+'">🏠 للصف</a>';
document.body.appendChild(d);
d.querySelector('button').onclick=function(){var r=document.referrer;if(r&&r.indexOf(location.origin)===0&&history.length>1){history.back()}else{location.href=gradeRoot+hub}};
})();