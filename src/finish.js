function meshSet24(id){
let all=[]
lineup[id].m.traverse(o=>{
if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&!o.material.map&&!o.material.isMeshBasicMaterial&&o.geometry.attributes.normal)all.push(o)})
return all}
function shade24(id){
let key='shade'+id
if([-1,-2,0,13].includes(lineup[id].bc)||id===24||window.rebake24||!photos23[key])return
let atlas=raw23(key),cursor=0
for(let o of meshSet24(id)){
let g=o===shell?o.geometry:o.geometry.clone(),n=g.attributes.position.count
if(cursor+n>atlas.length)throw Error('AO '+id)
let values=atlas.subarray(cursor,cursor+n);cursor+=n
g.setAttribute('occlusion24',new T.BufferAttribute(values,1,true))
o.geometry=g
let mat=o.material.clone()
mat.onBeforeCompile=function(sh){
sh.vertexShader='attribute float occlusion24;varying float shadow24;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshadow24=occlusion24;')
sh.fragmentShader='varying float shadow24;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=shadow24;\n#include <opaque_fragment>')}
mat.customProgramCacheKey=()=> 'vehicleAO24'
if(o.material===paint)mat.userData.basePaint=true
o.material=mat}
if(cursor!==atlas.length)throw Error('AO count '+id)}
lineup.forEach((_,id)=>shade24(id))
// Retain baked occlusion on the original body and move fixed suspension pieces off each hub.
for(let model of new Set([...lineup,...balkanCars,...cars])){
 const j=model.bc,r=({3:.322,15:.302,16:.289,17:.34,20:.316})[j]
 if(!r||!model.imported)continue
 for(let wheel of model.rotors){
  for(let mesh of [...wheel.children]){
   const geo=mesh.geometry.clone(),pos=geo.attributes.position.array,ix=geo.index.array,keep=[]
   for(let k=0;k<ix.length;k+=3){
    let a=ix[k]*3,b=ix[k+1]*3,c=ix[k+2]*3
    const avg=i=>(pos[a+i]+pos[b+i]+pos[c+i])/3
    if(Math.hypot(avg(1),avg(2))>r*1.045||abs(avg(0))>.163)keep.push(ix[k],ix[k+1],ix[k+2])
   }
   wheel.remove(mesh)
   if(keep.length){if(j===16)mesh.material=new T.MeshLambertMaterial({color:0x191a1b,side:T.DoubleSide});geo.setIndex(keep);mesh.geometry=geo;mesh.position.copy(wheel.position);model.m.add(mesh)}
  }
  const side=Math.sign(wheel.position.x)
  let well=new T.Mesh(new T.CircleGeometry(r*1.106,48),new T.MeshLambertMaterial({color:0x101114,side:T.DoubleSide}))
  well.rotation.y=side*pi/2;well.position.copy(wheel.position);well.position.x-=side*.025;well.position.y+=.039;model.m.add(well)
  classicWheel35(wheel,j,r)
 }
 model.radius=r
}
function copyFinish24(mat){
let copy=mat.clone()
copy.onBeforeCompile=mat.onBeforeCompile;copy.customProgramCacheKey=mat.customProgramCacheKey
return copy}
// Object-space paint grain and rain beading remain attached to the panel.
const wetPanel24={value:0}
for(let model of lineup)model.m.traverse(o=>{
let mat=o.material
if(!mat?.isMeshPhysicalMaterial||!o.geometry.attributes.occlusion24)return
let prev=mat.onBeforeCompile
mat.onBeforeCompile=function(sh){
prev.call(this,sh)
sh.uniforms.wetPanel24=wetPanel24
sh.vertexShader='varying vec3 local24;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal24=position;')
sh.fragmentShader='uniform float wetPanel24;varying vec3 local24;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>',`
#include <roughnessmap_fragment>
vec2 panelPoint=vec2(local24.x+.53*local24.y,local24.z+.67*local24.y);
float footprint24=length(fwidth(panelPoint));
float fade24=1.-smoothstep(.003,.011,footprint24);
vec2 cell24=panelPoint*48.;
vec2 random24=fract(sin(vec2(dot(floor(cell24),vec2(127.1,311.7)),dot(floor(cell24),vec2(269.5,183.3))))*43758.54);
vec2 beadDelta24=fract(cell24)-.23-.54*random24;
float bead24=(1.-smoothstep(.05,.19,length(beadDelta24)))*step(.56,random24.x)*fade24*wetPanel24;
roughnessFactor=clamp(roughnessFactor+.028*(random24.y-.5)*fade24-.037*wetPanel24-.062*bead24,.067,.95);
`).replace('#include <normal_fragment_maps>',`
#include <normal_fragment_maps>
normal=normalize(normal+vec3(beadDelta24*bead24*1.8,0.));
`)}
mat.customProgramCacheKey=()=> 'panel24'})
