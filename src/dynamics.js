// Approximate game tuning, not homologation data. Positive steer turns right.
const motion40={springs:[0,0,0,0],vel:[0,0,0,0],kick:[0,0,0,0],grip:1,yaw:0,load:0,slip:0,meters:0,clutch:0,flat:-1,lamp:[1,1],hubs:[],clock:0}
function spec40(id){
 let m=lineup[id],name=m.original43||m.name,bike=m.bike,heavy=m.len>6
 let drive=bike||/BMW|Mercedes|Fića|Volga|Moskvi|125|Ferrari|Porsche|Supra|Savanna|Vesper/.test(name)?'RWD':/Skyline|Niva|Delta|Cosworth|Lamborghini|Audi/.test(name)?'AWD':'FWD'
 let mass=({6:810,7:860,17:1485,18:640,31:960})[id]||(bike?212:heavy?6800:clamp(1040+((m.len||4)-4)*510,750,2200))
 return {drive,mass,bike,heavy}
}
function reset40(){
 const m=motion40

 m.flat=-1;m.lamp.fill(1);m.vel.fill(0);m.kick.fill(0);m.springs.fill(0)
 m.yaw=m.slip=m.load=m.clutch=0;m.grip=1
 for(let a of m.hubs){a.node.scale.copy(a.scale);a.node.position.copy(a.pos)}
 for(let a of pool44)a.life=0;sparks44.count=0
}
function bind40(){
 reset40()
 let m=motion40,model=lineup[driveId]
 m.spec=spec40(driveId);m.meters=0
 m.hubs=(model.rotors||wheels.map(w=>w.parent)).map(a=>{
  let node=player20.children[model.m.children.indexOf(a)],pos=a.position.clone()
  return {node,pos,scale:node.scale.clone(),i:(pos.z<0?0:2)+(pos.x>0?1:0)}
 })
}
function power40(dt,gas,boost,throttle,brake){
 let m=motion40,{mass,drive,bike,heavy}=m.spec
 let edge=quick===true?3.45:quick===2?6.65:8.1
 let rough=abs(lane)>edge&&abs(fork37(s)-112)>29
 let road=weatherEvent==='ICE'?.43:weatherMix.snow>.45?.64:weatherEvent==='FLOOD'&&!quick?.61:rough?(zone(s)===2?.55:.72):1
 m.grip=clamp(road*grip43()*(1-.21*film42-.16*snow42.value-.07*mud42.value-.44*skid)*(1-.0024*Math.max(...wear))*(m.flat<0?1:.65)+upgrades()[4]*.025,.24,1.06)
 m.clutch=max(0,m.clutch-dt)
 let open=profile.manual&&(keys.z||m.clutch>0)
 if(open){throttle=0;rpm=gas?min(8500,rpm+2850):1100}
 let bias=drive==='AWD'?1.25:drive==='FWD'?1-m.load*.21:1+m.load*.14
 let traction=(14+min(v,38)*.42)*bias*m.grip
 let demand=throttle*clamp((1260/mass)**.14,.83,1.13)
 m.slip=clamp((demand-traction)/18,0,1)
 let force=min(demand,traction)+(boost&&!open?5:0)
 let braking=brake*m.grip*clamp((1240/mass)**.17,.71,1.1)
 if(keys[' ']||keys.padSlide)braking+=min(8,v)*m.grip
 if(m.flat>=0)braking+=v*.057
 if(rough)braking+=v*.073
 if(mass>4000)force*=.9
 return force-braking
}
function suspension40(dt,accel){
 let m=motion40,stiff=upgrades()[2],mass=m.spec.mass
 m.load+=(clamp(accel/24,-1,1)-m.load)*(1-Math.exp(-dt*7))
 let lateral=clamp(-m.yaw*v/27,-1,1)
 let freq=clamp(15*(1200/mass)**.13+stiff,10,21)
 for(let i=0;i<4;i++){
  let goal=(i<2?1:-1)*m.load*.046+(i%2?-1:1)*lateral*.048
  goal+=sin((m.meters+(i<2?2.5:0))*2.3+i%2)*.006*min(1,v/14)
  m.vel[i]+=dt*((goal-m.springs[i])*freq*freq-1.4*freq*m.vel[i])
  m.springs[i]=clamp(m.springs[i]+m.vel[i]*dt,-.13,.13)
  m.kick[i]*=Math.exp(-dt*16)
 }
 if(!m.spec.bike){
  let [a,b,c,d]=m.springs
  dive=(a+b-c-d)*.24
  lean=(a+c-b-d)*.36
 }
}
function turn40(dt,L,loss){
 let m=motion40,{drive,mass,bike}=m.spec
 let input=steer*Math.atan(L*min(.185,1.52/max(1,v)))
 if(m.flat>=0)input+=(m.flat%2?1:-1)*.012*min(1,v/8)
 steering35=input
 const push=drive==='FWD'?m.slip*.25:drive==='AWD'?.015:0
 let want=-v*Math.tan(input)/L*(1-push)*(1-.18*loss)
 let limit=clamp(35/max(1,v),.78,1.65)*m.grip
 let damping=clamp(17*(1150/mass)**.3,8,22)
 m.yaw+=(clamp(want,-limit,limit)-m.yaw)*(1-Math.exp(-damping*dt))
 if(!v||abs(steer)<.001&&m.flat<0)m.yaw=0
 const drift=keys[' ']||keys.padSlide
 let slip=clamp((abs(want)*v-10)/30,0,1)
 let angle=bike?0:-Math.sign(m.yaw)*slip*((drive==='RWD'?.115+m.slip*.08:drive==='FWD'?.055:.073)+(1-m.grip)*.18+(drift?.15:0))
 tailSlip35+=(angle-tailSlip35)*(1-Math.exp(-dt*(abs(angle)>abs(tailSlip35)?4:8)))
 return -dt*(m.yaw+wind42*.012*clamp(v/19,0,1))
}
function wheels40(){
 const m=motion40
 if(!m.spec||m.spec.bike||replaying)return
 for(let {node,pos,i,scale} of m.hubs){
  let flat=m.flat===i
  node.position.y=pos.y+pos.x*lean+pos.z*dive+m.kick[i]-(flat?.067:0)
  node.scale.y=scale.y*(flat?.81:1);node.scale.z=scale.z*(flat?.81:1)
  if(driveId)node.rotation.x=-m.meters/(lineup[driveId].radius||.345)
 }
}
// Short bursts share one draw call. The player mesh stays untouched.
const sparks44=new T.InstancedMesh(cube,new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),96)
sparks44.frustumCulled=false;sparks44.count=0;S.add(sparks44)
const pool44=Array.from({length:96},()=>({p:new V(),v:new V(),life:0})),axis44=new V(0,0,1),stamp44=new T.Object3D(),color44=new T.Color()
let cursor44=0,last44=0
function effects40(){
 let now=performance.now(),dt=paused||photo?0:clamp((now-last44)*.001,0,.065)
 last44=now
 let count=0
 for(let a of pool44){
  if(a.life<=0)continue
  a.life-=dt
  if(a.life<=0||replaying)continue
  a.p.addScaledVector(a.v,dt);a.v.y-=17*dt
  if(a.p.y<a.ground){a.p.y=a.ground;a.v.y=abs(a.v.y)*.36;a.v.multiplyScalar(.73)}
  let f=a.life/a.total
  stamp44.position.copy(a.p)
  stamp44.quaternion.setFromUnitVectors(axis44,stamp44.scale.copy(a.v).normalize())
  stamp44.scale.set(.026*f+.006,.026*f+.006,clamp(a.v.length()*.022,.06,.38)*(.4+.6*f))
  stamp44.updateMatrix()
  sparks44.setMatrixAt(count,stamp44.matrix)
  sparks44.setColorAt(count++,color44.setRGB(1.8*f,1.05*f*f,.35*f**4))
 }
 sparks44.count=count
 if(count){sparks44.instanceMatrix.needsUpdate=true;sparks44.instanceColor.needsUpdate=true}
}
function impact44(hit,loss){
 if(!player20||loss<=0||replaying)return
 let m=motion40,model=lineup[driveId],l=(model.len||4.5)/2,w=(model.w||2)/2
 const wall=hit[0]==='BARRIER',sideHit=wall||abs(hit[4]??10)<l*.8
 let side=sideHit?Math.sign(wall?lane:hit[1]-lane)||1:clamp((hit[1]-lane)/w,-.94,.94)
 let end=hit[3]??-1
 if(end<0&&loss>=12){m.lamp[side>0?1:0]=0;if(loss>=40)m.lamp.fill(0)}
 if(wall&&damage>=47)m.flat=side>0?1:0
 const yaw=driveYaw??heading(s),up=new V(0,1,0),origin=path(s,lane)
 let center=new V(side*w*1.02,.48,sideHit?-(hit[4]??.28*l):end*l).applyAxisAngle(up,yaw).add(origin)
 for(let i=0;i<min(46,14+loss);i++){
  let a=pool44[cursor44++%pool44.length]
  a.p.copy(center);a.ground=origin.y+.045
  a.life=a.total=.18+Math.random()*.34
  a.v.set((sideHit?side*.75:0)+(Math.random()-.5)*(sideHit?2:13),.65+Math.random()*4.5,(sideHit?5:1)+Math.random()*10-min(44,v)*.23).applyAxisAngle(up,yaw)
 }
}
// Distant traffic keeps the original transforms, dimensions and collision bodies.
const far40=new Map()
function distant40(p,index){
 let far=far40.get(p)
 if(!far){
  far=new T.Group();far40.set(p,far);S.add(far)
  let w=p.w||1.8,l=p.len||4.3,h=p.bike?1.4:l>6?2.8:1.42
  let paint40=[0x4c5362,0x91362f,0xb5bbc0,0x345361,0x7a828b][index%5]
  let body=p.m.getObjectByName('body')
  if(body?.material.color)paint40=body.material.color.getHex()
  const b=(x,y,z,W,H,L,c)=>{let o=part(far,x,y,z,W,H,L,c);o.geometry=cube.clone()}
  b(0,h*.43,0,w,h*.52,l,paint40)
  b(0,h*.8,.06*l,w*.88,h*.34,l*.57,0x1b2a38)
  b(0,h*.98,.06*l,w*.84,h*.07,l*.56,paint40)
  for(let side of [-1,1]){
   b(side*w*.33,h*.51,l*.505,w*.19,.115,.055,0xe22210)
   b(side*w*.33,h*.49,-l*.505,w*.21,.125,.055,0xfff0c0)
   for(let a of [-1,1])b(side*w*.41,.25,a*l*.3,w*.2,.48,.51,0x15161c)
  }
  consolidate(far)
 }
 far.visible=p.m.visible&&abs(p.q-s)>[62,98,158,245][profile.quality]&&!photo
 if(far.visible){far.position.copy(p.m.position);far.quaternion.copy(p.m.quaternion);p.m.visible=false}
}
let lastAdapt40=0,probeTick40=0
function lighting40(day){
 let interior=sheltered(s),dt=clamp(clock-lastAdapt40,0,.1);lastAdapt40=clock
 let desired=1.15+.095*wet+.09*(1-day)+(interior?.46:0)
 R.toneMappingExposure+=(desired-R.toneMappingExposure)*(1-Math.exp(-dt*(interior?2.4:4.6)))
 let dusk=1-abs(day*2-1)
 sun.color.setHex(0xffecd2).lerp(new T.Color(0xffab73),dusk*.86).lerp(new T.Color(0xb9d1ed),max(wet,1-day))
 sun.intensity*=1-.24*dusk
 S.children[0].intensity*=1-.12*dusk
 for(let i=0;i<2;i++){
  let l=i?beamRight40:beam,side=i?1:-1
  l.intensity=motion40.lamp[i]*((interior?1:1-day)*257+wet*19)
  let d=driveYaw??heading(s,quick),x=side*(lineup[driveId].w||1.8)*.32
  l.position.set(car.position.x+cos(d)*x-sin(d)*2.3,car.position.y+.68,car.position.z-sin(d)*x-cos(d)*2.3)
  l.target.position.set(car.position.x+cos(d)*x*2-sin(d)*23,path(s+23,lane,quick).y+.06,car.position.z-sin(d)*x*2-cos(d)*23)
 }
}
const beamRight40=beam.clone();beamRight40.target=new T.Object3D()
S.add(beamRight40,beamRight40.target)
for(let l of [beam,beamRight40]){l.angle=.405;l.penumbra=.76;l.distance=65;l.color.setHex(0xffefd5)}
