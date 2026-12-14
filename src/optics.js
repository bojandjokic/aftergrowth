// Linear lighting, clear coat and reflected camera. All textures are built locally.
R.toneMapping=T.ACESFilmicToneMapping
R.toneMappingExposure=1.13
R.shadowMap.type=T.PCFSoftShadowMap
let random22=123456
function noise22(){random22=Math.imul(1664525,random22)+1013904223|0;return (random22>>>0)/4294967296}
function stone22(n){
let tex=texture(n,n,g=>{
let frame=g.createImageData(n,n),d=frame.data
for(let a=0;a<d.length;a+=4){
let u=127+90*(noise22()+noise22()-1)+(noise22()<.015?-76:0)
d[a]=d[a+1]=d[a+2]=u;d[a+3]=255}
g.putImageData(frame,0,0)
for(let i=0;i<900;i++){let x=noise22()*n,y=noise22()*n,r=1+noise22()*44
let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,i%2?'#11111120':'#ffffff24');grad.addColorStop(1,'#77777700');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}})
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.NoColorSpace;tex.anisotropy=4;return tex}
const grain22=stone22(512)
let roadCtx=pavement.image.getContext('2d')
let asphaltPixels=roadCtx.getImageData(0,0,512,2048),px22=asphaltPixels.data
for(let i=0;i<px22.length;i+=4){
let x=(i/4)%512,y=i/2048,t=(x+1.7*sin(y*.009))%128
let tire=Math.exp(-(((t-38)/11)**2))+Math.exp(-(((t-90)/11)**2))
let u=61+23*(noise22()+noise22()-1)-tire*6+2*sin(y*.038+x*.035)
if(px22[i+1]<118||noise22()<.044){px22[i]=u;px22[i+1]=u+1;px22[i+2]=u+3}}
roadCtx.putImageData(asphaltPixels,0,0)
pavement.needsUpdate=true
asphalt.bumpMap=grain22;asphalt.bumpScale=.00085
const reflection22=new T.WebGLRenderTarget(512,288,{minFilter:T.LinearFilter})
const reverse22=new T.PerspectiveCamera(),project22=new T.Matrix4(),strength22={value:0}
function surface22(mat,floor){
let prev=mat.onBeforeCompile
mat.onBeforeCompile=function(sh){
prev.call(this,sh)
Object.assign(sh.uniforms,{reflection22:floor?{value:reflection22.texture}:wetTarget,grain22:{value:grain22},project22:{value:project22},strength22})
sh.vertexShader='varying vec3 surfacePoint22;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfacePoint22=(modelMatrix*vec4(position,1.)).xyz;')
sh.fragmentShader='varying vec3 surfacePoint22; uniform sampler2D reflection22,grain22;uniform mat4 project22;uniform float strength22;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
vec2 ground=surfacePoint22.xz;
float micro=texture2D(grain22,ground*.32).r-.5;
float stain=texture2D(grain22,ground*.042).g-.5;
outgoingLight*=clamp(1.+micro*.66+stain*.63,.50,1.4);
if(strength22>.001){
vec4 proj=project22*vec4(surfacePoint22,1.);
vec2 coord=proj.xy/max(.001,proj.w)*.5+.5;
float rim=smoothstep(0.,.045,min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y)));
float dist=distance(cameraPosition,surfacePoint22);
vec2 shift=vec2(micro*.008,stain*.022+micro*.032);
vec3 reflected=texture2D(reflection22,coord+shift).rgb*.4;
for(int i=1;i<=3;i++){
vec2 blur=vec2(.0014,.005)*float(i);
reflected+=.1*(texture2D(reflection22,coord+shift+blur).rgb+texture2D(reflection22,coord+shift-blur).rgb);}
${floor?'':'reflected*=reflected;'}
float glancing=pow(1.-abs(normalize(cameraPosition-surfacePoint22).y),3.);
float factor=strength22*rim*clamp(.29+glancing+stain*2.1+micro*.53,.04,1.0)*(1.-smoothstep(19.,55.,dist));
outgoingLight=mix(outgoingLight,reflected,factor*(.58+.42*smoothstep(.026,.11,outgoingLight.g)));}
#include <opaque_fragment>`)}
mat.customProgramCacheKey=()=>floor?'showroom22':'road22'}
surface22(asphalt,false)
floor9.material=new T.MeshStandardMaterial({color:0x43464a,roughness:.56,metalness:.09})
floor9.receiveShadow=true
surface22(floor9.material,true)
function bounce22(scene,cam,point,normal,amount,mat){
strength22.value=0
if(!amount||cam.position.clone().sub(point).dot(normal)<.06)return
let width=[256,384,640,896][profile.quality]
reflection22.setSize(width,Math.max(128,Math.round(width/cam.aspect)))
let mir=reverse22
mir.position.copy(cam.position).sub(point).reflect(normal).add(point)
mir.up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(normal)
mir.lookAt(cam.getWorldDirection(new V()).reflect(normal).add(mir.position))
mir.updateMatrixWorld()
mir.projectionMatrix.copy(cam.projectionMatrix)
// Oblique near plane clips geometry below the road.
let plane=new T.Plane().setFromNormalAndCoplanarPoint(normal,point).applyMatrix4(mir.matrixWorldInverse)
let cp=new T.Vector4(...plane.normal.toArray(),plane.constant)
let q=new T.Vector4(Math.sign(cp.x),Math.sign(cp.y),1,1).applyMatrix4(mir.projectionMatrix.clone().invert())
cp.multiplyScalar(2/cp.dot(q))
let e=mir.projectionMatrix.elements;e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w
project22.multiplyMatrices(mir.projectionMatrix,mir.matrixWorldInverse)
let update=R.shadowMap.needsUpdate
R.shadowMap.needsUpdate=false;mat.visible=false;R.setRenderTarget(reflection22)
try{R.render(scene,mir)}finally{mat.visible=true;R.setRenderTarget(null);R.shadowMap.needsUpdate=update}
strength22.value=amount}
let outdoor22=false,face22=0,lastProbe22=-100,lastSky22=-1
function updateOptics22(day){
for(let lens of lenses26){lens.emissive.setRGB(1,.84,.55);lens.emissiveIntensity=.035+(1-day)*2.7+wet*.16}
wetPanel24.value=film42
lighting40(day)
let quality=profile.quality
for(let g of halos22){
let p=g.userData.model
let forward=g.userData.front
let target=forward?C.position.clone().sub(p.m.position).dot(new V(0,0,-1).applyQuaternion(p.m.quaternion)):C.position.clone().sub(p.m.position).dot(new V(0,0,1).applyQuaternion(p.m.quaternion))
g.visible=p.m.visible&&target>0&&target<95
g.material.opacity=(.03+(1-day)*.24+wet*.064)*clamp(target/5,0,1)}
if(quality===3&&(!n||!paused))R.shadowMap.needsUpdate=true
if(player20&&player20.userData.shadowQuality!==quality){
player20.userData.shadowQuality=quality
player20.traverse(m=>{if(m.isMesh&&!m.material.transparent&&!m.material.isMeshBasicMaterial){m.receiveShadow=quality>=1;m.castShadow=quality===3}})}
if(quality<2&&outdoor22)studioEnvironment22()
if(quality>=2&&(quality===3||++probeTick40%2===0)&&(face22||abs(s-lastProbe22)>12||abs(day-.3*wet-lastSky22)>.26||!outdoor22)){
let hidden=[],roads=new Set(chunks.values())
for(let child of S.children)if(child.visible&&child!==sky&&!child.isLight&&!roads.has(child)){child.visible=false;hidden.push(child)}
let update=R.shadowMap.needsUpdate
R.shadowMap.needsUpdate=false
try{
let refreshAll=abs(s-lastProbe22)>90&&!face22
if(refreshAll)face22=0
if(!face22){probe.position.copy(car.position);probe.position.y+=1.36;probe.updateMatrixWorld();lastProbe22=s;lastSky22=day-.3*wet}
let count=1
for(let j=0;j<count;j++){
env.texture.generateMipmaps=face22===5;R.setRenderTarget(env,face22);R.render(S,probe.children[face22]);face22=(face22+1)%6}
if(!face22)env.texture.needsPMREMUpdate=true
outdoor22=true
}finally{R.setRenderTarget(null);R.shadowMap.needsUpdate=update;for(let child of hidden)child.visible=true}}
// Use the previous main camera frame for the road. No second world draw.
ensureWeatherTarget()
strength22.value=quality&&blurFrame&&film42>.01&&!photo&&orbit===lastWetOrbit?film42*(.215+.094*day):0
if(photo)blurFrame=false
}
function studioEnvironment22(){env.texture.generateMipmaps=true;probe.position.set(0,0,0);probe.update(R,studio);outdoor22=false;face22=0}
function renderStudio22(){
for(let lens of lenses26)lens.emissiveIntensity=.02
wetPanel24.value=0
if(outdoor22)studioEnvironment22()
R.toneMappingExposure=1.04
bounce22(showcase,viewCam,new V(0,-.013,0),new V(0,1,0),profile.quality?.255:0,floor9.material)
R.render(showcase,viewCam)}
// Wheel contact and a continuous, softly lit studio wall.
const pad22=new T.MeshBasicMaterial({map:texture(128,128,g=>{
let c=g.createRadialGradient(64,64,4,64,64,64)
c.addColorStop(0,'#050506');c.addColorStop(.28,'#050508ee');c.addColorStop(.56,'#05050966');c.addColorStop(1,'#05050800');g.fillStyle=c;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false})
for(let model of [...lineup,...balkanCars]){
let axles=model.rotors||wheels.map(w=>w.parent)
if(model.bike)continue
for(let axle of axles){
let patch=new T.Mesh(quad,pad22);patch.rotation.x=-pi/2;patch.scale.set(.65,.96,1)
patch.position.set(axle.position.x,.018,axle.position.z);model.m.add(patch)}}
let wall22=texture(1024,512,g=>{
let c=g.createLinearGradient(0,0,0,512)
for(let [t,col] of [[0,'#11161a'],[.41,'#161f29'],[.65,'#3d4854'],[.94,'#222d37'],[1,'#0d1015']])c.addColorStop(t,col)
g.fillStyle=c;g.fillRect(0,0,1024,512)
for(let i=0;i<50000;i++){
g.fillStyle=i%2?'#ffffff09':'#00000018';g.fillRect(noise22()*1024,noise22()*512,noise22()*2,noise22()*4)}
for(let x=0;x<1024;x+=128){
g.fillStyle='#0f141988';g.fillRect(x,0,2,512)
g.fillStyle='#d9ebff25';g.fillRect(x+2,0,1,512)
for(let y of [220,280,414,473])for(let u of [10,118]){
g.fillStyle='#080d1344';g.beginPath();g.arc(x+u,y,1.8,0,7);g.fill()}}
for(let y of [211,344,487]){
g.fillStyle='#0c1116';g.fillRect(0,y,1024,3)}
for(let x of [128,640]){
let glow=g.createRadialGradient(x,339,0,x,339,203)
glow.addColorStop(0,'#ccdfff60');glow.addColorStop(1,'#ffffff00');g.fillStyle=glow;g.fillRect(x-205,130,410,380)}
g.shadowColor='#9ec7ff';g.shadowBlur=15;g.fillStyle='#f0faff';g.fillRect(5,342,1014,3)
g.shadowBlur=0;g.fillStyle='#131920';g.fillRect(0,489,1024,23)})
wall22.wrapS=T.RepeatWrapping;wall22.repeat.x=7
let cyclo22=new T.Mesh(new T.CylinderGeometry(20,20,9,96,1,true),new T.MeshBasicMaterial({map:wall22,side:T.BackSide,toneMapped:false}))
cyclo22.position.y=4.48;showcase.add(cyclo22)
for(let m of canopy){m.color.set(0xcacaa2);m.map.anisotropy=4}
earth[1].color.set(0x88985c)
function relief22(m){
m.onBeforeCompile=shader=>{
shader.uniforms.soil22={value:grain22}
shader.vertexShader='varying vec3 terrain22;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
terrain22=(instanceMatrix*vec4(position,1.)).xyz;
#else
terrain22=position;
#endif`)
shader.fragmentShader='uniform sampler2D soil22; varying vec3 terrain22;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
vec2 uv22=terrain22.xz;
vec3 weights22=abs(normalize(cross(dFdx(terrain22),dFdy(terrain22))));
weights22*=weights22;weights22/=max(.001,dot(weights22,vec3(1.)));
float erosion=dot(weights22,vec3(texture2D(soil22,terrain22.yz*.031).r,texture2D(soil22,uv22*.031).r,texture2D(soil22,terrain22.xy*.031).r));
float basin=dot(weights22,vec3(texture2D(soil22,terrain22.yz*.009).g,texture2D(soil22,uv22*.009).g,texture2D(soil22,terrain22.xy*.009).g));
float detail=dot(weights22,vec3(texture2D(soil22,terrain22.yz*.22).b,texture2D(soil22,uv22*.22).b,texture2D(soil22,terrain22.xy*.22).b));
outgoingLight*=clamp(.99+.75*(detail-.5)+1.25*(erosion-.5)+2.25*(basin-.5),.28,1.66);
outgoingLight+=vec3(.039,.019,.002)*smoothstep(.48,.59,basin);
#include <opaque_fragment>`)}}
cliff.map=null;for(let m of [cliff,...earth])relief22(m)
let ridge22=new T.IcosahedronGeometry(.5,12)
let coords22=ridge22.attributes.position
for(let i=0;i<coords22.count;i++){
let a=coords22.getX(i),b=coords22.getY(i),c=coords22.getZ(i)
coords22.setY(i,b*(1+.13*sin(a*13+c*8)+.055*cos(c*31-a*12)+.029*sin(a*52+c*28)))}
ridge22.computeVertexNormals()
let sums22=new Map(),norms22=ridge22.attributes.normal
for(let pass=0;pass<2;pass++)for(let i=0;i<coords22.count;i++){
let key=[coords22.getX(i),coords22.getY(i),coords22.getZ(i)].map(x=>Math.round(x*10000)).join(',')
let n=sums22.get(key)||new V()
if(!pass)sums22.set(key,n.add(new V().fromBufferAttribute(norms22,i)))
else{n.normalize();norms22.setXYZ(i,n.x,n.y,n.z)}}
let grass22=new T.MeshLambertMaterial({map:texture(256,128,g=>{
for(let i=0;i<560;i++){
let x=noise22()*256,h=noise22()**2*89+12
g.strokeStyle=['#62612f','#99975c','#6d782d','#989740','#3c531e'][i%5];g.lineWidth=1+noise22()*2
g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+noise22()*12,128-h*.68,x+noise22()*33-12,128-h);g.stroke()}}),side:T.DoubleSide,alphaTest:.38})

const halos22=[]
const glowTex22=texture(96,96,g=>{let r=g.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,'white');r.addColorStop(.12,'#ffffff99');r.addColorStop(.43,'#ffffff21');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,96,96)})
for(let model of [...cars,...balkanCars]){
if(model.bike)continue
for(let front of [false,true])for(let sign of [-1,1]){
let big=model.len>6
let glow=new T.Sprite(new T.SpriteMaterial({map:glowTex22,blending:T.AdditiveBlending,color:front?0xfff6dd:0xff2818,depthWrite:false,transparent:true,toneMapped:false}))
glow.position.set(sign*(big?.925:.69),big?.604:front?.696:.77,(front?-1:1)*(model.len/2+(big?.23:.112)))
if(model.classic)glow.position.set(sign*(model.kind===3?.605:.558),front?.664:.639,(front?-1:1)*(model.kind===3?1.786:model.len/2-.005))
if(model.bc>=0){let j=model.bc;glow.position.x=sign*(front?[.486,.55,.561,.546,.56,.548,.474,.58]:[.505,.573,.578,.555,.544,.568,.584,.578])[j];glow.position.y=front?[.57,.636,.672,.681,.65,.636,.694,.705][j]:[.602,.668,.665,.643,.633,.669,.682,.707][j]}
glow.scale.set(front?1.75:1.31,front?1.24:.74,1)
glow.userData.front=front
glow.visible=false
model.m.add(glow);halos22.push(glow)
Object.defineProperty(glow.userData,'model',{value:model,enumerable:false})}}

// Cached GPU resources, shared by road reflections and radial streaks.
const weatherMix={snow:0,dust:0,fog:0},mistColor=new T.Color(0xb6c5ce),sandColor=new T.Color(0xc68750)
let lastWeatherClock=0,lastWetOrbit=-1
function blendWeather(){
 const dt=clamp(clock-lastWeatherClock,0,.08);lastWeatherClock=clock
 const step=dt*.85
 for(const k of ['snow','fog','dust']){
   const on=weatherEvent===k.toUpperCase()||(k==='snow'&&weatherEvent==='ICE')
   weatherMix[k]+=clamp(max(Number(on),k==='fog'?valley42:0)-weatherMix[k],-step,step)
 }
}
const wetTarget={value:null},wetSpeed={value:0},wetZero=new T.Vector2()
const rainPass=new T.Scene(),rainCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const rainQuad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthTest:false,depthWrite:false,toneMapped:false,
 uniforms:{source:wetTarget,speed:wetSpeed},
 vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 p;uniform sampler2D source;uniform float speed;
 void main(){
 vec2 d=(vec2(.5,.53)-p)*speed*.005;
 vec3 c=texture2D(source,p).rgb*.68;
 c+=texture2D(source,p+d).rgb*.15;
 c+=texture2D(source,p+2.*d).rgb*.10;
 c+=texture2D(source,p+4.*d).rgb*.07;
 gl_FragColor=vec4(c,1.);
 }`
}))
rainQuad.frustumCulled=false;rainPass.add(rainQuad)
function ensureWeatherTarget(){
 const w=R.domElement.width,h=R.domElement.height,old=wetTarget.value
 if(old&&old.image.width===w&&old.image.height===h)return
 if(old)old.dispose()
 const tex=new T.FramebufferTexture(w,h)
 tex.minFilter=tex.magFilter=T.LinearFilter
 R.initTexture(tex);wetTarget.value=tex;blurFrame=false
}
const mirrorPoint=new V(),mirrorNormal=new V(0,1,0),wetProjection=new T.Matrix4()
function weatherBlur(amount){
 if(photo||!profile.quality&&amount<.03){blurFrame=false;return}
 R.copyFramebufferToTexture(wetZero,wetTarget.value)
 blurFrame=true;lastWetOrbit=orbit
 // Mirror lookup around the road horizon, accounting for slope and camera pitch.
 mirrorPoint.copy(path(s+48,lane,quick)).project(C)
 wetProjection.makeScale(1,-1,1);wetProjection.elements[13]=2*clamp(mirrorPoint.y,-.8,.8)
 project22.multiplyMatrices(wetProjection,C.projectionMatrix).multiply(C.matrixWorldInverse)
 if(amount<.03)return
 wetSpeed.value=amount
 const clear=R.autoClear;R.autoClear=false
 try{R.render(rainPass,rainCam)}finally{R.autoClear=clear}
}
