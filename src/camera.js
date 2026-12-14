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
C.lookAt(path(s+23,lane+steer*.74,quick).add(new V(0,h+.42,0)));C.rotateZ(lean*.41);C.fov=76;C.updateProjectionMatrix()}
sky.position.copy(C.position)}
function drawMirror(){
if(orbit!==4||photo||mirrorFrame++%3!==0)return
backCamera.position.copy(path(s-1.5,lane,quick));backCamera.position.y+=1.74
backCamera.lookAt(path(s-25,lane,quick).add(new V(0,1.48,0)))
let W=min(360,innerWidth),H=W/4
R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.setScissorTest(true);R.render(S,backCamera)
let scale=R.getPixelRatio();mirrorContext.setTransform(-1,0,0,1,320,0)
mirrorContext.drawImage(R.domElement,0,R.domElement.height-H*scale,W*scale,H*scale,0,0,320,80)
R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight)}
function cockpit(){
if(orbit!==4||photo)return
let moto=lineup[driveId].bike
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
if(damage>54&&orbit===4){fx.strokeStyle='#ffffff77';fx.lineWidth=1;for(let j=0;j<9;j++){fx.beginPath();fx.moveTo(235,224);for(let k=1;k<=6;k++)fx.lineTo(235+cos(j*.69)*k*19+sin(j*k)*6,224+sin(j*.69)*k*16);fx.stroke()}}}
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
