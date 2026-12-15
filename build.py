from pathlib import Path
import base64,json
p=Path(__file__).resolve().parent
src=p/'src'
assets=p/'assets/photo'
def read(name):return (src/name).read_text()
items={f.stem:base64.b64encode(f.read_bytes()).decode() for f in assets.iterdir() if f.suffix in ['.bin','.jpg','.hdr']}
# A source checkout can also reconstruct the original map from the shipped game.
key='rocky_terrain_02_nor_gl'
if key not in items:
    import hashlib
    for part in src.glob('photoAssets*.js'):
        for line in part.read_text().splitlines():
            if line.startswith('photos23["'+key+'"]='):
                value=json.loads(line.split('=',1)[1].rstrip(';'))
                data=base64.b64decode(value,validate=True)
                digest=hashlib.sha1(b'blob '+str(len(data)).encode()+bytes(1)+data).hexdigest()
                if digest!='3aadbf51803b1cd9dfec7cadfc70d72df6ea3371':
                    raise ValueError('Unexpected terrain texture')
                (assets/(key+'.jpg')).write_bytes(data)
                items[key]=value
                break
items['nodes']=json.loads((assets/'nodes.json').read_text())
order=['shade15', 'shade4', 'rocky_terrain_02_diff', 'shade8', 'asphalt_02_rough', 'shade1', 'rocky_terrain_02_rough', 'aerial_grass_rock_diff', 'shade0', 'aerial_grass_rock_nor_gl', 'shade6', 'shade14', 'shade12', 'kloofendal_48d_partly_cloudy_puresky', 'shade5', 'shade13', 'asphalt_02_diff', 'aerial_grass_rock_rough', 'shade9', 'rocky_terrain_02_nor_gl', 'shade3', 'shade17', 'shade16', 'asphalt_02_nor_gl', 'shade7', 'shade2', 'mesh', 'shade10', 'empty_warehouse_01', 'nodes']
items={k:items[k] for k in order+['shade'+str(i) for i in range(18,26) if 'shade'+str(i) in items]}
bundle='const photos23='+json.dumps(items)+';'
imports=[]
for id,key in [(2,'c9f4'),(3,'8ba81'),(4,'6d67'),(7,'41ac')]+[(8, 'u3_'), (9, 'u14_'), (10, 'u7_'), (11, '85614'), (12, 'u16_'), (13, 'local38p'), (0,'local38f'), (-1,'local38y'), (-2,'local38s'), (14, 'u13_'), (15, 'u12_'), (16, 'ebfc'), (17, '479ad'), (18, 'u4_'), (19, 'u5_'), (20, 'u8_'), (21, 'u0_'), (22, 'u1_'), (23, 'u2_'), (24, 'u17_'), (25, 'u9_'), (26, 'u18_')]:
    filename='imported'+str(id)
    data=(p/'assets/imports'/(key+'.json')).read_text()
    (src/(filename+'.js')).write_text(('const importedData={};' if not imports else '')+'importedData['+str(id)+']='+data+';')
    imports.append(filename)
def build(offline):
    header=read('index.html').replace('<!--UI-->',read('ui.html'))
    libs=['three.min','design','classics',*imports,'imports','core','profile','menu','competition','driving','world','pursuit','sound','camera','effects','optics','photoAssets','photo','finish','atelier','dynamics','traffic42','climate42','tour43','brands45','start']
    intro=read('loading.html')
    if offline:
        intro=intro.replace('assets/revstray.webp','data:image/webp;base64,'+base64.b64encode((p/'assets/revstray.webp').read_bytes()).decode())
    else:
        libs[libs.index('photoAssets'):libs.index('photoAssets')+1]=parts
    stages={'three.min':(4,'POKRETANJE'),'core':(16,'VOZILA'),'profile':(38,'PROFIL VOZAČA'),'world':(46,'STAZE'),'photoAssets':(55,'TEKSTURE'),'photoAssets1':(64,'TEKSTURE'),'photoAssets2':(72,'GEOMETRIJA'),'photoAssets3':(81,'OSVETLJENJE'),'photo':(90,'MATERIJALI'),'start':(96,'GARAŽA')}
    result=[header,intro]
    for name in libs:
        n,label=stages.get(name,('',''))
        tag=f'<script type="application/apex" data-step="{n}" data-label="{label}"'
        if offline:
            result.append(tag+'>\n'+(bundle if name=='photoAssets' else read(name+'.js').replace('assets/cockpit.webp','data:image/webp;base64,'+base64.b64encode((p/'assets/cockpit.webp').read_bytes()).decode()) if name=='camera' else read(name+'.js'))+'\n</script>')
        else:
            result.append(tag+' data-url="src/'+name+'.js"></script>')
    result.append('<script>'+read('loader.js')+'</script>')
    return '\n'.join(result)
# Keep the browser data in independently loadable local scripts.
parts=[]
chunk='const photos23={};\n'
for key,value in items.items():
    line='photos23['+json.dumps(key)+']='+json.dumps(value)+';\n'
    if len(chunk)+len(line)>9000000:
        parts.append('photoAssets' if not parts else 'photoAssets'+str(len(parts)))
        (src/(parts[-1]+'.js')).write_text(chunk)
        chunk=''
    chunk+=line
parts.append('photoAssets'+str(len(parts)))
(src/(parts[-1]+'.js')).write_text(chunk)
for filename in ['index.html','Balkan_Classics.html']:
    (p/filename).write_text(build(False))
(p/'REVSTRAY_Unbounded.html').write_text(build(True))
