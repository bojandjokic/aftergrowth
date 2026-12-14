function importedCar(j){
const source=importedData[j],spec=j===-1?[source.name,3.49,1.55,2.18,.27,.85,1.39,0xc62822]:j===-2?[source.name,3.84,1.59]:bcSpec[j],m=new T.Group(),rotors=[],textures={},raw=Uint8Array.from(atob(source.raw),ch=>ch.charCodeAt(0)).buffer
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
if(j===-1){
 let badge=new T.Mesh(quad,graphic(384,72,g=>{
  g.fillStyle='#131619';g.fillRect(0,0,384,72);g.fillStyle='#e2e4e7';g.font='italic bold 63px Arial';g.fillText('YUGO 55',21,60)
 }))
 badge.position.set(.402,.8,1.678);badge.scale.set(.235,.044,1);m.add(badge)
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

function classicWheel35(root,j,r){
 const depth={3:.096,15:.088,16:.092,17:.109,20:.098}[j],rim=j===17?.73:j===16?.64:.608
 const side=Math.sign(root.position.x)
 root.position.y=r
 const rubber=new T.MeshStandardMaterial({color:0x222327,roughness:.84}),alloy=new T.MeshStandardMaterial({color:0xbcc2c5,metalness:.76,roughness:.24,envMap:env.texture})
 function turn(profile,mat){
  let g=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x*r,y*depth)),56)
  g.rotateZ(-pi/2);let m=new T.Mesh(g,mat);m.castShadow=true;root.add(m);return m
 }
 let edge=[[rim,-.87],[.77,-1],[.86,-.985],[.955,-.9],[.99,-.78]]
 for(let y of [-.52,-.17,.17,.52])edge.push([1,y-.038],[.977,y-.026],[.977,y+.026],[1,y+.038])
 turn([...edge,[.99,.78],[.955,.9],[.86,.985],[.77,1],[rim,.87],[rim,-.87]],rubber)
 turn([[0,-.74],[rim,-.74],[rim+.012,-.91],[rim+.03,-.9],[rim+.03,.9],[rim+.012,.91],[rim,.74],[0,.74]],alloy)
 for(let a of [.71,.86])turn([[a-.009,.976],[a,1.012],[a+.009,.977]],rubber).rotation.y=side<0?pi:0
 let count=j===17?10:j===16?6:14
 function studs(n,rad,w,h,x,color){
  let g=new T.SphereGeometry(1,10,6),m=new T.MeshStandardMaterial({color,metalness:.45,roughness:.32,envMap:env.texture})
  for(let i=0;i<n;i++){let a=i*TAU/n,p=new T.Mesh(g,m);p.position.set(x*depth*side,rad*r*cos(a),rad*r*sin(a));p.scale.set(.012,w*r,h*r);p.rotation.x=a;root.add(p)}
 }
 studs(count,rim*.755,j===17?.129:.073,j===16?.138:.064,.74,0x14181c)
 studs(1,0,j===20?.36:.24,j===20?.36:.24,.805,j===3?0x323b40:0xb9bec1)
 studs(j===16||j===15?4:5,.18,.034,.034,.932,0x555960)
 consolidate(root)
}
