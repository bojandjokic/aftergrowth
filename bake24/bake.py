from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
import numpy as np,struct,time,os
for i in range(26):
 path='bake24/%s.mesh'%i
 while not os.path.isfile(path):time.sleep(.5)
 buf=open(path,'rb').read();p=[];n=[];ix=[];off=0;num=0
 while off<len(buf):
  count,l=struct.unpack_from('<II',buf,off);off+=8
  for collection in (p,n):
   collection.append(np.frombuffer(buf,'<f4',3*count,off).reshape(-1,3));off+=12*count
  ix.append(np.frombuffer(buf,'<i4',l,off).reshape(-1,3)+num);off+=l*4;num+=count
 p=np.concatenate(p);n=np.concatenate(n);ix=np.concatenate(ix)
 assert np.isfinite(p).all() and np.isfinite(n).all()
 s=rtcore_scene.EmbreeScene();mesh=TriangleMesh(s,p,ix)
 n/=np.maximum(.0001,np.linalg.norm(n,axis=1)[:,None])
 a=p+n*.0035
 a=np.ascontiguousarray(a,dtype='f')
 total=np.zeros(num);weight=np.zeros(num)
 for j in range(48):
  y=(j+.5)/24-1;t=j*2.399963;r=(1-y*y)**.5
  d=np.array([r*np.cos(t),y,r*np.sin(t)],'f')
  w=(n*d).sum(1)
  choose=w>.025
  ray=np.tile(d,(choose.sum(),1))
  distance=s.run(a[choose],ray,query='DISTANCE')
  total[choose]+=w[choose]*np.exp(-distance/(.225 if i in range(1,6) else .51))
  weight[choose]+=w[choose]
 occlusion=total/np.maximum(weight,.001)
 dark=1-.74*occlusion
 dark*=.88+.12*np.clip(p[:,1]/.46,0,1)
 print(i,num,dark.mean(),flush=True)
 np.round(255*dark).astype('u1').tofile('assets/photo/shade%d.bin'%i)
