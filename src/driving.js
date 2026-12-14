function bikeBank(input,speed,q,cut){
let arc=sin(heading(q+9,cut)-heading(q,cut))
let turn=-input*.56*clamp(speed/19,0,1)
return clamp(turn+clamp(arc*speed*speed/145,-.39,.39)*(1-abs(input)),-.61,.61)}
function power20(dt,gas,stop,boost){
let mods=upgrades(),spec=limits(driveId),top=spec[0]/3.6
ratioGear=profile.manual?manualGear:clamp(1+Math.floor(v/(top/6.2)),1,6)
let limit=top*(.13+ratioGear*.16)
rpm=clamp(950+v/limit*6350+(gas?420:0),900,8200)
heat=clamp(heat+dt*(boost?9:gas?1.6:-6)-dt*v*.024,0,105)
brakeTemp=clamp(brakeTemp+dt*(stop&&v>4?15:-3.2),0,110)
let slippery=weatherEvent==='ICE'||weatherEvent==='FLOOD'
let throttle=(gas?spec[1]:0)+(boost?20+mods[1]*3:0)
let brake=stop?(34+mods[3]*3)*(brakeTemp>88?.59:1):0
if(profile.manual&&v>limit)throttle=0
if(profile.manual&&ratioGear>1&&rpm<3200)throttle*=.4
if(heat>92)throttle*=.57
if(slippery)brake*=.66
let before=v
v=clamp(v+dt*(power40(dt,gas,boost,throttle,brake)-1.7-v*(.06+.0023*v+damage*.002)-2.6*(base(s+3).y-base(s).y)),0,top+(boost?7:0))
suspension40(dt,(v-before)/dt)
if(motion40.spec.bike)dive+=(-clamp((v-before)/dt*.0021,-.075,.055)-dive)*dt*6
for(let i=0;i<4;i++)wear[i]=min(100,wear[i]+dt*v*(.002+(keys[' ']?.021:0))*(i<2?.88:1.16)/(1+mods[4]*.3))
if(wear.some(w=>w>=100))v=min(v,18)
if(wear[0]!==wear[1])lane+=(wear[1]-wear[0])*.002*dt*v*.17
if(fallTime){fallTime=max(0,fallTime-dt);v*=1-dt*3}
let risk=(keys[' ']?.41:0)+(slippery?.42:0)+wet*.13+Math.max(...wear)*.003
driftScore+=keys[' ']&&v>11?abs(steer)*dt*v*1.7:0
let k=clamp(risk-mods[4]*.045-mods[2]*.04,0,.87)
spin20+=(steer*k-spin20)*dt*3
let targetBank=lineup[driveId].bike?bikeBank(steer,v,s,quick):.075*steer*clamp(v/16,0,1)
if(motion40.spec.bike)lean+=(targetBank-lean)*(1-Math.exp(-dt*(lean*targetBank<0?14:8)))
slide+=spin20*dt*v*.28
if(k>.4&&v>16&&abs(steer)>.35)skidmarks()
return k}
let traces=[],traceId=0,traceAt=-5
function skidmarks(){
if(s<traceAt+.95)return;traceAt=s
for(let f of [-1,1]){
let m=traces[traceId];if(!m){m=new T.Mesh(quad,new T.MeshBasicMaterial({color:0x07070a,transparent:true,opacity:.64,side:T.DoubleSide}));S.add(m);traces.push(m)}
traceId=(traceId+1)%100;m.visible=true;place(m,s-1.55,lane+f*.91,quick);m.rotateX(-pi/2);m.scale.set(.26,1.82,1);m.position.y+=.057}}
function accelerationAI(dt){
for(let [i,p] of cars.entries()){
if(!p.cruise){p.cruise=p.velocity;p.to=p.d;p.signal=0}
let dir=Math.sign(p.cruise),target=abs(p.cruise)
let ahead=cars.find(b=>b!==p&&abs(b.d-p.d)<2.1&&(b.q-p.q)*dir>0&&(b.q-p.q)*dir<25)
let block=hazardAt(p.q+dir*12)
let obstruction=block&&abs(p.d-block.d)<2.75
if((ahead||obstruction)&&p.signal<=0){
let other=dir*(abs(p.d)>4?2.2:6.5)
if(!cars.some(b=>b!==p&&abs(b.d-other)<2&&abs(b.q-p.q)<19)&&abs(p.q-s)>12){
p.to=other;p.signal=2.3}}
if(ahead)target=min(target,max(0,abs(ahead.velocity)+(abs(ahead.q-p.q)-12)*.42))
if(obstruction)target=5
if(weatherEvent==='JAM')target*=.48
p.velocity+=clamp(dir*target-p.velocity,-dt*8,dt*8)
p.signal=max(0,p.signal-dt)
if(p.signal<1.8)p.d+=clamp(p.to-p.d,-3.1*dt,3.1*dt)
if(!p.indicator){p.indicator=part(p.m,0,.76,p.len/2+.18,.22,.09,.05,0xffa319,true)}
p.indicator.visible=p.signal>0&&sin(clock*12)>0;p.indicator.position.x=(p.to*dir>4?1:-1)*p.w*.41}}
const incidents=['WORKS','DEER','FLOOD','ROCKS','BREAKDOWN','JAM','TRAIN','BRIDGE','CLOSED','OUTAGE','ICE','FOG','DUST','SNOW']
function incident(q){let stage=Math.floor(q/1200),z=stage20(q)
return (['WORKS','DEER','DUST','ROCKS','FLOOD','BREAKDOWN','SNOW','FOG','OUTAGE','BRIDGE','CLOSED','JAM','TRAIN','ICE','DEER','ROCKS'])[z]}
function hazardAt(q){
let u=mod(q,1200),ev=incident(q)
if(abs(u-327)>10||!['WORKS','BREAKDOWN','ROCKS','CLOSED'].includes(ev))return null
return {d:ev==='ROCKS'?-5:5.8}}
function worldTick(dt){
alarm20-=dt;let u=mod(s,1200),area=stage20(s),reason=incident(s)
weatherEvent=u>=205&&u<665?reason:''
if(area===6)weatherEvent='SNOW'
if(area===2&&u>710)weatherEvent='DUST'
if(area===3&&u>720)weatherEvent='FOG'
if(area===6&&u>840)weatherEvent='ICE'
let H=hazardAt(s),stamp=Math.floor(s/1200)
if(!quick&&H&&abs(lane-H.d)<2.75&&eventHit!==stamp){
eventHit=stamp;dent40(["PREPREKA",H.d],Math.round(v*.29));damage=min(100,damage+Math.round(v*.29));v*=.52;say20('PREPREKA · USPORI')}
if(!quick&&(reason==='TRAIN'||reason==='BRIDGE')&&u>=316&&u<321&&crossingClosed()){
s=stamp*1200+316;v=0;say20('SAČEKAJ PROLAZ',.6)}
if(!quick&&weatherEvent==='FLOOD')v*=1-dt*.17
if(damage>dirty20){perfect=false;let hit=damage-dirty20;wear[mod(Math.floor(s),4)]=min(100,wear[mod(Math.floor(s),4)]+hit*.86)
if(hit>21&&abs(steer)>.63&&!fallTime){fallTime=1.55;v*=.43}}
dirty20=damage
if(u>938&&!mode&&[0,2,4,5,6,7].includes(choice)){
let idx=stamp+1
if(routeChoice[idx]===undefined){routeChoice[idx]=mod(area+1,16);incoming=0}
if(keys.j||keys.k){let goal=mod(area+(keys.j?1:3),16)
if(goal!==routeChoice[idx]){routeChoice[idx]=goal;for(let [q,m] of chunks)if(q>=idx*1200){dispose(m);chunks.delete(q)}}}}
if(elapsed>=recordAt){capture.push([+elapsed.toFixed(2),+s.toFixed(2),+lane.toFixed(2),+quick,+v.toFixed(1),+steer.toFixed(2),+clock.toFixed(2),+wet.toFixed(2),+lean.toFixed(4),driveYaw??heading(s,quick)]);recordAt+=.1;if(capture.length>12000)capture.splice(0,500)}

if(quick===true&&!profile.cuts.includes(area)){profile.cuts.push(area);award(250);say20('PREČICA  +250 $')}
raceAI(dt)}
function crossingClosed(){return mod(clock,15)<6.5}
function dash20(){
let u=mod(s,1200),scene=stage20(s)
district.textContent=districts[scene].toUpperCase()+' · '+miles20()
statusline.textContent=modes[choice].toUpperCase()+'   '+(length20?Math.min(100,s/length20*100).toFixed(0)+'%':'')+(fight?'   P'+rank20:'')
info20.innerHTML=(profile.manual?'M':'A')+ratioGear+'　'+Math.round(rpm)+' RPM　'+motion40.spec.drive+(motion40.flat>=0?' ⚠ GUMA':'')+'　'+Math.round(heat+27)+'°C　'+Math.round(brakeTemp)+'% BRAKES<br>'+wear.map((w,i)=>['FL','FR','RL','RR'][i]+' '+Math.round(100-w)+'%').join('　')+'<br>'+prize+' $　'+(choice===7?'DRIFT '+Math.floor(driftScore)+'/1500':stations[profile.station]||'')+'<br><i>'+(alarm20>0?announce20:weatherEvent)+'</i>'
if(!n)msg.innerHTML='W / ↑　 START　 <i>'+(hasClock()?'35 s':modes[choice])+'</i>'
else if(!hasClock()&&!paused&&!done)msg.innerHTML='<i>'+elapsed.toFixed(1)+' s</i>　'+(fight?'P'+rank20:choice===8&&bestGhost?'PB '+bestGhost.time.toFixed(1):'')
if(n&&u>938&&!mode&&[0,2,4,5,6,7].includes(choice)&&!paused)msg.innerHTML+='<small>J · '+districts[(scene+1)%16]+'　 K · '+districts[(scene+3)%16]+'<br>→ '+districts[stage20(s+1200-u+.1)]+'</small>'
if(choice===4)repair.textContent='DAMAGE '+damage+'% · NO SERVICE'
if(heat>88||brakeTemp>86||Math.max(...wear)>92)feedback.textContent=heat>88?'ENGINE TEMP':brakeTemp>86?'BRAKE FADE':'TYRE WEAR'
if(paused)msg.innerHTML='PAUZA · P　 /　 ESC MENI'
if(done)msg.innerHTML=''
}
