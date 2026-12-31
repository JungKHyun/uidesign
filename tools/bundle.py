# 저장소 맨 위 폴더에서 실행하면 파일 하나짜리 design-board.html을 만든다
import json,re
t=open('index.html',encoding='utf-8').read()
js=open('looks.js',encoding='utf-8').read()
fuse=open('vendor/fuse.js',encoding='utf-8').read()
def one(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a); t=t.replace(a,b)
data=',\n'.join(f'"{n}":'+open(f'{n}.json',encoding='utf-8').read().strip() for n in['styles','colors','type','charts','rules'])
one('<script src="vendor/fuse.js"></script>','<script>\n'+fuse+'\n</script>')
one('<script src="looks.js"></script>','<script>\n'+js+'\n</script>\n<script type="application/json" id="data">\n{'+data.replace('</','<\\/')+'}\n</script>')
one("const r = await fetch(FILE[t] + '.json'); if (!r.ok) throw r.status; D[t] = await r.json();","D[t] = ALL[FILE[t]];")
one("const D = {};","const D = {}, ALL = JSON.parse($('data').textContent);")
open('design-board.html','w',encoding='utf-8').write(t)
