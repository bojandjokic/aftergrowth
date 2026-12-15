// Touring fleet. Keep source metadata and mechanical settings independent of showroom names.
const titles43=['Iridane Vesper GT','Zerune RR','Zerune Tor','Zerune Nox','Zerune SC','Zerune MX','Orvani Piko','Orvani Duna','Tervano Haul','Tervano Urban','Valdoro Quattro','Kairen Sora TT','Tervano T8','Tervano Costa','Orvani Mini','Orvani Maris','Tervano Ridge','Veloria Scia V8','Orvani Patrol','Orvani Flora','Rhevin Compact','Mervane Regent','Rhevin Falk S','Aurenza Arc','Rhevin Patrol','Tavrek Ridge','Aurenza Arc LX','Verlune Pico R','Brayton Vortex','Valdoro Saetta','Verlune Flash','Valdoro Uno','Kairen Raiko R','Tavrek Dars','Rhevin Sprint','Mervane Baron','Rhevin Falk','Rhevin Falk RX','Tavrek Grand','Virello Furia','Soraki Wisp','Eisven Sturm GT']
lineup.forEach((m,i)=>{m.original43=m.name;m.name=titles43[i]})
const price43=[30,27,34,36,28,32],tyres43=['Drumske','Letnje','Kišne','Zimske']
let car43,parking43=null,filling43=null,paint43=[],flow43=0,lastSave43=0
function init43(){
 const [tank,litres]=({0:[56,3],11:[70,3],17:[86,4.5],22:[55,2.3],27:[50,1.6],28:[60,2],29:[57,2],30:[45,1.4],32:[65,2.6],37:[55,2.5],39:[100,5.2],40:[63,2.2],41:[75,3.6]})[driveId]
 profile.tour43??={}
 car43=profile.tour43[driveId]??={fuel:tank*.72,tyre:0,dirt:0,spares:0}
 Object.assign(car43,{tank,litres})
 parking43=filling43=null;lastSave43=flow43=0;paint43=[]
 player20.traverse(o=>{
  let m=o.material
  if(!o.isMesh||!m?.color||m.transparent||m.isMeshBasicMaterial||/rim|tire|wheel|glass/i.test(o.name))return
  if(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.userData.basePaint){
   o.material=m.clone();paint43.push([o.material,m.color.clone()])
  }
 })
 dirt43()
}
function dirt43(){
 for(let [m,c] of paint43)m.color.copy(c).lerp(new T.Color(0x876745),car43.dirt*.49)
}
function burn43(dt,gas,boost){
 let a=car43,speed=max(0,v),load=gas?(boost?1.48:1):0
 let grade=clamp((base(s+4).y-base(s).y)/4,-.22,.22)
 // Approximate litres/hour from engine size, speed, load, gradient and engine braking.
 flow43=a.fuel<=0?0:!gas&&speed>9&&rpm>1800?0:
 (.34+.195*a.litres)+load*((3.3+a.litres*1.04+speed*speed*.0032+max(0,grade)*motion40.spec.mass*.008)*speed*.036+(rpm/6000)**2*a.litres*3.4)
 a.fuel=max(0,a.fuel-flow43*dt/3600)
 a.dirt=min(1,a.dirt+speed*dt*(.000013+mud42.value*.00019+(zone(s)===2?.000068:0)))
 if(clock-lastSave43>4){lastSave43=clock;dirt43();save()}
}
function grip43(){
 let snow=max(snow42.value,weatherMix.snow),water=film42
 return [1,1.065-.19*water-.28*snow,.96+.22*water-.09*snow,.92+.05*water+.4*snow][car43.tyre]
}
function patch43(){
 let i=motion40.flat>=0?motion40.flat:wear.indexOf(Math.max(...wear))
 wear[i]=0;motion40.flat=-1
}
function help43(){
 if(!n||done||paused||photo||menuOpen||servicing||inspect||parking43||replaying)return
 if(v>1){say20('Zaustavi vozilo za pomoć · Y');return}
 if(choice===4){say20('Survival · servis isključen');return}
 if(profile.cash<1500){say20('Pomoć košta 1.500 $');return}
 if(!damage&&motion40.flat<0&&car43.fuel>=car43.tank-.01){say20('Vozilo je ispravno');return}
 if(!confirm('Pomoć na putu · 1.500 $\nPopravka, gume i do 10 L goriva?'))return
 profile.cash-=1500;car43.fuel=min(car43.tank,car43.fuel+10);restore11();wear.fill(0);dirty20=0;v=0;save();say20('Pomoć na putu · −1.500 $')
}
const shop43=document.createElement('div')
document.body.append(shop43)
document.head.insertAdjacentHTML('beforeend','<style>#shop43{position:fixed;right:2vw;touch-action:pan-y;top:50%;transform:translateY(-50%);width:min(362px,92vw);max-height:94vh;overflow:auto;box-sizing:border-box;padding:16px;background:linear-gradient(150deg,#192137f7,#0b1021fa);border-top:3px solid #ff837c;z-index:48;color:white;font:14px Arial;text-align:left;box-shadow:0 15px 60px #05051480}#shop43 strong{color:#ffad78;font:italic 900 22px Arial}#shop43 small{display:block;font:12px Arial;letter-spacing:.3px;color:#a8c9dc;margin:7px 0}#shop43 button,#shop43 select{box-sizing:border-box;width:100%;margin:2px 0;padding:7px 10px;font:600 13px Arial;text-align:left;background:#25314a;color:white;border:0;cursor:pointer;line-height:16px}#shop43 button:hover:not(:disabled){background:#415576}#shop43 button:disabled{opacity:.45}#shop43 b{float:right;color:#c8ff79;font:700 14px Arial;letter-spacing:0;line-height:16px;position:static}#shop43 progress{accent-color:#ff9f6d;width:100%}#shop43 .go43{background:#bbfa70;color:#101728;text-align:center;margin-top:10px}</style>')
shop43.id='shop43';shop43.hidden=true
function pump43(){
 fuelRefresh35()
 const a=car43,rate=price43[zone(s)],qty=min(10,Math.floor((a.tank-a.fuel)*100+.0001)/100),price=Math.round(qty*rate*10)/100
 let locked=choice===4,damaged=motion40.flat>=0||wear.some(x=>x>=1)
 service.style.display='none';shop43.hidden=false
 shop43.innerHTML='<strong>R / DRIVE　24H</strong><b>'+profile.cash.toFixed(2)+' $</b><small>'+districts[stage20(s)]+'　·　'+(hasClock()?left.toFixed(1)+' s':'Slobodna vožnja')+'　·　Šteta '+damage+'%</small><progress max="'+a.tank+'" value="'+a.fuel+'"></progress><small>'+a.fuel.toFixed(2)+' / '+a.tank+' L　·　'+(rate/10).toFixed(2)+' $/L　·　'+tyres43[a.tyre]+'</small>'
 function row(name,cost,fn,off=false,tag=''){
  let el=document.createElement('button')
  el.innerHTML='<b>'+(tag||cost+' $')+'</b>'+name;el.disabled=off||profile.cash<cost
  el.onclick=()=>{if(!atFuel35||filling43||el.disabled||profile.cash<cost)return
   profile.cash=Math.round((profile.cash-cost)*100)/100;fn();save()
   if(atFuel35&&!filling43)pump43()
  };shop43.append(el);return el
 }
 row(qty?'Sipaj '+qty+' L':'Pun rezervoar',price,()=>{
  filling43={start:a.fuel,qty,t:0}
  shop43.innerHTML='<strong>TOČENJE GORIVA</strong><svg width="100%" height="88" viewBox="0 0 320 88"><path d="M26 56V15H6M25 24Q48 16 53 39L56 71H85" fill="none" stroke="#8294b9" stroke-width="7"/><rect x="8" y="9" width="35" height="65" rx="5" fill="#ff996e"/><rect x="14" y="16" width="23" height="18" fill="#101829"/><path d="M75 74L89 51H112L128 64" fill="none" stroke="#cbfb80" stroke-width="8"/><path d="M129 64H264" stroke="#ffba75" stroke-width="5" stroke-dasharray="10 5"><animate attributeName="stroke-dashoffset" from="30" to="0" dur=".5s" repeatCount="indefinite"/></path><rect x="250" y="20" width="58" height="54" rx="7" fill="none" stroke="#cbfb80" stroke-width="3"/><rect x="254" y="69" width="50" height="1" fill="#ff9861"><animate attributeName="height" from="1" to="46" dur="2.6s" fill="freeze"/><animate attributeName="y" from="69" to="24" dur="2.6s" fill="freeze"/></rect></svg><small></small><progress max="1"></progress>'
 },!qty)
 row('T　Dodaj 25 sekundi',1000,()=>left+=25,!hasClock())
 row('Popravi jednu gumu',100,patch43,locked||!damaged)
 let select=document.createElement('select')
 tyres43.forEach((name,i)=>select.add(new Option(name+(i===a.tyre?' · montirane':''),i)))
 select.value=snow42.value>.15?3:film42>.2?2:1;shop43.append(select)
 row('Montiraj četiri nove gume',600,()=>{a.tyre=Number(select.value);wear.fill(0);motion40.flat=-1},locked)
 row('Rezervni far · na stanju '+a.spares,150,()=>a.spares++,locked)
 row('Ugradi rezervni far',0,()=>{a.spares--;motion40.lamp[motion40.lamp[0]<1?0:1]=1},locked||!a.spares||motion40.lamp.every(x=>x>=1),'Ugradnja')
 row('Pranje · prljavština '+Math.ceil(a.dirt*100)+'%',50,()=>{a.dirt=0;dirt43();cleanPreview43()},!a.dirt)
 row('F　Kompletna popravka',0,()=>leave11(true),fix11.disabled,'15 s')
 row('ENTER　NASTAVI VOŽNJU',0,()=>leave11(false),false,' ').className='go43'
}
function cleanPreview43(){
 if(!exhibit)return
 exhibit.traverse(o=>{if(o.userData.clean43)o.material.color.copy(o.userData.clean43)})
}
function park43(){
 if(!n||paused||done||menuOpen||servicing||photo||replaying||parking43||!fuelNear35())return
 parking43={t:0,v,s,lane};keys={};fuelBtn35.style.display='none'
}
function animate43(dt){
 if(parking43){
  const a=parking43,t=a.t=min(1,a.t+dt/1.25)
  v=a.v*(1-t)**2;s=a.s+a.v*1.25*(1-(1-t)**3)/3
  lane=a.lane+(10.4-a.lane)*t*t*(3-2*t);driveYaw=heading(s)-.25*sin(pi*t)
  draw()
  if(t>=1){
   parking43=null;enterFuel35();pump43()
   exhibit.traverse(o=>{let m=o.material;if(m?.color&&m.isMeshStandardMaterial&&!m.transparent){
    o.material=m.clone();o.userData.clean43=m.color.clone();o.material.color.lerp(new T.Color(0x876745),car43.dirt*.49)
   }})
  }
 }else if(filling43){
  let a=filling43;a.t=min(1,a.t+dt/2.6)
  car43.fuel=a.start+a.t*a.qty
  shop43.querySelector('progress').value=a.t
  shop43.querySelector('small').textContent='⛽  +'+(a.t*a.qty).toFixed(2)+' L　/　'+car43.fuel.toFixed(2)+' L'
  if(a.t>=1){filling43=null;save();pump43()}
 }
}
