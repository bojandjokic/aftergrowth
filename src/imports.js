function importedCar(j){
const source=importedData[j],spec=bcSpec[j],m=new T.Group(),rotors=[],textures={},raw=Uint8Array.from(atob(source.raw),ch=>ch.charCodeAt(0)).buffer
for(let pos of source.axes){let pivot=new T.Group();pivot.position.fromArray(pos);rotors.push(pivot);m.add(pivot)}
for(let [id,data] of Object.entries(source.tex)){
 let t=new T.TextureLoader().load('data:image/jpeg;base64,'+data);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;textures[id]=t}
const palette={metal:0xdde1e3,steel:0x9c9da0,black:0x17191c,trim:0x333439,tire:0x202123,bronze:0xb48a53,red:0xb0100a,orange:0xf37812,white:0xe5e2d7,glass:0x263b47,lens:0xc8d8dc,paint:spec[7]}
for(let [part,style,tex,color,count,ni,po,no,uo,io] of source.parts){
 const geo=new T.BufferGeometry(),pos=Float32Array.from(new Int16Array(raw,po,count*3),v=>v/(source.unit||9000))
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.BufferAttribute(new Int8Array(raw,no,count*3),3,true))
 if(uo>=0)geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(raw,uo,count*2),2))
 geo.setIndex(new T.BufferAttribute(count>65535?new Uint32Array(raw,io,ni):new Uint16Array(raw,io,ni),1))
 const metal=['steel','metal','bronze'].includes(style),lit=['orange','red','white'].includes(style),glazed=['glass','lens'].includes(style)
 let mat=new T.MeshStandardMaterial({side:T.DoubleSide,envMap:env.texture,roughness:metal?.23:lit?.2:style==='tire'?.84:.53,metalness:metal?.81:.09})
 if(style==='paint'){mat=paint.clone();mat.side=T.DoubleSide;mat.clearcoat=.94;mat.clearcoatRoughness=.1;mat.roughness=.235;mat.metalness=.39}
 if(style==='other')mat.color.fromArray(color);else mat.color.set(palette[style])
 if(tex>=0)mat.map=textures[tex]
 if(glazed)Object.assign(mat,{transparent:true,opacity:style==='lens'?.24:.79,depthWrite:false,roughness:.08,metalness:.33})
 if(lit){mat.emissive.copy(mat.color);mat.emissiveIntensity=.16}
 const obj=new T.Mesh(geo,mat);obj.name=style==='paint'?'body':part&&metal?'rim_'+part:style
 ;(part?rotors[part-1]:m).add(obj)
}
let len=spec[1],w=spec[2],sh=shadow.clone();sh.scale.set(w*.443,len*.224,1);sh.position.y=.036;m.add(sh)
let reflection=new T.Mesh(quad,shine.clone());reflection.visible=false;m.add(reflection)
m.visible=false;S.add(m)
return {m,rotors,reflection,name:source.name,classic:true,detail:true,imported:true,bc:j,len,w,radius:source.axes[0][1],credit:source.author.split(' (')[0],source:source.source,license:source.license.split(" (")[0],paintable:source.parts.some(x=>x[1]==="paint"),rims:source.parts.some(x=>x[0]&&["metal","steel","bronze"].includes(x[1]))}
}
// Reuse the M3 mesh and preserve saved vehicle indices.
importedData[6]={...importedData[4],name:bcSpec[6][0]}
function patrolKit(model){
 const label=graphic(512,96,g=>{
  g.fillStyle='#112955';g.fillRect(0,0,512,96)
  g.fillStyle='white';g.font='bold italic 78px Arial';g.textAlign='center';g.fillText('POLICIJA',256,76)
 })
 for(let side of [-1,1]){
  let stripe=new T.Mesh(quad,label)
  stripe.position.set(side*.86,.72,0);stripe.rotation.y=side*pi/2;stripe.scale.set(1.78,.29,1);model.m.add(stripe)
  let lamp=new T.Mesh(cube,new T.MeshBasicMaterial({color:side<0?0x126aff:0xff142f}))
  lamp.name='beacon'+side;lamp.scale.set(.49,.108,.235);lamp.position.set(side*.25,1.435,.12);model.m.add(lamp)
 }
 return model
}
