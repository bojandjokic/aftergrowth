from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 q=b.new_page(viewport={'width':900,'height':550});q.on('pageerror',lambda e:print(e.stack))
 q.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None)
 q.add_init_script('const rafBC=window.requestAnimationFrame; window.requestAnimationFrame=f=>f.name==="frame"?0:rafBC(f);window.rebake24=true')
 q.goto('file://'+os.path.abspath('index.html'));q.wait_for_selector('#apx',state='detached',timeout=100000);q.evaluate('window.requestAnimationFrame=()=>0')
 import base64
 for i in range(26):
  content=base64.b64decode(q.evaluate(open('bake24/dump.js').read(),i))
  open('bake24/'+str(i)+'.mesh','wb').write(content)
  print(i,len(content),flush=True)
