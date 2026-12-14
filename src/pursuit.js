// Cross streets share the road's lateral axis. Keep the approaches clear.
function junction32(q,add){
 gantry37(q-18)
 for(let side of [-1,1]){
  for(let cross of [0,1]){
   let x=side*(cross?12:9.35),z=side*(cross?5.6:-7.5)
   add(q+z,x,2.1,.15,4.4,.15,0x283034)
   add(q+z,x,4.1,cross?.32:.66,1.96,cross?.66:.32,0x13171c)
   for(let k=0;k<3;k++)add(q+z,x,4.72-k*.62,.53,.52,.53,0xffffff,(cross?lampsEW:lampsNS)[k],lens)
  }
 }
 for(let side of [-1,1]){
  for(let i=0;i<9;i++){
   let pos=path(q+i,side*(10+i*.78))
   box(pos.x,pos.y+.008,pos.z,11-i*.58,.024,1.14,0x393d42,lit,heading(q))
  }
 }
 for(let side of [-1,1]){
  add(q,side*33,-.34,49,.67,10,0x383d43)
  for(let z of [-4.7,4.7]){
   let pos=path(q,side*33),yaw=heading(q)
   box(pos.x+sin(yaw)*z,pos.y+.01,pos.z+cos(yaw)*z,48,.03,.15,0xffffff,lit,yaw)
  }
  for(let d=12;d<56;d+=5)add(q,d*side,.018,2.7,.03,.13,0xffcf46)
  add(q-7,side*10,1.7,.14,3.4,.14,0x494f57)
  add(q-7,side*10,3,1.4,1.4,.14,0xffb403,neon)
  add(q-7.12,side*10,3,.23,1.1,.1,0x111622)
  add(q-7.12,side*10,3,1.1,.23,.1,0x111622)
  for(let j=0;j<8;j++)add(q-7,side*(j+1),.034,.58,.034,1.8,0xeeeeee)
 }
}
const chase32={time:0,armed:true,units:[],cross:[]}
function actor32(id){
 let model=lineup[id],m=copy20(id);m.visible=false;S.add(m)
 return {m,model,wheels:model.rotors.map(w=>m.children[model.m.children.indexOf(w)])}
}
function resetRoad32(){
 let c=chase32
 if(!c.units.length){
  c.units=[actor32(24),actor32(24)]
  c.cross=[26,20,27,30].map(actor32)
 }
 c.time=0;c.armed=true
 for(let a of [...c.units,...c.cross])a.m.visible=false
}
function trigger32(){
 let c=chase32
 if(c.time)return
 if(v<=200/3.6){c.armed=true;return}
 if(!c.armed)return
 c.armed=false;c.time=10
 c.units.forEach((p,i)=>{p.gap=32+17*i;p.d=i?-5:5;p.block=0;p.pass=i?-1:1;p.speed=54-i*2})
}
function stop32(caught){
 chase32.time=0
 for(let p of chase32.units)p.m.visible=false
 if(caught)v*=.55
 pop=caught?'PRESRETNUT':'POTERA ZAVRŠENA';popTime=1.8
}
function pursuit32(dt){
 let c=chase32
 if(!c.time)return
 c.time=max(0,c.time-dt)
 if(c.time<1e-8)return stop32(false)
 for(let [i,p] of c.units.entries()){
  const width=quick?3:7.65,clear=((lineup[driveId].w||2)+p.model.w)/2+.65
  const lead=-p.gap,side=lane>0?-1:1
  if(lead<-8)p.pass=abs(p.d-lane)>clear?Math.sign(p.d-lane):side
  const blocking=lead>=10
  const target=blocking?lane:clamp(lane+p.pass*(clear+1),-width,width)
  const shift=clamp(target-p.d,-dt*5,dt*5)
  p.d=clamp(p.d+shift,-width,width)
  const pace=v
  p.speed=min(67-i*2,p.speed+dt*6)
  if(blocking)p.speed=min(p.speed,max(0,pace+(14-lead)*1.6))
  p.gap+=dt*(pace-p.speed)
  if(lead<0&&abs(lane-p.d)<clear){
   p.gap=max(8,p.gap)
   p.pass=side
  }
  if(p.gap<=-9&&abs(p.d-lane)<1.45)p.block=(p.block||0)+dt
  else p.block=0
  if(p.block>.65)return stop32(true)
  let q=s-p.gap/clamp(path(s+1,lane,quick).distanceTo(path(s,lane,quick)),.7,1.5)
  p.m.visible=true
  place(p.m,q,clamp(p.d,quick?-3:-8,quick?3:8),quick)
  p.m.rotation.y-=shift/max(.001,dt)*.034
  for(let side of [-1,1])p.m.getObjectByName('beacon'+side).visible=sin(c.time*24+i)*side>0
  for(let w of p.wheels)w.rotation.x-=p.speed*dt/p.model.radius
 }
}
function roadTick32(dt){
 pursuit32(dt)
 let u=mod(s,1200),q=s-u+(u<318?132:504)
 if(u>1113&&u<1119&&lane*(stage20(s)%2?1:-1)>4.33-(lineup[driveId].w||2)/2&&!cool&&v>1){let speed=v;crash(["RADOVI",lane,0]);v=speed*.4}
 for(let [i,p] of chase32.cross.entries()){
  let dir=i%2?1:-1,offset=dir*2.2
  if(p.node42!==q){p.node42=q;p.x42=-49+Math.floor(i/2)*23}
  let stop=-13-p.model.len*.5,green=clock%24>=12&&clock%24<21
  let step=min(dt*13.5,!green&&p.x42<=stop+.01?max(0,stop-p.x42):100)
  let peer=chase32.cross[(i+2)%4]
  if(peer.node42===q&&peer.x42>p.x42)step=min(step,max(0,peer.x42-p.x42-9))
  p.x42+=step;if(p.x42>51)p.x42=-51
  let d=dir*p.x42
  p.m.visible=abs(s-q)<300&&abs(d)<48
  if(!p.m.visible)continue
  let yaw=heading(q)
  p.m.position.copy(path(q,d));p.m.position.x+=sin(yaw)*offset;p.m.position.z+=cos(yaw)*offset
  p.m.rotation.set(0,yaw-dir*pi/2,0)
  for(let w of p.wheels)w.rotation.x-=step/p.model.radius
  if(!cool&&abs(s-q+offset)<(lineup[driveId].len||4.5)/2+p.model.w/2&&abs(lane+gap37(s,quick)-d)<p.model.len/2+(lineup[driveId].w||2)/2){
   let before=v;v=hypot(v,step/max(.001,dt))*.72;crash(['RASKRSNICA',d,0]);v=before*.41
  }
 }
}
function roadHud32(){
 if(chase32.time&&!done&&!replaying){
  let p=chase32.units[0]
  feedback.textContent='🚨 '+chase32.time.toFixed(1)+' s · '+(p.gap<0?'ISPRED ':'')+Math.ceil(abs(p.gap))+' m   '+feedback.textContent
  feedback.style.color=sin(clock*14)>0?'#ff7284':'#77ceff'
 }
}
function works32(q,add){
 const side=stage20(q)%2?1:-1
 for(let j=0;j<5;j++){
  const d=side*(8-j*.85)
  add(q-14+j*3,d,.4,.56,.85,.56,0xff570c,lit,cone)
  add(q-14+j*3,d,.42,.31,.12,.31,0xffffff,neon)
 }
 for(let x=0;x<8;x++)add(q,side*(4.6+x*.54),.74,.54,.66,.24,x%2?0xf64918:0xffefd2,neon)
 for(let d of [5,8]){
  add(q,side*d,.6,.17,1.2,.25,0x282934)
  add(q,side*d,1.29,.26,.23,.26,0xffad13,neon)
 }
}

const signs37=[['↖  PREČICA','USKA STAZA','#ffba43'],['↑  GLAVNI PUT','CHECKPOINT','#f4f6ff'],['↗  PUMPA','SERVIS  •  +25 s','#53e6ff']].map(([title,sub,color])=>graphic(640,240,g=>{
 g.fillStyle='#0b2331';g.fillRect(0,0,640,240);g.lineWidth=8;g.strokeStyle=color;g.strokeRect(7,7,626,226)
 g.textAlign='center';g.fillStyle=color;g.font='900 82px Arial';g.fillText(title,320,105,586)
 g.font='bold 46px Arial';g.fillStyle='white';g.fillText(sub,320,188,545)
}))
function gantry37(q){
 let a=heading(q),p=path(q)
 let part=(x,y,w,h,d,c,m=lit,geo=cube)=>box(p.x+x*cos(a),p.y+y,p.z-x*sin(a),w,h,d,c,m,a,geo)
 for(let x of [-10,10])part(x,3.6,.29,7.9,.29,steel)
 part(0,7.25,20.5,.31,.4,steel)
 for(let i=0;i<3;i++){
  let x=(i-1)*6.32
  box(p.x+x*cos(a)+.26*sin(a),p.y+7.25,p.z-x*sin(a)+.26*cos(a),6.16,2.31,1,0xffffff,signs37[i],a,quad)
 }
}
function roadEdges37(q,id){
 const n=fork37(q)
 if(n<12||n>216)return
 const pump=abs(n-112)<35
 for(let route of [true,false,2]){
  let w=route===true?4.9:route===2?8.25:9.5
  for(let side of [-1,1]){
   if(route===2&&side>0&&pump)continue
   const d=side*w,dx=offset37(q,route)+d
   if([true,false,2].some(k=>route!==k&&abs(dx-offset37(q,k))<(k===true?6:k===2?9:10)))continue
   let p=path(q,d,route),a=heading(q,route)
   box(p.x,p.y+.38,p.z,.18,1.19,.18,0x23323b,lit,a)
   box(p.x,p.y+.85,p.z,.21,.22,.21,route===2?0x52e2ff:route?0xffb33c:0xfcfcf4,neon,a)
  }
 }
 for(let side of [-1,1]){
  let route=side<0?true:2
  if(side>0&&(pump||id>=4))continue
  let d=offset37(q,route)+side*18
  if(id===0){
   let p=path(q,d+side*9,3),height=25+14*sin(q*.3)
   box(p.x,p.y+height*.5-3,p.z,17,height,11,0xc2cad6,towers[mod(q/12,towers.length)],heading(q,3))
  }else if(id!==2)pine35(q,d-offset37(q,side<0),10+3*sin(q),mod(q/12,2))
 }
}
