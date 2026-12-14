(id)=>{
let source=copy20(id),doc={asset:{version:'2.0',generator:'Apex Balkan Classics'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:lineup[id].name.split(' · ')[0],mesh:0}],meshes:[{primitives:[]}],materials:[],accessors:[],bufferViews:[],buffers:[{}]},all=[],total=0
function add(a){let x=new Uint8Array(a.buffer||a);all.push(x);total+=x.byteLength}
function accessor(data,type,scalar){
let a=scalar?new Uint32Array(data):new Float32Array(data)
let i=doc.bufferViews.push({buffer:0,byteOffset:total,byteLength:a.byteLength})-1;add(a)
let info={bufferView:i,componentType:scalar?5125:5126,count:a.length/(scalar?1:3),type:scalar?'SCALAR':'VEC3'}
if(type==='POSITION'){info.min=[1e8,1e8,1e8];info.max=info.min.map(x=>-x);for(let j=0;j<a.length;j++){info.min[j%3]=Math.min(info.min[j%3],a[j]);info.max[j%3]=Math.max(info.max[j%3],a[j])}}
return doc.accessors.push(info)-1}
source.updateMatrixWorld(true)
let groups=new Map()
source.traverseVisible(o=>{
if(!o.isMesh||o.material.map||o.material.transparent&&!o.material.isMeshPhysicalMaterial)return
let cat=o.material.transparent?'glass':o.material.isMeshPhysicalMaterial?'lacquer':o.material.isMeshBasicMaterial?'lamp':o.material.metalness>.3?'alloy':'body'
if(!groups.has(cat))groups.set(cat,{p:[],n:[],c:[],idx:[]})
let {p,n,c,idx}=groups.get(cat)
for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
let tr=o.matrixWorld.clone(),col=o.material.color.clone(),mat=new T.Matrix4()
if(o.isInstancedMesh){o.getMatrixAt(j,mat);tr.multiply(mat);if(o.instanceColor)o.getColorAt(j,col)}
let start=p.length/3,geo=o.geometry,attrs=geo.attributes,nt=new T.Matrix3().getNormalMatrix(tr)
for(let k=0;k<attrs.position.count;k++){
let v=new V().fromBufferAttribute(attrs.position,k).applyMatrix4(tr),w=new V().fromBufferAttribute(attrs.normal,k).applyNormalMatrix(nt),cc=col.clone()
p.push(v.x,v.y,v.z);n.push(w.x,w.y,w.z)
if(attrs.color)cc.multiply(new T.Color().fromBufferAttribute(attrs.color,k))
if(attrs.occlusion24)cc.multiplyScalar(attrs.occlusion24.getX(k))
c.push(cc.r,cc.g,cc.b)}
for(let k=0;k<(geo.index?.count||attrs.position.count);k++)idx.push(start+(geo.index?geo.index.getX(k):k))}})
for(let [cat,{p,n,c,idx}] of groups){
let material=doc.materials.push({name:cat,doubleSided:true,pbrMetallicRoughness:{metallicFactor:cat==='alloy'?.62:.14,roughnessFactor:cat==='body'?.46:.25}})-1
let m=doc.materials[material]
if(cat==='glass'){m.alphaMode='BLEND';m.pbrMetallicRoughness.baseColorFactor=[1,1,1,.62];m.pbrMetallicRoughness.roughnessFactor=.105}
if(cat==='lacquer'){doc.extensionsUsed=['KHR_materials_clearcoat'];m.extensions={KHR_materials_clearcoat:{clearcoatFactor:1,clearcoatRoughnessFactor:.093}};m.pbrMetallicRoughness.metallicFactor=.46}
doc.meshes[0].primitives.push({material,attributes:{POSITION:accessor(p,'POSITION'),NORMAL:accessor(n),COLOR_0:accessor(c)},indices:accessor(idx,null,true)})}
doc.buffers[0].byteLength=total
let json=JSON.stringify(doc);while(json.length%4)json+=' '
let bytes=new TextEncoder().encode(json),buf=new Uint8Array(28+bytes.length+total)
buf.set(new Uint8Array(new Uint32Array([0x46546c67,2,buf.length,bytes.length,0x4e4f534a]).buffer))
buf.set(bytes,20);buf.set(new Uint8Array(new Uint32Array([total,0x004e4942]).buffer),20+bytes.length)
let offset=28+bytes.length;for(let a of all){buf.set(a,offset);offset+=a.length}
let str='';for(let j=0;j<buf.length;j+=16384)str+=String.fromCharCode(...buf.subarray(j,j+16384))
return btoa(str)}
