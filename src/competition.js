function copy20(id){
let model=lineup[id],obj=model.m.clone()
obj.visible=true;obj.position.set(0,0,0);obj.rotation.set(0,0,0)
if(model.reflection)obj.children[model.m.children.indexOf(model.reflection)].visible=false
for(let rotor of model.rotors||[])obj.children[model.m.children.indexOf(rotor)].visible=true
return obj}
function applyLook(obj,id){
let config=tune(id),model=lineup[id]
if(model.detail)obj.traverse(node=>{
if(node.name==='body'&&config.color){node.material=copyFinish24(node.material);node.material.color.set(config.color)}
if(node.name.startsWith('rim_')&&config.rim){node.material=copyFinish24(node.material);node.material.color.set([0,0x37393a,0xb48647,0xe3edf6][config.rim])}})
if(!model.detail&&config.color)obj.traverse(m=>{
let mat=m.material
if(!mat||mat.map||mat.userData.window||mat.isMeshBasicMaterial)return
if(mat.userData.basePaint||mat===paint||mat.isMeshPhysicalMaterial&&!mat.vertexColors&&!mat.transparent&&mat.color.r!==mat.color.b){
m.material=copyFinish24(mat);m.material.color.set(config.color)}
if(mat.userData.finish==='lacquer'&&m.geometry?.attributes?.color){
m.geometry=m.geometry.clone();let a=m.geometry.attributes.color,c=new T.Color(config.color)
for(let i=0;i<a.count;i++){let r=a.getX(i),g=a.getY(i),b=a.getZ(i)
if(max(r,g,b)-min(r,g,b)>.012||id!==0&&max(r,g,b)>.62)a.setXYZ(i,c.r,c.g,c.b)}}})
if(config.rim){
let rimColor=[0,0x454959,0xd5923b,0xe4f4ff][config.rim]
let hubs=model.rotors?.map(r=>obj.children[model.m.children.indexOf(r)])||wheels.map(r=>obj.children[car.children.indexOf(r.parent)]?.children[0])
for(let p of hubs)if(p)p.traverse(m=>{if(!m.material?.vertexColors||!m.geometry.attributes.color)return
m.geometry=m.geometry.clone();let a=m.geometry.attributes.color,c=new T.Color(rimColor);for(let j=0;j<a.count;j++)if(a.getX(j)+a.getY(j)+a.getZ(j)>.28)a.setXYZ(j,c.r,c.g,c.b)})}
if(config.wing&&!model.classic&&!model.bike&&model.len!==8){
for(let f of [-1,1])part(obj,.73*f,1.171,2,.044,.448,.15,black)
part(obj,0,1.411,2,2.15,.056,.279,0x17171c)}
if(config.plate&&!model.imported){
let pl=new T.Mesh(quad,graphic(384,96,g=>{g.fillStyle='#f8e7aa';g.fillRect(0,0,384,96);g.fillStyle='#16223b';g.font='bold 73px monospace';g.textAlign='center';g.fillText(config.plate,192,74,367)}))
pl.position.set(0,id===17?.49:id===0?.454:model.bike?.744:.595,id===17?2.271:id===0?2.367:model.bike?1.01:model.len/2+.128);pl.scale.setScalar(model.bike?.265:.5);pl.scale.y*=.26;if(model.classic){let tag=obj.getObjectByName('plate25');tag.visible=false;pl.position.copy(tag.position);pl.position.z+=.004;pl.rotation.copy(tag.rotation);pl.scale.copy(tag.scale)}obj.add(pl)}
}
function makePlayer(){
if(player20){reset40();S.remove(player20)}
player20=copy20(driveId);applyLook(player20,driveId);if(driveId===17)driver23(player20);S.add(player20);bind40()
car.visible=false
if(ghost20)S.remove(ghost20)
ghost20=copy20(bestGhost?.id??driveId);ghost20.traverse(m=>{if(m.isSprite)m.visible=false;else if(m.isMesh)m.material=new T.MeshBasicMaterial({color:0x83edff,transparent:true,opacity:.16,depthWrite:false})});ghost20.visible=false;S.add(ghost20)
tires20=[0,0,0,0].map((_,i)=>{let o=new T.Group();player20.add(o);return o})
}
let rivals=[],rank20=1,lap20=0
function resetOpponents(){
for(let r of rivals)S.remove(r.m);rivals=[];rank20=1;lap20=0
if(!fight)return
for(let i=0;i<3;i++){let m=copy20([11,32,22][i]);S.add(m);rivals.push({m,q:7+i*8,d:[-6,-2,6][i],speed:0,target:27+i*3+(choice==1?profile.cup%3*1.6:1),out:false,hit:0})}}
function raceAI(dt){
if(!fight)return
for(let [i,r] of rivals.entries()){
if(r.out)continue
r.speed+=(r.target+2*sin(elapsed*.51+i)-r.speed)*dt*.44
r.q+=r.speed*dt/max(.75,path(r.q+1).distanceTo(path(r.q)));r.hit-=dt
if(!quick&&r.hit<=0&&abs(s-r.q)<3.8&&abs(lane-r.d)<1.7){r.hit=1.6;damage=min(100,damage+3);impact44(["RIVAL",r.d,0,r.q<s?1:-1,r.q-s],3);v*=.8;r.speed*=.87;slide+=lane>r.d?2:-2;impact='KONTAKT −3%';flash=1}
}
rank20=1+rivals.filter(r=>!r.out&&r.q>s).length
if(choice===3&&lap20<3){
let boundary=(lap20+1)*3600,alive=rivals.filter(r=>!r.out)
let behind=alive.filter(r=>r.q<boundary)
if(s>=boundary&&behind.length<=1||s<boundary&&behind.length===0){
if(s<boundary){done='ELIMINACIJA';return}
if(behind.length)behind[0].out=true
else if(rank20>alive.length){done='ELIMINACIJA';return}
else alive.sort((a,b)=>a.q-b.q)[0].out=true
lap20++;say20('Eliminacija · krug '+lap20)}}}
function checkpoint20(){
let complete=cp%1200===0
if(hasClock())left+=16
award(100+(complete?1000+(perfect?500:0):0))
pop='CP '+(1+mod(cp/400-1,3))+'/3  '+(hasClock()?'+16 s':'')+'  +'+(complete?perfect?1600:1100:100)+' $';popTime=2
if(complete)perfect=true
cp+=400
if(length20&&s>=length20){done='CILJ';v=0;return}
if(complete&&choice!==4)open11(false)}
function end20(){
if(paid||replaying)return;paid=true
let win=done==='CILJ'&&(!fight||rank20===1)&&(choice!==7||driftScore>=1500)&&(choice!==8||!bestGhost||elapsed<bestGhost.time)
let score=length20?elapsed:s,old=profile.records[runKey],pb=(!length20||done==='CILJ')&&(!old||(length20?score<parseFloat(old):score>parseFloat(old)))
if(pb){profile.records[runKey]=score.toFixed(2)+(length20?' s':' m');if(old)award(750)}
if(win){profile.wins++;award(2500);if(choice===1){profile.cup++;if(profile.cup%3===0){award(15000);finishReason='PEHAR · +15.000 $'}}}
if(choice===8&&win)write20('ghost'+pilot,{roster34:true,roster33:true,id:driveId,time:elapsed,data:capture})
lastTape=capture.slice();save()
finishBox.hidden=false;finishBox.innerHTML='<small>'+modes[choice]+'　 /　 '+miles20()+'</small><h2>'+(win?'POBEDA':done)+'</h2><p>'+elapsed.toFixed(2)+' s　 '+(fight?rank20+'. mesto　':'')+'+'+prize+' $</p><p>'+(finishReason|| (choice===7?'Drift '+Math.floor(driftScore)+'/1500':pb?'Lični rekord':'Završena vožnja'))+'</p><button id="again20" class=accent>PONOVI</button> <button id="back20">MENI</button> <button id="rep20">REPLAY</button>'
again20.onclick=()=>{finishBox.hidden=true;reset20()};back20.onclick=openHub;rep20.onclick=beginReplay}
function sample20(data,time){
if(!data?.length)return null
let idx=Math.min(data.length-1,Math.max(0,Math.floor((time-data[0][0])/.1)))
while(idx>0&&data[idx][0]>time)idx--
while(idx<data.length-1&&data[idx+1][0]<time)idx++
let a=data[idx],b=data[idx+1]||a,t=clamp((time-a[0])/(b[0]-a[0]||1),0,1)
return a.map((v,i)=>i===3?v:v+(b[i]-v)*t)}
function beginReplay(){
if(lastTape.length<2)return
finishBox.hidden=true;replaying=true;photoBar.hidden=false;visibleHUD(false);replayTime=lastTape[0][0];orbit=1;keys={}
}
function updateReplay(dt){
replayTime+=dt;let a=sample20(lastTape,replayTime);s=a[1];lane=a[2];quick=a[3]===2?2:!!a[3];driveYaw=a[9]??heading(s,quick);v=a[4];steer=a[5];clock=a[6];wet=a[7];lean=lineup[driveId].bike?(a[8]??bikeBank(steer,v,s,quick)):steer*.075
playInfo.textContent='REPLAY · '+replayTime.toFixed(1)+' s · C kamera'
if(replayTime>=lastTape.at(-1)[0])exitCamera()}
function renderVehicles(){
if(!player20)return
let model=lineup[driveId],bike=model.bike
player20.visible=orbit!==4||photo
player20.position.copy(car.position);player20.quaternion.copy(car.quaternion)
player20.rotateX(dive);player20.rotateZ(lean+(fallTime?Math.PI*2*fallTime/1.55:0));player20.position.y+=fallTime?sin(fallTime*pi/1.55)*1.55:0
if(bike){
alignShadow(player20,model,lean)
player20.position.y+=.075*(1-cos(lean))-.024}
for(let rotor of model.rotors||[]){let obj=player20.children[model.m.children.indexOf(rotor)];obj.rotation.order='YXZ';obj.rotation.x=-s/(model.radius||(bike?.33:model.detail?.358:model.len>6?.456:.349));if(!bike&&rotor.position.z<0)obj.rotation.y=replaying?-steer*.19:-steering35;obj.visible=true}
if(model.detail&&!model.imported){
let wheel23=player20.getObjectByName('steering_wheel')
wheel23.quaternion.copy(model.m.getObjectByName('steering_wheel').quaternion);wheel23.rotateY(steer*.62)}
if(!driveId)for(let p of wheels){let node=player20.children[car.children.indexOf(p.parent)];node.rotation.copy(p.parent.rotation);node.children[0].rotation.copy(p.rotation)}
wheels40();player20.updateMatrixWorld(true)
for(let r of rivals){r.m.visible=!r.out&&!replaying&&abs(s-r.q)<210;if(r.m.visible){place(r.m,r.q,r.d);r.m.position.y+=.05;if(r===rivals[2])r.m.rotateZ(bikeBank(0,r.speed,r.q,false))}}
let g=sample20(bestGhost?.data,elapsed);ghost20.visible=!!g&&elapsed<bestGhost.time&&abs(g[1]-s)<230&&!replaying
if(ghost20.visible){place(ghost20,g[1],g[2],g[3]===2?2:!!g[3]);ghost20.position.y+=.08;if(lineup[bestGhost.id]?.bike)ghost20.rotateZ(g[8]??bikeBank(g[5],g[4],g[1],g[3]===2?2:!!g[3]))}
}

function alignShadow(obj,model,bank){
let node=obj.children[model.m.children.findIndex(c=>c.material===shadow.material)]
if(node){node.rotation.set(-pi/2,0,-bank,'ZXY');node.position.x=.052*sin(bank);node.position.y=.052*cos(bank)}}
