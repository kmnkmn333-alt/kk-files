#!/usr/bin/env python3
"""gate.py — بوابة النشر الإلزامية (PUBLISH-GATE.md). exit 1 = ممنوع النشر.
الاستخدام:
  python3 gate.py                 فحص ثابت سريع (ملفات + بصمات + لينكات + github.io)
  python3 gate.py --browser       + فحص المتصفح (أزرار/تراكب + عرض PDF)
  python3 gate.py --browser --sample N   فحص متصفح لعينة N ملف PDF
"""
import json,os,sys,re,hashlib,subprocess,random

ROOT=os.path.dirname(os.path.abspath(__file__))
BASE='https://khaled-math.surge.sh'
fails=[]
def fail(msg): fails.append(msg)

def load():
    with open(os.path.join(ROOT,'files.json'),encoding='utf-8') as f: return json.load(f)

def check_files(d):
    missing=0; sizebad=0; shabad=0
    for r in d['files']:
        p=os.path.join(ROOT,r['path'].lstrip('/'))
        if not os.path.exists(p): missing+=1; fail('MISSING '+r['path']); continue
        if os.path.getsize(p)!=r['size']: sizebad+=1; fail('SIZE '+r['path'])
    return missing,sizebad

def check_html():
    pages=0; gh=0; rawlinks=0
    d0=load(); known=set()
    for r in d0['files']: known.add(r['path'])
    for m in d0.get('moved',[]): known.add(m)
    for root,dirs,files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in ('.git','node_modules')]
        for f in files:
            if not f.endswith('.html'): continue
            pages+=1
            p=os.path.join(root,f)
            s=open(p,encoding='utf-8',errors='ignore').read()
            if 'kmnkmn333-alt.github.io' in s: gh+=1; fail('GITHUBIO '+os.path.relpath(p,ROOT))
            for m in re.finditer(r'(?:src|href)="(/[^"?#]+\.(?:pdf|webp|png|jpg|mp4))',s):
                u=m.group(1)
                if '${' in u or '+' in u: continue
                if u not in known: rawlinks+=1; fail('UNLISTED '+os.path.relpath(p,ROOT)+' -> '+u)
    return pages,gh,rawlinks

def check_pages_errors():
    # رسائل خطأ تقنية ظاهرة في أي صفحة (نص محفور)
    bad=0
    for root,dirs,files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in ('.git','node_modules')]
        for f in files:
            if not f.endswith('.html'): continue
            p=os.path.join(root,f)
            s=open(p,encoding='utf-8',errors='ignore').read()
            for kw in ('(TypeError)','(ReferenceError)','(SyntaxError)'):
                if kw in s: bad+=1; fail('RAWERR '+os.path.relpath(p,ROOT)+' '+kw)
    return bad

def browser_checks(sample=None):
    g=os.path.join(ROOT,'gate','gate.sh')
    out=subprocess.run(['bash',g,BASE+'/',BASE+'/grade5/',BASE+'/grade9/',BASE+'/grades/'],capture_output=True,text=True)
    tail=(out.stdout or '').strip().splitlines()[-1:] or ['no-output']
    if out.returncode!=0: fail('BUTTON-GATE '+tail[0])
    d=load(); pdfs=[r['path'] for r in d['files'] if r['type']=='pdf']
    if sample: pdfs=random.sample(pdfs,min(sample,len(pdfs)))
    pc=os.path.join(ROOT,'gate','pdfcheck.sh')
    args=['bash',pc,BASE+'/library/view.html']+[BASE+r['path'] for r in pdfs[:40]]
    out2=subprocess.run(args,capture_output=True,text=True)
    t2=(out2.stdout or '').strip().splitlines()[-1:] or ['no-output']
    if out2.returncode!=0: fail('PDF-GATE '+t2[0])
    return tail[0],t2[0]

def main():
    d=load()
    print('files.json:',len(d['files']),'ملف · pdf',sum(1 for r in d['files'] if r['type']=='pdf'))
    m,s=check_files(d); print('missing',m,'size-mismatch',s)
    pages,gh,raw=check_html(); print('pages',pages,'github.io',gh,'unlisted-file-links',raw)
    bad=check_pages_errors(); print('raw-error-strings',bad)
    if '--browser' in sys.argv:
        n=None
        if '--sample' in sys.argv: n=int(sys.argv[sys.argv.index('--sample')+1])
        b,p=browser_checks(n); print('button-gate:',b); print('pdf-gate:',p)
    print('RESULT', 'FAIL' if fails else 'PASS', '· failures',len(fails))
    for f in fails[:25]: print(' -',f)
    sys.exit(1 if fails else 0)
main()
