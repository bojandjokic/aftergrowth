const snow42={value:0},mud42={value:0}
let film42=0,wind42=0,valley42=0,trackIndex42=0,lastTrack42=-2
const marks42=new T.InstancedMesh(quad,new T.MeshBasicMaterial({transparent:true,opacity:.68,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,map:texture(32,128,g=>{
 g.fillStyle='#eeeeee';g.fillRect(3,0,26,128);g.fillStyle='#898989'
 for(let j=0;j<128;j+=9){g.fillRect(2,j,11,4);g.fillRect(18,j+3,12,4)}
})}),480)
marks42.frustumCulled=false;marks42.count=0;S.add(marks42)
const stamp42=new T.Object3D(),mist42=texture(64,64,g=>{
 let a=g.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#dae8ef99');a.addColorStop(1,'#a5b8c600');g.fillStyle=a;g.fillRect(0,0,64,64)
})
const spray42=new T.InstancedMesh(quad,new T.MeshBasicMaterial({map:mist42,transparent:true,depthWrite:false,side:T.DoubleSide}),144)
spray42.count=0;spray42.frustumCulled=false;S.add(spray42)
function resetClimate42(){
 film42=wet;wind42=snow42.value=mud42.value=valley42=honk42=incident42=0
 marks42.count=trackIndex42=spray42.count=0;lastTrack42=-2
 for(let b of chase32.cross)b.node42=null
}
function climate42(dt){
 let u=mod(s,1200),z=zone(s),stage=stage20(s),snow=stage===6
 let cycle=mod(clock,104),front=clamp(min((cycle-26)/21,(93-cycle)/20),0,1)
 let shower=clamp(1-abs(u-(305+mod(Math.floor(s/1200)*167,550)))/185,0,1)
 let target=weather<0?max(front*front*(3-2*front),shower*(z===2?.32:.97)):weather
 if(snow)target=0
 wet+=clamp(target-wet,-dt*.35,dt*.29)
 let rain=sheltered(s)?0:wet
 film42+=clamp(rain-film42,-dt*(.028+.021*(z===2)),dt*.26)
 snow42.value=clamp(snow42.value+dt*(snow&&!sheltered(s)?.064:-.16),0,.94)
 let hollow=(base(s-60).y+base(s+60).y)*.5-base(s).y
 let fog=clamp((hollow-.6)/4,0,1)*(z===4||z===3?.94:.52)
 valley42+=clamp(fog-valley42,-dt*.073,dt*.4)
 let bridge=incident(s)==='BRIDGE'?clamp((58-abs(u-320))/20,0,1):0
 wind42=bridge*(1.4+.57*sin(clock*2.7))*(sin(Math.floor(s/1200)*13)>.1?1:-1)
 mud42.value=film42*(z===1||z===4?1:.23)
 if(snow42.value<.05&&mud42.value<.16)marks42.count=trackIndex42=0
 if(abs(s-lastTrack42)>1.08){
  lastTrack42=s;track42(s,lane,quick,lineup[driveId].w||2)
 }
 for(let p of cars)if(p.q>s-35&&p.q<s+86&&abs(p.q-p.trail42)>1.08){
  p.trail42=p.q;track42(p.q,p.base42,p.route42,p.w)
 }
 marks42.visible=!replaying&&(snow42.value>.05||mud42.value>.16)
}
function track42(q,d,route,w){
 if(sheltered(q)||!Number.isFinite(d)||snow42.value<.05&&mud42.value<.16)return
 for(let a of [-1,1]){
  place(stamp42,q-1,d+a*w*.35,route);stamp42.rotateX(-pi/2)
  stamp42.position.y+=route===2?.062:route?.045:.014
  stamp42.scale.set(.33,1.83,1);stamp42.updateMatrix()
  marks42.setMatrixAt(trackIndex42,stamp42.matrix)
  marks42.setColorAt(trackIndex42,new T.Color(snow42.value>.05?0x505969:0x422d1d))
  trackIndex42=(trackIndex42+1)%480;marks42.count=min(480,marks42.count+1)
 }
 marks42.instanceColor.needsUpdate=marks42.instanceMatrix.needsUpdate=true
}
function mistCars42(){
 let count=0
 if(film42>.1&&!replaying)for(let [i,p] of cars.entries()){
  if(abs(p.q-s)>74||abs(p.velocity)<5||sheltered(p.q))continue
  for(let k=0;k<8;k++){
   let f=mod(clock*1.9+k*.381+i*.15,1),side=k%2?1:-1
   stamp42.position.set(side*(p.w*.34+f*.6),.18+f*.58,p.len*.48+f*min(5,abs(p.velocity)*.23)).applyQuaternion(p.m.quaternion).add(p.m.position)
   stamp42.quaternion.copy(C.quaternion);stamp42.scale.setScalar((.72+f*1.64)*(1-f*f));stamp42.updateMatrix()
   spray42.setMatrixAt(count++,stamp42.matrix)
  }
 }
 spray42.count=count;spray42.material.opacity=.34*film42;spray42.instanceMatrix.needsUpdate=true
}
