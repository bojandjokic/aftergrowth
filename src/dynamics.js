// Approximate game tuning, not homologation data. Positive steer turns right.
const motion40={springs:[0,0,0,0],vel:[0,0,0,0],kick:[0,0,0,0],grip:1,yaw:0,load:0,slip:0,meters:0,clutch:0,flat:-1,crack:0,lamp:[1,1],hits:[],parts:[],hubs:[],clock:0}
function spec40(id){
 let m=lineup[id],name=m.name,bike=m.bike,heavy=m.len>6
 let drive=bike||/BMW|Mercedes|Fića|Volga|Moskvi|125|Ferrari|Porsche|Supra|Savanna|Vesper/.test(name)?'RWD':/Skyline|Niva|Delta|Cosworth|Lamborghini|Audi/.test(name)?'AWD':'FWD'
 let mass=({6:810,7:860,17:1485,18:640,31:960})[id]||(bike?212:heavy?6800:clamp(1040+((m.len||4)-4)*510,750,2200))
 return {drive,mass,bike,heavy}
}
function reset40(){
 const m=motion40
 for(let a of m.parts){a.mesh.geometry=a.original;a.geo.dispose()}
 m.parts=[];m.hits=[];m.flat=-1;m.crack=0;m.lamp.fill(1);m.vel.fill(0);m.kick.fill(0);m.springs.fill(0)
 m.yaw=m.slip=m.load=m.clutch=0;m.grip=1
 for(let a of m.hubs){a.node.scale.copy(a.scale);a.node.position.copy(a.pos)}
 for(let a of debris40){a.life=0;a.node.visible=false}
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
 m.grip=clamp(road*(1-.21*film42-.16*snow42.value-.07*mud42.value-.44*skid)*(1-.0024*Math.max(...wear))*(m.flat<0?1:.65)+upgrades()[4]*.025,.24,1.06)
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
const debris40=[]
function emit40(p,smoke=false){
 let a=debris40.find(o=>o.smoke===smoke&&o.life<=0)
 if(!a){
  if(debris40.length>=48)return
  let node=smoke?new T.Sprite(new T.SpriteMaterial({map:smokeMap40,transparent:true,depthWrite:false})):new T.Mesh(cube,new T.MeshBasicMaterial({color:0xffb53e}))
  a={node,smoke,vel:new V()};debris40.push(a);S.add(node)
 }
 let o=a.node;o.position.copy(p);o.visible=true
 a.life=smoke?1.45:.35+Math.random()*.39
 a.vel.set((Math.random()-.5)*5,smoke?1.6:1+Math.random()*3,(Math.random()-.5)*6)
 if(!smoke){
  let chip=Math.random()<.32;o.material.color.setHex(chip?0x323539:0xffb43e)
  o.scale.set(chip?.11:.026,.024,chip?.16:.085)
 }
}
const smokeMap40=texture(96,96,g=>{
 let r=g.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,'#575451dd');r.addColorStop(.6,'#8e8b8966');r.addColorStop(1,'#afabaa00');g.fillStyle=r;g.fillRect(0,0,96,96)
})
function effects40(){
 let m=motion40,dt=clamp(clock-m.clock,0,.1);m.clock=clock
 if(dt&&damage>=55&&!replaying&&Math.random()<dt*11)emit40(new V(.32,.82,-(lineup[driveId].len||4)*.32).applyMatrix4(player20.matrixWorld),true)
 for(let a of debris40){
  if(a.life<=0)continue
  let o=a.node;a.life-=dt;o.visible=a.life>0&&!replaying
  o.position.addScaledVector(a.vel,dt)
  if(a.smoke){o.scale.setScalar(.35+(1.45-a.life)*1.26);o.material.opacity=clamp(a.life*.65,0,.77)}
  else{a.vel.y-=dt*10;o.rotation.x+=dt*11;o.rotation.y+=dt*7}
 }
}
function dent40(hit,loss){
 if(!player20||loss<=0)return
 let m=motion40,model=lineup[driveId],l=(model.len||4.5)/2,w=(model.w||2)/2
 const wall=hit[0]==='BARRIER'||hit[0]==='RASKRSNICA'
 let side=wall?Math.sign(hit[1]||lane||1):clamp((hit[1]-lane)/w,-.84,.84)
 let end=hit[3]??-1
 let center=new V(side*w,.59,wall?-.34*l:end*l*.93)
 const strength=clamp(loss*.012,.03,.52)
 player20.updateMatrixWorld(true)
 if(!m.parts.length){
  const skip=new Set(m.hubs.map(a=>a.node))
  function prepare(o){
   if(skip.has(o)||o.isSprite)return
   if(o.isMesh&&o.geometry.attributes.position&&!o.material.isMeshBasicMaterial&&o.material!==shadow.material){
    let original=o.geometry,geo=original.clone()
    m.parts.push({mesh:o,original,geo});o.geometry=geo
   }
   o.children.forEach(prepare)
  }
  prepare(player20)
 }
 let inv=player20.matrixWorld.clone().invert(),p=new V()
 for(let {mesh,geo} of m.parts){
  let local=inv.clone().multiply(mesh.matrixWorld),back=local.clone().invert(),attr=geo.attributes.position,changed=false
  for(let i=0;i<attr.count;i++){
   p.fromBufferAttribute(attr,i).applyMatrix4(local)
   let r=((p.x-center.x)/(wall?.67:1.14))**2+((p.y-center.y)/.86)**2+((p.z-center.z)/(wall?1.5:.91))**2
   if(r>=1)continue
   let a=(1-r)**2*strength,fold=sin(p.y*29+p.x*8+p.z*14)
   p.x-=a*side*(wall?.91:.31);p.z-=a*end*(wall?.18:.95);p.y+=a*(.26*fold+.13)
   p.applyMatrix4(back);attr.setXYZ(i,p.x,p.y,p.z);changed=true
  }
  if(changed){attr.needsUpdate=true;geo.computeVertexNormals()}
 }
 if(end<0&&loss>=12){m.lamp[side>0?1:0]=0;if(loss>=40)m.lamp.fill(0)}
 if(loss>=13)m.crack=side>0?1:-1
 if(wall&&damage>=47)m.flat=side>0?1:0
 m.hits.push([side,end,loss])
 center.applyMatrix4(player20.matrixWorld)
 for(let i=0;i<min(23,5+loss);i++)emit40(center)
}
function crack40(){
 let dir=motion40.crack
 if(!dir||orbit!==4||photo||replaying)return
 fx.save();fx.translate(dir>0?802:206,176);fx.lineWidth=.8;fx.strokeStyle='#e6f7ff9c'
 for(let j=0;j<12;j++){
  let a=j*2.4;fx.beginPath();fx.moveTo(0,0)
  for(let k=1;k<9;k++){
   let r=k*(6+abs(sin(j))*11),b=a+sin(k*j)*.095
   fx.lineTo(cos(b)*r,sin(b)*r)
   if(k===4){fx.lineTo(cos(b+.27)*r*1.52,sin(b+.27)*r*1.52);fx.moveTo(cos(b)*r,sin(b)*r)}
  }
  fx.stroke()
 }
 fx.restore()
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
