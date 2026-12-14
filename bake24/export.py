from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 q=b.new_page(viewport={'width':900,'height':550});q.on('pageerror',lambda e:print(e))
 q.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None)
 q.add_init_script('const rafBC=window.requestAnimationFrame; window.requestAnimationFrame=f=>f.name==="frame"?0:rafBC(f)')
 q.goto('file://'+os.path.abspath('index.html'));q.wait_for_selector('#apx',state='detached',timeout=100000);q.evaluate('window.requestAnimationFrame=()=>0')
 import base64,struct,json
 for i,name in enumerate(q.evaluate('lineup.slice(0,26).map(o=>o.name)')):
  if i not in range(18,26): continue
  data=base64.b64decode(q.evaluate(open('bake24/export.js').read(),i))
  assert len(data)==struct.unpack_from('<I',data,8)[0]
  js=json.loads(data[20:20+struct.unpack_from('<I',data,12)[0]])
  print(name,len(data))
  open('assets/Balkan_Classics/'+['Zastava_750','Zastava_Florida','TAS_Golf_II','Mercedes_W123','BMW_E30','Audi_80_B3','Renault_4','Lada_Niva'][i-18]+'.glb','wb').write(data)
