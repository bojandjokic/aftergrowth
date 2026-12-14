const breeze20={value:0}
for(let mat of canopy)mat.onBeforeCompile=shader=>{
shader.uniforms.breeze=breeze20;shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(breeze*1.58+instanceMatrix[3].x*.6+uv.y*3.)*.019*uv.y*uv.y;')}
const river35=sea.clone()
for(let surface of [sea,river35]){
 surface.customProgramCacheKey=()=>surface===sea?'coast35':'river35'
 surface.onBeforeCompile=shader=>{
 shader.uniforms.waveTime=breeze20
 shader.vertexShader='uniform float waveTime;varying vec3 waterPt;varying float across;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwaterPt=position;across=uv.x;transformed.y+=.065*sin(position.z*.37+waveTime);')
 shader.fragmentShader='varying vec3 waterPt;varying float across;uniform float waveTime;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 p=waterPt.xz;
 float t=waveTime;
 float a=sin(p.x*1.4+p.y*.64+t*1.8+sin(p.y*.54-t));
 float b=sin(p.y*3.4+p.x*.55+t*2.1+sin(p.x*2.1+t)+a);
 float fine=sin(p.x*6.1-p.y*8.7+b*2.+t*3.)*.35+.4*b+.25*a;
 float shore=${surface===sea?'across*162.':'min(across,1.-across)*43.'};
 vec3 tint=${surface===sea?'mix(vec3(.04,.49,.46),vec3(.012,.097,.197),smoothstep(0.,36.,shore))':'mix(vec3(.17,.36,.23),vec3(.025,.154,.138),smoothstep(0.,12.,shore))'};
 vec3 eye=normalize(cameraPosition-waterPt);
 float skyReflect=pow(1.-clamp(abs(eye.y)+fine*.09,0.,1.),3.);
 float crest=smoothstep(.73,.98,fine);
 float foam=(1.-smoothstep(1.,4.7,shore+.54*a))*smoothstep(.17,.72,fine+.42*sin(shore*2.+t*1.8+a));
 vec3 light35=clamp(outgoingLight.ggg*1.9,vec3(.045),vec3(1.35));
 outgoingLight=(mix(tint*(1.+fine*.31),vec3(.43,.65,.83),skyReflect*.65)+vec3(foam*.58+crest*.38))*light35;
 #include <opaque_fragment>`)}
}
const drain=graphic(256,256,g=>{g.fillStyle='#444853';g.fillRect(0,0,256,256);g.strokeStyle='#101520';g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.arc(128,128,119-i*8,0,TAU);g.stroke()}for(let i=0;i<9;i++){g.beginPath();g.moveTo(72,57+i*18);g.lineTo(184,57+i*18);g.stroke()}},false)
const coverGeo=new T.CircleGeometry(.5,24);coverGeo.rotateX(-pi/2)
const stripes20=graphic(256,256,g=>{g.clearRect(0,0,256,256);g.strokeStyle='#090a11a8';for(let j=0;j<5;j++){let x=32+j*48;g.beginPath();g.moveTo(x,0);for(let k=0;k<26;k++){x+=Math.random()*20-10;g.lineTo(x,k*10)}g.stroke()}},false);stripes20.transparent=true;stripes20.depthWrite=false
let tunnels20=[],walk20=[],rescue20=[],leaves20=[]
function cityFX(add,q){
let tunnel=[0,3,4].includes(zone(q))&&mod(q,1200)>=864&&mod(q,1200)<1020
if(tunnel&&q%36===0){
add(q,0,6.98,2.33,1.62,4.7,0x3d454f);add(q-2.389,0,6.92,1.35,1.35,.11,black,lit,lens)
for(let k=0;k<4;k++)add(q-2.48,.42*sin(k*pi/2),6.92+.42*cos(k*pi/2),k%2?.26:.51,k%2?.51:.26,.07,0x95a3ab)}
if(q%84===0&&zone(q)===0)add(q,6.51,.032,1.15,1,1.15,0xffffff,drain,coverGeo)
if(q%108===0)add(q,-2.3,.028,3,1,1,0xffffff,stripes20,quadRoad)
if(zone(q)===0&&mod(q,1200)===252){
add(q,12.79,3.07,3,.18,6.8,0x343945)
add(q,12.8,3.22,3.22,.14,7,0xffc84e)
add(q,14,1.45,.14,3.21,6.7,0x293344)
for(let i of [-1,1])add(q+i*3,11.58,1.44,.094,3.04,.11,steel)}
}
const quadRoad=quad.clone();quadRoad.rotateX(-pi/2)
function extraTraffic(){
if(!rescue20.length)for(let k=0;k<3;k++){
let m=copy20([7,8,10][k]),paintColor=[0x253758,0xcd3023,0xf8f4ed][k]
let y=k===1?3.46:1.465
part(m,0,y,0,k===1?1.56:1.07,.103,.45,0x161921)
for(let f of [-1,1]){
part(m,f*.319,y+.113,0,.354,.139,.264,k===1?0xff2112:0x298cff,true)
part(m,f*(k===1?1.292:.79),k===1?1:.672,0,.027,.217,k===1?2.97:1.429,paintColor)
let logo=sign(['POLICE','FIRE','+ EMS'][k],k===2?'#ff3a3a':'#ffffdb')
logo.scale.set(.115,.087,1);logo.position.set(f*(k===1?1.33:.813),k===1?1.11:.676,0);logo.rotation.y=f*pi/2;m.add(logo)}
S.add(m);rescue20.push(m)}
let k=mod(Math.floor(s/1200),3),p=cars[11]
for(let [i,m] of rescue20.entries()){
m.visible=i===k&&p.m.visible&&mod(p.q,1200)>80&&mod(p.q,1200)<1100
if(!m.visible)continue
m.position.copy(p.m.position);m.quaternion.copy(p.m.quaternion);p.m.visible=false
for(let a of m.children)if(a.position.y>1.52&&a.material?.isMeshBasicMaterial&&!a.material.map)a.visible=sin(clock*14+a.position.x*4)>.1}
}
function effects20(){
breeze20.value=clock
extraTraffic()
if(!player20)return
if(!player20.userData.broken){
let leftLamp=part(player20,-.69,.71,(lineup[driveId].len||4.5)*.5+.108,.414,.153,.036,0x110f16)
let scuff=part(player20,.62,.479,(lineup[driveId].len||4.5)*.5+.102,.59,.117,.034,0x292324)
let spec=lineup[driveId]
if(spec.classic){leftLamp.position.set(-.56,spec.kind===2?.719:.651,spec.kind===3?1.767:spec.len/2-.01);leftLamp.scale.set(.206,.099,.021);scuff.position.set(.427,.437,spec.len/2+.006);scuff.scale.set(.271,.054,.024)}
player20.userData.broken=[leftLamp,scuff]}
let faults=player20.userData.broken
faults[0].visible=!lineup[driveId].bike&&damage>=32;faults[1].visible=!lineup[driveId].bike&&damage>=61
if(lineup[driveId].bike)return
player20.position.y-=Math.max(...wear)>=100?.079:0
}
function startFilm(){
if(!n&&introTime>0&&!paused&&!photo&&!replaying){
let f=1-introTime/3.8,angle=heading(s)+2.8*(1-f)**2
C.position.copy(path(s,lane));C.position.y+=3.49+6*(1-f)**2;C.position.x+=sin(angle)*(7+(1-f)*6);C.position.z+=cos(angle)*(7+(1-f)*6)
C.lookAt(path(s+13*Math.pow(f,5),lane).add(new V(0,1.06,0)));sky.position.copy(C.position)
}}
let introTime=0
