# Optional regeneration of the compact geometry from the original Draco GLB
import json,struct,DracoPy,numpy as np
from pathlib import Path
p=Path(__file__).resolve().parent/'assets/photo'
s=(p/'auto.glb').read_bytes();l=struct.unpack_from('<I',s,12)[0];a=json.loads(s[20:20+l])
buf=bytearray()
for node in a['nodes']:
 if 'mesh' not in node:continue
 pr=a['meshes'][node['mesh']]['primitives'][0]
 v=a['bufferViews'][pr['extensions']['KHR_draco_mesh_compression']['bufferView']];o=28+l+v.get('byteOffset',0)
 d=DracoPy.decode(s[o:o+v['byteLength']])
 pts=d.points;lo=pts.min(0);scale=(pts.max(0)-lo)/65535
 node['data']=[len(buf),len(pts),d.faces.size,lo.tolist(),scale.tolist()]
 buf+=np.rint((pts-lo)/np.maximum(scale,1e-12)).astype('<u2').tobytes()
 buf+=np.rint(d.normals.clip(-1,1)*127).astype('i1').tobytes()
 if len(buf)%2:buf+=bytes(1)
 buf+=d.faces.astype('<u2').tobytes()
(p/'nodes.json').write_text(json.dumps(a['nodes']))
(p/'mesh.bin').write_bytes(buf)
print(len(buf))
