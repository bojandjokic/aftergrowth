const by=id=>document.getElementById(id), profiles='aftergrowth.20.',types=['B','M','M','M','M','M','D','X','X','X','A','X','X','X','C','X','X'],prices=[8800,5800,6900,5400,3800,4900,0,5100,9600,11500,11200,7200,10800,12700,3200,8100,12000]
const modes=['Endless Run','Karijera','Slobodna vožnja','Eliminacija','Survival','Storm Challenge','Night Run','Drift Challenge','Ghost Race','Rival Race','Alpine GP','Coast GP']
const introText=['Vozi dok ne istekne vreme. +16 s po kapiji.','Tri prvenstvene trke. Pobedi rivale i osvoji pehar.','Istraži sve deonice bez vremenskog ograničenja.','Poslednji u svakom krugu ispada. Tri kruga.','Koliko daleko možeš bez popravke?','Oluja, lokve i munje. Pređi tri etape.','Tri etape pod svetlima farova.','Osvoji 1.500 poena za dve etape. Drži Space u krivinama.','Pobedi najbolji snimak na istoj ruti. Prva vožnja postavlja vreme.','Tri protivnika, dve etape. Završi prvi.','Dva kruga od po 3,6 km.','Dva kruga od po 2,4 km.']
const circuits=['Slobodna ruta','Alpski krug','Obalski krug']
const districts=['Neon City','Meadows','Red Desert','High Pass','River Valley','Coral Coast','Snow Summit','Black Forest','Iron Harbor','Sky Islands','Red Canyon','Jetport','Vrbas Village','Sector Zero','Adriatic Road','Vrbas Gorge']
const terrain=[0,1,2,3,4,5,3,1,0,5,2,1,1,0,5,4]
const stations=['Isključeno','Cat Lovers Society','Jazz Poesy Cabaret','Neon FM','Highway Rock','Underground 90s','Moji snimci']
const kitNames=['Motor','Turbo','Ogibljenje','Kočnice','Gume','Aerodinamika']
let pilot=0,saveOK=true
function read20(key,d){try{return JSON.parse(localStorage.getItem(profiles+key))??d}catch{return d}}
function write20(key,v){try{localStorage.setItem(profiles+key,JSON.stringify(v))}catch{saveOK=false}}
function migrate33(user){
 if(user.roster33)return user
 const remap=id=>id===44?33:id===45?35:id===33||id===35?20:id
 user.pick=remap(user.pick)
 user.owned=[...new Set(user.owned.map(remap))]
 for(let [old,id] of [[44,33],[45,35]]){
  delete user.parts[id]
  if(user.parts[old])user.parts[id]=user.parts[old]
  delete user.parts[old]
 }
 user.roster33=true
 return user
}
function ghost33(){
 const ghost=read20('ghost'+pilot,null)
 if(!ghost||ghost.roster33)return ghost
 if([33,35].includes(ghost.id))return null
 if(ghost.id===44||ghost.id===45)ghost.id=ghost.id===44?33:35
 return ghost
}
function migrate34(user){
 if(user.roster34)return user
 migrate33(user)
 const move=id=>id===42?32:id===43?11:id===11||id===32?20:id
 user.pick=move(user.pick)
 user.owned=[...new Set(user.owned.map(move))]
 for(let [old,id] of [[42,32],[43,11]]){
  delete user.parts[id]
  if(user.parts[old])user.parts[id]=user.parts[old]
  delete user.parts[old]
 }
 user.roster34=true
 return user
}
function ghost34(){
 const g=ghost33()
 if(!g||g.roster34)return g
 if(g.id===11||g.id===32)return null
 if(g.id===42||g.id===43)g.id=g.id===42?32:11
 return g
}
const sport43=[17,39,41,11,32,40,22,27,28,29,30,37,0]
function cycle43(id,d){return sport43[mod(max(0,sport43.indexOf(id))+d,sport43.length)]}
function load20(){let user=read20(pilot,{name:'Vozač '+(pilot+1),cash:4500,owned:[6],pick:17,parts:{},records:{},wins:0,cup:0,km:0,cuts:[],quality:1,station:0,manual:false,attempts:0});migrate34(user);for(let id of [6,7,10,11,14,15,17,18,19,20,21,22,23,24,25,...Array.from({length:bcSpec.length-11},(_,i)=>26+i)])if(!user.owned.includes(id))user.owned.push(id);if(!sport43.includes(user.pick))user.pick=17;return user}
let profile=load20(),slot=0,tab=0,choice=0,origin=0,selected=profile.pick,driveId=selected,runKey='',length20=0,bestGhost=null,capture=[],lastTape=[],ghostAt=0,recordAt=0,replayTime=0,menuOpen=false,photo=false,replaying=false,paid=false,returnPause=false,menuClock=0,returnToMenu=false,prize=0,perfect=true,driftScore=0,routeChoice={},fight=false,finishReason='',eventHit='',manualGear=1,ratioGear=1,rpm=900,heat=0,brakeTemp=0,wear=[0,0,0,0],lean=0,dive=0,spin20=0,fallTime=0,weatherEvent='',eventClock=-1,signal20='',dirty20=0,accum20=0,profileNotice='',incoming=null,announce20='',alarm20=0,lastChunk=0,gamepadTurn=0,camPitch=.28,camAngle=.52,zoom20=1,camDrag=null,mirrorFrame=0,engineOn=false
let player20=null,ghost20=null,tires20=[],bodyPaint=null,spoiler20=null,plate20=null
const tune=id=>profile.parts[id]??(profile.parts[id]={lv:[0,0,0,0,0,0],color:'',rim:0,wing:false,plate:'AG 07'})
const upgrades=()=>tune(driveId).lv
function vehicleClass(id){if(id===11||id>=18)return types[id];if(lineup[id]?.classic)return id===10?"B":"C";let value=types[id];return id===10&&tune(id).lv[0]===3&&tune(id).lv[1]===3?'S':value}
function limits(id){let a=tune(id).lv;if(id===11||id>=18){let c=bcSpec[lineup[id].bc];return [Math.round(c[16]+a[0]*9.72+a[5]*4.14),c[17]+a[0]*1.25+a[1]*.7]}return [Math.round(([75,79,62,55,52,53,45,47,45,42,56,43,47,44,42,48,49,90][id]+a[0]*2.7+a[5]*1.15)*3.6),Math.round((lineup[id].bike?16:id===0||id===10?15:id===6?11.6:lineup[id].len>6?8:12.4)+a[0]*1.25+a[1]*.7)]}
function save(){write20(pilot,profile)}
function say20(s,d=2.5){announce20=s;alarm20=d}
function award(value){profile.cash+=value;prize+=value;save()}
function miles20(){return (s/1000).toFixed(2)+' km'}
function stage20(q){
let i=Math.floor(q/1200)
if(mode===1)return [0,1,3][mod(i,3)]
if(mode===2)return [4,5][mod(i,2)]
return routeChoice[i]??mod(origin+i,16)}
function hasClock(){return ![2,3,8,9].includes(choice)}
function setupMode(){
mode=choice===10||choice===3?1:choice===11?2:0
if(choice===1)origin=[0,6,12][profile.cup%3]
if(choice===8)origin=0
length20=[0,2400+1200*(profile.cup%3),0,10800,0,3600,3600,2400,2400,2400,7200,4800][choice]
fight=[1,3,9].includes(choice)
runKey=modes[choice]+' · '+districts[stage20(0)]+' '+length20
}
function reset20(){
weatherMix.snow=weatherMix.dust=weatherMix.fog=lastWeatherClock=0;blurFrame=false;drops.length=0;stamp=0
routeChoice={};setupMode();restart();introTime=reduced?0:3.8;paid=false;prize=driftScore=accum20=dirty20=0;perfect=true;manualGear=ratioGear=1
wear.fill(0);heat=brakeTemp=dive=lean=spin20=fallTime=0;eventClock=-1;eventHit=signal20=finishReason=weatherEvent='';alarm20=0
capture=[];recordAt=0;bestGhost=choice===8?ghost34():null;ghostAt=0;clock=0;phase=choice===6?Math.PI:0;wet=choice===5?1:0;weather=choice===5?1:-1
resetClimate42();makePlayer();init43();resetOpponents();renderVehicles()
profile.attempts++;save();setStation(profile.station)
}

window.addEventListener("pagehide",()=>{if(profile)save()})
