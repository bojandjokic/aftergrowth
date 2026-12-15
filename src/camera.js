let wipers=1,backCamera=new T.PerspectiveCamera(60,4,1,180),mirror=document.createElement('canvas'),mirrorContext=mirror.getContext('2d')
mirror.width=320;mirror.height=80
function position20(){
if(photo){
let ang=camAngle+heading(s,quick)
C.position.copy(car.position).add(new V(sin(ang)*7*zoom20,camPitch*8*zoom20+1,cos(ang)*7*zoom20))
C.lookAt(car.position.clone().add(new V(0,.82,0)));C.fov=49;C.updateProjectionMatrix()}
else if(orbit===4){
let h=lineup[driveId].bike?1.71:lineup[driveId].len>6?2.14:1.29
C.position.copy(path(s+.33,lane,quick));C.position.y+=h+dive*.4
C.lookAt(new V(C.position.x-23*sin(car.rotation.y),path(s+23,lane,quick).y+h+.42,C.position.z-23*cos(car.rotation.y)));C.rotateZ(lean*.41);C.fov=76;C.updateProjectionMatrix()}
sky.position.copy(C.position)}
function drawMirror(){
if(orbit!==4||photo||mirrorFrame++%3!==0)return
backCamera.position.copy(path(s-1.5,lane,quick));backCamera.position.y+=1.74
backCamera.lookAt(new V(car.position.x+25*sin(car.rotation.y),path(s-25,lane,quick).y+1.48,car.position.z+25*cos(car.rotation.y)))
let W=min(360,innerWidth),H=W/4
R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.setScissorTest(true);R.render(S,backCamera)
let scale=R.getPixelRatio();mirrorContext.setTransform(-1,0,0,1,320,0)
mirrorContext.drawImage(R.domElement,0,R.domElement.height-H*scale,W*scale,H*scale,0,0,320,80)
R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight)}
function cockpit(day,tunnel){
if(orbit!==4||photo)return
let moto=lineup[driveId].bike
if(!moto&&cabinArt.naturalWidth)return renderCabin(day,tunnel)
fx.save();fx.fillStyle='#10141a'
if(moto){fx.fillRect(118,75,179,55);fx.fillRect(728,75,179,55);fx.drawImage(mirror,0,0,160,80,123,80,169,45);fx.drawImage(mirror,160,0,160,80,733,80,169,45)}
else{fx.fillRect(390,50,244,69);fx.drawImage(mirror,396,55,232,58)
for(let j of [-1,1]){fx.beginPath();fx.moveTo(512+345*j,0);fx.lineTo(512+512*j,365);fx.lineTo(512+512*j,469);fx.lineTo(512+311*j,0);fx.fill()}
if(wipers&&wet>.16){
let f=clock*(wipers===2?7:4),ang=1.11*sin(f)
for(let x of [259,740]){fx.save();fx.translate(x,488);fx.rotate(ang);fx.fillRect(-4,-327,8,325);fx.fillRect(-9,-346,18,210);fx.restore()}
drops=drops.filter(p=>![259,740].some(x=>hypot(p.X-x,488-p.Y)<340&&abs(Math.atan2(p.X-x,488-p.Y)-ang)<.22))}}
fx.beginPath();fx.moveTo(0,520);fx.quadraticCurveTo(512,moto?455:336,1024,520);fx.lineTo(1024,576);fx.lineTo(0,576);fx.fill()
fx.save();fx.translate(512,574);fx.rotate(steer*1.55)
if(moto){fx.fillStyle='#656a79';fx.fillRect(-300,-56,600,18);fx.fillStyle='#161925';for(let j of [-1,1])fx.fillRect(j*278-52,-65,104,36)}
else{fx.beginPath();fx.arc(0,0,128,0,7);fx.strokeStyle='#252a35';fx.lineWidth=21;fx.stroke();fx.fillStyle='#baff55';fx.fillRect(-6,-138,12,21);fx.fillStyle='#464b55';fx.fillRect(-128,-14,256,24)}
fx.restore()
for(let j of [-1,1]){
let x=512+j*61,y=506;fx.fillStyle='#06091a';fx.beginPath();fx.arc(x,y,48,0,7);fx.fill()
fx.beginPath();fx.arc(x,y,43,2.34,2.34+4.68*(j===1?v/90:rpm/8300));fx.strokeStyle='#baff55';fx.lineWidth=4;fx.stroke()
fx.fillStyle='white';fx.font='bold 18px monospace';fx.textAlign='center';fx.fillText(String(j===1?Math.round(v*3.6):Math.round(rpm)),x,y);fx.font='11px monospace';fx.fillText(j===1?'KM/H':'RPM',x,y+17)}
fx.fillStyle='white';fx.font='bold 20px monospace';fx.fillText(ratioGear,512,521);fx.restore()}
function extraWeather(){
if(photo)return
if(weatherMix.snow>.001){fx.globalAlpha=min(1,weatherMix.snow*3);fx.fillStyle='#ffffffb0';for(let i=0;i<340*weatherMix.snow;i++){let x=mod(i*77+clock*(22+i%27),1024),y=mod(i*73+clock*(65+i%31*4),576);fx.fillRect(x,y,1+i%3,1+i%3)}}
for(const key of ['fog','dust'])if(weatherMix[key]>.001){
fx.fillStyle=key==='dust'?'#c478302e':'#b6c6cec0';fx.globalAlpha=.38*weatherMix[key];fx.fillRect(0,0,1024,576)}
fx.globalAlpha=1
}
function takePhoto(){
if(!photo&&!replaying)return
R.render(S,C);let a=document.createElement('a');a.href=R.domElement.toDataURL('image/png');a.download='Aftergrowth-'+Date.now()+'.png';a.click()}
snap20.onclick=takePhoto;return20.onclick=exitCamera
function exitCamera(){
if(replaying){replaying=false;photoBar.hidden=true;visibleHUD(true);finishBox.hidden=false;return}
photo=false;paused=returnPause;visibleHUD(true);photoBar.hidden=true;last=performance.now()}
function photoMode(){photo=true;keys={};returnPause=paused;paused=true;visibleHUD(false);photoBar.hidden=false;playInfo.textContent='Rotacija mišem · točkić za zumiranje'}
R.domElement.onpointerdown=e=>{if(photo){camDrag=[e.clientX,e.clientY];R.domElement.setPointerCapture(e.pointerId)}}
R.domElement.onpointermove=e=>{if(photo&&camDrag){camAngle-=(e.clientX-camDrag[0])*.009;camPitch=clamp(camPitch+(e.clientY-camDrag[1])*.006,-.02,1.6);camDrag=[e.clientX,e.clientY]}}
R.domElement.onlostpointercapture=()=>camDrag=null
R.domElement.onwheel=e=>{if(photo)zoom20=clamp(zoom20+e.deltaY*.001,.53,2.4)}
let padEdge=[]
function controller(){
let p;try{p=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}if(!p){keys.padGas=keys.padBrake=keys.padBoost=keys.padSlide=false;padEdge=[];gamepadTurn=0;return}
let k=i=>!!p.buttons[i]?.pressed
for(let [j,action] of [[3,'c'],[9,'p'],[4,'q'],[5,'e']]){if(k(j)&&!padEdge[j])input(action,true);padEdge[j]=k(j)}
keys.padGas=k(7);keys.padBrake=k(6);keys.padBoost=k(0);keys.padSlide=k(1);gamepadTurn=abs(p.axes[0])>.12?p.axes[0]:0}

const cabinArt=new Image()
cabinArt.src='assets/cockpit.webp'
let cabinLight=1
function renderCabin(day,tunnel){
 const g=fx
 g.save()
 const rect=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function line(x,y,X,Y,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 }
 function label(t,x,y,size,c='#fff',align='center'){
  g.font='bold '+size+'px Arial,sans-serif';g.textAlign=align;g.fillStyle=c;g.fillText(t,x,y)
 }
 let tint=g.createLinearGradient(0,0,0,395)
 tint.addColorStop(0,'#031220bb');tint.addColorStop(.28,'#113b4b0c');tint.addColorStop(.83,'#ccedff00');tint.addColorStop(1,'#daefff28')
 g.fillStyle=tint;g.fillRect(0,0,1024,395)
 if(wipers&&wet>.16){
  let f=clock*(wipers===2?7:4),ang=.27+1.10*sin(f)
  for(let x of [194,652]){
   g.save();g.translate(x,431);g.rotate(ang)
   line(0,0,0,-199,5,'#10141b');line(-1,0,-1,-199,1,'#667381')
   line(0,-88,0,-329,7,'#11151b');line(2,-88,2,-329,1,'#455466');g.restore()
  }
  drops=drops.filter(p=>![194,652].some(x=>hypot(p.X-x,431-p.Y)<330&&abs(Math.atan2(p.X-x,431-p.Y)-ang)<.19))
 }
 // Live, horizontally reversed rear view with a recessed bevel.
 rect(499,-8,26,39,5,'#14151a');rect(390,17,244,69,12,'#535660')
 rect(391,18,242,68,11,'#090a0f')
 g.save();rect(397,23,230,57,7,'#192634');g.clip()
 g.drawImage(mirror,397,23,230,57);g.fillStyle='#96dfff10';g.fillRect(397,23,230,57);g.restore()
 rect(507,82,10,2,1,'#86ed8b')
 // Keep the center console circular on wide monitors. Stretch only the outer trim.
 const sy=.49,sx=clamp(sy*innerHeight/innerWidth*16/9,.37,.62)
 const shift=clamp(lean*48,-5,5),y0=576-941*sy+min(0,dive*28)
 const left=512+shift-596*sx,right=512+shift+596*sx
 cabinLight+=(clamp(tunnel?.31:.38+.62*day-wet*.14,.25,1)-cabinLight)*.15
 g.save()
 g.filter='brightness('+Math.round(100*cabinLight)+'%)'
 g.drawImage(cabinArt,0,0,240,941,0,y0,left,578-y0)
 g.drawImage(cabinArt,1432,0,240,941,right,y0,1024-right,578-y0)
 g.translate(512+shift,y0);g.scale(sx,sy);g.translate(-836,0)
 g.drawImage(cabinArt,240,0,1192,941,240,0,1192,941)
 // Sample the actual leather around the rim. Keep the paddles and instruments fixed.
 const turn=steer*.34
 if(abs(turn)>.001){
  g.save();g.translate(836,1061)
  g.beginPath();g.arc(0,0,585,-pi/2-.43,-pi/2+.43);g.arc(0,0,507,-pi/2+.43,-pi/2-.43,true);g.clip()
  g.rotate(turn);g.drawImage(cabinArt,-836,-1061);g.restore()
  g.save();g.beginPath();g.ellipse(836,1010,220,215,0,0,TAU);g.clip()
  g.translate(836,1010);g.rotate(turn);g.drawImage(cabinArt,-836,-1010);g.restore()
 }
 g.restore()
 g.translate(512+shift,y0);g.scale(sx,sy);g.translate(-836,0)
 // Recessed edge, hidden lamps under the lip and faint reflection on the glass.
 const night=clamp((.91-cabinLight)/.56,0,1)
 function dialLight(r){
  g.save()
  g.beginPath();g.arc(0,0,r,0,TAU);g.clip()
  g.fillStyle='rgba(0,4,10,'+(.55*night)+')';g.fillRect(-r,-r,2*r,2*r)
  const rim=g.createRadialGradient(0,0,r*.68,0,0,r)
  rim.addColorStop(0,'#00000000');rim.addColorStop(.87,'#00000028');rim.addColorStop(1,'#00010ac9')
  g.fillStyle=rim;g.fillRect(-r,-r,2*r,2*r)
  if(night>.001){
   g.globalAlpha=night;g.globalCompositeOperation='screen'
   const pool=g.createRadialGradient(0,r*1.08,0,0,r*1.08,r*1.65)
   pool.addColorStop(0,'#ffd59892');pool.addColorStop(.26,'#ffb5794a');pool.addColorStop(.6,'#ffa45e15');pool.addColorStop(1,'#e69e6000')
   g.fillStyle=pool;g.fillRect(-r,-r,2*r,2*r)
   for(let side of [-1,1]){
    const x=side*r*.46,y=r*.93
    const light=g.createRadialGradient(x,y,0,x,y,r*.48)
    light.addColorStop(0,'#ffe6bdbf');light.addColorStop(.32,'#ffb56442');light.addColorStop(1,'#ff9e4b00')
    g.fillStyle=light;g.fillRect(-r,0,2*r,r)
   }
   g.beginPath();g.arc(0,0,r-1,.28*pi,.72*pi);g.lineWidth=2;g.strokeStyle='#ffdcac9c';g.stroke()
  }
  g.restore()
 }
 function glass(r){
  g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip()
  const sheen=g.createLinearGradient(-r*.35,-r,r*.2,r*.55)
  sheen.addColorStop(0,'#bbdfff2b');sheen.addColorStop(.43,'#bbdfff09');sheen.addColorStop(.44,'#ffffff00')
  g.globalAlpha=1-night*.76;g.fillStyle=sheen;g.fillRect(-r,-r,2*r,2*r)
  g.restore()
 }
 function pointer(a,r){
  g.save();g.rotate(a)
  g.beginPath();g.moveTo(-r*.17,-r*.035);g.lineTo(r,-1.15);g.lineTo(r,1.15);g.lineTo(-r*.17,r*.035);g.closePath()
  g.shadowColor='#ff2e13';g.shadowBlur=2+night*5;g.fillStyle='#ff3420';g.fill()
  g.shadowBlur=0;line(0,-1,r*.96,-.4,1.25,'#ffb290')
  g.rotate(-a)
  const cap=g.createLinearGradient(-4,-9,4,9)
  cap.addColorStop(0,'#c5ced4');cap.addColorStop(.45,'#4b5257');cap.addColorStop(1,'#101216')
  const h=r*.10
  rect(-h,-h,h*2,h*2,h,cap);rect(2-h,2-h,h*2-4,h*2-4,h-2,'#11151a')
  g.restore()
 }
 const ice=night>.45?'#ffe8ca':'#ebf7ff',amber='#ffc545',red='#ff402e'
 function display(x){
  const glow=g.createLinearGradient(0,663,0,804);glow.addColorStop(0,'#1b2935');glow.addColorStop(1,'#03060b')
  rect(x,665,145,133,6,glow)
 }
 display(987)
 // Left speedometer, one division per 10 km/h.
 g.save();g.translate(603,730)
 const face=g.createRadialGradient(0,-12,0,0,0,79)
 face.addColorStop(0,'#344151');face.addColorStop(.83,'#0d131a');face.addColorStop(.94,'#040609')
 face.addColorStop(.96,'#b5bac0');face.addColorStop(1,'#22242a')
 rect(-79,-79,158,158,79,face)
 dialLight(74)
 const velocity=Math.max(0,v*3.6)
 const sweep=k=>pi*(.76+1.48*clamp(k/360,0,1))
 for(let k=0;k<=360;k+=10){
  const a=sweep(k),major=k%60===0,r=major?59:k%30===0?62:65,c=k>=300?red:ice
  line(r*cos(a),r*sin(a),71*cos(a),71*sin(a),major?3:1.4,c)
  if(major)label(k,47*cos(a),47*sin(a)+5,16,c)
 }
 pointer(sweep(velocity),65)
 label(Math.round(velocity),0,31,22,ice);label('km/h',0,48,13,ice);glass(74)
 g.restore()
 g.save();g.translate(1059,701)
 const frac43=car43.fuel/car43.tank
 for(let k=0;k<=8;k++){
  let a=pi*(1.11+k*.78/8)
  line(41*cos(a),41*sin(a)+13,49*cos(a),49*sin(a)+13,k%4?1.6:3,k<2?red:ice)
 }
 label('E',-56,9,16,red);label('F',56,9,16,ice)
 g.translate(0,13);pointer(pi*(1.11+.78*frac43),39)
 label(car43.fuel.toFixed(1)+' L',0,21,16,frac43<.12?red:ice);g.restore()
 label((profile.manual?'M':'D')+ratioGear,1024,761,25,ice)
 label(Math.round(heat+27)+'°C',1093,761,18,heat>88?red:amber)
 label('DMG '+damage+'%',1060,786,16,damage>60?red:ice)
 g.translate(834,697)
 const dial=g.createRadialGradient(0,0,9,0,0,121)
 dial.addColorStop(0,'#2f3741');dial.addColorStop(.78,'#0e131c');dial.addColorStop(1,'#202936')
 g.fillStyle=dial;g.beginPath();g.arc(0,0,120,0,TAU);g.fill()
 dialLight(120)
 const angle=num=>2.48+num*.56
 for(let i=0;i<=40;i++){
  let a=angle(i/5),r=i%5?106:96,col=i>=35?red:ice
  line(cos(a)*r,sin(a)*r,114*cos(a),114*sin(a),i%5?1.7:4,col)
  if(i%5===0)label(i/5,80*cos(a),80*sin(a)+9,24,col)
 }
 label('RPM × 1000',0,-35,13,'#cedbe4')

 pointer(angle(clamp(rpm/1000,0,8.2)),109)
 // The saved profile distance includes driving in every camera view.
 const meters=Math.floor(profile.km*1000+1e-7)
 const km=String(Math.floor(meters/1000)).padStart(4,'0')+','+String(meters%1000).padStart(3,'0')
 rect(-43,19,86,23,3,night>.4?'#9a7859':'#53616e')
 rect(-42,20,84,21,2,'#080e13')
 g.fillStyle=ice;g.font='bold 16px monospace';g.textAlign='center';g.fillText(km,0,36,79)
 label('ODO  km',0,56,12,ice)
 for(let i=0;i<12;i++)rect(-41+i*7,67,5,6,1,i<charge*12?(night>.45?'#b9d885':'#baff56'):'#394654')
 label('BOOST',0,88,11,ice)
 glass(120)
 g.restore()
}
