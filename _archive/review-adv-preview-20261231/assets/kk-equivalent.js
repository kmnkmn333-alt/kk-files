/*KK-EQUIV-2026-12-21: قبول الإجابة بكل صورها + العدد بالحروف (ألف بيسة) + تحويل الوحدات (ريال=١٠٠٠ بيسة)*/
const KK_WORDS={'صفر':0,'واحد':1,'واحدة':1,'احد':1,'إحدى':1,'احدى':1,'اثنان':2,'اثنين':2,'اثنتان':2,'اثنتين':2,'اثنا':2,'اثني':2,'ثلاثة':3,'ثلاث':3,'أربعة':4,'اربعة':4,'أربع':4,'اربع':4,'خمسة':5,'خمس':5,'ستة':6,'ست':6,'سبعة':7,'سبع':7,'ثمانية':8,'ثماني':8,'ثمان':8,'تسعة':9,'تسع':9,'عشرة':10,'عشر':10,'عشرون':20,'عشرين':20,'ثلاثون':30,'ثلاثين':30,'أربعون':40,'اربعون':40,'أربعين':40,'خمسون':50,'خمسين':50,'ستون':60,'ستين':60,'سبعون':70,'سبعين':70,'ثمانون':80,'ثمانين':80,'تسعون':90,'تسعين':90,'مئة':100,'مائة':100,'مئتان':200,'مئتين':200,'مائتان':200,'ثلاثمئة':300,'ثلاثمائة':300,'أربعمئة':400,'اربعمئة':400,'خمسمئة':500,'خمسمائة':500,'ستمئة':600,'سبعمئة':700,'ثمانمئة':800,'تسعمئة':900,'ألف':1000,'الف':1000,'ألفان':2000,'ألفين':2000,'مليون':1000000,'مليونان':2000000,'نصف':0.5,'ربع':0.25,'ثلث':1/3};
const KK_SCALES={'آلاف':1000,'الاف':1000,'ألفاً':1000,'ملايين':1000000};
const KK_FRACS={'أرباع':4,'ارباع':4,'أثلاث':3,'اثلاث':3,'أنصاف':2,'انصاف':2};
function kkPartVal(ws){
if(ws.length===1)return KK_WORDS[ws[0]];
if(ws.length===2){
if(KK_SCALES[ws[1]]&&KK_WORDS[ws[0]]!=null)return KK_WORDS[ws[0]]*KK_SCALES[ws[1]];
if(KK_FRACS[ws[1]]&&KK_WORDS[ws[0]]!=null)return KK_WORDS[ws[0]]/KK_FRACS[ws[1]];
if((ws[1]==='عشر'||ws[1]==='عشرة')&&KK_WORDS[ws[0]]>=1&&KK_WORDS[ws[0]]<=9)return 10+KK_WORDS[ws[0]];
if(ws[0]==='مئة'||ws[0]==='مائة'){if(ws[1]==='ألف'||ws[1]==='الف')return 100000;}
if(KK_WORDS[ws[0]]!=null&&KK_WORDS[ws[1]]!=null)return KK_WORDS[ws[0]]+KK_WORDS[ws[1]];
}
let s=0;for(const w of ws){if(KK_WORDS[w]==null)return null;s+=KK_WORDS[w];}return s;
}
function kkWordsToNum(s){
const toks=String(s||'').replace(/(^|\s)و(?=[\u0600-\u06FF])/g,'$1و ').split(/(\s+)/);
const isW=t=>KK_WORDS[t]!=null||KK_SCALES[t]!=null||KK_FRACS[t]!=null;
let out='',i=0;
while(i<toks.length){
if(!isW(toks[i])){out+=toks[i++];continue;}
/* sequence: word (و word)* with single spaces */
let parts=[[toks[i]]];let j=i;
for(;;){
/* extend current part with next number word */
if(toks[j+1]===' '&&isW(toks[j+2])&&!(KK_WORDS[toks[j]]!=null&&KK_WORDS[toks[j+2]]!=null&&!KK_SCALES[toks[j+2]]&&!KK_FRACS[toks[j+2]]&&toks[j+2]!=='عشر'&&toks[j+2]!=='عشرة')){
parts[parts.length-1].push(toks[j+2]);j+=2;continue;
}
if(toks[j+1]===' '&&toks[j+2]==='و'&&toks[j+3]===' '&&isW(toks[j+4])){
parts.push([toks[j+4]]);j+=4;continue;
}
break;
}
let total=0,ok=true;
for(const p of parts){const v=kkPartVal(p);if(v==null){ok=false;break;}total+=v;}
out+=ok?(' '+total+' '):toks.slice(i,j+1).join('');
i=j+1;
}
return out;
}
function kkDigits(s){
return kkWordsToNum(s||'')
.replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x0660))
.replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-0x06F0))
.replace(/[\u200e\u200f\u2066-\u2069\u0640]/g,'')
.replace(/[\u064B-\u0652\u0670]/g,'')
.replace(/[−–—]/g,'-').replace(/٫/g,'.').replace(/٬/g,'')
.replace(/٪/g,'%').replace(/×/g,'*').replace(/÷/g,'/')
.replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/≠/g,'!=')
.replace(/π/g,' pi ').replace(/√/g,' sqrt ').replace(/∛/g,' cbrt ')
.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g,m=>'^('+m.replace(/⁰/g,'0').replace(/¹/g,'1').replace(/²/g,'2').replace(/³/g,'3').replace(/⁴/g,'4').replace(/⁵/g,'5').replace(/⁶/g,'6').replace(/⁷/g,'7').replace(/⁸/g,'8').replace(/⁹/g,'9').replace(/⁻/g,'-')+')');
}
function kkText(s){
return kkDigits(s).toLowerCase()
.replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
.replace(/[^\u0600-\u06FFa-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
}
function kkPrep(s){
let t=kkDigits(s);
/* كسر مكدس {بسط|مقام} */
for(let i=0;i<6;i++){const u=t.replace(/\{([^{}|]+)\|([^{}|]+)\}/g,'(($1)/($2))');if(u===t)break;t=u;}
t=t.replace(/\{/g,'(').replace(/\}/g,')').replace(/\[([^\]]*)\]/g,'($1)');
/* عدد كسري: 2 1/3 أو 2 و1/3 */
t=t.replace(/(\d+(?:\.\d+)?)\s+و\s*(\d+)\s*\/\s*(\d+)/g,'($1+$2/$3)');
t=t.replace(/(^|[\s(=+\-])(\d+)\s+(\d+)\s*\/\s*(\d+)/g,'$1($2+$3/$4)');
/* نسبة a:b أو a إلى b */
t=t.replace(/(\d+(?:\.\d+)?)\s*[:：]\s*(\d+(?:\.\d+)?)/g,'($1/$2)');
t=t.replace(/(\d+(?:\.\d+)?)\s+إلى\s+(\d+(?:\.\d+)?)/g,'($1/$2)');
/* وحدات لا تغيّر القيمة */
t=t.replace(/(سم|ملم|كم|م)\^\(\d+\)/g,' ');
t=t.replace(/(سم|ملم|كم|متر|سنتيمتر|كيلومتر|ريال|بيسه|بيسة|درجه|درجة|درجات|طالبه|طالبة|طالب|طلاب|وحده|وحدة|وحدات|ثانيه|ثانية|دقيقه|دقيقة|ساعه|ساعة|كجم|غرام|جرام|لتر|مللتر|دينار|جنيه|م\^2|م\^3|cm|mm|km|kg|ml|m2|m3)(?![\u0600-\u06FFa-z])/gi,' ');
t=t.replace(/\sم(?=\s|$|[)،,;])/g,' ').replace(/°/g,' ');
/* كلمات تقديمية */
t=t.replace(/الإجابة|الاجابه|الناتج|الحل|يساوي|تساوي|هو|هي/g,' ');
return t.trim();
}
/* محلل تعبير آمن بلا eval */
function kkParseExpr(src){
let s=kkPrep(src)
.replace(/جا/g,' sin ').replace(/جتا/g,' cos ').replace(/ظتا/g,' cot ').replace(/ظا/g,' tan ')
.replace(/لط/g,' ln ').replace(/لو/g,' log ')
.replace(/هـ/g,' e ')
.replace(/[سx]/gi,' x ').replace(/[صy]/gi,' y ').replace(/[عz]/gi,' z ')
.replace(/ن/g,' n ').replace(/ك/g,' k ').replace(/ر/g,' r ').replace(/ل/g,' l ')
.replace(/د/g,' d ').replace(/ق/g,' q ').replace(/م/g,' m ').replace(/أ/g,' a ').replace(/ب/g,' b ').replace(/ج/g,' g ')
.replace(/,/g,'.').replace(/،/g,'.').replace(/;/g,'.').replace(/؛/g,'.');
/* حذف أي كلمات عربية/إنجليزية متبقية غير الدوال والمتغيرات */
s=s.replace(/[\u0600-\u06FF]+/g,' ');
const toks=[];let i=0;
while(i<s.length){
const c=s[i];
if(/\s/.test(c)){i++;continue;}
if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;const v=parseFloat(s.slice(i,j));if(isNaN(v))return null;toks.push({t:'num',v});i=j;continue;}
if(/[a-z]/i.test(c)){let j=i;while(j<s.length&&/[a-z]/i.test(s[j]))j++;toks.push({t:'id',v:s.slice(i,j).toLowerCase()});i=j;continue;}
if('+-*/^()%!'.includes(c)){toks.push({t:c});i++;continue;}
return null;
}
if(!toks.length)return null;
let pos=0;
const peek=()=>toks[pos],next=()=>toks[pos++];
function parseAdd(){let n=parseMul();while(peek()&&(peek().t==='+'||peek().t==='-')){const op=next().t;n={op,a:n,b:parseMul()};}return n;}
function parseMul(){
let n=parsePow();
for(;;){
const p=peek();
if(p&&(p.t==='*'||p.t==='/')){const op=next().t;n={op,a:n,b:parsePow()};}
else if(p&&(p.t==='num'||p.t==='id'||p.t==='(')){n={op:'*',a:n,b:parsePow()};}
else break;
}
return n;
}
function parsePow(){let n=parseUnary();if(peek()&&peek().t==='^'){next();n={op:'^',a:n,b:parsePow()};}return n;}
function parseUnary(){
const p=peek();
if(p&&p.t==='-'){next();return{op:'neg',a:parseUnary()};}
if(p&&p.t==='+'){next();return parseUnary();}
let n=parseAtom();
while(peek()&&(peek().t==='%'||peek().t==='!')){const op=next().t;n={op:op==='%'?'pct':'fact',a:n};}
return n;
}
function parseAtom(){
const p=next();if(!p)throw 0;
if(p.t==='num')return{op:'num',v:p.v};
if(p.t==='('){const n=parseAdd();if(!peek()||peek().t!==')')throw 0;next();return n;}
if(p.t==='id'){
if(['sin','cos','tan','cot','ln','log','sqrt','cbrt','abs'].includes(p.v)){
let arg;
if(peek()&&peek().t==='('){next();arg=parseAdd();if(!peek()||peek().t!==')')throw 0;next();}
else arg=parseUnary();
return{op:'fn',f:p.v,a:arg};
}
if(p.v==='pi')return{op:'num',v:Math.PI};
if(p.v==='e')return{op:'num',v:Math.E};
if(p.v.length===1)return{op:'var',v:p.v};
throw 0;
}
throw 0;
}
try{const ast=parseAdd();if(pos!==toks.length)return null;return ast;}catch(e){return null;}
}
function kkVars(ast,set){set=set||new Set();if(!ast)return set;if(ast.op==='var')set.add(ast.v);kkVars(ast.a,set);kkVars(ast.b,set);return set;}
function kkEval(ast,env){
switch(ast.op){
case 'num':return ast.v;
case 'var':return env[ast.v];
case 'neg':return -kkEval(ast.a,env);
case 'pct':return kkEval(ast.a,env)/100;
case 'fact':{let v=kkEval(ast.a,env),r=1;if(v<0||v>20||Math.abs(v-Math.round(v))>1e-9)return NaN;for(let i=2;i<=v;i++)r*=i;return r;}
case 'fn':{const v=kkEval(ast.a,env);
if(ast.f==='sin')return Math.sin(v*Math.PI/180);
if(ast.f==='cos')return Math.cos(v*Math.PI/180);
if(ast.f==='tan')return Math.tan(v*Math.PI/180);
if(ast.f==='cot')return 1/Math.tan(v*Math.PI/180);
if(ast.f==='ln')return Math.log(v);
if(ast.f==='log')return Math.log10(v);
if(ast.f==='sqrt')return Math.sqrt(v);
if(ast.f==='cbrt')return Math.cbrt(v);
if(ast.f==='abs')return Math.abs(v);
return NaN;}
case '+':return kkEval(ast.a,env)+kkEval(ast.b,env);
case '-':return kkEval(ast.a,env)-kkEval(ast.b,env);
case '*':return kkEval(ast.a,env)*kkEval(ast.b,env);
case '/':return kkEval(ast.a,env)/kkEval(ast.b,env);
case '^':return Math.pow(kkEval(ast.a,env),kkEval(ast.b,env));
}
return NaN;
}
function kkClose(a,b,tol){
if(!isFinite(a)||!isFinite(b))return false;
return Math.abs(a-b)<=Math.max(tol||1e-6,Math.abs(b)*1e-9);
}
function kkExprEq(aSrc,bSrc,tol){
const A=kkParseExpr(aSrc),B=kkParseExpr(bSrc);
if(!A||!B)return false;
const vars=[...new Set([...kkVars(A),...kkVars(B)])];
const bases=[0.7,1.3,2.1,-0.4,3.7];
let good=0;
for(let s=0;s<bases.length;s++){
const env={};vars.forEach((v,idx)=>env[v]=bases[(s+idx)%bases.length]+idx*0.31);
const va=kkEval(A,env),vb=kkEval(B,env);
if(!isFinite(va)||!isFinite(vb))continue;
if(!kkClose(va,vb,tol))return false;
good++;
if(!vars.length)break;
}
return good>=(vars.length?2:1);
}
function kkStripAssign(s){
const t=kkPrep(s);
const parts=t.split('=');
if(parts.length<2)return [t];
/* كل طرف مرشح: قيمة بعد = أو تعبير قبلها */
return [parts[parts.length-1],parts[0],t];
}
function kkNums(s){
let t=kkPrep(s).replace(/%/g,' % ');
const out=[];const re=/(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)|(-?\d+(?:\.\d+)?)(\s*%)?/g;let m;
while((m=re.exec(t))){
if(m[1]!==undefined){const d=parseFloat(m[2]);if(d)out.push(parseFloat(m[1])/d);}
else{let v=parseFloat(m[3]);if(m[4])v/=100;out.push(v);}
}
return out;
}
function kkSeqEq(a,b,sorted){
if(!a.length||a.length!==b.length)return false;
const A=sorted?[...a].sort((x,y)=>x-y):a,B=sorted?[...b].sort((x,y)=>x-y):b;
return A.every((v,i)=>kkClose(v,B[i],1e-6)||kkClose(v,B[i]*100,1e-4)||kkClose(v*100,B[i],1e-4));
}
const KK_UNITS=[/* [regex, factor-to-base, group] */
[/ريال|ر\.ع/,1000,'money'],[/بيس[ةهات]/,1,'money'],
[/كيلوغرام|كجم/,1000,'mass'],[/غرام|جرام/,1,'mass'],
[/كيلومتر/,1000000,'len'],[/سنتيمتر/,10,'len'],[/مليمتر|ملم/,1,'len'],[/متر/,1000,'len'],
[/مللتر/,1,'cap'],[/لتر/,1000,'cap'],
[/ساع[ةهات]/,60,'time'],[/دقيق[ةهات]/,1,'time'],[/ثاني[ةهات]/,1/60,'time']
];
function kkUnitVal(s){
const t=kkWordsToNum(String(s||''));
for(let g=0;g<KK_UNITS.length;g++){
if(KK_UNITS[g][0].test(t)){
const nums=kkNums(t);
if(nums.length===1)return{g:KK_UNITS[g][2],v:nums[0]*KK_UNITS[g][1]};
return null;
}
}
return null;
}
function kkEquivalent(modelHtml,student){
const core=coreAns(modelHtml),stu=(student||'').trim();
if(!stu)return false;
/* تحويل وحدات: ١ ريال = ١٠٠٠ بيسة، نصف ريال = ٥٠٠ بيسة، ١ كجم = ١٠٠٠ غرام... */
const ua=kkUnitVal(core),ub=kkUnitVal(stu);
if(ua&&ub&&ua.g===ub.g&&kkClose(ua.v,ub.v,1e-6))return true;
if(core.trim()===stu)return true;
const ct=kkText(core),stt=kkText(stu);
if(ct&&ct===stt)return true;
/* نص قصير داخل إجابة أطول أو العكس */
if(ct.length>=3&&stt.length>=3&&(stt.includes(ct)||ct.includes(stt))&&!/^\d/.test(ct))return true;
/* كلمات النموذج كلها موجودة في إجابة الطالب (تعريف/وصف) */
const cw=ct.split(' ').filter(w=>w.length>2&&!/^\d+$/.test(w));
if(cw.length>=2&&cw.every(w=>stt.split(' ').includes(w)))return true;
/* ± */
if(core.includes('±')||stu.includes('±')){
const expand=s=>{const p=kkPrep(s).split('±');return p.length===2?[p[0]+'+'+p[1],p[0]+'-'+p[1]]:[s];};
const ea=expand(core),eb=expand(stu);
if(ea.length===2&&eb.length===2){
const A=ea.map(x=>kkNums(x.split('=').pop())[0]),B=eb.map(x=>kkNums(x.split('=').pop())[0]);
if(kkSeqEq(A,B,true))return true;
}
if(ea.length===2){const A=ea.map(x=>kkNums(x.split('=').pop())[0]);if(kkSeqEq(A,kkNums(stu),true))return true;}
if(eb.length===2){const B=eb.map(x=>kkNums(x.split('=').pop())[0]);if(kkSeqEq(kkNums(core),B,true))return true;}
}
/* متباينة */
const ineq=s=>{const t=kkPrep(s);const m=t.match(/(<=|>=|<|>)/);return m?{op:m[1],l:t.slice(0,m.index),r:t.slice(m.index+m[1].length)}:null;};
const ia=ineq(core),ib=ineq(stu);
if(ia&&ib){
const flip={'<':'>','>':'<','<=':'>=','>=':'<='};
if(ia.op===ib.op&&kkExprEq(ia.l,ib.l)&&kkExprEq(ia.r,ib.r))return true;
if(flip[ia.op]===ib.op&&kkExprEq(ia.l,ib.r)&&kkExprEq(ia.r,ib.l))return true;
}
/* معادلة كاملة مكافئة (فرق الطرفين متناسب) */
const eqParts=s=>{const t=kkPrep(s);const p=t.split('=');return p.length===2?p:null;};
const ea2=eqParts(core),eb2=eqParts(stu);
if(ea2&&eb2&&/[سصعxy]/i.test(core)&&/[سصعxy]/i.test(stu)){
const A=kkParseExpr('('+ea2[0]+')-('+ea2[1]+')'),B=kkParseExpr('('+eb2[0]+')-('+eb2[1]+')');
if(A&&B){
const vars=[...new Set([...kkVars(A),...kkVars(B)])];let ratio=null,good=0,ok=true;
for(const base of [0.7,1.3,2.1,-0.4]){
const env={};vars.forEach((v,i)=>env[v]=base+i*0.31);
const va=kkEval(A,env),vb=kkEval(B,env);
if(!isFinite(va)||!isFinite(vb))continue;
if(Math.abs(va)<1e-9&&Math.abs(vb)<1e-9){good++;continue;}
if(Math.abs(vb)<1e-9){ok=false;break;}
const r=va/vb;
if(ratio===null)ratio=r;else if(!kkClose(r,ratio,1e-6)){ok=false;break;}
good++;
}
if(ok&&good>=2)return true;
}
}
/* تعبير/قيمة: جرّب كل طرف من = وكل صورة نسبة مئوية */
const tolM=(kkDigits(core).match(/\.(\d+)/)||[])[1];
const tol=tolM?Math.pow(10,-tolM.length)*0.51:1e-6;
const candA=kkStripAssign(core),candB=kkStripAssign(stu);
for(const a of candA)for(const b of candB){
if(kkExprEq(a,b,tol))return true;
/* ١٥٪ = ١٥ = ٣/٢٠ */
if(/%|٪/.test(core)||/%|٪/.test(stu)){
if(kkExprEq(a.replace(/%/g,''),b.replace(/%/g,''),tol))return true;
if(kkExprEq('('+a.replace(/%/g,'')+')/100',b.replace(/%/g,''),tol))return true;
if(kkExprEq(a.replace(/%/g,''),'('+b.replace(/%/g,'')+')/100',tol))return true;
}
}
/* تسلسل قيم: زوج مرتب/حلول متعددة/مجموعة */
const na=kkNums(/أو/.test(core)?core:kkStripAssign(core)[0]),nb=kkNums(/أو/.test(stu)?stu:kkStripAssign(stu)[0]);
const isSet=/أو|\{|\}/.test(core)||/أو|\{|\}/.test(stu);
if(kkSeqEq(na,nb,isSet))return true;
if(kkSeqEq(na,nb,true)&&na.length>1&&!/\(/.test(core))return true;
/* قيمة وحيدة داخل إجابة بلا عمليات حسابية مضللة */
if(na.length===1&&nb.length>=1&&!/[+\-*^]/.test(kkPrep(stu).replace(/^-/,''))){
if(nb.some(v=>kkClose(v,na[0],tol)||kkClose(v,na[0]*100,1e-4)||kkClose(v*100,na[0],1e-4)))return true;
}
return false;
}