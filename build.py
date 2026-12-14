from pathlib import Path
import base64,json
p=Path(__file__).resolve().parent
src=p/'src'
assets=p/'assets/photo'
def read(name):return (src/name).read_text()
items={f.stem:base64.b64encode(f.read_bytes()).decode() for f in assets.iterdir() if f.suffix in ['.bin','.jpg','.hdr']}
items['nodes']=json.loads((assets/'nodes.json').read_text())
bundle='const photos23='+json.dumps(items)+';'
def build(offline):
    header=read('index.html').replace('<!--UI-->',read('ui.html'))
    libs=['three.min','design','classics','core','profile','menu','competition','driving','world','sound','camera','effects','optics','photoAssets','photo','finish','atelier','start']
    if offline:
        return header+''.join('<script>\n'+(bundle if name=='photoAssets' else read(name+'.js'))+'\n</script>' for name in libs)
    return header+''.join('<script src="src/'+name+'.js"></script>\n' for name in libs)
(src/'photoAssets.js').write_text(bundle)
(p/'index.html').write_text(build(False))
(p/'Aftergrowth_27.html').write_text(build(True))
