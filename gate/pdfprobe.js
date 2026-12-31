(function(){var p=document.getElementById('pages'),m=document.getElementById('msg');
var imgs=[].slice.call(document.querySelectorAll('#pages img')).filter(function(i){return i.naturalWidth>0});
return {children:p?p.children.length:-1,canvas:document.querySelectorAll('#pages canvas').length,imgOk:imgs.length,msg:(m&&m.offsetParent)?(m.textContent||'').trim().slice(0,80):''}})()
