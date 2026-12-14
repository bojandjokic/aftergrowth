let screens=['Trka','Garaža','Tuning','Profil','Opcije']
function visibleHUD(show){for(let el of document.querySelectorAll('aside,section,footer,article,nav,center,#touch,#rainFX,#info20'))el.style.visibility=show?'':'hidden'}
function btn20(label,action,active=false,extra=''){let el=document.createElement('button');el.className=active?'chosen':'';el.innerHTML='<b>'+label+'</b><span>'+extra+'</span>';el.onclick=action;list20.append(el);return el}
function hint20(text){let el=document.createElement('p');el.textContent=text;list20.append(el)}
function title20(text){let el=document.createElement('small');el.textContent=text;list20.append(el)}
function spend20(amount,fn){if(profile.cash<amount){notice20.textContent='Nedostaje '+(amount-profile.cash)+' €';return}profile.cash-=amount;fn();save();refresh20()}
function showModel(){
index9=selected;select9(0);applyLook(exhibit,selected);pitch9=.21;az=.66
}
function refresh20(){
tabs20.replaceChildren();list20.replaceChildren();notice20.textContent=saveOK?'':'Čuvanje je nedostupno u ovom browseru.'
screens.forEach((txt,id)=>{let b=document.createElement('button');b.textContent=txt;if(id===tab)b.className='chosen';b.onclick=()=>{tab=id;refresh20()};tabs20.append(b)})
driver20.textContent=profile.name;money20.textContent=profile.cash.toLocaleString('de-DE')+' €'
let model=lineup[selected],spec=limits(selected),owned=profile.owned.includes(selected),config=tune(selected)
model20.textContent=model.name;class20.textContent='KLASA '+vehicleClass(selected)+'   /   '+spec[0]+' KM/H   /   '+(owned?'U GARAŽI':prices[selected]+' €')
routeLabel.textContent=tab===0?'PRVENSTVO '+(1+profile.cup%3)+' / 03   •   '+(mode?circuits[mode]:districts[origin]):'APEX:UNBOUNDED  /  '+screens[tab].toUpperCase()
heading20.textContent=tab===0?modes[choice]:model.name
sub20.textContent=tab===0?introText[choice]:'Motor '+config.lv[0]+'/3   ·   Turbo '+config.lv[1]+'/3   ·   Kočnice '+config.lv[3]+'/3'
if(model.imported)class20.textContent+='  ·  '+model.credit+'  /  '+model.license
if(tab===0){
title20('IZBOR REŽIMA')
modes.forEach((label,i)=>btn20(label,()=>{choice=i;routeChoice={};setupMode();refresh20()},choice===i,String(i+1).padStart(2,0)))
if(![1,3,8,10,11].includes(choice)){
title20('POČETNA ETAPA');let el=document.createElement('select');districts.forEach((d,i)=>el.add(new Option(d,i)));el.value=origin;el.onchange=()=>{origin=Number(el.value);refresh20()};list20.prepend(el);list20.prepend(list20.lastChild)}
if(choice===8)hint20(read20('ghost'+pilot,null)?'Najbolja vožnja je spremna.':'Prvo završi trku za snimanje duha.')}
if(tab===1){
const vehicleButton=(m,i)=>btn20(vehicleClass(i)+'　'+m.name,()=>{selected=i;showModel();refresh20()},i===selected,profile.owned.includes(i)?'✓':prices[i]+' €')
for(let [title,ids] of [['RALLY & GTI',[27,28,29,30,37]],['SPORT & GT',[39,40,41,42,43,22]],['KLASICI',[31,32,20,21,33,34,35,36,38,44,45,24,25,26]]]){
 title20(title+'  /  '+ids.length);for(let i of ids)vehicleButton(lineup[i],i)
}
title20('RANIJI MODELI  /  04');vehicleButton(lineup[11],11)
lineup.slice(18).forEach((m,i)=>{if(!m.imported)vehicleButton(m,i+18)})
title20('OSTALA VOZILA')
lineup.slice(0,18).forEach((m,i)=>{if(i!==11)vehicleButton(m,i)})
if(owned&&!model.classic&&selected!==6&&selected!==17)btn20('Prodaj vozilo',()=>{if(confirm('Prodaj '+model.name+'?'))spend20(-Math.floor(prices[selected]*.65),()=>{profile.owned=profile.owned.filter(i=>i!==selected);selected=profile.pick=6;showModel()})},false,Math.floor(prices[selected]*.65)+' €')
hint20('Strelice ispod modela menjaju vozilo. Izabrano vozilo voziš u sledećoj trci.')}
if(tab===2){
if(selected===17)hint20('Ferrari 458 Italia · vicent091036 · CC BY 4.0 · prilagođen model')
if(!owned)hint20('Kupi vozilo za nadogradnje.')
else{
title20('NADOGRADNJE · TRI NIVOA')
kitNames.forEach((name,i)=>{let lv=config.lv[i],cost=(lv+1)*[800,650,420,380,320,600][i];let b=btn20(name+' '+lv+'/3',()=>spend20(cost,()=>config.lv[i]++),false,lv===3?'MAX':cost+' €');b.disabled=lv===3})
hint20('Maks. brzina '+spec[0]+' km/h · ubrzanje '+spec[1]+' m/s²')
if(!model.imported||model.paintable){let color=document.createElement('input');color.type='color';color.value=config.color||'#ff7517';color.onchange=()=>{config.color=color.value;save();showModel()};title20('BOJA KAROSERIJE');list20.append(color)
if(!model.imported||model.rims)btn20('Felne',()=>{config.rim=(config.rim+1)%4;save();showModel();refresh20()},false,['Fabričke','Grafit','Bronza','Hrom'][config.rim])}
if(!model.classic&&!model.bike&&model.len!==8)btn20('Sportski spojler',()=>{config.wing=!config.wing;save();showModel();refresh20()},config.wing)
if(!model.imported){title20('TABLICA');let plate=document.createElement('input');plate.type='text';plate.maxLength=8;plate.value=config.plate;plate.onchange=()=>{config.plate=plate.value.toUpperCase();save();showModel()};list20.append(plate)}
hint20('Klasa S se otključava na Linea RS uz motor i turbo na nivou 3.')}}
if(tab===3){
for(let i=0;i<3;i++)btn20('Profil '+(i+1),()=>{pilot=i;write20('active',pilot);profile=load20();selected=profile.pick;choice=0;origin=0;setupMode();quality20();showModel();refresh20()},pilot===i)
let el=document.createElement('input');el.type='text';el.maxLength=20;el.value=profile.name;el.onchange=()=>{profile.name=el.value||'Vozač';save();refresh20()};list20.append(el)
hint20(profile.km.toFixed(1)+' km · '+profile.wins+' pobeda · '+Math.floor(profile.cup/3)+' pehara')
title20('LIČNI REKORDI')
for(let [key,value] of Object.entries(profile.records))hint20(key+'  /  '+value)
if(!Object.keys(profile.records).length)hint20('Završi trku ili postavi rekord u kilometraži.')}
if(tab===4){
title20('3D MODELI · IZVORI')
for(let model of [...balkanCars,...transport31].filter(m=>m.imported)){
if(!model.source){hint20(model.name+' · '+model.credit);continue}const link=document.createElement('a');link.href=model.source;link.textContent=model.name+' · '+model.credit+' · '+model.license;link.target='_blank';link.rel='noopener';link.style.cssText='color:#baff55;display:block;padding:6px';list20.append(link)}
hint20('BMW E36 Sedan · Quore · CC BY-NC 4.0 · samo za nekomercijalnu upotrebu. https://creativecommons.org/licenses/by-nc/4.0/ · Sketchfab / Objaverse · Prilagođene razmere, materijali i animacija točkova.')

title20('GRAFIKA')
hint20('Ferrari 458 Italia · vicent091036 · CC BY 4.0 · prilagođena geometrija i materijali. HDRI i teksture · Poly Haven · CC0.')
for(let [label,url] of [['Model','https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],['Poly Haven','https://polyhaven.com/']]){let a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener';a.style.cssText='color:#baff55;margin:5px 9px;font-size:12px';list20.append(a)}
;['Low','Medium','High','Ultra'].forEach((label,i)=>btn20(label,()=>{profile.quality=i;save();quality20();refresh20()},profile.quality===i))
btn20('Menjač',()=>{profile.manual=!profile.manual;save();refresh20()},false,profile.manual?'Ručni':'Automatski')
btn20('Ceo ekran',full20)
title20('RADIO · INSTRUMENTALNE PETLJE')
stations.forEach((label,i)=>btn20(label,()=>{if(i===6)mp320.click();else setStation(i);refresh20()},i===profile.station))
hint20('WASD vožnja · Shift turbo · Space drift · Q/E brzine · C kamera · X brisači · B kiša · N noć · T radio · H foto · P pauza · Esc meni. Gamepad: RT/LT, levi stik, A turbo, B drift, Y kamera.')}
launch.textContent=owned?'POKRENI   →':'KUPI   /   '+prices[selected]+' €'
launch.onclick=()=>{if(!owned){spend20(prices[selected],()=>profile.owned.push(selected));return}
profile.pick=driveId=selected;save();menuOpen=false;hub.hidden=true;visibleHUD(true);info20.hidden=false;keys={};audio();reset20();last=performance.now();window.focus()}
}
function full20(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
function quality20(){R.setPixelRatio(min([.72,1,1.35,1.8][profile.quality],devicePixelRatio,2100/innerWidth));R.setSize(innerWidth,innerHeight);sun.castShadow=profile.quality>0;R.shadowMap.needsUpdate=true}
function openHub(){
finishBox.hidden=true;photoBar.hidden=true;replaying=photo=false;menuOpen=true;paused=true;menuClock=0;keys={};if(vol)vol.gain.value=0;if(windSound)windSound.gain.value=0;radioPlayer.pause()
visibleHUD(false);hub.hidden=false;selected=profile.pick;setupMode();showModel();refresh20()}
for(let [el,f] of [[prev20,-1],[next20,1]])el.onclick=()=>{selected=mod(selected+f,lineup.length);showModel();refresh20()}
function homeFrame(dt){
menuClock+=dt;az+=dt*.12;viewCam.aspect=innerWidth/innerHeight;viewCam.updateProjectionMatrix()
let model=lineup[selected],L=model.len||4.9,D=(model.bike?5.05:L*1.45)*max(1.02,2.19/viewCam.aspect),h=model.bike?.96:L>6?1.52:.78
viewCam.position.set(D*sin(az),h+D*.24,D*cos(az));viewCam.lookAt(0,h,0)
viewCam.setViewOffset(innerWidth,innerHeight,-left20.offsetWidth/2,0,innerWidth,innerHeight);renderStudio22();viewCam.clearViewOffset()}
