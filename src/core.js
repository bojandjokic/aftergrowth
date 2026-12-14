const T=THREE,S=new T.Scene,C=new T.PerspectiveCamera(65,1,.12,850),R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),V=T.Vector3,pi=Math.PI,{sin,cos,abs,min,max,hypot}=Math
document.body.append(R.domElement)
onresize=()=>{R.setPixelRatio(min(1.4,devicePixelRatio,1500/innerWidth));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};onresize()
S.fog=new T.FogExp2(0xad839e,.0056)
S.add(new T.HemisphereLight(0xffeaff,0x9695eb,1.85))
let sun=new T.DirectionalLight(0xffd1a0,2.3);sun.position.set(-50,60,-20);S.add(sun)
let seed=347,rand=()=> (seed=seed*16807%2147483647)/2147483647
function texture(w,h,paint){let a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
let facade=texture(256,512,g=>{g.fillStyle='#22233e';g.fillRect(0,0,256,512);for(let i=0;i<16;i++)for(let j=0;j<40;j++){g.fillStyle=rand()<.2?['#72edef','#ffad80','#a381ff'][Math.floor(rand()*3)]:'#383960';g.fillRect(i*16,j*13,13,9);g.fillStyle='#10122c77';g.fillRect(i*16+6,j*13,1,10);g.fillRect(i*16,j*13+7,14,1)}})
let pavement=texture(512,2048,g=>{g.fillStyle='#393943';g.fillRect(0,0,512,2048);for(let i=0;i<1250;i++){g.fillStyle='#06091707';g.fillRect(27+rand()*447,rand()*2048,rand()*3,70+rand()*180)};for(let i=0;i<70000;i++){g.fillStyle=rand()<.5?'#ffffff11':'#00000022';g.fillRect(rand()*512,rand()*2048,1,5)}
for(let x of [16,496,250,262,130,382]){g.fillStyle=x==250||x==262?'#fbbc70':'#c1c3dc';for(let j=0;j<2048;j+=128)g.fillRect(x,j,3,x==130||x==382?54:128)}
for(let x of [22,490]){let l=g.createLinearGradient(x-95,0,x+95,0);l.addColorStop(0,'transparent');l.addColorStop(.5,x==22?'#ff23854a':'#00eaff44');l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(x-95,0,190,2048)}})
let cube=new T.BoxGeometry(),leaf=new T.DodecahedronGeometry(.5),lit=new T.MeshLambertMaterial(),neon=new T.MeshBasicMaterial(),wall=new T.MeshLambertMaterial({map:facade}),road=new T.MeshBasicMaterial({map:pavement}),batches=new Map(),o=new T.Object3D()
function box(x,y,z,w,h,d,c,m=lit,a=0,geo=cube){if(!batches.has(m))batches.set(m,new Map());let b=batches.get(m);if(!b.has(geo))b.set(geo,[]);o.position.set(x,y,z);o.rotation.set(0,a,0);o.scale.set(w,h,d);o.updateMatrix();b.get(geo).push([o.matrix.clone(),new T.Color(c)])}
let blocks=[],pink=0xff267b,cyan=0x48ffff,green=0xbaff45
const quad=new T.PlaneGeometry(),canopy=[false,true].map(p=>new T.MeshBasicMaterial({side:T.DoubleSide,alphaTest:.43,map:texture(768,768,g=>{
function branch(x,y,a,len,r,depth){
let X=x+sin(a)*len,Y=y-cos(a)*len
g.lineCap='round';g.strokeStyle='#241d27';g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
if(depth>0){for(let i of [-1,1])branch(X,Y,a*.83+i*(.19+rand()*.84),len*(.62+rand()*.19),r*.638,depth-1)}
else for(let j=0;j<420;j++){let u=rand()*6.28,d=rand()**.73*74,b=sin(u)*d;
g.fillStyle=(p?['#522632','#9d4359','#d78693','#ffd6cb']:['#141f12','#354923','#608143','#9bb862'])[min(3,max(0,Math.floor(1.55-b/32+rand()*1.8-.9)))]
g.beginPath();g.ellipse(X+cos(u)*d,Y+b*.74,1+rand()*5,1+rand()*2,u,0,7);g.fill()}}
branch(384,769,0,198,31,7)
})}))
const shade=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(64,64,g=>{let l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'#08051dbb');l.addColorStop(1,'#08051d00');g.fillStyle=l;g.fillRect(0,0,64,64)})})
const obstacles=[];function tree(x,y,z,t){if(false)obstacles.push([x,z,.24,"TREE"]);let h=8+rand()*6,a=rand()*pi;for(let i=0;i<2;i++)box(x,y+h/2,z,h,h,1,0xffffff,canopy[+t],a+i*pi/2,quad);box(x,y+.16,z,h,.01,h,0xffffff,shade)}
let lampsNS=[],lampsEW=[]
for(let group of [lampsNS,lampsEW])for(let i=0;i<3;i++)group.push(new T.MeshBasicMaterial())
function signals(seconds){
let phase=seconds%24
for(let [dir,lamps] of [lampsNS,lampsEW].entries()){
let t=(phase+dir*12)%24,active=t<9?2:t<11?1:0
lamps.forEach((m,i)=>m.color.set(i==active?[0xff1835,0xffbf10,0x00ff92][i]:0x312638))}}
signals(0)
let lens=new T.CylinderGeometry(.5,.5,1,24);lens.rotateX(pi/2)
function part(parent,x,y,z,w,h,d,color,flat=false){let p=new T.Mesh(cube,new (flat?T.MeshBasicMaterial:T.MeshStandardMaterial)({color}));p.scale.set(w,h,d);p.position.set(x,y,z);parent.add(p);return p}
let car=new T.Group();S.add(car)
let black=0x0b0c19,gold=0xffac15
function body(...args){return part(car,...args)}
const env=new T.WebGLCubeRenderTarget(256,{type:R.extensions.has("EXT_color_buffer_float")?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),probe=new T.CubeCamera(.2,450,env)
let paint=new T.MeshPhysicalMaterial({clearcoat:1,clearcoatRoughness:.095,color:0xff7211,metalness:.48,roughness:.21,envMap:env.texture,envMapIntensity:1.15}),glass=new T.MeshPhysicalMaterial({clearcoat:.85,clearcoatRoughness:.04,color:0x121729,roughness:.09,metalness:.67,envMap:env.texture,envMapIntensity:.86}),trim=new T.MeshStandardMaterial({color:0x10111a,roughness:.4})
function skin(rows,material){
let pts=[],idx=[],N=72
loft24(rows).forEach(([z,w,y,h,p=.52],j)=>{for(let i=0;i<N;i++){
let u=i*2*pi/N,f=q=>Math.sign(q)*abs(q)**p
pts.push(w*f(cos(u)),y+h*f(sin(u)),z)
let k=j*N+i,l=j*N+(i+1)%N
if(j)idx.push(k-N,l-N,k,l-N,l,k)
}})
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();let m=new T.Mesh(geo,material);car.add(m);return m}
skin([[-2.414,0,.46,0],[-2.402,.54,.46,.235,.35],[-2.36,.928,.478,.246,.37],[-2.26,1.008,.49,.28,.41],[-2.07,1.073,.524,.306],[-1.55,1.115,.56,.36],[-.86,1.07,.55,.32],[0,1.025,.51,.31],[.83,1.113,.55,.37],[1.42,1.17,.58,.399],[2.07,1.13,.568,.337],[2.26,1.05,.55,.305,.35],[2.31,.93,.54,.25,.33],[2.32,0,.53,0]],paint)
skin([[-1.25,.91,.74,.04],[-.44,.843,.929,.32],[-.23,.817,.963,.36],[.42,.818,.965,.359],[.69,.85,.935,.337],[1.62,.974,.79,.137],[1.85,.95,.78,.04]],glass)
skin([[-.45,.67,1.23,.025],[-.24,.745,1.286,.057],[.42,.75,1.29,.055],[.67,.72,1.26,.032]],paint)
skin([[-2.39,.96,.191,.046],[-1.6,1.12,.193,.064],[.5,1.065,.19,.06],[1.95,1.13,.195,.076],[2.32,1.01,.21,.06],[2.33,0,.22,0]],trim)
function line(points,r,m){let mesh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),20,r,7,false),m);car.add(mesh);return mesh}
const led=new T.MeshBasicMaterial({color:0xeaffff}),chrome=new T.MeshStandardMaterial({color:0x88909e,metalness:.75,envMap:env.texture})
function fascia(points,mat){
let shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
let panel=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.023,bevelThickness:.008,bevelSize:.009,bevelSegments:3}),mat)
panel.position.z=-2.432;car.add(panel);return panel}
fascia([[-.57,.245],[.57,.245],[.46,.51],[-.46,.51]],trim)
for(let j=0;j<5;j++)body(0,.273+j*.048,-2.448,1.035-j*.044,.012,.014,0x343644)
for(let s of [-1,1]){
let intake=fascia([[s*.64,.27],[s*.91,.32],[s*.91,.5],[s*.57,.49]],trim);intake.position.z=-2.395
for(let j=0;j<3;j++)body(s*.763,.335+j*.057,-2.413,.257,.02,.025,0x30313a)
let lamp=fascia([[s*.38,.638],[s*.88,.732],[s*.928,.613],[s*.519,.545]],glass);lamp.position.z=-2.404
line([[s*.429,.622,-2.424],[s*.56,.585,-2.424],[s*.86,.63,-2.424],[s*.883,.699,-2.417]],.015,led)
for(let j=0;j<3;j++)body(s*(.593+j*.089),.638+j*.015,-2.426,.057,.039,.02,0xddffff,true)
line([[s*.424,.733,-2.313],[s*.56,.822,-2.088],[s*.68,.909,-1.56],[s*.76,.863,-1.16]],.012,paint)
line([[s*.94,.239,-2.355],[s*.53,.215,-2.46],[0,.207,-2.46]],.035,trim)
line([[0,.641,-2.437],[s*.074,.667,-2.437]],.012,chrome)
}

let red=new T.MeshBasicMaterial({color:0xff102b}),brake={material:red},jets=[],wheels=[]
body(0,.663,2.315,1.94,.204,.035,black)
body(0,.33,2.317,1.87,.205,.04,black)
body(0,.68,2.34,1.86,.024,.02,0xff2348,true)
for(let i=-3;i<=3;i++)body(i*.149,.216,2.27,.021,.127,.23,black)
for(let s of [-1,1]){
line([[s*.94,.8,-1.23],[s*.745,1.262,-.34],[s*.735,1.287,.44],[s*.915,.943,1.46],[s*.968,.88,1.92]],.048,paint)
line([[s*1.08,.27,-1],[s*1.067,.236,.28],[s*1.115,.32,.96]],.044,paint)
line([[s*.93,.9,-.67],[s*1.15,.975,-.69],[s*1.23,.974,-.72]],.062,trim)
for(let j=0;j<2;j++)line([[s*.47,.712-j*.064,2.35],[s*.86,.712-j*.064,2.35],[s*.974,.748-j*.068,2.28],[s*1.082,.765-j*.07,2.12]],.022,red)
for(let z of [-1.49,1.49]){
let pivot=new T.Group(),wh=new T.Group();pivot.position.set(s*(z<0?1.017:1.071),.403,z);pivot.add(wh);car.add(pivot);pipe9(car,[s*.98,.407,z],[s*(z>0?1.174:1.121),.407,z],.42,trim);wheels.push(wh)
function disc(radius,width,offset,color){let m=new T.Mesh(new T.CylinderGeometry(radius,radius,width,36),new T.MeshStandardMaterial({color}));m.rotation.z=pi/2;m.position.x=s*offset;wh.add(m)}
disc(.405,.313,0,0x0c0b10);disc(.303,.016,.159,0x697182);disc(.273,.018,.164,black);disc(.079,.05,.18,0x959597)
for(let i=0;i<10;i++){let u=i*pi/5;part(wh,s*.18,.17*cos(u),.17*sin(u),.024,.25,.032,0xabb1b5).rotation.x=u+.17}
line(Array.from({length:13},(_,i)=>[s*(z>0?1.159:1.112),.4+.449*sin(i*pi/12),z+.45*cos(i*pi/12)]),.027,trim)}
for(let j=0;j<2;j++){let x=s*(.707+j*.145);line([[x,.335,2.29],[x,.335,2.39]],.073,new T.MeshStandardMaterial({color:0x787c90}));line([[x,.335,2.38],[x,.335,2.4]],.057,trim)}
jets.push(body(s*.78,.33,2.35,.236,.08,.22,cyan,true))
}
line([[-1.13,.97,2.06],[-.73,.955,2.14],[0,.946,2.15],[.73,.955,2.14],[1.13,.97,2.06]],.044,trim)
for(let j=0;j<5;j++)body(0,1.197-j*.051,.95+j*.135,1.53,.018,.042,black)
let plate=new T.Mesh(new T.PlaneGeometry(.48,.126),new T.MeshBasicMaterial({map:texture(256,64,g=>{g.fillStyle='#ffde85';g.fillRect(0,0,256,64);g.fillStyle='#17101a';g.font='bold 54px monospace';g.fillText('AG - 07',13,52)})}));plate.position.set(0,.455,2.35);car.add(plate)
let shadow=new T.Mesh(new T.PlaneGeometry(3.9,6),new T.MeshBasicMaterial({transparent:true,map:texture(128,128,g=>{let l=g.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,'#000018');l.addColorStop(.72,'#070016cc');l.addColorStop(1,'#00000000');g.fillStyle=l;g.fillRect(0,0,128,128)})}));shadow.rotation.x=-pi/2;shadow.position.y=.16;car.add(shadow)
function sign(text,color){let m=new T.MeshBasicMaterial({map:texture(512,128,g=>{g.fillStyle='#130f26';g.fillRect(0,0,512,128);g.fillStyle=color;g.font='italic 900 60px Arial';g.textAlign='center';g.fillText(text,256,85,485);g.fillRect(0,121,512,7)}),side:T.DoubleSide});return new T.Mesh(new T.PlaneGeometry(14,3.5),m)}
let gate=new T.Group();S.add(gate)
for(let s of [-1,1])part(gate,s*10,4,0,.42,8,.42,green,true)
part(gate,0,8,0,20,.35,.4,green,true)
let arrows=[-1,1].map(s=>new T.MeshBasicMaterial({map:texture(256,320,g=>{
g.fillStyle='#14171e';g.fillRect(0,0,256,320);g.fillStyle='#ffcd28';g.fillRect(7,7,242,306);g.translate(128,160);g.scale(s,1);g.beginPath();g.moveTo(-98,-142);for(let [x,y] of [[13,-142],[108,0],[13,142],[-98,142],[-2,0]])g.lineTo(x,y);g.fillStyle='#101319';g.fill()
for(let i=0;i<6000;i++){g.fillStyle='#ffffff29';g.fillRect(rand()*256-128,rand()*320-160,2,2)}
}),fog:false}))
let glow=texture(128,128,g=>{let l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'#ff3344fa');l.addColorStop(.33,'#ff002575');l.addColorStop(1,'#ff002000');g.fillStyle=l;g.fillRect(0,0,128,128)})
let lamps=[]
for(let s of [-1,1]){
let m=new T.Sprite(new T.SpriteMaterial({map:glow,depthWrite:false,blending:T.AdditiveBlending}));m.position.set(s*.76,.676,2.41);m.scale.set(1.23,.46,1);car.add(m);lamps.push(m)
let r=new T.Mesh(quad,new T.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.32}));r.rotation.x=-pi/2;r.position.set(s*.76,.163,2.8);r.scale.set(.83,2.6,1);car.add(r);r.material.opacity=.105}
let orbit=0
let x=0,z=200,v=0,a=0,yaw=0,charge=1,keys={},mode=0,n=0,t=0,paused=false,last=0,notice='',ttl=0,steer=0,ctx,osc,vol
function audio(){if(ctx)return;ctx=new AudioContext();osc=ctx.createOscillator();vol=ctx.createGain();vol.gain.value=.018;osc.type='triangle';osc.connect(vol).connect(ctx.destination);osc.start()}
let damage=0,cool=0,impact='',flash=0
let shell=car.children[0];shell.geometry=shell.geometry.clone()
const coords=shell.geometry.attributes.position,original=coords.array.slice()
function restore11(){reset40();
damage=0;coords.array.set(original);coords.needsUpdate=true;shell.geometry.computeVertexNormals();impact='REPAIRED';flash=1}

function crash(hit){
let speed=abs(v)
if(cool<=0&&speed>.12){
let loss=min(100-damage,max(1,Math.round(speed*.42+speed*speed*.009)))
damage+=loss;cool=.48;flash=1.3;impact=hit[0]+'  −'+loss+'%'
dent40(hit,hit[0]==='ČEONI SUDAR'?100:loss)
if(ctx){let source=ctx.createBufferSource(),b=ctx.createBuffer(1,9000,ctx.sampleRate),arr=b.getChannelData(0)
for(let i=0;i<arr.length;i++)arr[i]=(Math.random()-.5)*min(.62,speed*.02)*(1-i/arr.length)**3
source.buffer=b;source.connect(ctx.destination);source.start()}
}
v=speed>2?-v*.28:0}
const clamp=(q,l,h)=>min(h,max(l,q)),mod=(q,l)=>(q%l+l)%l,TAU=pi*2
let names=['NEON CITY','MEADOWS','RED DESERT','HIGH PASS','RIVER VALLEY','CORAL COAST'],loops=[0,3600,2400],chunks=new Map(),s=0,lane=2.2,quick=false,left=35,cp=400,elapsed=0,clock=0,wet=0,weather=-1,phase=0,done='',pop='',popTime=0
let zone=q=>terrain[stage20(q)]
function natural37(q){
let L=loops[mode],f=L?q*TAU/L:0,r=L/TAU+38*sin(3*f)+18*sin(5*f)
let u=mod(q,1200),z=zone(q)
let twist=u>112&&u<448?Math.sin((u-112)*TAU/336)**3*[9,14,16,19,14,13][z]:0
// Smooth, alternating double bends with continuous entry and exit tangents.
if(u>204&&u<404)twist+=18*sin((u-204)*TAU/200)**3
if(u>844&&u<1044)twist-=15*sin((u-844)*TAU/200)**3
let lift=u>402&&u<748?sin(pi*(u-402)/346)**2*[11,17,20,25,16,18][z]:0
if(u>198&&u<454)lift-=sin(pi*(u-198)/256)**2*[8,12,14,16,10,11][z];r+=twist
const grade35=x=>12*sin(x*pi/300)+4*sin(x*pi/150)+6*sin(x*pi/600)
const ramp=clamp((abs(u-60)-15)/34,0,1)
const level=grade35(q-u+60)
return new V(L?r*cos(f):55*sin(q/114)+19*sin(q/53)+30*sin(q/301)+twist,level+(grade35(q)-level)*ramp*ramp*(3-2*ramp)+lift,L?-r*sin(f):-q)}
// All three routes share a longitudinal station, with independent lateral coordinates.
const links37=new Map()
function fork37(q){let u=mod(q,1200);return u-(u<432?132:504)}
function base(q){
 const n=fork37(q),edge=max(-n,n-228),p=natural37(q)
 if(edge>=44)return p
 const start=Math.round(q-n),key=mode+':'+start+':'+zone(q)
 let link=links37.get(key)
 if(!link){
  let a=natural37(start),b=natural37(start+228)
  link=[a,b.sub(a).multiplyScalar(1/228),natural37(start+112).y]
  if(links37.size>40)links37.clear()
  links37.set(key,link)
 }
 let t=clamp(1-edge/44,0,1);t=t*t*(3-2*t)
 p.x+=(link[0].x+link[1].x*n-p.x)*t
 p.z+=(link[0].z+link[1].z*n-p.z)*t
 const flat=clamp((40-abs(n-112))/21,0,1)
 p.y+=(link[2]-p.y)*flat*flat*(3-2*flat)
 const apron=clamp((20-abs(n))/12,0,1);p.y+=(link[0].y-p.y)*apron*apron*(3-2*apron)
 return p
}
function offset37(q,route){
 let n=fork37(q);if(n<=0||n>=228||route===3)return 0
 let d=min(n,228-n)
 if(route===true){
  let zig=clamp((d-24)/25,0,1)
  return -21*(1-Math.exp(-d/15))+4.3*zig*zig*sin(n*.113)
 }
 if(route===2){
  let f=min(d/90,1)
  return 86*(1-(1-f)**1.62)
 }
 return 27*sin(TAU*clamp((n-21)/186,0,1))**2
}
function bulge(q){return offset37(q,false)-offset37(q,true)}
function gap37(q,route){return offset37(q,route)-offset37(q,false)}
function path(q,d=0,cut=false){
 let p=base(q),v=base(q+1).sub(base(q-1));v.y=0;v.normalize()
 return p.addScaledVector(new V(-v.z,0,v.x),d+offset37(q,cut))
}
function branch37(){
 let n=fork37(s),x=lane+offset37(s,quick)
 if(n<=0||n>=228){if(quick){quick=false;lane=x}return n>=-4&&n<=0?15:8.25}
 // Keep the road continuous while the three surfaces overlap.
 let left=offset37(s,true),right=offset37(s,2),mid=offset37(s,false)
 if(n<22||n>206){
  let pick=quick
  if(abs(x-mid)<=8.25&&(n>206||!quick||abs(x-offset37(s,quick))>(quick===2?6:3.3)))pick=false
  else if(x<mid-8.25&&x>=left-5.6-10*clamp(1-n/11,0,1))pick=true
  else if(x>mid+8.25&&x<=right+8+8*clamp(1-n/11,0,1))pick=2
  if(pick!==quick){
   lane=x-offset37(s,pick);quick=pick
   if(quick){pop=quick===2?'DESNO  ·  SERVIS':'LEVO  ·  PREČICA';popTime=1.45}
  }
 }
 const exit=min(n,228-n)
 if(n<11&&quick&&Math.sign(lane)===(quick===2?1:-1))return 15-(quick===2?8:10)*n/11
 if(quick===2)return 6.65+4.8*clamp((30-abs(n-112))/12,0,1)*(lane>0?1:0)+max(0,1.8-exit*.12)
 if(quick)return 3.45+max(0,4.8-exit*.25)
 return 8.25
}
function heading(q,cut=false){let u=path(q+1,0,cut).sub(path(q-1,0,cut));return Math.atan2(-u.x,-u.z)}
function place(m,q,d=0,cut=false){m.position.copy(path(q,d,cut));let dir=path(q+1,d,cut).sub(path(q-1,d,cut));m.rotation.set(Math.atan2(dir.y,hypot(dir.x,dir.z)),heading(q,cut),0,'YXZ')}
const sky=new T.Mesh(new T.SphereGeometry(650,40,32),new T.ShaderMaterial({side:T.BackSide,uniforms:{light:{value:1},rain:{value:0}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;uniform float light,rain;
float hash(vec2 p){vec3 t=fract(p.xyx*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
float mist(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 u=floor(p);return mix(mix(hash(u),hash(u+vec2(1,0)),f.x),mix(hash(u+vec2(0,1)),hash(u+1.),f.x),f.y);}
void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 col=mix(vec3(.86,.89,.91),vec3(.175,.41,.68),smoothstep(.0,.53,h));float r=distance(d,normalize(vec3(-.82,.87,-.54)));col+=vec3(1.,.78,.45)*(.6*exp(-6.*r)+1.-smoothstep(.009,.015,r));vec2 cr=d.xz*2.8/(.18+h);float clouds=.55*mist(cr)+.25*mist(cr*2.4)+.13*mist(cr*5.1)+.07*mist(cr*12.);
col=mix(col,vec3(1.,.96,.89),smoothstep(.46,.79,clouds)*.86*smoothstep(.01,.11,h));col=mix(vec3(.035,.053,.13)+.09*(1.-h),col,light);col=mix(col,vec3(.49,.55,.61)*(.165+.835*light)*(.85+.31*clouds),rain*.995);gl_FragColor=vec4(pow(col,vec3(2.2)),1.);
#include <colorspace_fragment>
}`}))
S.add(sky)
pavement.wrapT=T.RepeatWrapping;pavement.anisotropy=4
let asphalt=new T.MeshStandardMaterial({map:pavement,side:T.DoubleSide,roughness:.93}),earth=[0x454054,0x7ea549,0xe99955,0x655d59,0x528544,0xf7ce83].map(color=>new T.MeshLambertMaterial({color,side:T.DoubleSide})),sea=new T.MeshPhongMaterial({color:0x1398ab,side:T.DoubleSide,shininess:85}),rock=new T.IcosahedronGeometry(.5,1),cone=new T.ConeGeometry(.5,1,9)
let signMat=(text,c)=>sign(text,c).material,fastSign=signMat('↖ SHORTCUT','#baff55'),cpTitle=sign('CHECKPOINT','#caff62');cpTitle.position.y=8;gate.add(cpTitle)
let lightsTex=texture(128,256,g=>{for(let i=0;i<256;i++){let l=g.createLinearGradient(0,0,128,0);l.addColorStop(0,'transparent');l.addColorStop(.5,'white');l.addColorStop(1,'transparent');g.globalAlpha=rand()*(1-i/256);g.fillStyle=l;g.fillRect(0,i,128,1)}}),shine=new T.MeshBasicMaterial({map:lightsTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
function dispose(group){S.remove(group);group.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.userData.unique)m.geometry.dispose()})}
function graphic(w,h,paint,litUp=true){
let t=texture(w,h,paint);t.anisotropy=8
return new (litUp?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:t})}
const jazzMap=new T.TextureLoader().load('data:image/webp;base64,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')
jazzMap.colorSpace=T.SRGBColorSpace;jazzMap.anisotropy=8
let posters=['Jazz Poesy Cabaret','REVSTRAY  /  98','SOLARA','NORTHLINE'].map((title,i)=>i===0?new T.MeshBasicMaterial({map:jazzMap}):graphic(1536,672,g=>{
let hot=['#ff674b','#dfff47','#ffbd56','#76f5e9'][i],bg=['#190e20','#161d28','#602248','#102a43'][i]
g.fillStyle=bg;g.fillRect(0,0,1536,672)
g.strokeStyle=hot;g.lineWidth=7;g.strokeRect(21,21,1494,630)
g.fillStyle=hot;g.beginPath();g.arc(1230,281,220,0,TAU);g.fill()
{
for(let j=0;j<7;j++){g.fillStyle=bg;g.fillRect(930,291+j*33,600,8+j*2)}
g.fillStyle='white';g.font='italic 900 195px Arial';g.fillText(title,66,353,976)
g.fillStyle=hot;g.font='bold 57px monospace';g.fillText(['','PERFORMANCE FUEL','COASTAL RESORT','ALPINE EXPRESS'][i],80,518)}
}))
const stoneTex=graphic(512,256,g=>{g.fillStyle='#e4e1df';g.fillRect(0,0,512,256);for(let j=0;j<16;j++)for(let k=-1;k<12;k++){g.fillStyle='hsl(30,13%,'+(70+Math.random()*26)+'%)';g.fillRect(k*48+(j%2)*24,j*16,46,15)}},false)
const roofTex=graphic(512,256,g=>{g.fillStyle='#301f20';g.fillRect(0,0,512,256);for(let i=0;i<16;i++)for(let j=0;j<32;j++){g.fillStyle='hsl(12,55%,'+(29+Math.random()*14)+'%)';g.fillRect(j*16,i*16,15,14);g.fillStyle='#ee9d6c';g.fillRect(j*16,i*16,2,14)}},false)
const roofGeo=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-.5,0),new T.Vector2(.5,0),new T.Vector2(0,1)]),{depth:1,bevelEnabled:false}).translate(0,0,-.5)
const shops=['BAKERY','MOTEL','COFFEE','GARAGE'].map((t,i)=>graphic(768,256,g=>{
g.fillStyle='#161720';g.fillRect(0,0,768,256);g.fillStyle=i%2?'#ffa47c':'#69ffff';g.font='bold 62px monospace';g.textAlign='center';g.fillText(t,384,66)
for(let j=0;j<8;j++){
 let x=7+95*j,l=g.createLinearGradient(0,80,0,250)
 l.addColorStop(0,'#152432');l.addColorStop(.45,i===3?'#8797a2':'#cd976a');l.addColorStop(1,'#282332')
 g.fillStyle=l;g.fillRect(x,85,87,164)
 g.fillStyle='#252328';g.fillRect(x+42,85,2,38);g.fillRect(x+30,120,26,6)
 g.fillStyle='#fff3cd';g.fillRect(x+32,126,22,3)
 for(let y of [167,193,219]){
  for(let k=0;k<9;k++){
   g.fillStyle=['#483731','#d1a374','#5a6061','#875338'][(k*j+y+i)%4]
   g.fillRect(x+3+k*9,y-5-k%5*2,7,5+k%5*2)
  }
  g.fillStyle='#281e19';g.fillRect(x,y,87,5)
 }
 g.fillStyle='#8cc6e735';g.fillRect(x,85,87,164)
 g.fillStyle='#e8f8ff23';g.fillRect(x+7,85,12,164)
 g.fillStyle='#172138';g.fillRect(x,104,87,5);g.fillRect(x,225,87,5)
}})
)
const treeDepth=canopy.map(m=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m.map,alphaTest:.47,side:T.DoubleSide}))
R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFShadowMap
sun.castShadow=true;S.add(sun.target)
Object.assign(sun.shadow.camera,{left:-65,right:65,bottom:-65,top:65,near:1,far:290});sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(1280,1280);sun.shadow.bias=-.00021;sun.shadow.normalBias=.035
let anchorLight=-1000
const units=[['#989d9e','#526d80','#a2c3d4'],['#c1a897','#293b4c','#71869a'],['#414b56','#244359','#90afbf'],['#aaa59c','#363945','#a49691']]
const towers=units.map(([frame,dark,skyline],style)=>{
let glow=document.createElement('canvas');glow.width=768;glow.height=1536
let e=glow.getContext('2d');e.fillStyle='black';e.fillRect(0,0,768,1536)
let map=texture(768,1536,g=>{
g.fillStyle=frame;g.fillRect(0,0,768,1536)
for(let j=0;j<12;j++){
let h=j*128
g.fillStyle='#0000004a';g.fillRect(0,h,768,8);g.fillStyle='#ffffff42';g.fillRect(0,h+124,768,4)
for(let k=0;k<6;k++){
let X=k*128,Y=h+7,lounge=style%2,w=lounge?91:120,H=lounge?88:107,x=X+(128-w)/2,y=Y+(lounge?9:0)
g.fillStyle='#171d28';g.fillRect(x-3,y-3,w+6,H+6)
let reflection=g.createLinearGradient(0,y,0,y+H)
reflection.addColorStop(0,skyline);reflection.addColorStop(.63,dark);reflection.addColorStop(1,'#1c2430')
g.fillStyle=reflection;g.fillRect(x,y,w,H)
g.fillStyle='rgba(10,16,28,'+(rand()*.34)+')';g.fillRect(x,y,w,H)
let warm=rand()>.27,litRoom=rand()<(lounge?.48:.32)
e.fillStyle=warm?'#f7c990':'#c2ebff'
if(litRoom)e.fillRect(x,y,w,H)
for(let p of [g,e]){
if(p===e&&!litRoom)continue
p.fillStyle=p===g?'#ffffff44':'#fff9c1';p.fillRect(x+12,y+11,w-24,3)
let depth=rand()*.68*H
p.fillStyle=p===g?'#151b26aa':'#2d2022';p.fillRect(x,y,w,depth)
p.fillStyle='#ffffff23';for(let z=2;z<depth;z+=4)p.fillRect(x,y+z,w,1)
p.fillStyle='#121725';p.fillRect(x+w*.46,y,4,H);p.fillRect(x,y+H*.73,w,3)
if(rand()>.43){p.fillRect(x+8,y+H-19,25,19);p.fillRect(x+13,y+H-27,7,9)}
}
g.fillStyle='#00000042';g.fillRect(X,h,2,128)
for(let a=0;a<6;a++){
 let shadow=H*(.15+.32*(.5+.5*sin((6*j+k)*.24+a*.23)))
 g.fillStyle='#101c2d48';g.fillRect(x+w*a/6,y+H-shadow,w/6,shadow)
 for(let z=4;z<shadow;z+=7){g.fillStyle='#accadb37';g.fillRect(x+w*a/6+2,y+H-z,w/6-5,2)}
}
g.fillStyle='#0a101d28';for(let i=0;i<15;i++)g.fillRect(x+i*6,y+H,1,3+8*sin(k+i)**2)
g.fillStyle='#eee8d886';g.fillRect(x-2,y+H,w+4,2)
}}})
let em=new T.CanvasTexture(glow);em.colorSpace=T.SRGBColorSpace;map.anisotropy=em.anisotropy=8
return new T.MeshPhongMaterial({map,emissiveMap:em,emissive:0xffebd8,shininess:32,specular:0x637789})})
let tile=texture(512,512,g=>{
g.fillStyle='#99969a';g.fillRect(0,0,512,512)
for(let j=0;j<8;j++)for(let k=0;k<8;k++){g.fillStyle='rgba(10,14,25,'+rand()*.14+')';g.fillRect(j*64,k*64,64,64);g.strokeStyle='#474752';g.strokeRect(j*64,k*64,64,64)}
for(let i=0;i<26000;i++){g.fillStyle=rand()<.5?'#ffffff28':'#0000002a';g.fillRect(rand()*512,rand()*512,1,2)}})
let paver=new T.MeshLambertMaterial({map:tile})
let soil=texture(512,512,g=>{g.fillStyle='#c0c1bd';g.fillRect(0,0,512,512)
for(let i=0;i<42000;i++){let r=i<900?rand()*38:rand()*3;g.fillStyle=rand()<.5?'#ffffff38':'#15141926';g.fillRect(rand()*512,rand()*512,r,r*.62)}})
soil.wrapS=soil.wrapT=T.RepeatWrapping;soil.repeat.set(1,4)
for(let m of earth)m.map=soil
let cliff=new T.MeshLambertMaterial({map:soil})
const hedge=new T.DodecahedronGeometry(.5,1)
const greens=[0x244b34,0x386c41,0x568348]
const steel=0x34373c
const smallLabels=['METRO   M','HOTEL','STUDIO','PARK  P'].map((str,i)=>graphic(512,144,g=>{g.fillStyle=['#103945','#811b45','#2c2235','#213770'][i];g.fillRect(0,0,512,144);g.fillStyle='#fff5dc';g.font='bold 92px Arial';g.textAlign='center';g.fillText(str,256,106,462)}))

function* buildSteps(start,group){
let id=zone(start),end=start+120,u=mod(start,1200);batches.clear();seed=12+mod(start,loops[mode]||980040)
function strip(lo,hi,m,height=0,cut=false,from=start,to=end){
let pos=[],uv=[],index=[]
for(let q=from,j=0;q<=to;q+=4,j+=2){
for(let d of [lo,hi]){let p=cut===4?path(q,d*offset37(q,2),3):path(q,d,cut);pos.push(p.x,p.y+height,p.z);uv.push(d==lo?0:1,(q-start)/64)}
if(j)index.push(j-2,j-1,j,j,j-1,j+1)}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);geo.computeVertexNormals();let obj=new T.Mesh(geo,m);obj.receiveShadow=true;obj.userData.unique=true;if(canopy.includes(m))obj.customDepthMaterial=treeDepth[canopy.indexOf(m)];obj.castShadow=spruce35.includes(m)||m===lit||m===wall||m===stoneTex||towers.includes(m)||canopy.includes(m)||m===roofTex;obj.receiveShadow=true;group.add(obj)}
if(u===0){
 strip(8.98,13,forecourt35,-.009,false,start+28,start+92)
 strip(13,29,forecourt35,-.01,false,start+44,start+76)
}
strip(-9,9,asphalt);pools(start).forEach(p=>poolMesh(group,p));holes14(start).forEach(p=>poolMesh(group,p,true))
if(id===3){
 for(let side of [-1,1]){alpine36(group,start,side);yield}
}
if(id===5&&[120,360,720,960].includes(u))island36(group,start+(u===120?90:u===720?108:72))
let ground=id===3?(stage20(start)===6?snowMat:earth[1]):earth[id]
for(let d=-150;d<(id>=4?0:165);d+=15)strip(d,d+15,ground,-.32,3)
if(id===0)for(let at of [132,504]){let j=start-u+at,lo=max(start,j),hi=min(end,j+228);if(hi>lo)for(let d=-40;d<120;d+=10)strip(d,d+10,earth[1],-.25,3,lo,hi)}
if(id>=4){
 strip(0,14,ground,-.32,2)
 strip(13,id===4?56:175,id===4?river35:sea,-.57,2)
 if(id===4)strip(56,170,earth[1],-.35,2)
}
for(let at of [132,504]){
 let j=start-u+at,lo=max(start,j),hi=min(end,j+228)
 if(hi<=lo)continue
 if(id>=4){
 for(let i=0;i<8;i++)strip(i/8,(i+1)/8,ground,-.33,4,lo,hi)
}
 strip(-4.5,4.5,asphalt,.026,true,lo,hi)
 strip(-7.8,7.8,asphalt,.045,2,lo,hi)
 let pump=j+112
 if(pump>=start&&pump<end)station35(pump,2)
 {let x=lo,y=hi
  let a=max(x,pump-28),b=min(y,pump+28)
  if(b>a)strip(7.75,13,forecourt35,.025,2,a,b)
  a=max(x,pump-16);b=min(y,pump+16)
  if(b>a)strip(13,29,forecourt35,.02,2,a,b)
 }
}
function add(q,d,y,w,h,l,color,m=lit,geo=cube,cut=false){if(id==0&&abs(d)>=15&&[72,84,96,384,396,408,804,816,828,1128,1140,1152].includes(mod(q,1200)))d+=Math.sign(d)*9;let p=path(q,d,cut);box(p.x,p.y+y,p.z,w,h,l,color,m,heading(q,cut),geo)}
for(let q=start;q<end;q+=12){
yield;
let r=mod(q,1200),fork=r>432&&r<768,tunnel=r>=864&&r<1020&&(id==3||id==0||id==4)
verge41(q,id)
if(r===60)station35(q)
if(r===1116)works32(q,add)
if(r===132||r===504)junction32(q,add)
if(fork37(q)>=-24&&fork37(q)<=240){
 roadEdges37(q,id)
 if(r===324)landmarks(add,q,1)
 continue
}
if(r==84||r==396||r==816||r==1140){
let ix=[84,396,816,1140].indexOf(r),side=id>=4||r===84?-1:ix%2?-1:1
let art=posters[mod(id+ix,4)],center=path(q,side*(id==0?14.1:16.5)),theta=heading(q)-side*.68
function mount(X,Y,Z,w,h,l,c,mat=lit,geo=cube){
box(center.x+X*cos(theta)+Z*sin(theta),center.y+Y,center.z-X*sin(theta)+Z*cos(theta),w,h,l,c,mat,theta,geo)}
for(let X of [-3.6,3.6]){mount(X,2.36,-.36,.37,8,.46,0x363c47);mount(X,.08,0,1.25,1.8,1.23,0x69696b)}
if(art===posters[0]){
mount(0,7.4,0,9.8,9.8,.35,0x141525)
mount(0,7.4,.206,9.5,9.5,1,0xffffff,art,quad)
mount(0,2.4,.19,10,.15,1.17,0x4a535d)
for(let X of [-3,0,3]){mount(X,12.44,.5,.12,.12,1.4,black);mount(X,12.34,1.1,1.49,.17,.44,0xfff5d5,neon)}
}else{
mount(0,7,0,12.64,5.71,.35,0x141525)
mount(0,7,.206,12.25,5.37,1,0xffffff,art,quad)
mount(0,4,.19,12.7,.15,1.17,0x4a535d)
for(let X of [-4,0,4]){mount(X,9.99,.5,.12,.12,1.4,black);mount(X,9.87,1.1,1.49,.17,.44,0xfff5d5,neon)}}
}

if(id==1||id==2){
for(let side of [-1,1]){
if(side>0&&r>=24&&r<=84)continue
const dry=id==2,wood=dry?0x7f492b:0xa57650
function prop(shift,d,y,w,h,l,c,m=lit,geo=cube){add(q+shift,side*d,y,w,h,l,c,m,geo,side<0)}
for(let j=-6;j<6;j+=3){
prop(j,12,.39,.165,1.64,.155,wood)
for(let y of [.32,.85]){
let A=path(q+j,side*12,side<0),B=path(q+j+3,side*12,side<0),D=B.clone().sub(A),M=A.lerp(B,.5)
o.position.copy(M);o.position.y+=y;o.rotation.set(Math.atan2(D.y,hypot(D.x,D.z)),Math.atan2(-D.x,-D.z),0,'YXZ');o.scale.set(.105,.136,D.length()+.05);o.updateMatrix()
batches.get(lit).get(cube).push([o.matrix.clone(),new T.Color(wood)])}}
if(mod(q+(side>0?48:0),96)==0){
let stucco=dry?0xe4ac75:0xf3dfb3,roof=dry?0x995231:0x922e27
prop(0,24,1.2,10,5.8,9,stucco,stoneTex)
prop(0,24,-.1,10.45,1.15,9.42,0x60595a,stoneTex)
prop(-2,26,7.12,1.18,.23,1.2,0x383030)
prop(0,17.7,.005,3.3,.29,8.8,0xa19287)
for(let k of [-1,1]){
prop(k*4.48,18.82,1.86,.13,4.32,.14,0x49382b)
prop(k*3.03,18.64,1.03,.54,.134,2.09,0x8b6951)
prop(k*3.03,18.78,2.99,.46,.16,2.09,0x503e33)
prop(k*.78,18.68,1.35,.15,2.7,.12,0x362621)}
prop(0,18.64,1.88,.087,.72,.926,0x97bad2)
prop(0,18.55,3.33,.26,.27,.31,0xffdca4,neon)
prop(0,24,4.16,10.9,.42,9.85,roof)
if(!dry){prop(0,24,4.29,11,2.59,9.87,0xffffff,roofTex,roofGeo)}
else{prop(0,25,4.79,6,1.1,6,stucco);prop(0,25,5.4,6.3,.2,6.2,roof)}
prop(-2,26,5.65,1,3,1,0x643c32);prop(0,18.91,1, .22,2.95,1.68,0x513436)
for(let j of [-2.9,2.9]){
prop(j,18.86,2,.21,1.74,1.62,0x49332c)
prop(j,18.72,2,.12,1.42,1.35,0xffd67d,neon)
prop(j,18.64,2,.09,1.47,.1,wood)
prop(j,18.64,2,.09,.1,1.37,wood)
prop(j,16.2,1.1,.15,3.95,.15,wood)}
prop(0,17.5,3.14,3.8,.2,8.4,roof)
for(let d of [21.5,26.5]){prop(-4.57,d,2,1.7,1.78,.2,0x382739);prop(-4.71,d,2,1.4,1.5,.12,0xffcf81,neon)}
}else if(!dry&&!fork&&mod(q,36)==0&&[ -8,-4,0,4,8 ].every(k=>{let a=path(q+k,side*16.5,side<0);for(let z=-46;z<=46;z+=2){if(a.distanceTo(path(q+z))<13||a.distanceTo(path(q+z,0,true))<9)return false}return true})&&abs(r-132)>42&&abs(r-780)>42){
for(let i=0;i<3;i++){
let a=i*3-3,b=16.5+rand()*3,coat=i==1?0x914729:0xf7efe1,ink=0x282128
function animal(l,h,z,W,H,L,col){prop(a+z,b+l,h,W,H,L,col,lit,leaf)}
animal(0,.81,0,1.06,1.37,2.52,coat)
animal(-.27,.96,.48,.7,1.02,.93,ink);animal(-.32,.82,-.52,.6,.91,.71,ink)
animal(0,1.14,1.04,.75,.97,.81,ink);animal(0,.93,1.4,.59,.42,.41,0xe3a590)
for(let j of [-1,1]){animal(j*.38,1.42,1,.35,.19,.28,ink);for(let k of [-1,1])prop(a+k*.72,b+j*.285,.088,.196,1.11,.21,coat)}
}}
}}

for(let side of [-1,1]){
if(side>0&&r>=24&&r<=84)continue
if(side===-1)cityFX(add,q);landmarks(add,q,side);if(fork&&side==-1&&bulge(q)>19){add(q,5.5,.39,.18,1.42,.18,0x202231,lit,cube,true);add(q,5.5,1.09,.23,.19,.21,green,neon,cube,true)}if(fork&&side==-1&&bulge(q)>6){add(q,-5.4,.48,.14,1.5,.14,0x23333a,lit,cube,true);add(q,-5.4,1.18,.21,.25,.2,green,neon,cube,true)}
if(!fork||side==1){
for(let k=0;k<12;k+=4){
let A=path(q+k,side*9.55),B=path(q+k+4,side*9.55),D=B.clone().sub(A),M=A.lerp(B,.5)
o.position.copy(M);o.position.y+=.4;o.rotation.set(Math.atan2(D.y,hypot(D.x,D.z)),Math.atan2(-D.x,-D.z),0,'YXZ');o.scale.set(.2,.48,D.length()+.035);o.updateMatrix()
if(!batches.has(lit))batches.set(lit,new Map());if(!batches.get(lit).has(cube))batches.get(lit).set(cube,[])
batches.get(lit).get(cube).push([o.matrix.clone(),new T.Color(0x89919c)])}
add(q,side*9.55,.26,.22,1,.26,0x373846)
add(q,side*9.4,.72,.14,.16,.28,side<0?0xffae29:cyan,neon)
}
if(tunnel){add(q,side*10.4,4,1.5,9,14,0x353547);add(q,side*9.55,1.6,.2,.17,13,cyan,neon);add(q,side*5,7.8,.52,.18,7,0xfff3ce,neon)}
if(![72,84,384,396,804,816,1128,1140].includes(r)&&(id==0||q%48==0)&&q%24==0&&!fork&&!tunnel){
add(q,side*10,3.6,.15,7.7,.15,0x242233);add(q,side*8.8,7.3,2.6,.15,.33,0x242233);add(q,side*8,7.19,1.2,.11,.35,0xffe9b6,neon)}
if(id==0){
let code=mod(Math.floor(q/12)*7+side*5,19),variant=code%4,tier=code%3,fl=variant%2?1:2+tier
let setback=[72,84,96,384,396,408,804,816,828,1128,1140,1152].includes(r)
let offset=setback?9:0,cut=side<0,angle=heading(q,cut)
function local(dx,y,dz,w,h,l,c,mat=lit,geo=cube,rot=0){
let p=path(q,side*dx,cut)
box(p.x+sin(angle)*dz,p.y+y,p.z+cos(angle)*dz,w,h,l,c,mat,angle+rot,geo)}
let accent=[0xffb373,0xff5780,0x6de4ff,0xb5e8df][variant],edge=16.6+offset+tier*.94
local(16+offset/2,-.49,0,12+offset,1.24,12.35,0xd4d6da,paver)
local(10.15,.05,0,.29,.4,12.24,0xacada9)
local(edge+8,1.35,0,16,7.64,11.95,0x393945,stoneTex)
let floorH=variant%2?31:39
for(let f=0;f<fl;f++){
let shift=f*.55
local(edge+8+shift,5+(f+.5)*floorH,0,16,floorH,11.95,0xffffff,towers[variant])
local(edge+8+shift,5+floorH*(f+1),0,16.58,.58,12.4,0x41454a)}
let H=5+floorH*fl
local(edge+7,H+1.69,0,8,3.4,7,0x636972)
local(edge+5,H+4,1,.16,6,.16,steel)
local(edge+5,H+7,1,.23,.27,.23,0xff2626,neon)
if(code%4===1||setback)local(48,34,0,18,84,23,0x9aabaa,towers[2])
for(let Z of [-5.85,5.85]){
local(edge-.14,4.5,Z,.69,11,.58,0x99938a,stoneTex)
local(edge-.23,19,Z,.24,27,.28,steel)}
if(variant%2){
for(let level=0;level<9;level++){
let y=5.36+level*floorH/12
for(let Z of [-3,3]){
local(edge-.72,y,Z,1.6,.21,4.8,0xaba29a)
local(edge-1.48,y+1.02,Z,.074,.084,4.82,steel)
for(let dz of [-2.34,0,2.34])local(edge-1.48,y+.55,Z+dz,.065,1,.068,steel)
local(edge-1.42,y+.47,Z,.051,.77,4.71,0x405465)
if((level+code+Z)%3===0){local(edge-1.45,y+.89,Z,1.06,.69,3.36,greens[level%3],lit,hedge);local(edge-1.65,y+.21,Z+.8,.56,1.83,.6,greens[0],lit,leaf)}
}}}else{
for(let Z of [-5,-2,1,4])local(edge-.12,24,Z,.42,38,.138,0xa2acb3)
for(let k=0;k<6;k++)local(edge-.31,5+k*6.5,0,.68,.19,12.15,0x404a53)
local(edge-.42,18,5.5,.16,26,.115,accent,neon)}
if(code%3!==1){
 for(let z of [-3.7,3.7]){
 local(11.55,.39,z,1.05,.57,2.7,0x75777b,stoneTex)
 local(11.55,.69,z,.99,.065,2.55,0x392d20)
 for(let j=-1;j<=1;j++)local(11.55,.93,z+j*.74,.86,.68,.97,greens[(code+j+3)%3],lit,hedge)
 }
}else{
 for(let z of [-.85,.85])local(11.9,.36,z,.54,.52,.1,steel)
 for(let k=0;k<4;k++)local(11.71+k*.14,.65,0,.12,.08,2.18,0x986039)
 for(let k=0;k<3;k++)local(12.2,.77+k*.15,0,.09,.13,2.18,0x986039)
}
local(edge-.04,2.39,0,11.45,4.45,1,0xffffff,shops[mod(code+Math.floor(q/48),4)],quad,-side*pi/2)
local(edge-1.03,4.68,0,2.55,.28,11.92,0x232633)
local(edge-2.3,4.57,0,.082,.091,11.7,accent,neon)
for(let Z of [-4.6,-1.38,1.38,4.6])local(edge-.12,1.83,Z,.24,3.8,.115,steel)
if(!setback&&!fork){
local(edge-1.8,5.85,-4.25,3.4,1,.19,steel)
local(edge-1.8,5.85,-4.14,3.34,.94,1,0xffffff,smallLabels[mod(code+side,4)],quad)
if(code%3!==0){
local(12.55,.36,0,2.22,.61,4.47,0x88837c,stoneTex)
local(12.55,.69,0,1.97,.09,4.1,0x342b2a)
let p=path(q,side*12.55);tree(p.x,p.y+.47,p.z,side>0)
for(let k=-2;k<=2;k++)local(12.55,.89,k*.81,1.91,.78,1.45,greens[mod(k,3)],lit,hedge)
}else{
for(let a of [-1,1])local(12.88,.42,a*.89,.56,.66,.12,steel)
for(let i=0;i<4;i++)local(12.6+i*.17,.746,0,.159,.081,2.46,0x975638)
for(let i=0;i<3;i++)local(13.18,.9+i*.143,0,.092,.13,2.45,0x965732)
local(12.6,.64,3,.56,1.08,.58,steel);local(12.6,1.19,3,.62,.08,.64,0x909798)}
for(let j of [-4.45,4.45]){local(10.95,.69,j,.152,1.1,.15,steel);local(10.95,1.08,j,.158,.074,.158,0xffd8af,neon)}
}
}else if(side<0||id<4||id==4){
if(!fork&&!tunnel&&(side<0||id<4)){
for(let k=0;k<11;k++){
let D=side*(10.48+rand()*1.26),Q=q+rand()*12
if(id==2||id==3)add(Q,D,-.21,.29+rand()*.69,rand()*.87,.27+rand(),id==2?0xc98856:0x74706c,cliff,rock)
else add(Q,D,-.24,.46+rand()*.97,.36+rand()*.84,.88+rand(),greens[k%3],lit,leaf)}
}
let d=side*(side>0&&id==4?78:25+rand()*45),h=id==3?45+rand()*102:10+rand()*26
if(id!==3)add(q,d+side*32,h*.15,58,h,51,[0,0x667750,0xb95b39,0x675868,0x57704d,0x5d7550][id],cliff,ridge22)
if(id===1&&!fork&&stage20(start)!==6){
for(let k=0;k<13;k++){
let z=q+.93*k,offset=side*(9.55+1.1*(1+sin(z*21.23)))
let plant=path(z,offset)
box(plant.x,plant.y-.036,plant.z,2.14,.72+.19*cos(z),1,0xffffff,grass22,heading(z)+side*1.16+sin(z*33)*.38,quad)}
if(r%36==0){for(let k=0;k<5;k++){
let a=path(q+1.97*k,side*(31+6*cos(q+k)))
let H=9+4*sin(q*.7+k)
for(let j=0;j<2;j++)box(a.x,a.y+H*.46,a.z,H*1.17,H,1,0xbacb9d,canopy[0],k+j*pi/2,quad)}}}
if(id==2&&r%48!=0){add(q,side*16,1,.54,3,.58,0x64814d);add(q,side*16+.37,1.4,1.2,.28,.4,0x64814d)}
else if(id==3&&![84,396,816,1140].some(t=>abs(r-t)<19)){pine35(q,side*16,10+rand()*6,stage20(q)===6?2:mod(q/12,2))}
else if(!fork&&id!=2&&id!=3&&r%48!=0&&![72,84,96,384,396,408,804,816,828,1128,1140,1152].includes(r)){let p=path(q,side*(side==1&&id==4?61:15+rand()*6));tree(p.x,p.y-.55,p.z,false)}
}
}
if(id==0&&r==180){add(q-6,6,5.9,.95,2.25,.48,black);for(let k=0;k<3;k++)add(q-6.35,6,6.5-k*.62,.5,.5,.2,0xffffff,lampsNS[k],lens)}
if(tunnel){add(q,0,8.85,23,1.7,15,0x282537);add(q,0,13,29,9,16,0x53515b,lit,rock)}
if(r==180||r==1080){
for(let z of [-1,1]){add(q+z*4.93,0,9.15,84,.12,.13,steel);for(let x=-40;x<=40;x+=2)add(q+z*4.93,x,8.96,.09,1,.1,steel)}
for(let dz of [-3,0,3])add(q+dz,0,6.8,83,.72,.65,0x30313a)
add(q,0,7.6,85,1.3,10,0x86817d,stoneTex);add(q,0,8.6,85,.87,10,0x918d97);for(let d of [-13,13])add(q,d,3,3,10,6,0x666677)}

let bend=sin(heading(q)-heading(q+25))
if((r>96||bend>0)&&abs(bend)>.085&&!fork&&q%(r>112&&r<448?12:24)==0){let D=bend>0?-9.6:9.6;add(q,D,2.1,1.46,1.8,1,0xffffff,arrows[+(bend>0)],quad);add(q,D,1,.11,2,.11,black)}
}
for(let [m,b] of batches)for(let [geo,list] of b){yield;let obj=new T.InstancedMesh(geo,m,list.length);list.forEach(([mat,c],i)=>{obj.setMatrixAt(i,mat);obj.setColorAt(i,c)});if(canopy.includes(m))obj.customDepthMaterial=treeDepth[canopy.indexOf(m)];obj.castShadow=spruce35.includes(m)||m===lit||m===wall||m===stoneTex||towers.includes(m)||canopy.includes(m)||m===roofTex;obj.receiveShadow=true;group.add(obj)}
return group}
let cars=[],g=map.getContext('2d'),fx=rainFX.getContext('2d')
rainFX.width=1024;rainFX.height=576
const trafficTire=new T.CylinderGeometry(1,1,1,24),orb=new T.SphereGeometry(.5,28,18)
const alloy=new T.MeshStandardMaterial({color:0x9ca4ac,metalness:.61,roughness:.31,envMap:env.texture}),rubber=new T.MeshStandardMaterial({color:0x121216,roughness:.84})
function obj9(parent,geo,mat,x,y,z){let p=new T.Mesh(geo,mat);p.position.set(x,y,z);parent.add(p);return p}
function pipe9(parent,A,B,r,mat,r2=r){let v=new V(...A),u=new V(...B),d=u.clone().sub(v),p=obj9(parent,new T.CylinderGeometry(r2,r,d.length(),12),mat,...v.lerp(u,.5).toArray());p.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return p}
function ring9(parent,x,y,z,R,r,mat,arc=TAU){let p=obj9(parent,new T.TorusGeometry(R,r,10,40,arc),mat,x,y,z);p.rotation.y=pi/2;return p}
function consolidate(group){
let sets=new Map()
for(let p of [...group.children]){
if(!p.isMesh||p.isInstancedMesh||p.material.map||p.material.transparent||p.material===glass||p.material===paint||p.material===red||p.geometry===cube)continue
let key=p.material.userData.surface26||(p.material.userData.window?'glass':p.material.isMeshBasicMaterial?'light':p.material.envMap&&p.material.roughness<.25?'lacquer':p.material.metalness>.24?'metal':'paint')
if(!sets.has(key))sets.set(key,[]);sets.get(key).push(p)}
for(let [key,parts] of sets){
if(parts.length<2)continue
let vs=[],ns=[],cs=[],idx=[]
for(let p of parts){
p.updateMatrix();let geo=p.geometry.clone().applyMatrix4(p.matrix),a=geo.attributes.position,b=geo.attributes.normal,c=p.material.color,offset=vs.length/3
for(let j=0;j<a.count;j++){vs.push(a.getX(j),a.getY(j),a.getZ(j));ns.push(b.getX(j),b.getY(j),b.getZ(j));cs.push(c.r,c.g,c.b)}
if(geo.index)for(let j of geo.index.array)idx.push(offset+j);else for(let j=0;j<a.count;j++)idx.push(offset+j)
geo.dispose();group.remove(p)}
let g=new T.BufferGeometry();for(let [name,list] of [['position',vs],['normal',ns],['color',cs]])g.setAttribute(name,new T.Float32BufferAttribute(list,3));g.setIndex(idx)
let m=key=='light'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,metalness:key=='metal'?.54:.1,roughness:key=='metal'?.26:.52,envMap:env.texture})
if(key==='lacquer'||key==='glass'){m=new T.MeshPhysicalMaterial({vertexColors:true,metalness:key==='glass'?.33:.49,roughness:key==='glass'?.123:.218,clearcoat:1,clearcoatRoughness:.083,envMap:env.texture,envMapIntensity:key==='glass'?.74:.96});m.userData.finish=key}
if(key==='chrome26')m=new T.MeshStandardMaterial({vertexColors:true,metalness:.94,roughness:.158,envMap:env.texture,envMapIntensity:1.21})
if(key==='steel26')m=new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.315,envMap:env.texture})
if(key==='lens26')m=new T.MeshPhysicalMaterial({vertexColors:true,metalness:.32,roughness:.151,clearcoat:1,clearcoatRoughness:.052,envMap:env.texture})
if(key==='body26'){m=new T.MeshPhysicalMaterial({vertexColors:true,metalness:.22,roughness:.25,clearcoat:1,clearcoatRoughness:.079,envMap:env.texture,envMapIntensity:1.1});m.userData.finish='lacquer'}
group.add(new T.Mesh(g,m))}}
const studio=new T.Scene()
studio.background=new T.Color(0x62758c)
for(let f of [-1,1])for(let [x,y,z,w,h,d,c] of [[8,1,0,.1,9,20,0x141b29],[7.8,2.5,-2,.1,.68,12,0xe3f3ff],[7.8,3.61,0,.1,.15,14,0xf9faff],[7.8,-1,2,.1,.7,9,0x576987],[3,6,0,1.6,.1,17,0xffffff],[0,0,10,24,8,.1,0x252e3e],[1,1,9.8,12,1.23,.1,0xf8e7dc],[0,-4,0,22,.15,22,0x1b1d27]])part(studio,f*x,y,f*z,w,h,d,c,true)
for(let lightPanel of studio.children)if(lightPanel.material.color.r>.63)lightPanel.material.color.multiplyScalar(3.4)
studio.background.set(0x39475a)
probe.position.set(0,0,0);probe.update(R,studio)
paint.roughness=.24;paint.metalness=.52;paint.envMapIntensity=1.23
glass.color.setHex(0x192a39);glass.metalness=.41;glass.roughness=.135;glass.envMapIntensity=1.34
let metal10=color=>new T.MeshStandardMaterial({color,metalness:.63,roughness:.28,envMap:env.texture})
const graphite=metal10(0x373943),brushed=metal10(0xbec2cc),bronze=metal10(0xd69a46),cache10=new Map()
function wheel10(parent,f,r,width,v){
let key=[r,width,v].join()
if(!cache10.has(key)){
let G=new T.Group(),R=r*(v==3?.59:.743),W=width/2,mat=[brushed,graphite,bronze,alloy][v]
let profile=[[R,-W],[r*.87,-W],[r*.96,-W*.91],[r,-W*.68],[r,W*.68],[r*.96,W*.91],[r*.87,W],[R,W],[R,-W]]
obj9(G,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48),rubber,0,0,0).rotation.z=-pi/2
let disc=(h,l,rad,m)=>pipe9(G,[h,0,0],[l,0,0],rad,m)
disc(-W,W*.75,R+.001,trim);disc(W*.75,W*.83,R*.81,graphite)
for(let a of [-.62,-.28,.28,.62])ring9(G,W*a,0,0,r-.001,.003,trim)
for(let a of [.49,.77])ring9(G,W*.83,0,0,a*R,.002,alloy)
ring9(G,W,0,0,R,.013,mat);ring9(G,W+.005,0,0,R-.019,.005,brushed)
ring9(G,W,0,0,r*.865,.003,trim)
for(let j=0;j<26;j++){let a=j*TAU/26,t=R*(.63+.054*(j%2));pipe9(G,[W*.83,t*sin(a),t*cos(a)],[W*.85,t*sin(a),t*cos(a)],.007,rubber)}
let N=[5,7,9,8][v]
for(let j=0;j<N;j++)for(let h of [-1,1]){
let a=j*TAU/N,b=a+h*(v==3?.103:.152)
pipe9(G,[W+.022,.052*sin(a),.052*cos(a)],[W+.008,R*.98*sin(b),R*.98*cos(b)],v===3?.035:.021,mat,.013)}
disc(W,W+.032,v==3?.109:.072,graphite);disc(W+.032,W+.039,.033,brushed)
let K=v===3?8:5
for(let j=0;j<K;j++){let a=j*TAU/K,b=v==3?.083:.051;pipe9(G,[W+.031,b*sin(a),b*cos(a)],[W+.042,b*sin(a),b*cos(a)],.009,alloy)}
for(let j=0;j<54;j++){
let a=j*TAU/54
for(let side of [-1,1]){
let pts=[]
for(let k=0;k<=4;k++){let b=a+.042*k/4,h=side*W*(.06+k*.154)
pts.push(new V(h,(r+.0004)*cos(b),(r+.0004)*sin(b)))}
obj9(G,new T.TubeGeometry(new T.CatmullRomCurve3(pts),4,.0016,3,false),trim,0,0,0)}}
if(v===3){
disc(W+.031,W+.049,R*.66,brushed)
for(let j=0;j<10;j++){
let a=j*TAU/10
pipe9(G,[W+.049,R*.48*sin(a),R*.48*cos(a)],[W+.071,R*.48*sin(a),R*.48*cos(a)],.017,graphite)}}
consolidate(G);cache10.set(key,G)}
let unit=cache10.get(key).clone();unit.rotation.y=f<0?pi:0;parent.add(unit)}
function curve10(G,pts,r,m){obj9(G,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),18,r,6,false),m,0,0,0)}
function cabin10(G,suv,H,coat){
let B=suv?1.54:.802,E=suv?2.028:1.73,Y=H-.048
let heater=new T.MeshStandardMaterial({color:0x373434,roughness:.44})
for(let j=1;j<10;j++){
let t=j/10,z=B+.11+(E-B-.11)*t,y=(Y-.053)*(1-t)+.952*t+.008
let w=.773+.138*t
curve10(G,[-.92,-.58,0,.58,.92].map(x=>[x*w,y+(.058-.001*t)*(1-x*x),z+.006]),.0021,heater)}
for(let sign of [-1,1]){
curve10(G,[[sign*.754,Y,B],[sign*.773,Y-.053,B+.11],[sign*.908,.965,E]],.038,coat)
curve10(G,[[sign*.756,Y-.039,-.49],[sign*.757,Y-.024,.24],[sign*.753,Y-.04,B]],.012,brushed)}
obj9(G,orb,coat,0,H+.036,B-.237).scale.set(.069,.09,.244)
let frames=[[-1.35,.87,.911,.04],[-1.16,.86,1.011,.046],[-.601,.768,Y-.063,.064],[-.498,.748,Y,.068],[.24,.748,Y+.024,.068],[B,.746,Y,.068],[B+.11,.773,Y-.053,.058],[E,.911,.952,.057]]
function pane(rows,side,m){
let pts=[],idx=[],N=side?9:22
rows.forEach(([z,w,y,h],j)=>{for(let i=0;i<=N;i++){
let t=i*2/N-1,k=j*(N+1)+i
if(side){let u=i/N;pts.push(side*(w+(.933-w)*u+.033*sin(pi*u)),y+(.904-y)*u,z)}
else pts.push(t*w,y+h*(1-t*t),z)
if(i&&j)idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}})
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals()
let mat=m.clone();mat.side=T.DoubleSide;if(m===glass){mat.transparent=true;mat.opacity=.69;mat.depthWrite=false;mat.color.set(0x12212c);mat.envMapIntensity=.61;mat.userData.window=true}obj9(G,g,mat,0,0,0)}
pane(frames,0,glass);pane(frames.slice(2,7).map(([z,w,y,c])=>[z,w,y+.009,c]),0,coat)
for(let j of [-1,1]){
pane(frames,j,glass)
curve10(G,frames.map(([z,w,y])=>[w*j,y,z]),.041,coat)
curve10(G,[[j*.94,.932,-1.32],[j*.945,.93,.148],[j*.947,.95,E]],.015,alloy)
for(let z of suv?[.16,1.126]:[.16])pipe9(G,[j*.94,.932,z],[j*.75,Y,z+.02],.051,trim)
for(let z of [-.97,.166,1.031])curve10(G,[[j*.951,.923,z],[j*1.005,.722,z],[j*1.013,.57,z],[j*.996,.346,z-.023]],.006,trim)

pipe9(G,[j*.945,.937,-.828],[j*1.093,1.017,-.773],.037,trim)
obj9(G,orb,glass,j*1.09,1.067,-.683).scale.set(.202,.086,.05)
pipe9(G,[.36*j,.997,-1.28],[.36*j+.41,1.05,-1.16],.011,trim)}}

let bikeNames=['Raptor RR','Atlas 900','Nightline V2','Club 650','Kestrel MX']
function motorcycle(kind){
let m=new T.Group(),rotors=[],sport=kind===0,tour=kind===1,low=kind===2,retro=kind===3,mx=kind===4
let tint=[0xef212d,0xeee9d7,0x214145,0xc08734,0x5dc72c][kind],coat=paint.clone();coat.color.set(tint)
let bright=new T.MeshBasicMaterial({color:0xe6ffff}),tail=new T.MeshBasicMaterial({color:0xff1224}),golden=new T.MeshStandardMaterial({color:0xe8a443,metalness:.47,roughness:.35}),leather=new T.MeshStandardMaterial({color:retro?0x663727:0x181821})
function rod(a,b,r,c=alloy,r2=r){return pipe9(m,a,b,r,c,r2)}
function oval(x,y,z,w,h,d,mat){let p=obj9(m,orb,mat,x,y,z);p.scale.set(w,h,d);return p}
function block(x,y,z,w,h,d,mat){let p=obj9(m,cube,mat,x,y,z);p.scale.set(w,h,d);return p}
let F=low?-.89:-.729,B=low?.811:.705,R=mx?.368:.331,seat=low?.647:mx?.962:tour?.883:.827
for(let Z of [F,B]){
let thick=mx?.057:Z>0?.102:.077
let spin=new T.Group();spin.position.set(0,R,Z);m.add(spin);rotors.push(spin)
let tireProfile=[]
for(let j=0;j<=44;j++){
let angle=j*TAU/44,b=sin(angle),v=cos(angle)
tireProfile.push(new T.Vector2(R-thick+thick*Math.sign(v)*abs(v)**.76,thick*Math.sign(b)*abs(b)**.83))}
obj9(spin,new T.LatheGeometry(tireProfile,80),rubber,0,0,0).rotation.z=-pi/2
if(!mx)for(let f of [-1,1]){
ring9(spin,f*thick*.947,0,0,R-thick*.59,.0025,graphite)
ring9(spin,f*thick*.98,0,0,R-thick*1.14,.002,graphite)
for(let j=0;j<32;j++){
let a=j*TAU/32,pts=[]
for(let u of [.1,.29,.49,.7,.94,1.14]){
let rad=R-thick+thick*cos(u)**.76+.0005,theta=a+u*u*.071
pts.push(new V(f*thick*sin(u)**.83,rad*cos(theta),rad*sin(theta)))}
obj9(spin,new T.TubeGeometry(new T.CatmullRomCurve3(pts),6,.0019,4,false),trim,0,0,0)}}
ring9(spin,0,0,0,R-2*thick+.019,.021,retro?alloy:trim)
let rim=R-2*thick+.027
for(let f of [-1,1]){
ring9(spin,f*.043,0,0,rim,.009,sport||mx?coat:alloy)
for(let j=0;j<(retro||mx?18:7);j++){let a=j*TAU/(retro||mx?18:7);pipe9(spin,[f*.024,0,0],[f*.043,rim*cos(a),rim*sin(a)],retro||mx?.003:.012,alloy)}
ring9(spin,f*.057,0,0,.114,.015,alloy)
}
pipe9(spin,[-.095,0,0],[.095,0,0],.046,trim)
for(let f of [-1,1]){
for(let j=0;j<16;j++){let a=j*TAU/16
pipe9(spin,[f*.062,.113*sin(a),.113*cos(a)],[f*.074,.113*sin(a),.113*cos(a)],.006,rubber)}
pipe9(spin,[f*.086,0,0],[f*.109,0,0],.03,brushed)}
consolidate(spin)
if(mx){for(let j=0;j<36;j++){let A=j*TAU/36;let tread=part(spin,0,R*cos(A),R*sin(A),.109,.028,.039,0x14151a);tread.rotation.x=A}}
if(Z<0||low)ring9(m,0,R+(mx?.135:0),Z,R+.024,mx?.047:.025,coat,pi*.88)
}
for(let f of [-1,1]){
rod([f*.102,R,F],[f*.102,seat+.225,-.424],.026,sport||mx?golden:alloy)
rod([f*.11,R,B],[f*.11,.445,-.045],.048,trim)
rod([f*.121,.41,B-.08],[f*.15,seat,.298],.034,golden)
rod([f*.13,.43,.06],[f*.173,seat+.1,-.31],.04,trim)
rod([f*.126,.43,.06],[f*.157,seat,.53],.034,trim)
rod([f*.18,.617,-.221],[f*.186,.256,-.16],.032)
rod([f*.186,.256,-.16],[f*.179,.25,.326],.033)
rod([f*.179,.25,.326],[f*.188,.435,.862],.056,low?alloy:trim,.079)
rod([f*.188,.435,.862],[f*.188,.44,.88],.052,rubber)
for(let j=0;j<6;j++)block(f*.153,.441+j*.033,-.036,.045,.015,.249,alloy)
}
oval(0,.469,-.031,.386,.49,.521,trim)
rod([-.211,.456,.072],[.211,.456,.072],.123,alloy)
let tank23=skin([[-.512,.015,seat+.051,.014],[-.475,.119,seat+.073,.092],[-.403,.203,seat+.085,.15],[-.316,.231,seat+.095,.168],[-.218,.235,seat+.113,.162],[-.14,.224,seat+.112,.148],[-.062,.187,seat+.076,.114],[.045,.148,seat+.037,.083],[.131,.08,seat+.02,.034],[.143,0,seat+.023,0]],coat)
m.add(tank23)
rod([0,seat+.263,-.245],[0,seat+.277,-.245],.06,brushed)
rod([0,seat+.277,-.245],[0,seat+.281,-.245],.044,trim)
for(let f of [-1,1]){
curve10(m,[[f*.112,seat+.078,-.483],[f*.223,seat+.091,-.352],[f*.232,seat+.103,-.209],[f*.186,seat+.044,-.067],[f*.15,seat+.028,.038]],.008,retro?brushed:graphite)
for(let j=0;j<4;j++){
let t=.462+j*.033
rod([f*.157,t,-.175],[f*.158,t,.041],.008,brushed)}
rod([f*.141,.433,.059],[f*.203,.514,.105],.068,graphite,.054)
for(let j=0;j<5;j++)rod([f*(.181+j*.005),.476+j*.007,.079+j*.006],[f*(.183+j*.005),.48+j*.007,.082+j*.006],.057,brushed)}
oval(0,seat,.336,.421,.155,.695,leather)
oval(0,seat+.067,.64,.351,.195,.49,coat).rotation.x=-.21
curve10(m,[[-.154,seat+.088,.772],[-.11,seat+.109,.837],[0,seat+.121,.866],[.11,seat+.109,.837],[.154,seat+.088,.772]],.022,trim)
curve10(m,[[-.145,seat+.092,.804],[-.104,seat+.11,.856],[0,seat+.121,.887],[.104,seat+.11,.856],[.145,seat+.092,.804]],.012,tail)
block(0,seat-.031,.83,.221,.104,.042,alloy).rotation.x=-.37
if(sport||tour||mx){
function panel9(profile,width,depth,material){
let shape=new T.Shape(profile.map(([z,y])=>new T.Vector2(-z,y)))
let geometry=new T.ExtrudeGeometry(shape,{depth,bevelThickness:.012,bevelSize:.012,bevelSegments:3})
let panel=obj9(m,geometry,material,width,0,0);panel.rotation.y=pi/2;return panel}
if(!mx){
let nose=skin([[-.919,.025,seat+.158,.014],[-.866,.175,seat+.17,.065],[-.728,.255,seat+.179,.122],[-.542,.269,seat+.172,.147],[-.39,.211,seat+.135,.123],[-.371,.051,seat+.114,.046]],coat);m.add(nose)
oval(0,seat+.346,-.625,.41,tour?.626:.393,.105,glass).rotation.x=.62
}else{
block(0,seat+.206,-.656,.326,.315,.067,coat).rotation.x=.29
block(0,seat+.206,-.698,.262,.237,.03,bright).rotation.x=.29
for(let j=0;j<2;j++)block((j-.5)*.092,seat+.2,-.72,.036,.162,.025,trim).rotation.x=.29}
for(let f of [-1,1]){
if(!mx){
curve10(m,[[f*.029,seat+.167,-.925],[f*.143,seat+.186,-.882],[f*.222,seat+.218,-.798]],.029,graphite)
curve10(m,[[f*.037,seat+.169,-.948],[f*.152,seat+.194,-.903],[f*.231,seat+.227,-.814]],.011,bright)
curve10(m,[[f*.244,seat+.21,-.727],[f*.27,seat+.216,-.586],[f*.221,seat+.19,-.414]],.009,bright)
rod([f*.145,seat+.119,-.842],[f*.249,seat+.167,-.713],.024,rubber)
}
if(sport){
panel9([[-.58,.834],[-.35,.878],[.097,.71],[-.16,.465],[.21,.294],[-.33,.281],[-.449,.473]],f*.19-.026,.052,coat)
panel9([[-.485,.761],[-.13,.713],[-.304,.558]],f*.233-.006,.012,trim)
panel9([[-.412,.36],[-.021,.327],[-.3,.311]],f*.234-.006,.012,bright)
for(let j=0;j<3;j++)rod([f*.254,.614+j*.037,-.283],[f*.254,.638+j*.037,-.365],.009,alloy)
}
if(mx||tour)panel9([[-.459,seat+.113],[-.283,seat+.15],[.017,seat-.016],[-.263,seat-.172]],f*.181-.026,.052,coat)
if(tour){block(f*.314,.727,.601,.244,.43,.587,trim);block(f*.314,.752,.601,.258,.29,.523,alloy);block(f*.314,.74,.898,.17,.049,.026,tail)}
}
if(tour){block(0,1.09,.823,.648,.315,.391,trim);block(0,1.22,.826,.669,.07,.412,alloy)}
if(mx)oval(0,.876,-.8,.22,.076,.731,coat)
}else{
rod([0,seat+.174,-.532],[0,seat+.174,-.73],.134,alloy)
rod([0,seat+.174,-.73],[0,seat+.174,-.743],.112,bright)
}
let tilt=sport?.85:retro?.49:low?.085:.26,hip=[0,seat+.097,.237],shoulder=[0,hip[1]+.493*cos(tilt),hip[2]-.493*sin(tilt)]
let jacket=new T.MeshStandardMaterial({color:[0x242631,0x4d5557,0x1c1821,0x582f20,0x262f34][kind]})
// Tailored torso in a local shoulder frame
let suit=new T.Group();suit.position.set(...hip);suit.rotation.x=-tilt
let points=[],indices=[],count=32
for(let [y,w,d] of [[-.07,.132,.108],[.012,.169,.135],[.072,.176,.134],[.116,.16,.122],[.248,.171,.123],[.374,.196,.145],[.442,.215,.134],[.495,.184,.109],[.535,.095,.082],[.55,.052,.044]]){
for(let j=0;j<count;j++){
let a=j*TAU/count,u=points.length/3,t=j===count-1?u-count+1:u+1
points.push(w*cos(a),y,d*sin(a))
if(u>=count)indices.push(u-count,u,t,t,t-count,u-count)}}
let bodyGeo=new T.BufferGeometry();bodyGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));bodyGeo.setIndex(indices);bodyGeo.computeVertexNormals()
suit.add(new T.Mesh(bodyGeo,jacket))
function pad(x,y,z,w,h,d,mat){obj9(suit,orb,mat,x,y,z).scale.set(w,h,d)}
pad(0,.326,.115,.266,.366,.095,leather)
for(let j=0;j<6;j++)pad(0,.21+j*.043,.154,.166+j*.009,.047,.022,graphite)
for(let f of [-1,1]){
curve10(suit,[[f*.119,.102,.092],[f*.13,.317,.106],[f*.147,.44,.093],[f*.16,.48,.062]],.009,coat)
pad(f*.193,.448,.002,.131,.133,.196,graphite)
pad(f*.169,.403,.072,.086,.095,.055,coat)}
pipe9(suit,[0,.487,0],[0,.574,0],.104,rubber,.091)
pipe9(suit,[0,.032,0],[0,.084,0],.17,leather,.172)
suit.updateMatrix()
for(let piece of [...suit.children]){piece.applyMatrix4(suit.matrix);m.add(piece)}
rod(shoulder,[0,shoulder[1]+.146,shoulder[2]-.07],.087,rubber)
oval(0,hip[1],hip[2],.41,.272,.351,rubber)
for(let f of [-1,1]){
let knee=[f*.229,seat-.144,low?-.254:-.104],ankle=[f*.223,low?.259:.404,low?-.159:.321],elbow=[f*.324,shoulder[1]-.202,shoulder[2]-.128],hand=[f*.364,seat+(sport?.206:.406),-.384]
rod([f*.095,hip[1],hip[2]],knee,.112,rubber,.083);rod(knee,ankle,.084,rubber,.064)
let shin=new V(...ankle).lerp(new V(...knee),.43)
rod(ankle,shin.toArray(),.074,leather,.083)
rod(shin.toArray(),shin.lerp(new V(...knee),.065).toArray(),.084,graphite)
oval(f*.309,knee[1],knee[2],.049,.117,.136,graphite)
oval(f*.333,knee[1],knee[2],.015,.046,.092,coat)
oval(...knee,.179,.178,.19,trim);oval(ankle[0],ankle[1],ankle[2]-.04,.143,.152,.281,trim)
rod([f*.15,shoulder[1],shoulder[2]],elbow,.091,jacket,.073);rod(elbow,hand,.074,jacket,.054)
oval(...elbow,.162,.155,.155,trim);oval(...hand,.115,.112,.128,rubber)
rod([0,seat+.207,-.445],hand,.019,trim)
rod(hand,[f*.423,hand[1]+.147,-.482],.011,alloy);oval(f*.423,hand[1]+.147,-.482,.141,.08,.062,trim)
rod([f*.14,seat+.086,.769],[f*.235,seat+.089,.804],.023,golden)}
let Y=shoulder[1]+.207,Z=shoulder[2]-.088
oval(0,Y,Z,.356,.386,.392,coat);oval(0,Y+.018,Z-.059,.365,.19,.312,glass)
oval(0,Y-.089,Z-.086,.318,.143,.247,coat)
for(let f of [-1,1]){
oval(f*.164,Y,Z-.046,.034,.072,.073,alloy)
oval(f*.153,shoulder[1]-.023,shoulder[2],.188,.171,.19,leather)
rod([f*.221,shoulder[1]-.045,shoulder[2]],[f*.283,shoulder[1]-.122,shoulder[2]-.065],.068,coat,.064)
let hand=[f*.364,seat+(sport?.206:.406),-.384],elbow=[f*.324,shoulder[1]-.202,shoulder[2]-.128],ankle=[f*.223,low?.259:.404,low?-.159:.321]
let wrist=new V(...hand).lerp(new V(...elbow),.32)
rod(hand,wrist.toArray(),.061,leather,.073)
rod(wrist.toArray(),wrist.lerp(new V(...elbow),.09).toArray(),.074,coat)
rod([ankle[0],ankle[1]-.047,ankle[2]],[f*.137,ankle[1]-.047,ankle[2]],.022,brushed)
oval(ankle[0],ankle[1]-.086,ankle[2]-.046,.151,.041,.286,rubber)
for(let j=0;j<3;j++)oval(f*.302,elbow[1]+.036*j,elbow[2]+.024*j,.093,.024,.087,graphite)
oval(f*.422,hand[1]+.147,-.46,.13,.064,.029,brushed)
curve10(m,[[f*.12,.445,.85],[f*.181,.486,.797],[f*.203,.43,.636]],.009,brushed)
for(let j=0;j<3;j++)rod([f*.187,.425-j*.012,.832-j*.028],[f*.187,.43-j*.012,.844-j*.028],.081,brushed)
rod([f*.188,.44,.874],[f*.188,.444,.894],.067,brushed)
rod([f*.188,.444,.894],[f*.188,.445,.897],.051,rubber)

}
oval(0,Y+.01,Z+.174,.205,.045,.051,trim)
for(let f of [-1,1]){
let stripe=[]
for(let j=0;j<=24;j++){let a=-.45+j*.114;stripe.push([f*.055,Y+.185*sin(a),Z+.188*cos(a)])}
curve10(m,stripe,.009,retro?leather:bright)
curve10(m,[[f*.177,Y+.044,Z-.01],[f*.159,Y+.069,Z-.14],[f*.088,Y+.094,Z-.194],[0,Y+.104,Z-.193]],.011,trim)
curve10(m,[[f*.166,Y-.048,Z-.049],[f*.154,Y-.054,Z-.141],[f*.074,Y-.059,Z-.201],[0,Y-.059,Z-.203]],.009,trim)
rod([f*.158,Y,Z-.046],[f*.187,Y,Z-.046],.026,graphite)
rod([f*.187,Y,Z-.046],[f*.19,Y,Z-.046],.011,brushed)}
oval(0,Y-.091,Z-.204,.124,.037,.019,rubber)
let tag=obj9(m,quad,graphic(384,144,g=>{g.fillStyle='#eeeae3';g.fillRect(0,0,384,144);g.fillStyle='#182334';g.font='bold 96px monospace';g.fillText('AG '+(31+kind),37,107)}),0,seat-.038,.864)
tag.scale.set(.226,.091,1);tag.rotation.x=-.27
if(mx)oval(0,Y+.132,Z-.164,.339,.042,.356,coat)
for(let f of [-1,1]){
for(let k=0;k<3;k++)rod([f*.102,R+.09+k*.048,F+.043+k*.019],[f*.102,R+.112+k*.048,F+.054+k*.019],.038,trim)
let spiral=[]
for(let j=0;j<84;j++){let a=j/83;spiral.push([f*.164+.043*cos(a*TAU*8),R+.115+(seat-R-.133)*a,B-.07-.29*a+.035*sin(a*TAU*8)])}
obj9(m,new T.TubeGeometry(new T.CatmullRomCurve3(spiral.map(p=>new V(...p))),96,.008,5,false),golden,0,0,0)
for(let j=0;j<8;j++){let a=j*pi/4;rod([f*.21,.455+.094*sin(a),.072+.094*cos(a)],[f*.221,.455+.094*sin(a),.072+.094*cos(a)],.009,brushed)}
rod([f*.205,.456,.072],[f*.226,.456,.072],.055,graphite)
curve10(m,[[f*.113,.49,-.174],[f*.104,.244,-.262],[f*.144,.236,.222]],.026,brushed)
curve10(m,[[f*.36,seat+(sport?.21:.4),-.384],[f*.212,seat+.244,-.356],[f*.17,seat-.01,-.379],[f*.11,R+.06,F+.042]],.009,trim)
oval(f*.137,Y+.052,Z+.011,.078,.076,.071,alloy)
rod([f*.092,Y+.143,Z+.061],[f*.057,Y+.124,Z+.132],.017,trim)}
ring9(m,.117,R,B,.114,.013,brushed)
for(let sign of [-1,1])rod([.119,R+sign*.109,B],[.15,.448+sign*.049,.068],.012,graphite)

bike24(m,kind,F,B,R,seat,coat);panels24(m,tint);consolidate(m)
let sh=shadow.clone();sh.scale.set(.34,.48,1);sh.position.y=.052;m.add(sh)
let reflection=new T.Mesh(quad,shine.clone());reflection.rotation.x=-pi/2;reflection.position.set(0,.09,3);reflection.scale.set(.9,5,1);m.add(reflection)
S.add(m);return {m,len:low?2.41:2.21,w:tour?.93:.78,reflection,rotors,bike:true,name:bikeNames[kind]}}
function detailPlayer(){
for(let f of [-1,1]){
for(let j=0;j<3;j++)body(f*(.57+j*.106),.653+j*.015,-2.448,.067,.031,.008,0xffffff,true)
curve10(car,[[f*.978,.224,-2.22],[f*.695,.183,-2.43],[f*.123,.18,-2.479]],.018,brushed)
curve10(car,[[f*1.129,.28,-1.014],[f*1.113,.223,-.48],[f*1.129,.21,.66],[f*1.172,.292,1.06]],.037,graphite)
curve10(car,[[f*1.013,.804,-.932],[f*1.078,.576,-.924],[f*1.069,.33,-.776],[f*1.078,.315,.328],[f*1.113,.48,.495],[f*1.117,.763,.474]],.008,trim)

for(let k=0;k<2;k++)body(f*(.307+k*.078),.911,1.941,.028,.058,.344,black).rotation.x=.217
body(f*.814,.998,2.084,.045,.154,.123,black)
}
body(0,1.036,2.097,2.008,.04,.193,black)
body(0,1.039,2.197,.665,.029,.019,0xff1629,true)

const seam=new T.MeshStandardMaterial({color:0x281d19}),polar=new T.MeshBasicMaterial({color:0xffbc43})
for(let f of [-1,1]){
const rail=(pts,r,mat)=>line(pts.map(([x,y,z])=>[x*f,y,z]),r,mat)
rail([[.994,.816,-.917],[1.012,.61,-.96],[1.016,.372,-.833],[1.025,.328,-.48],[1.058,.34,.51],[1.074,.582,.813],[1.027,.859,.903]],.008,seam)
rail([[.96,.849,-1.12],[1.043,.778,-.466],[1.056,.75,.228],[1.093,.826,.896],[1.136,.845,1.49]],.012,paint)
rail([[.945,.834,-1.13],[.887,.906,-.525],[.88,.922,.385],[.919,.923,1.18]],.017,trim)
rail([[.845,.946,.359],[.808,1.155,.367],[.738,1.28,.386]],.029,trim)
rail([[1.047,.74,.298],[1.054,.741,.487]],.021,trim)
rail([[.988,.923,-1.43],[.781,.934,-1.422],[.538,.935,-1.439],[.32,.934,-1.47]],.008,seam)
rail([[1.04,.52,-2.105],[1.088,.515,-1.963]],.017,polar)
rail([[1.104,.493,1.971],[1.077,.489,2.09]],.021,red)
rail([[.79,.928,1.77],[.54,.933,1.79],[.16,.928,1.78]],.009,trim)
for(let j=0;j<4;j++){
body(f*.782,.898-j*.006,-1.65-j*.07,.178,.022,.034,black).rotation.x=-.156
body(f*1.092,.455+j*.047,.766+j*.018,.06,.024,.279,black).rotation.y=f*.084}
let mirror=obj9(car,orb,paint,f*1.18,1.017,-.729);mirror.scale.set(.279,.149,.209)
let back=obj9(car,orb,glass,f*1.18,1.018,-.657);back.scale.set(.211,.093,.089)
body(f*.762,.962,1.974,.052,.147,.14,black).rotation.x=-.37
for(let j=0;j<4;j++)body(f*(.51+j*.106),.681,2.371,.018,.089,.012,0xff733d,true)
for(let j=0;j<2;j++)ring9(car,f*(.707+j*.145),.335,2.4,.066,.009,chrome).rotation.y=0
}
for(let j=0;j<6;j++)body(0,.237+j*.032,2.341,1.102,.009,.022,0x3a3b40)
let logo=new T.Mesh(quad,graphic(512,64,g=>{g.fillStyle='#0f1017';g.fillRect(0,0,512,64);g.fillStyle='#ebe5d8';g.font='bold 45px monospace';g.textAlign='center';g.fillText('V E S P E R   G T',256,48)}));logo.position.set(0,.598,2.354);logo.scale.set(.653,.083,1);car.add(logo)
for(let j of [-1,1])pipe9(car,[j*.349,.964,-1.212],[j*.349+.409,1.051,-1.051],.012,trim)
for(let [i,wh] of wheels.entries()){
let f=i<2?-1:1
ring9(wh,.177*f,0,0,.296,.012,chrome)
ring9(wh,.171*f,0,0,.339,.004,trim)
pipe9(wh,[f*.17,0,0],[f*.179,0,0],.231,alloy)
for(let j=0;j<20;j++){
let a=j*pi/10
pipe9(wh,[f*.18,.199*cos(a),.199*sin(a)],[f*.182,.199*cos(a),.199*sin(a)],.009,trim)
if(j%4===0)pipe9(wh,[f*.204,.045*cos(a),.045*sin(a)],[f*.215,.045*cos(a),.045*sin(a)],.011,chrome)
}
part(wh.parent,.181*f,0,.192,.024,.181,.069,0xe82b19)
wh.clear();wheel10(wh,f,.405,.306,0)}
}
detailPlayer();panels24(car,0xff7211)
function vehicle(i){
if(i===0||i===1)return importedCar(-1-i)
if(i===6)return importedCar(24)
if([0,1,5,10,11].includes(i))return classic25(i)
if(i%5===2)return motorcycle(Math.floor(i/5))
if(i===14)return motorcycle(3)
if(i===15)return motorcycle(4)

let metal=0x9da7b0,carbon=0x11161f
let m=new T.Group(),type=i%5,bike=type==2,truck=type==3,bus=type==4,big=truck||bus,col=[0x3284bc,0xc73324,0xfcb521,0xeef3ff,0x04a48d,0x81859b,0xeee9d6][i%7],len=bike?2.2:big?8:4.5,w=bike?.67:big?2.36:2.02
function b(...params){return part(m,...params)}
function round(x,y,z,W,H,L,c){let p=b(x,y,z,W,H,L,c);p.geometry=orb;return p}
let enamel=paint.clone();enamel.color.set(col)
function skin(rows,material,parent){
let pts=[],idx=[],N=72
loft24(rows).forEach(([z,w,y,h,p=.52],j)=>{for(let i=0;i<N;i++){
let u=i*2*pi/N,f=q=>Math.sign(q)*abs(q)**p
pts.push(w*f(cos(u)),y+h*f(sin(u)),z)
let k=j*N+i,l=j*N+(i+1)%N
if(j)idx.push(k-N,l-N,k,l-N,l,k)
}})
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();let m=new T.Mesh(geo,material);parent.add(m);return m}
if(bike){
round(0,.76,0,.61,.71,1.58,col);b(0,.92,.36,.47,.13,.8,black);round(0,.89,-.67,.55,.68,.51,black)
round(0,1.27,.08,.57,.96,.48,0x252538).rotation.x=-.45
round(0,1.79,-.19,.47,.51,.48,col);round(0,1.83,-.29,.465,.24,.4,black)
b(0,1.17,-.46,.96,.07,.09,black)
for(let j of [-1,1]){
round(.268*j,.9,.015,.215,.67,.4,black);b(j*.308,1.31,-.24,.15,.16,.63,0x37394a).rotation.x=-.56
b(j*.128,.68,-.706,.052,.83,.054,0x8d979b).rotation.x=.34}
b(0,.82,.835,.36,.089,.084,0xff1438,true);b(0,.87,-.95,.35,.22,.09,0xfffbd2,true)
}else{
b(0,.32,0,w*.89,.21,len-.38,black)
if(!big){
let suv=type==1,H=suv?1.72:1.46
let rs=i===5
skin([[-2.245,0,.562,0],[-2.24,.65,.556,.259,.32],[-2.211,.865,.556,.29,.34],[-2.162,.932,.56,.309,.39],[-2.044,.97,.578,.326,.42],[-1.775,.994,.602,.356,.48],[-1.485,1.012,.621,.378],[-1.22,1,.618,.387],[-.94,.994,.606,.39],[.17,.987,.59,.382],[1.09,.999,.603,.405],[1.54,1.013,.626,.421],[1.92,.998,.621,.398],[2.111,.98,.609,.37,.39],[2.187,.944,.597,.353,.31],[2.219,.852,.596,.335,.29],[2.23,.625,.591,.322,.32],[2.236,0,.59,0]],enamel,m)
cabin10(m,suv,H,enamel);cabin24(m,suv,H)
let led=new T.MeshBasicMaterial({color:0xe2f6ff}),ruby=new T.MeshBasicMaterial({color:0xff263d}),lens=new T.MeshStandardMaterial({color:0x670419,metalness:.49,roughness:.13,envMap:env.texture})
function fascia(face,x0,x1,y0,y1,h0,h1,offset,mat,r=.25){
let data=[],ix=[]
for(let j=0;j<=24;j++){
let t=j/24,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t
let z=face*((face>0?2.236:2.245)+offset-.025*x*x-.129*x**10)
let h=(h0+(h1-h0)*t)*Math.pow(Math.min(1,Math.sin(t*pi)*5),r)
for(let n=0;n<12;n++){
let a=n*pi/6,k=j*12+n,l=j*12+(n+1)%12
data.push(x,y+h*sin(a),z+.019*cos(a))
if(j)ix.push(k-12,k,l,l,l-12,k-12)}}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.setIndex(ix);g.computeVertexNormals()
let material=mat.clone();material.side=T.DoubleSide;obj9(m,g,material,0,0,0)}
for(let face of [-1,1]){
fascia(face,-.957,.957,.333,.333,.124,.124,.009,enamel)
fascia(face,-.945,.945,.232,.232,.043,.043,.026,graphite)
fascia(face,-.924,.924,.254,.254,.009,.009,.047,suv?brushed:trim)}
fascia(-1,-.546,.546,.493,.493,.143,.143,.021,graphite)
for(let k=0;k<6;k++){let a=.41+k*.022;fascia(-1,-a,a,.387+k*.041,.387+k*.041,.006,.006,.041,k===5?alloy:trim)}
fascia(1,-.915,.915,.765,.765,.077,.077,.014,lens)
fascia(1,-.87,.87,.778,.778,.009,.009,.035,ruby)
fascia(1,-.589,.589,.346,.346,.064,.064,.031,trim)
for(let sign of [-1,1]){
function strip(face,l,r,...args){if(sign<0){[args[0],args[1]]=[args[1],args[0]];[args[2],args[3]]=[args[3],args[2]]}fascia(face,sign>0?l:-r,sign>0?r:-l,...args)}
strip(-1,.378,.952,.676,.75,.062,.103,.028,graphite)
strip(-1,.401,.939,.716,.814,.01,.016,.053,led)
strip(-1,.415,.902,.643,.677,.007,.009,.053,led)
for(let j=0;j<2;j++){
let x=sign*(.576+j*.142),y=.687+j*.017
pipe9(m,[x,y,-2.263],[x,y,-2.292],.045,brushed)
pipe9(m,[x,y,-2.292],[x,y,-2.296],.035,led)}
strip(-1,.607,.914,.436,.46,.073,.094,.022,trim)
strip(-1,.656,.872,.423,.448,.013,.013,.043,led)
strip(1,.419,.953,.752,.797,.085,.099,.033,lens)
for(let j=0;j<2;j++)strip(1,.486,.925,.716+j*.069,.765+j*.066,.011,.016,.056,ruby)
strip(1,.669,.898,.437,.465,.015,.019,.034,lens)
for(let j=0;j<3;j++)pipe9(m,[sign*(.515+.101*j),.743+.009*j,2.299],[sign*(.531+.101*j),.773+.009*j,2.299],.009,ruby)
for(let j=0;j<(rs?2:1);j++){
let x=sign*(.72-j*.139)
pipe9(m,[x,.305,2.156],[x,.305,2.316],.07,brushed)
pipe9(m,[x,.305,2.316],[x,.305,2.319],.056,rubber)}
for(let z of [-1.48,1.48]){
let arc=[]
for(let k=0;k<=24;k++){let a=k*pi/24;arc.push([sign*1.008,.353+.407*sin(a),z+.415*cos(a)])}
curve10(m,arc,suv?.033:.017,suv?graphite:enamel)}
curve10(m,[[sign*.984,.709,-1.054],[sign*.997,.714,-.46],[sign*.994,.727,.52],[sign*1.007,.764,1.082]],.006,brushed)
curve10(m,[[sign*.475,.808,-2.176],[sign*.584,.922,-1.805],[sign*.641,.962,-1.362]],.014,enamel)
obj9(m,orb,enamel,sign*1.079,1.048,-.742).scale.set(.284,.137,.182)
curve10(m,[[sign*1.194,1.043,-.708],[sign*1.21,1.041,-.749],[sign*1.152,1.038,-.81]],.008,led)}
b(0,H-.112,suv?1.751:1.08,.57,.033,.063,0xff1a29,true)
}else{
for(let j of [-1,1]){
 
 b(j*1.19,1.34,-2.66,.054,.062,.29,black)
 b(j*.87,.558,4.14,.5,.24,.07,black)
 b(j*.91,.483,4.19,.26,.055,.03,0xffc51d,true)
 b(j*.903,.618,4.19,.34,.095,.031,0xff1229,true)
 b(j*.44,1.59,-4.075,.73,.032,.024,black).rotation.z=.19}
b(0,.318,4.045,2.33,.145,.16,black)
if(bus){for(let k=0;k<5;k++)b(0,.961+.091*k,4.038,1.66,.043,.047,black);b(0,2.553,4.054,.97,.061,.04,0xff192e,true);b(0,2.85,.3,1.65,.27,2.74,0xbac3ce)}
if(truck){
skin([[-4.02,0,.857,0],[-3.994,.989,.857,.509,.24],[-3.87,1.147,.86,.561,.28],[-3.47,1.175,.863,.576,.24],[-2.04,1.175,.864,.577,.24],[-1.86,1.072,.859,.54,.26],[-1.83,0,.86,0]],enamel,m)
skin([[-3.72,0,2.6,0],[-3.62,1.03,2.61,.12],[-2.55,1.115,2.872,.351],[-2,1.122,2.875,.414],[-1.91,0,2.83,0]],enamel,m)
b(0,2.524,-4.02,2.17,.132,.198,carbon).rotation.x=.11
for(let j=-2;j<3;j++)b(j*.413,2.579,-4.13,.113,.035,.031,0xffca41,true)
b(0,1.338,-4.036,2.088,.104,.055,0x363844);b(0,1.311,-4.084,.51,.062,.024,metal)
b(0,.451,-4.017,2.24,.108,.098,carbon)
for(let side of [-1,1]){b(side*1.23,1.905,-3.91,.17,.567,.186,carbon);b(side*1.112,2.161,-3.901,.318,.053,.086,black)
b(side*.927,.656,-4.036,.414,.268,.082,0x292b3a)
b(side*.927,.63,-4.114,.323,.069,.052,0xffffec,true)
b(side*1.162,1.139,-2.887,.065,.045,1.65,carbon)}
}else b(0,.86,0,w,1.102,7.96,col)
coach24(m,truck,col,b)
for(let j of [-1,1]){b(j*.47,1.602,-4.077,.855,.028,.018,0x03050b).rotation.z=.16;b(j*.636,1.536,-4.076,.03,.21,.018,0x040508).rotation.z=.481}
b(0,2.382,-4.061,2.041,.086,.028,0x2f4258)
b(0,.93,-4.02,1.46,.66,.084,black)
for(let k=0;k<4;k++)b(0,.72+k*.14,-4.074,1.39,.039,.05,0x879198)
if(truck){
b(0,2.01,1.135,2.46,2.71,5.78,0xe0e4e9)
for(let j of [-1,1]){
b(.603*j,2,4.046,1.146,2.57,.062,0xa9b3bc);b(.337*j,2,4.101,.047,2.52,.064,0x515664)
b(j*1.24,1.5,1.13,.03,.27,5.77,col)
for(let k=0;k<12;k++)b(j*1.237,2.38,-1.58+k*.49,.035,1.67,.058,0xc2cbd8)}
}else{
b(0,2.68,0,2.32,.206,7.94,0xd4dadf);b(0,1.93,4,2,1,.054,black)

b(0,1.1,0,2.385,.19,7.94,0xf5d55e)}
for(let j of [-1,1]){
b(j*1.28,1.92,-3.84,.232,.47,.183,black);b(j*.94,.59,-4.04,.346,.22,.068,0xfffbd6,true);b(j*.933,.598,4.07,.39,.139,.07,0xff1837,true)}
}
b(0,.594,len/2+.09,.46,.126,.03,0xffedbd,true)}
function plaque(z,y,width,height,label,face=1,base='#eee8ce',ink='#111726'){
let tag=new T.Mesh(quad,graphic(512,112,g=>{g.fillStyle=base;g.fillRect(0,0,512,112);g.fillStyle=ink;g.font='bold 86px monospace';g.textAlign='center';g.fillText(label,256,87,486)}))
tag.position.set(0,y,z);tag.rotation.y=face<0?pi:0;tag.scale.set(width,height,1);m.add(tag)}
if(!bike){
plaque(len/2+.119,.596,.49,.128,'AG '+(318+i*39))
plaque(-len/2-.107,big?.697:.436,.48,.124,'AG '+(318+i*39),-1)
if(bus){plaque(-4.084,2.46,1.92,.253,i===4?'07  CENTRAL':'82  COAST',-1,'#08090b','#ffae29');plaque(4.052,2.25,1.32,.255,i===4?'07  CENTRAL':'82  COAST',1,'#08090b','#ffae29')}
if(truck){plaque(4.13,2.73,1.92,.39,i===3?'NORTHLINE':i===8?'SOLARA':'MONTANA',1,'#162840','#86faff')
for(let j of [-1,1]){
for(let y of [1.06,1.75,2.47,3.08])b(j*1.087,y,4.113,.203,.081,.064,metal)
b(j*.347,1.47,4.15,.39,.069,.093,carbon)
b(j*.947,3.298,4.06,.212,.059,.045,0xff171c,true)
b(j*1.13,.65,.69,.09,.212,2.26,metal)
for(let z of [-1.68,.32,2.12,3.67])b(j*1.246,.79,z,.048,.09,.165,0xffaa19,true)}}
if(big){
for(let f of [-1,1]){
for(let u=0;u<3;u++)b(f*(.776+u*.112),.62,-4.135,.078,.051,.032,0xfffcde,true)
for(let u=0;u<5;u++)b(f*1.203,.932,-3.24+u*.124,.048,.223,.046,carbon)
curve10(m,[[f*1.16,2.34,-3.75],[f*1.366,2.26,-3.843],[f*1.357,1.624,-3.84],[f*1.166,1.53,-3.78]],.029,graphite)
if(truck){for(let y=0;y<3;y++)b(f*1.127,1.212+y*.727,4.155,.134,.135,.036,metal)
for(let z of [-1.456,-.832])b(f*1.17,.566,z,.12,.465,.084,black)
}else{for(let z=0;z<7;z++)b(f*1.208,2.179,-3.324+z*1.09,.027,.035,1.069,metal)}
}
for(let k of [-1,1]){b(k*1.155,1.91,-3.84,.3,.072,.068,black);b(k*1.289,1.9,-3.723,.174,.321,.056,metal)
b(k*.802,1.038,-4.061,.38,.056,.025,0xffc548,true)}
for(let j=0;j<6;j++)b(0,.726+j*.098,-4.09,1.21,.027,.036,metal)
}else{
let suv=type===1,H=suv?1.72:1.46
for(let j of [-1,1]){
for(let z of [-.099,.95])b(j*1.001,.827,z,.037,.048,.206,metal)
if(suv)b(j*.662,1.8,.58,.081,.068,2.119,metal)}
b(0,.817,2.304,.107,.026,.016,metal)
if(suv){b(0,1.723,1.735,1.776,.077,.297,col);b(0,1.211,1.984,.637,.035,.036,black)}
else b(0,1.002,1.89,1.726,.042,.096,carbon)
}
}else{
for(let j of [-1,1]){
round(j*.473,1.303,-.458,.206,.132,.086,black);b(j*.396,1.216,-.46,.027,.234,.032,metal).rotation.z=-j*.62
b(j*.211,.436,.55,.125,.15,.979,metal).rotation.x=-.32
round(j*.271,.554,.06,.202,.199,.383,black);b(j*.168,1.362,.28,.042,.39,.038,0xffa318)}
plaque(.986,.646,.27,.106,'M '+(142+i))
}

if(!bike&&!big){
for(let f of [-1,1]){
b(f*1.008,.317,.065,.055,.062,1.874,carbon)
if(type==1){
b(f*.97,.263,.06,.236,.054,1.911,metal)
if(i==6){b(f*.694,1.863,.277,.053,.092,1.528,carbon)}
}else if(i===5||i===15){b(f*.644,1.048,1.843,.061,.253,.102,carbon);b(f*.511,1.167,1.874,1.04,.066,.238,col)}
}
if(i===6){b(0,1.885,.35,1.664,.075,1.961,black);round(0,2.009,.394,1.346,.412,2.043,0x303136)}
if(i===11){b(0,1.828,.141,1.851,.061,1.84,black);for(let z of [-.62,.77])b(0,1.918,z,1.86,.076,.064,metal)}
}
if(truck){
for(let f of [-1,1]){
let sidePanel=new T.Mesh(quad,graphic(1024,384,g=>{
g.fillStyle=i==3?'#122b3a':i==8?'#9d3426':'#21514a';g.fillRect(0,0,1024,384)
g.fillStyle='#f4ead3';g.font='italic 900 132px Arial';g.fillText(i==3?'NORTHLINE':i==8?'SOLARA':'MONTANA',57,208,909)
g.fillStyle='#efbf4e';g.fillRect(55,244,907,13);g.font='bold 52px monospace';g.fillText('REGIONAL   TRANSPORT',63,326)}))
sidePanel.position.set(1.268*f,2.087,1.12);sidePanel.rotation.y=f*pi/2;sidePanel.scale.set(5.52,2.21,1);m.add(sidePanel)
b(f*1.098,.652,-.762,.281,.414,1.238,metal)
for(let h=0;h<2;h++)b(f*1.025,.369+h*.181,-2.064,.389,.076,.485,carbon)
}}
if(bus){
for(let f of [-1,1]){
for(let j=0;j<7;j++){b(f*1.201,.682,-3.22+j*1.057,.026,.552,.019,carbon);b(f*1.205,.853,-3.13+j*1.057,.032,.059,.164,metal)}
b(f*1.214,2.503,0,.028,.125,7.91,0xf1be3c)
b(f*1.213,1.371,0,.022,.074,7.92,0xeaeada)}
for(let k of [-3,-2.48,.013,.533]){b(1.211,1.463,k,.049,1.937,.497,carbon);b(1.242,1.55,k,.018,1.58,.409,0x263945)}}

let rotors=[];for(let z of truck?[-2.83,1.8,2.85]:[-len*.329,len*.329])for(let sign of bike?[0]:[-1,1]){
let r=big?.456:.349
let rotor=new T.Group();rotor.position.set(sign*(w*.5-(big?.019:.054)),r,z);m.add(rotor);rotors.push(rotor)
wheel10(rotor,sign,r,.236,big?3:i%3)
pipe9(m,[sign*(w*.5-.13),r,z],[sign*(w*.5+(big?.038:.015)),r,z],r+.018,trim)
part(m,sign*(w*.5+.053),r,z+.147,.025,.134,.056,0xb53424)}
let sh=shadow.clone();sh.scale.set(w*.422,len*.216,1);sh.position.y=.073;m.add(sh)
let reflection=new T.Mesh(quad,shine.clone());reflection.rotation.x=-pi/2;reflection.position.set(0,.09,len/2+3);reflection.scale.set(w*1.8,7,1);m.add(reflection)
function batch(group){
for(let flat of [false,true]){
let pieces=group.children.filter(p=>p.geometry===cube&&!!p.material.isMeshBasicMaterial===flat)
if(!pieces.length)continue
let merged=new T.InstancedMesh(cube,flat?neon:lit,pieces.length)
pieces.forEach((p,j)=>{p.updateMatrix();merged.setMatrixAt(j,p.matrix);merged.setColorAt(j,p.material.color);group.remove(p);p.material.dispose()})
group.add(merged)}}
if(big)heavy24(m,truck,col,b,i);panels24(m,col);consolidate(m);batch(m);rotors.forEach(batch)
S.add(m);return {m,len,w,reflection,rotors,name:({0:'Linea S',1:'Summit LX',3:'Northline T8',4:'Metro 07',5:'Linea RS',6:'Summit Touring',8:'Solara T8',9:'Coast Express',10:'Linea SE',11:'Summit Trail',13:'Montana T8'})[i]}}
for(let i=0;i<16;i++)cars.push(vehicle(i))
function spawn(p,i,q){p.q=q;p.d=[6.5,-2.2,2.2,-6.5][i%4];p.velocity=[17,-20,24,-26][i%4];p.cool=0;p.cruise=p.velocity;p.to=p.d;p.signal=0;init42(p,i)}
let skid=0,slide=0,splash=0,stormWait=7,boltAge=10,rumble=-1
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function sheltered(q){let r=mod(q,1200);return [0,3,4].includes(zone(q))&&r>=850&&r<1024||abs(r-180)<12||abs(r-1080)<12}
function pools(start){
let arr=[],r=mod(start,1200),j=mod(Math.floor(start/120),17)
for(let k of [0,1]){
let q=start+(k?87:31)+mod(j*11+k*5,15),u=mod(q,1200)
if(sheltered(q)||u>445&&u<523||u>686&&u<751)continue
let d=[2.2,-5.8,5.9,-2.3,3.7,-4.6][(j*5+k*3)%6]
arr.push({q,d,w:1.62+mod(j+3*k,5)*.22,L:4.7+mod(j*3+k,4),cut:false})
if(u>540&&u<650)arr.push({q,d:-1.45,w:1.55,L:5.8,cut:true})}
return arr}
const rainUniform={value:0},timeUniform={value:0},nightUniform={value:0}
const puddle=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{water:rainUniform,tick:timeUniform,dark:nightUniform},
vertexShader:`varying vec2 p;varying vec3 eye;void main(){p=uv;eye=cameraPosition-position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec2 p;varying vec3 eye;uniform float water,tick,dark;
float hash(vec2 v){return fract(sin(dot(v,vec2(41.23,73.57)))*4578.93);}
void main(){
float a=atan(p.y,p.x);float r=length(p)+.058*sin(a*5.)+.047*sin(a*9.+1.)+.022*sin(a*21.);
if(r>1.||water<.01)discard;
vec2 t=p*vec2(4.,12.);float rnd=hash(floor(t));float b=fract(tick*1.5+rnd*9.);
float ring=(1.-smoothstep(.008,.048,abs(length(fract(t)-.5)-b*.46)))*(1.-b)*step(.55,rnd);
float w=p.x+.026*sin(p.y*87.+tick*3.)+.02*sin(p.y*27.-tick);
float depth=1.-smoothstep(.75,1.,r);
float wave=.5+.5*sin(w*4.+p.y*2.+tick*.26);
vec3 c=mix(vec3(.33,.38,.43),vec3(.10,.125,.17),dark)*(.81+.19*wave);
c+=vec3(.47,.54,.61)*(ring*.31+.077*smoothstep(.75,1.,r));
gl_FragColor=vec4(c,water*(.46+.19*dark)*depth*(1.-smoothstep(48.,110.,length(eye))));}`})
function poolMesh(group,p,pit=false){
let pos=[],uv=[],ix=[],half=p.cut?4:9
for(let q=Math.floor((p.q-p.L*1.55)/4)*4,j=0;q<=Math.ceil((p.q+p.L*1.55)/4)*4;q+=4,j+=2){
for(let d of [-half,half]){let v=path(q,d,p.cut);pos.push(v.x,v.y+(p.cut?.024:.006),v.z);uv.push((d-p.d)/p.w,(q-p.q)/p.L)}
if(j)ix.push(j-2,j-1,j,j,j-1,j+1)}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix)
let m=new T.Mesh(geo,pit?pit14:puddle);if(pit)geo.setAttribute("pitSeed",new T.Float32BufferAttribute(Array(pos.length/3).fill(p.q%1000),1));m.userData.unique=true;m.renderOrder=pit?2:1;group.add(m)}
let bump14=0,side14=0,last14=-1
function holes14(start){
let u=mod(start,1200),z=zone(start),idx=[0,240,600,720,1080].indexOf(u)
if(idx<0)return []
let d=[1.2,-3.24,5.44,3.26,-5.41][(idx+z)%5]
let p={q:start+[66,58,62,69,36][idx],d,w:.81+.095*((z+idx)%3),L:1.18+.17*((z+idx)%3),cut:false}
if(idx===2)return [p,{q:start+40,d:(z%2?1:-1)*1.63,w:.69,L:1.11,cut:true}]
return [p]}
const pit14=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3,uniforms:{dark:nightUniform,wet14:rainUniform},
vertexShader:`attribute float pitSeed;varying float seedPit;varying vec2 pt;void main(){seedPit=pitSeed;pt=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:`varying float seedPit;varying vec2 pt;uniform float dark,wet14;
float grit(vec2 p){vec3 t=fract(p.xyx*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
float noisePit(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(grit(i),grit(i+vec2(1,0)),u.x),mix(grit(i+vec2(0,1)),grit(i+1.),u.x),u.y);
}
void main(){
 if(length(pt)>1.55)discard;
 vec2 p=pt+vec2(3.7,8.1)*fract(seedPit*.61803);
 float grain=grit(floor(p*185.)),chip=noisePit(p*38.);
 float r=length(pt)+.34*(noisePit(p*3.)-.5)+.17*(noisePit(p*12.)-.5)+.095*(chip-.5)+.034*(grain-.5);
 float edge=1.-smoothstep(.95,1.055,r);
 float c=.14+.09*chip+.1*grain;
 c*=1.-.75*smoothstep(.48,.78,r);
 float sunward=clamp(.42+.62*pt.x-.57*pt.y,0.,1.);
 c=mix(c,.058+sunward*(.18+.24*chip+.11*grain),smoothstep(.72,.8,r));
 c+=.16*smoothstep(.86,.94,r)*chip;
 float seam=abs(sin(6.*atan(pt.y,pt.x)+4.*noisePit(p*4.)+.41*chip));
 float crack=(1.-smoothstep(.018,.085,seam))*(1.-smoothstep(1.,1.53,r));
 float stones=smoothstep(.72,.9,chip)*smoothstep(.94,1.,r)*(1.-smoothstep(1.,1.35,r));
 vec3 col=vec3(1.,.955,.91)*c;
 float water=wet14*(1.-smoothstep(.53,.58,r));
 col=mix(col,vec3(.21,.27,.32)+.13*noisePit(p*vec2(5.,68.)),water);
 col=mix(col,vec3(.37+.18*grain),stones);
 col=mix(col,vec3(.045),crack*smoothstep(.89,1.,r));
 gl_FragColor=vec4(col*(1.-dark*.64),max(edge,max(stones,crack)));}`})
function impact14(old){
if(s<last14+4)return
let list=holes14(Math.floor(s/120)*120)
for(let p of list){
if(p.cut!==quick||p.q===last14)continue
for(let f of [-1,1])for(let axle of [1.49,-1.49]){
let longitudinal=clamp(p.q,old+axle,s+axle)-p.q
if(((lane+f-p.d)/(p.w+.075))**2+(longitudinal/p.L)**2>1)continue
last14=p.q
let cost=min(100-damage,Math.max(1,Math.round((1.9+v*.208)*p.w)))
cost=max(1,Math.round(cost*(1-upgrades()[2]*.135)));damage+=cost;impact='POTHOLE  −'+cost+'%';flash=1.55
let corner=(f>0?1:0)+(axle<0?2:0)
motion40.vel[corner]+=min(3,v*.065);motion40.kick[corner]=-.064
if(v>30&&wear[corner]>45)motion40.flat=corner
side14=f;bump14=clamp(v/35,.2,1);v*=.935
if(ctx){let tone=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime;tone.frequency.setValueAtTime(119,at);tone.frequency.exponentialRampToValueAtTime(37,at+.18);gain.gain.setValueAtTime(.24,at);gain.gain.exponentialRampToValueAtTime(.001,at+.26);tone.connect(gain).connect(ctx.destination);tone.start();tone.stop(at+.27)}
if(damage>=100){done='WRECKED';v=0}
return
}}}
function warning14(){
if(quick)return quick===2?'SERVIS  ·  UKLJUČENJE '+Math.ceil(228-fork37(s))+' m':'PREČICA  ·  USKA STAZA'
if(mod(s,1200)>1000&&mod(s,1200)<1116)return '⚠ RADOVI · DRŽI '+(stage20(s)%2?'LEVO':'DESNO')
for(let [at,label] of [[132,'RASKRSNICA'],[204,'OŠTRA S-KRIVINA'],[504,'RASKRSNICA'],[844,'OŠTRA S-KRIVINA']]){
 let gap=at-mod(s,1200)
 if(gap>=0&&gap<125)return '⚠ '+label+' · '+Math.ceil(gap)+' m'
}
let start=Math.floor(s/120)*120
let p=holes14(start).concat(holes14(start+120)).find(p=>p.cut===quick&&p.q>s+2&&p.q-s<116)
let a=path(s,lane,quick),b=path(s+10,lane,quick),grade=Math.round((b.y-a.y)*100/hypot(b.x-a.x,b.z-a.z))
let u=mod(s,1200)
return p?'⚠ POTHOLE '+(p.d<0?'LEFT':'RIGHT')+' · '+Math.ceil(p.q-s)+' m':u>=117&&u<=351?'⚠ S-BEND':abs(grade)>14?(grade>0?'▲ UPHILL ':'▼ DOWNHILL ')+abs(grade)+'%':''}

function depth12(){return clamp((film42-.18)/.66,0,1)}
function traction(dt){
let force=0,drift=0
if(film42>.18)for(let p of pools(Math.floor(s/120)*120)){
if(p.cut!==quick||abs(s-p.q)>p.L+2)continue
for(let side of [-1,1])for(let z of [-1.49,1.49]){
let d=((lane+side-p.d)/p.w)**2+((s+z-p.q)/p.L)**2
if(d<1){let weight=clamp((1-d)*4,0,1)*.25;force+=weight;drift+=side*weight}}}
let target=depth12()*clamp((v-3)/34,0,1)*force
splash=force*depth12()*clamp(v/16,0,1)
skid+=(target-skid)*dt*(target>skid?21:3.4)
slide+=(target*(drift*9+sin(s*.24)*2.8+steer*2.1)-slide)*dt*(target>.05?12:3.8)
if(v<1||film42<=.18)skid=slide=0
v*=1-skid*.18*dt}
const cloudBolt=texture(512,512,g=>{})
let lightning=new T.Mesh(new T.PlaneGeometry(200,176),new T.MeshBasicMaterial({map:cloudBolt,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}))
lightning.visible=false;S.add(lightning)
function strike(){
boltAge=0;rumble=(300+Math.random()*1150)/343;stormWait=13+Math.random()*21
let h=cloudBolt.image.getContext('2d');h.clearRect(0,0,512,512)
let root=205+Math.random()*102
function arc(x,y,num,dir,width){
h.beginPath();h.moveTo(x,y);let forks=[]
for(let j=0;j<num;j++){x+=dir+Math.random()*27-13.5;y+=6+Math.random()*6;h.lineTo(x,y);if(width>1&&Math.random()<.145)forks.push([x,y])}
h.shadowColor='#92caff';h.strokeStyle='#cbe3ff';h.shadowBlur=19;h.lineWidth=width*3;h.stroke();h.shadowBlur=6;h.strokeStyle='white';h.lineWidth=width;h.stroke()
for(let pt of forks)arc(...pt,9+Math.floor(Math.random()*9),Math.random()*17-8,.59)}
arc(root,-3,56,0,1.44);cloudBolt.needsUpdate=true}
function thunder(){
if(!ctx)return
const a=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),samples=a.getChannelData(0)
for(let i=0;i<samples.length;i++){let t=i/ctx.sampleRate;samples[i]=(Math.random()*2-1)*(1-Math.exp(-100*t))*(.82*Math.exp(-t*3)+.5*Math.exp(-t*.84)*(.64+.36*sin(t*13)))}
let src=ctx.createBufferSource(),low=ctx.createBiquadFilter(),level=ctx.createGain()
src.buffer=a;low.type='lowpass';low.frequency.value=1600;low.frequency.exponentialRampToValueAtTime(134,ctx.currentTime+.43);level.gain.value=.74;src.connect(low).connect(level).connect(ctx.destination);src.start()}
function sky12(dt){
boltAge+=dt
if(rumble>=0){rumble-=dt;if(rumble<0)thunder()}
if(wet>.6&&!sheltered(s)){stormWait-=dt;if(stormWait<=0)strike()}
else if(wet<.1)stormWait=7}
function showStorm(night){
rainUniform.value=depth12();timeUniform.value=clock;nightUniform.value=night
let light=boltAge<.62&&!sheltered(s)&&wet>.45?Math.exp(-boltAge*4.8):0
lightning.visible=light>.01
if(lightning.visible){
lightning.position.copy(C.position);lightning.quaternion.copy(C.quaternion);lightning.translateZ(-224);lightning.translateY(105)
lightning.material.opacity=light*(reduced?.34:1)
if(!reduced){sun.intensity+=light*.37;S.children[0].intensity+=light*1.02;S.fog.color.lerp(new T.Color(0xdbeaff),light*.54)}}}
function spray12(){
if(splash<.02||orbit)return
fx.save();fx.strokeStyle='#def5ff';fx.lineWidth=1.6
for(let f of [-1,1])for(let j=0;j<65;j++){
let a=mod(j*.618+clock*2.9,1),r=mod(j*.3963,1),x=512+f*(76+a*145*r),y=433-86*a*(1-a)*3*r+36*a
fx.globalAlpha=(1-a)*splash*.74;fx.beginPath();fx.moveTo(x,y);fx.lineTo(x+f*(3+9*r),y+3);fx.stroke()}
fx.restore()}

// Only the farthest segment is built incrementally. Near geometry is always ready.
let distantJob=null
function cancelDistant(){
 if(!distantJob)return
 dispose(distantJob.group);distantJob=null;batches.clear()
}
function segmentJob(q){
 const group=new T.Group()
 return {q,group,steps:buildSteps(q,group),seed,stage:stage20(q)}
}
function advanceSegment(job,budget){
 const old=seed
 seed=job.seed
 try{
  const until=performance.now()+budget
  do{
   if(job.steps.next().done){
    chunks.set(job.q,job.group);S.add(job.group);batches.clear();return true
   }
  }while(performance.now()<until)
  return false
 }finally{job.seed=seed;seed=old}
}
function streamRoad(anchor){
 if(distantJob&&(distantJob.q!==anchor+600||distantJob.stage!==stage20(distantJob.q)))cancelDistant()
 for(let [q,m] of chunks)if(q<anchor-120||q>anchor+600){dispose(m);chunks.delete(q)}
 for(let q=anchor-120;q<anchor+600;q+=120)if(!chunks.has(q)){
  cancelDistant();advanceSegment(segmentJob(q),Infinity)
 }
 if(!chunks.has(anchor+600)){
  if(!distantJob)distantJob=segmentJob(anchor+600)
  if(advanceSegment(distantJob,1.15))distantJob=null
 }
}
function restart(){resetRoad32();cancelDistant();last14=-1;bump14=0;skid=slide=splash=boltAge=0;boltAge=10;rumble=-1;stormWait=7;
for(let group of chunks.values())dispose(group);chunks.clear();anchorLight=-1000
motion40.meters=0;driveYaw=null;tailSlip35=steering35=0;n=0;s=elapsed=v=steer=0;quick=paused=false;lane=2.2;left=35;charge=1;cp=400;done='';popTime=flash=0;restore11();jets.forEach(j=>j.visible=false);flash=0;orbit=0
rotateBalkan();cars.forEach((p,i)=>spawn(p,i,24+i*(zone(s)===0?12:30)));next.textContent='ESC MENU';traceAt=-5;traces.forEach(m=>m.visible=false)}
race.onclick=()=>reset20();next.onclick=()=>input('escape',true);reset.onclick=()=>{driveYaw=null;tailSlip35=steering35=0;lane=quick?0:2.2;v=steer=skid=slide=splash=0}
function input(k,b){
if(b&&!inspect&&k==='f'&&!servicing&&fuelNear35()){enterFuel35();return}
if(b&&atFuel35&&k==='t'){buy35.click();return}
if(menuOpen){if(b&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='SELECT'){if(k=='arrowright')next20.click();if(k=='arrowleft')prev20.click()}return}
if(photo||replaying){if(b&&k=='escape')exitCamera();if(b&&k=='c')orbit=(orbit+1)%5;return}
if(!inspect&&!servicing&&b){
if(k==='escape'||k==='2'){if(!n||done||confirm('Napusti trenutnu vožnju?'))openHub();return}
if(done){if(k==='1')again20.click();return}
if(k==='u'){horn42();return}
if(k==='h'){photoMode();return}
if(k==='q'||k==='e'){motion40.clutch=.135;manualGear=clamp(manualGear+(k==='q'?-1:1),1,6);return}
if(k==='x'){wipers=(wipers+1)%3;say20('Brisači '+wipers);return}
if(k==='t'){setStation((profile.station+1)%(files20.length?7:6));return}
if(k==='g'){full20();return}
if(k==='n'&&choice===6||k==='b'&&choice===5)return
}
if(servicing){if(b&&k=='f')leave11(true);if(b&&(k=='enter'||k=='escape'))leave11(false);return}if(b&&k=='v'){toggle9();info20.hidden=inspect;return}if(inspect){if(b){if(k=='escape'){toggle9();info20.hidden=false};if(k=='arrowright')select9(1);if(k=='arrowleft')select9(-1)}return}keys[k]=b;if(!b)return;audio()
if(k=='1')reset20();if(k=='2')next.click();if(k=='r')reset.click();if(k=='p')paused=!paused;else paused=false
if(k=='c'){orbit=(orbit+1)%5;blurFrame=false};if(k=='b')weather=weather==1?0:weather==0?-1:1;if(k=='n')phase+=pi}
onkeydown=e=>{if(menuOpen){if(!e.repeat)input(e.key.toLowerCase(),true);return}if(servicing)e.preventDefault();if(!e.repeat)input(e.key.toLowerCase(),true);if(e.key==' '||e.key=='Enter'&&document.activeElement===document.body)e.preventDefault()}
onkeyup=e=>input(e.key.toLowerCase(),false);onblur=()=>{keys={};if(n)paused=true}
for(let el of document.querySelectorAll('[data-k]')){el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);input(el.dataset.k,true)};el.onlostpointercapture=()=>input(el.dataset.k,false)}
let driveYaw=null,tailSlip35=0,steering35=0
function travel(dt,loss){
 if(driveYaw===null)driveYaw=heading(s,quick)
 if(!v)return
 const origin=path(s,lane,quick),dist=v*dt
 const model=lineup[driveId],axles=model.rotors||[],front=axles.find(a=>a.position.z<0),rear=axles.find(a=>a.position.z>0)
 const L=clamp((rear?.position.z||1.33)-(front?.position.z||-1.33),1.35,5.9)
 const rearArm=clamp(rear?.position.z||L*.5,.48,L*.72)
 const before=driveYaw,delta=turn40(dt,L,loss)
 driveYaw-=delta;motion40.meters+=dist
 const track=before-delta*.5+tailSlip35
 const dx=-sin(track)*dist+cos(track)*slide*dt+rearArm*(sin(before)-sin(driveYaw))
 const dz=-cos(track)*dist-sin(track)*slide*dt+rearArm*(cos(before)-cos(driveYaw))
 // Project the world-space displacement back onto the track coordinates.
 let q=s,d=lane
 for(let i=0;i<3;i++){
  const pos=path(q,d,quick),f=path(q+.05,d,quick).sub(pos).multiplyScalar(20),r=path(q,d+1,quick).sub(pos)
  const det=f.x*r.z-f.z*r.x,ex=origin.x+dx-pos.x,ez=origin.z+dz-pos.z
  if(abs(det)<.05)break
  q+=clamp((ex*r.z-ez*r.x)/det,-4,4)
  d+=(ez*f.x-ex*f.z)/det
 }
 s=q;lane=d;profile.km+=dist/1000
}
function tick(dt){if(servicing||done)return;
bump14*=Math.exp(-6*dt);clock+=dt;sky12(dt);cool=max(0,cool-dt);flash-=dt;popTime-=dt
let gas=keys.w||keys.arrowup||keys.padGas,stop=keys.s||keys.arrowdown||keys.padBrake,boost=gas&&(keys.shift||keys.padBoost)&&charge>.02
if(!n&&gas){n=1;introTime=0}
if(!n||done)return
elapsed+=dt;if(hasClock())left-=dt;if(hasClock()&&left<=0){done='TIME UP';left=0;v=0;return}
let old=s
charge=clamp(charge+dt*(boost?-.29:.07),0,1)
let loss20=power20(dt,gas,stop,boost);trigger32()
if(damage>=100){done="WRECKED";v=0;return}
let turn=+(keys.d||keys.arrowright||0)- +(keys.a||keys.arrowleft||0)
turn=clamp(turn+gamepadTurn,-1,1);traction(dt);steer+=(turn-steer)*dt*(10-wet*4)*(1-.79*skid)
travel(dt,loss20)
let limit=branch37()
if(lane>0&&!quick)limit+=3.55*clamp((30-abs(mod(s,1200)-60))/12,0,1)
if(abs(lane)>limit){lane=Math.sign(lane)*(limit-.75);let before=v;v*=.32;crash(['BARRIER',lane,0]);v=before*.68;tailSlip35=steering35=steer=0;driveYaw=heading(s,quick)+Math.sign(lane)*.08}
accelerationAI(dt);for(let [i,p] of cars.entries()){
p.q+=dt*p.velocity;p.d=p.base42+gap37(p.q,p.route42);p.cool-=dt
if(p.q<s-55||p.q>s+730){
 let at=s+(zone(s)===0?160+i*11:380+i*13)
 while(cars.some(b=>b!==p&&abs(b.q-at)<11&&abs(b.d-[6.5,-2.2,2.2,-6.5][i%4])<2.5))at+=12
 spawn(p,i,at)
}
if(p.cool<=0&&abs(p.q-s)<p.len/2+(lineup[driveId].len||4.5)*.46&&abs(p.d-lane-gap37(s,quick))<(lineup[driveId].w||2.16)*.5+p.w/2){let before=v
const frontal=p.cruise<0&&p.q>=old&&abs(p.d-lane-gap37(s,quick))<.36*((lineup[driveId].w||2.16)+p.w)&&cos(driveYaw-heading(p.q))>.72
if(frontal){cool=0;v=abs(v-p.velocity);crash(['ČEONI SUDAR',p.d,0]);damage=100;impact='ČEONI SUDAR · 100%';v=0;done='WRECKED';return}
v=abs(v-p.velocity)*.63;crash(['TRAFFIC',p.d,0,p.q<s?1:-1]);v=before*.49;p.cool=2}
}
roadTick32(dt);impact14(old);if(done)return;
worldTick(dt);if(s>=cp&&!done)checkpoint20()
wheels.forEach((p,i)=>{p.rotation.x-=v*dt/.405;if(i%2==0)p.parent.rotation.y=-steer*.22})
jets.forEach(j=>{j.visible=!!boost;j.scale.z=1.7});red.color.set(stop?0xffaaaa:0xff1635)}
let beam=new T.SpotLight(0xfff5e0,0,44,.568,.87,1.55);S.add(beam,beam.target)
let lamplight=Array.from({length:16},()=>new T.Vector4()),overcast=new T.Vector3()
asphalt.onBeforeCompile=shader=>{
shader.uniforms.lights13={value:lamplight}
shader.uniforms.weather13={value:overcast}
shader.vertexShader='varying vec3 world13;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld13=position;')
shader.fragmentShader='varying vec3 world13;uniform vec4 lights13[16];uniform vec3 weather13;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
if(weather13.x>.001){
vec3 eye13=cameraPosition-world13;
vec2 dir=eye13.xz/max(.01,length(eye13.xz));
float ripple=.07*sin(dot(world13.xz,vec2(37.2,25.8)))+.04*sin(dot(world13.xz,vec2(-23.8,83.4)));
vec3 haze13=mix(vec3(.23,.26,.29),vec3(.022,.034,.059),weather13.y);
outgoingLight+=haze13*smoothstep(3.,35.,length(eye13))*weather13.x*weather13.z*(.17+ripple*.14);
for(int k=0;k<16;k++){
vec4 lamp=lights13[k];if(abs(lamp.w)<.001)continue;
vec2 delta=lamp.xz-world13.xz;
bool pole=lamp.w>1.5;
float lateral=dot(delta,vec2(-dir.y,dir.x))+ripple;
float along=-dot(delta,dir)-(pole?6.3:1.18);
float lobe=1./(1.+lateral*lateral*(pole?1.6:12.)+along*along*(pole?.036:.39));
float falloff=1.-smoothstep(pole?9.:3.,pole?19.:7.,length(delta));
vec3 tint=lamp.w<0.?vec3(1.,.035,.012):vec3(1.,.84,.61);
outgoingLight+=tint*weather13.x*(pole?lamp.w-2.:abs(lamp.w))*lobe*falloff*(.8+ripple*2.);
}}
#include <opaque_fragment>`)}
function reflections(night){
let inside=sheltered(s)
beam.intensity=(inside?1:night)*448+wet*39
beam.position.copy(path(s+2.46,lane,quick));beam.position.y+=.76
beam.target.position.copy(path(s+19,lane,quick));beam.target.position.y+=.28
overcast.set(film42,night,inside?.06:zone(s)==0?.42:1)
for(let l of lamplight)l.w=0
if(film42<.001)return
let i=0
for(let p of cars.filter(p=>p.m.visible&&abs(p.q-s)<43).sort((a,b)=>abs(a.q-s)-abs(b.q-s)).slice(0,4)){
let f=p.cruise<0?-1:1,back=orbit===3||orbit===2
if((p.q-s)*(back?-1:1)<0)continue
for(let side of [-1,1]){
let u=path(p.q+(back?1:-1)*p.len*.5,p.d+side*p.w*.338)
lamplight[i++].set(u.x,u.y,u.z,(back?f>0:f<0)?.045+.16*night:-.029-.069*night)}}
for(let q=Math.ceil((s-16)/24)*24;q<s+87&&i<16;q+=24){
let r=mod(q,1200)
if((zone(q)!=0&&q%48!=0)||[72,84,384,396,804,816,1128,1140].includes(r)||r>432&&r<768||sheltered(q))continue
for(let side of [-1,1]){
let p=path(q,side*8)
lamplight[i++].set(p.x,p.y,p.z,2+(.014+.064*night)*clamp((s+87-q)/24,0,1)*clamp((q-s+16)/10,0,1))}}
}
let drops=[],stamp=0,blurFrame=false
function water(tunnel){
let dt=clamp(clock-stamp,0,.12);stamp=clock
let intensity=tunnel?0:wet,amount=intensity*clamp(v/66,0,1)
if(intensity>.01){
weatherBlur(amount)
fx.lineWidth=.94;fx.strokeStyle='#deefff'
for(let i=0;i<3;i++){fx.globalAlpha=intensity*(.13+.084*i);fx.beginPath()
for(let j=i;j<Math.ceil((350+profile.quality*140)*intensity);j+=3){let X=mod(j*77.397-clock*115,1024),Y=mod(j*511.873+clock*(550+j%39*12),576)
fx.moveTo(X,Y);fx.lineTo(X-3+(X-512)*v*.00049,Y+6+i*4+v*.135)}
fx.stroke()}fx.globalAlpha=1
for(let j=dt*(43+v*.83)*intensity;j>0;j--)if(Math.random()<j){
let X=Math.random()*1024,Y=Math.random()*576,r=1.35+Math.random()**3*10.6
drops.push({X,Y,r,age:0,life:.8+Math.random()*3,seed:Math.random()*15})}}
if(intensity<=.01)blurFrame=false
drops=drops.filter(p=>p.age<p.life&&p.Y<592).slice(-64-profile.quality*25)
for(let p of drops){
p.age+=dt*(tunnel?2:1)
let k=clamp(p.age/p.life,0,1),slide=max(0,p.r-3.5)**2*(k+.13)*5
p.Y+=dt*slide;p.X+=dt*(sin(p.seed+p.Y*.12)*slide*.124+(p.X-512)*v*.00036)
let r=p.r*(1+.56*Math.exp(-p.age*19)),h=r*(1+min(.46,slide*.006)),alpha=min(1,(1-k)*4)
fx.save();fx.translate(p.X,p.Y);fx.globalAlpha=alpha
if(p.age<.17){fx.strokeStyle='rgba(222,243,255,'+(.52*(1-p.age/.17))+')';fx.beginPath();fx.ellipse(0,0,r*(1+10*p.age),h*(1+10*p.age),0,0,6.29);fx.stroke()}
if(slide>21){fx.strokeStyle='#cfecff28';fx.lineWidth=r*.39;fx.beginPath();fx.moveTo(0,0);fx.lineTo(-1,-min(49,p.age*slide*.39));fx.stroke()}
fx.beginPath();fx.ellipse(0,0,r,h,0,0,6.29);fx.clip()
fx.globalAlpha=.74*alpha
let grad=fx.createRadialGradient(-.24*r,-.26*h,.15*r,0,0,h)
grad.addColorStop(0,'#e6faff0b');grad.addColorStop(.62,'#14243729');grad.addColorStop(.86,'#05152291');grad.addColorStop(1,'#efffffbc')
fx.fillStyle=grad;fx.fillRect(-r,-h,2*r,2*h);fx.fillStyle='#effaffdf';fx.beginPath();fx.ellipse(-.28*r,-.57*h,r*.33,r*.118,-.42,0,6.29);fx.fill()
fx.strokeStyle='#e9fbffb5';fx.lineWidth=.84;fx.beginPath();fx.ellipse(0,0,r*.76,h*.81,0,.69,1.96);fx.stroke();fx.restore()}
}
function draw(){document.body.classList.toggle('cab',orbit===4&&!photo);document.body.classList.toggle('driverView',orbit===4&&!photo&&!lineup[driveId].bike);
let anchor=Math.floor(s/120)*120
streamRoad(anchor)
beacons36()
place(car,s,lane,quick);car.position.y+=.065+.115*bump14*sin(clock*44);car.rotation.z+=side14*.066*bump14*cos(clock*42);car.rotation.y=driveYaw??heading(s,quick)
let angle=car.rotation.y+[0,.87,-2.43,pi,0][orbit]
C.position.copy(car.position).add(new V((lineup[driveId].len>6?10:7)*sin(angle),lineup[driveId].len>6?4.77:orbit?3.12:3.49,(lineup[driveId].len>6?10:7)*cos(angle)))
C.position.y+=path(s-7).y-path(s).y
C.lookAt((orbit?car.position.clone():new V(car.position.x-13*sin(angle),path(s+13,lane,quick).y,car.position.z-13*cos(angle))).add(new V(0,1.1,0)));sky.position.copy(C.position)
C.fov=63+v*.18;C.updateProjectionMatrix()
place(gate,cp);gate.visible=!replaying&&!photo;position20();startFilm();animateWorld();renderVehicles();effects20();effects40()
for(let far of far40.values())far.visible=false
for(let p of cars){p.m.visible=!replaying&&p.q>s-90&&p.q<s+345;if(!p.m.visible)continue
for(let rotor of p.rotors){rotor.visible=true;rotor.rotation.order="YXZ";rotor.rotation.x=-p.q*Math.sign(p.cruise||1)/(p.radius||(p.bike?.332:p.len>6?.456:.349));if(!p.bike&&rotor.position.z<0&&(p!==transport31[1]||rotor.position.z<-4))rotor.rotation.y=clamp((p.base42-p.to)*.04,-.13,.13)*Math.sign(p.cruise||1)}place(p.m,p.q,p.base42??p.d,p.route42);if(p.cruise<0)p.m.rotateY(pi);p.m.position.y+=.033;if(p.bike){let bank=bikeBank(0,abs(p.velocity),p.q,false)*Math.sign(p.velocity);p.m.rotateZ(bank);alignShadow(p.m,p,bank)}
p.reflection.material.color.set(p.cruise<0?0xffeead:0xff1836);p.reflection.visible=false;distant40(p,cars.indexOf(p))}
mistCars42()
let day=clamp(.5+.67*cos(clock*.042+phase),0,1),night=1-day
if(abs(s-anchorLight)>15){R.shadowMap.needsUpdate=true;let p=path(s+32);sun.target.position.copy(p);sun.position.copy(p).add(new V(-82,87,-54));anchorLight=s}
for(let m of towers)m.emissiveIntensity=.076+night*1.84
sky.material.uniforms.light.value=day;sky.material.uniforms.rain.value=wet
S.children[0].intensity=.49+day*1.10+wet*(.035+.27*day);sun.intensity=(.08+day*2.8)*(1-wet*.936)
sun.color.setHex(0xffe2bc).lerp(new T.Color(0xdbe6fa),wet)
S.children[0].color.setHex(0xd5e6ff).lerp(new T.Color(0xdce7f5),wet)
S.children[0].groundColor.setHex(0x968979).lerp(new T.Color(0x9da3af),wet)
shadow.material.opacity=.94-.31*wet
paint.envMapIntensity=1.68-wet*.67-night*.27;glass.envMapIntensity=1.34-wet*.54-night*.25
S.fog.color.set(0x202641).lerp(new T.Color(0xd6dde0),day).lerp(new T.Color(0x202735).lerp(new T.Color(0x8594a5),day),wet*.87);S.fog.density=.004+wet*.002
asphalt.roughness=.97-film42*.47;asphalt.normalScale.setScalar(.37-.19*film42);asphalt.color.setScalar(1-.29*film42-.19*night)
reflections(night);signals(clock);showStorm(night)
blendWeather()
S.fog.density+=(.022-S.fog.density)*min(1,weatherMix.fog+weatherMix.dust)
S.fog.color.lerp(mistColor,weatherMix.fog).lerp(sandColor,weatherMix.dust)
if(weatherEvent==='OUTAGE'){for(let m of towers)m.emissiveIntensity=.01;S.children[0].intensity*=.55}
updateOptics22(day);drawMirror()
R.render(S,C)
const detailScale=orbit===4&&!photo&&!lineup[driveId].bike?Math.min(2,Math.max(1,Math.ceil(innerWidth*R.getPixelRatio()/1024))):1
if(rainFX.width!==1024*detailScale){
 rainFX.width=1024*detailScale;rainFX.height=576*detailScale
 fx.setTransform(detailScale,0,0,detailScale,0,0)
}
fx.clearRect(0,0,1024,576)
let tunnel=[0,3,4].includes(zone(s))&&mod(s,1200)>858&&mod(s,1200)<1015
water(tunnel);spray12();extraWeather();cockpit(day,tunnel);crack40()
g.clearRect(0,0,164,164);g.save();g.translate(82,125);g.rotate(heading(s,quick));let ref=path(s,lane,quick)
function dot(q,d,route=false){let p=path(q,d,route).sub(ref);return [p.x*.42,p.z*.42]}
g.beginPath();for(let j=-100;j<410;j+=5)g.lineTo(...dot(s+j,0));g.strokeStyle='#bccbe1';g.lineWidth=9;g.stroke()
for(let route of [true,2]){
 g.beginPath()
 for(let j=-100;j<410;j+=4){
  let q=s+j,n=fork37(q)
  if(n>=0&&n<=228)g.lineTo(...dot(q,0,route));else g.moveTo(...dot(q,0))
 }
 g.lineWidth=quick===route?5:3;g.strokeStyle=route===2?'#38dcff':'#ffb847';g.stroke()
}
for(let k=-1;k<=1;k++)for(let at of [132,504]){
 let q=(Math.floor(s/1200)+k)*1200+at
 if(abs(q-s)>530)continue
 g.beginPath();g.moveTo(...dot(q,-42));g.lineTo(...dot(q,42));g.lineWidth=2;g.strokeStyle='#d2dfeb';g.stroke()
 let [x,y]=dot(q+112,8,2);g.fillStyle='#38dcff';g.fillRect(x-5,y-5,10,10)
 g.fillStyle='#102f42';g.font='bold 9px Arial';g.fillText('P',x-3,y+3)
}
g.fillStyle='#ff527e';for(let p of cars)if(abs(p.q-s)<350)g.fillRect(...dot(p.q,p.d),4,5)
g.fillStyle='#baff55';g.fillRect(...dot(cp,0),9,8);g.restore();g.fillStyle='white';g.fillText('▲',78,129)
for(let j=0;j<4;j++)for(let hole of holes14(Math.floor(s/120)*120+j*120)){
if(hole.q<s||hole.q>s+320)continue
let v=dot(hole.q,hole.d-(hole.cut?bulge(hole.q):0));g.fillStyle='#ffba35';g.beginPath();g.arc(82+v[0]*cos(heading(s,quick))-v[1]*sin(heading(s,quick)),125+v[0]*sin(heading(s,quick))+v[1]*cos(heading(s,quick)),2.5,0,TAU);g.fill()}
let u=mod(s,1200)
district.textContent=names[zone(s)]+' · '+(s/1000).toFixed(2)+' KM'
statusline.textContent=(mode?'LAP '+min(2,1+Math.floor(s/loops[mode]))+'/2 · ':'')+(weatherMix.snow>.15?'SNOW '+Math.round(snow42.value*100)+'%':wet>.6?'STORM':wet>.1?'RAIN':film42>.1?'WET':'DRY')+' · '+limit42(s)+' km/h'+(wind42?' · WIND '+(wind42>0?'→':'←'):'')+' · '+(night>.6?'NIGHT':'DAY')
msg.innerHTML=paused?'PAUSED · P':done?done+' · 1 RESTART':!n?'W / ↑  START　<i>35 s</i>':'<span style="background:#12162ecd;padding:7px;color:'+(left<9?'#ff6860':'#d4ff81')+'">'+left.toFixed(1)+' s</span><small>CP '+(1+Math.floor(u/400))+'/3 · '+Math.ceil(cp-s)+' m</small><small>'+(popTime>0?pop:quick===2?'SERVISNA RUTA':quick?'PREČICA':fork37(s)>-90&&fork37(s)<7?'↖ PREČICA　 ↑ PRAVO　 ↗ PUMPA':'')+'</small>'
speed.textContent=Math.round(v*3.6);bar.style.transform='scaleX('+charge+')';feedback.textContent=flash>0?impact:skid>.105?'⚠  AQUAPLANING':warning14();feedback.style.color='#ffcd51';repair.textContent='DAMAGE '+damage+'% · GARAGE '+Math.ceil(1200-mod(s,1200))+' m'
dash20();roadHud32();fuelHud35();motorFrame()}
const showcase=new T.Scene(),viewCam=new T.PerspectiveCamera(34,1,.03,80)
let inspect=false,index9=0,az=.94,pitch9=.28,dist9=1,exhibit=null,drag9=null,previousPause=false
const lineup=[{m:car,name:'Vesper GT'},...cars.filter(c=>c.bike),...cars.filter(c=>!c.bike)]
const balkanCars=bcSpec.slice(0,-3).map((spec,i)=>i===6?patrolKit(importedCar(i)):importedData[i]?importedCar(i):classic25(20+i))
const transport31=[importedCar(bcSpec.length-2),importedCar(bcSpec.length-1)]
for(let heavy of transport31)heavy.classic=false
cars[4].m.visible=cars[3].m.visible=false
cars[4]=transport31[0];cars[3]=transport31[1]
const classicSlots=cars.map((c,i)=>c.classic?i:-1).filter(i=>i>=0)
const passengerFleet=[...balkanCars.filter(m=>m.bc!==6),...cars.filter(c=>c.classic)]
let nextBalkan=0
function rotateBalkan(){
 for(let p of passengerFleet)p.m.visible=false
 for(let i of classicSlots){cars[i]=passengerFleet[nextBalkan];nextBalkan=(nextBalkan+1)%passengerFleet.length}
}

let floor9=new T.Mesh(new T.CircleGeometry(29,80),new T.MeshStandardMaterial({color:0x232937,roughness:.46,metalness:.32,envMap:env.texture}))
floor9.rotation.x=-pi/2;floor9.position.y=-.013;showcase.add(floor9)
showcase.background=new T.Color(0x0e1420);showcase.fog=new T.FogExp2(0x141c25,.043)
showcase.add(new T.HemisphereLight(0xf6faff,0x88827e,1.42))
for(let [x,y,z,c] of [[3,6,1,0xffe8ce],[-4,3,-5,0xa1ddff],[0,2,6,0xffffff]]){
let l=new T.DirectionalLight(c,1.82);l.position.set(x,y,z);showcase.add(l)}
let panel=document.createElement('div')
panel.style.cssText='display:none;position:absolute;inset:0;z-index:12;color:white;text-align:center;cursor:grab;touch-action:none;background:linear-gradient(#07091699,transparent 22%,transparent 80%,#070916bb)'
panel.innerHTML='<div style="margin-top:4vh;letter-spacing:4px;color:#c6ff73" id="unitNo"></div><div id="unitName" style="font:italic 900 31px Arial;text-transform:uppercase;margin-top:7px"></div><button id="return9" style="position:absolute;right:3%;top:4%">ESC ×</button><div style="position:absolute;bottom:5%;width:100%"><button id="less9">◀</button>　 DRAG TO ROTATE · SCROLL TO ZOOM　 <button id="more9">▶</button></div>'
document.body.append(panel)
function select9(change){
if(exhibit)showcase.remove(exhibit)
index9=mod(index9+change,lineup.length)
let model=lineup[index9]
exhibit=model.m.clone();exhibit.visible=true;exhibit.position.set(0,0,0);exhibit.rotation.set(0,0,0)
exhibit.traverse(p=>{if(p.isSprite||p.name==='driver25')p.visible=false});if(model.reflection)exhibit.children[model.m.children.indexOf(model.reflection)].visible=false
for(let r of model.rotors||[])exhibit.children[model.m.children.indexOf(r)].visible=true
showcase.add(exhibit);unitName.textContent=model.name;unitNo.textContent='REVSTRAY:Unbounded  /  '+(index9+1)+' OF '+lineup.length;dist9=1}
function toggle9(){
inspect=!inspect
if(inspect){previousPause=paused;paused=true;keys={};if(vol)vol.gain.value=0;panel.style.display='block';for(let el of document.querySelectorAll('aside,section,footer,article,nav,center,#touch,#rainFX'))el.style.visibility='hidden';select9(0)}
else{paused=previousPause;panel.style.display='none';for(let el of document.querySelectorAll('aside,section,footer,article,nav,center,#touch,#rainFX'))el.style.visibility=''}}
function render9(){
let model=lineup[index9],L=model.len||4.92,h=model.bike?.95:L>6?1.52:.79
viewCam.aspect=innerWidth/innerHeight;viewCam.updateProjectionMatrix()
let d=(model.bike?4.9:L*1.455)*dist9*max(1,1.35/viewCam.aspect)
viewCam.position.set(sin(az)*cos(pitch9)*d,h+sin(pitch9)*d,cos(az)*cos(pitch9)*d);viewCam.lookAt(0,h,0);renderStudio22()}
less9.onclick=()=>select9(-1);more9.onclick=()=>select9(1);return9.onclick=garageBtn.onclick=()=>{toggle9();info20.hidden=inspect}
panel.onpointerdown=e=>{if(e.target.tagName!='BUTTON'){drag9=[e.clientX,e.clientY];panel.setPointerCapture(e.pointerId)}}
panel.onpointermove=e=>{if(drag9){az-=(e.clientX-drag9[0])*.009;pitch9=clamp(pitch9+(e.clientY-drag9[1])*.007,.025,1.37);drag9=[e.clientX,e.clientY]}}
panel.onlostpointercapture=()=>drag9=null
panel.onwheel=e=>dist9=clamp(dist9+e.deltaY*.001,.57,1.65)

const service=document.createElement('div')
service.style.cssText='display:none;position:absolute;inset:0;z-index:30;text-align:center;background:linear-gradient(#090e1b99,transparent 32%,transparent 62%,#080d19);color:white'
service.innerHTML=`<div style="margin-top:4vh;color:#bcff67;letter-spacing:3px" id="stage11"></div><div style="font:italic 900 clamp(20px,4vh,36px) Arial;margin:1vh 0">SERVICE GARAGE</div><span id="clock11"></span><div style="position:absolute;bottom:4%;width:100%"><div id="cost11" style="margin:2vh 0;font-size:clamp(11px,2vh,16px)"></div><button id="fix11">F · REPAIR</button> <button id="skip11"></button></div>`
document.body.append(service)
let servicing=false,final11=false,price11=15
function open11(final){info20.hidden=true;
servicing=true;final11=final;keys={};if(vol)vol.gain.value=0
index9=driveId;az=.94;pitch9=.24;select9(0);applyLook(exhibit,driveId);dist9=1.18
for(let el of document.querySelectorAll('aside,section,footer,article,nav,center,#touch,#rainFX'))el.style.visibility='hidden'
service.style.display='block'
stage11.textContent='STAGE '+Math.floor(s/1200)+'  /  '+names[zone(s-3)]+'  ·  3/3'
clock11.textContent='TIME  '+left.toFixed(1)+' s   |   DAMAGE  '+damage+'%'
fix11.disabled=(!damage&&!wear.some(x=>x>=1))||(hasClock()&&left<=price11)
fix11.style.cssText=fix11.disabled?'opacity:.42;cursor:default':'background:#baff55;color:#101825'
cost11.textContent=fix11.disabled?(!damage?'BEZ OŠTEĆENJA':'NEDOVOLJNO VREMENA'):hasClock()?'3 × 5 s   /   '+left.toFixed(1)+' s → '+(left-price11).toFixed(1)+' s':'Servis +15 s na vreme vožnje'
if(!hasClock())clock11.textContent='VREME '+elapsed.toFixed(1)+' s · ŠTETA '+damage+'%'
skip11.textContent=final?'ENTER · FINISH':'ENTER · CONTINUE'
}
function leave11(fix){
if(!servicing||fix&&fix11.disabled)return
let pump=atFuel35
if(pump){atFuel35=false;buy35.hidden=true;service.children[1].textContent='SERVICE GARAGE';fix11.textContent='F · REPAIR'}
if(fix){if(hasClock())left-=price11;else {elapsed+=15;recordAt=elapsed}restore11();wear.fill(0);dirty20=heat=brakeTemp=0;pop='SERVIS · 15 s'}else pop=pump?'SREĆAN PUT':'ETAPA ZAVRŠENA'
popTime=2;servicing=false;service.style.display='none'
for(let el of document.querySelectorAll('aside,section,footer,article,nav,center,#touch,#rainFX'))el.style.visibility=''
info20.hidden=false;if(final11){done='FINISH  '+elapsed.toFixed(2)+' s';v=0}
keys={};paused=false;last=performance.now()
}
fix11.onclick=()=>leave11(true);skip11.onclick=()=>leave11(false)

