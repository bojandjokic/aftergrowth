// Ferrari 458 Italia by vicent091036, CC BY 4.0. Adapted mesh and materials.
// https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6
// https://creativecommons.org/licenses/by/4.0/ — Poly Haven textures and HDRIs CC0
function raw23(name){
let s=atob(photos23[name]),a=new Uint8Array(s.length)
for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i)
return a}
function decodeHDR23(name){
let data=raw23(name),pos=0,header=''
let w=name==='empty_warehouse_01'?2048:1024;while(pos<1024&&!header.endsWith('+X '+w+'\n'))header+=String.fromCharCode(data[pos++])
let h=w/2,buf=new Uint16Array(w*h*4),line=new Uint8Array(w*4)
let half=T.DataUtils.toHalfFloat
for(let y=0;y<h;y++){
if(data[pos]!==2||data[pos+1]!==2)throw Error('RGBE '+y)
pos+=4
for(let k=0;k<4;k++){
let x=k*w
while(x<(k+1)*w){
let n=data[pos++]
if(n>128){n-=128;line.fill(data[pos++],x,x+n)}
else{line.set(data.subarray(pos,pos+n),x);pos+=n}
x+=n}}
for(let x=0;x<w;x++){
let off=((h-1-y)*w+x)*4,f=2**(line[3*w+x]-136)
for(let k=0;k<3;k++)buf[off+k]=half(min(65000,f*line[k*w+x]))
buf[off+3]=15360}}
let map=new T.DataTexture(buf,w,h,T.RGBAFormat,T.HalfFloatType)
map.minFilter=map.magFilter=T.LinearFilter;map.mapping=T.EquirectangularReflectionMapping
map.needsUpdate=true;return map}
const hdrGarage=decodeHDR23('empty_warehouse_01'),hdrSky23=decodeHDR23('kloofendal_48d_partly_cloudy_puresky')
studio.clear();studio.backgroundIntensity=.66;studio.background=hdrGarage;studioEnvironment22()
sky.material.uniforms.photoSky={value:hdrSky23}
sky.material.fragmentShader='uniform sampler2D photoSky;\n'+sky.material.fragmentShader.replace('gl_FragColor=vec4(pow(col,vec3(2.2)),1.);',`
vec2 pano=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);
vec3 hd=texture2D(photoSky,pano).rgb;
float sunset=1.-smoothstep(.0,.51,abs(light-.49));
float blend=smoothstep(.01,.14,d.y)*light*(1.-rain)*(.38+sunset*.6);
gl_FragColor=vec4(mix(pow(col,vec3(2.2)),min(hd*.87,vec3(6.)),blend),1.);`)
sky.material.needsUpdate=true
function texture23(key,repeatX=1,repeatY=1){
let map=new T.TextureLoader().load('data:image/jpeg;base64,'+photos23[key])
map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repeatX,repeatY);map.anisotropy=4
if(key.endsWith('diff'))map.colorSpace=T.SRGBColorSpace
return map}
let asphalt23=texture23('asphalt_02_diff',4,14)
asphalt.bumpMap=null;asphalt.normalMap=texture23('asphalt_02_nor_gl',4,14);asphalt.normalScale.set(.36,.36)
asphalt.roughnessMap=texture23('asphalt_02_rough',4,14)
let road23=asphalt.onBeforeCompile
asphalt.onBeforeCompile=function(sh){
road23.call(this,sh);sh.uniforms.tar23={value:asphalt23};sh.uniforms.snow42=snow42;sh.uniforms.mud42=mud42
sh.fragmentShader='uniform float snow42,mud42;uniform sampler2D tar23;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
#include <map_fragment>
vec3 tar=texture2D(tar23,vMapUv*vec2(4.,14.)).rgb;
float mask=smoothstep(.096,.32,diffuseColor.g);
diffuseColor.rgb=mix(tar*.67+diffuseColor.rgb*.39,diffuseColor.rgb,mask);
float shoulder42=smoothstep(.18,.48,abs(fract(vMapUv.x)-.5));
float grit42=clamp(tar.r*3.5,.0,1.);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.071,.036)*(.54+grit42),mud42*(.18+.64*shoulder42)*grit42);
float drift42=clamp(snow42*(.64+.38*grit42+.23*shoulder42),0.,.97);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.84,.91)*(.73+.31*grit42),drift42);`)}
for(let [id,key] of [[1,'aerial_grass_rock'],[3,'rocky_terrain_02'],[4,'aerial_grass_rock']]){
let mat=new T.MeshStandardMaterial({map:texture23(key+'_diff',2,8),normalMap:texture23(key+'_nor_gl',2,8),roughnessMap:texture23(key+'_rough',2,8),side:T.DoubleSide})
if(id!==3)mat.color.setHex(0xb3efad);mat.normalScale.set(.55,.55);earth[id]=mat;relief22(mat)}
function sports23(){
let raw=raw23('mesh').buffer
let colors={body:0x9f0710,trim:0x25252b,lights_red:0xc00b11,metal:0x9f9fa3,lights:0xe1eaf5,leds:0xffab32,leather:0x28211e,chrome:0xbfc3ce,brakes:0xcc0012,glass:0x607884,grills:0x111114,tire:0x19191b,brake:0x92959a,nuts:0x999999,centre:0x075069,blue:0x234a90,yellow_trim:0x154150}
function make(i){
let n=photos23.nodes[i],name=n.name,o
if(n.data){
let [off,num,ix,lo,step]=n.data,packed=new Uint16Array(raw,off,num*3),pos=new Float32Array(num*3)
for(let j=0;j<pos.length;j++)pos[j]=lo[j%3]+packed[j]*step[j%3]
let g=new T.BufferGeometry()
g.setAttribute('position',new T.BufferAttribute(pos,3))
g.setAttribute('normal',new T.BufferAttribute(new Int8Array(raw,off+num*6,num*3),3,true))
g.setIndex(new T.BufferAttribute(new Uint16Array(raw,off+num*9+num%2,ix),1))
let metal=/rim|wheel|nuts|chrome|metal|brake/.test(name),mat=new T.MeshStandardMaterial({color:colors[name]??(metal?0x9fa2a8:0x242427),roughness:metal?.27:.66,metalness:metal?.79:.06,envMap:env.texture})
if(name==='body'){mat=paint.clone();mat.color.set(colors.body);mat.clearcoatRoughness=.116;mat.envMapIntensity=.86}
if(name==='glass')mat=new T.MeshPhysicalMaterial({color:0x375060,transparent:true,opacity:.46,depthWrite:false,envMap:env.texture,roughness:.065,metalness:.24,clearcoat:1,clearcoatRoughness:.03})
if(name==='lights_red'||name==='lights'||name==='brakes'){mat.emissive.copy(mat.color);mat.emissiveIntensity=name==='lights'?.43:name==='brakes'?.78:1.45;mat.roughness=.135}
o=new T.Mesh(g,mat)
}else o=new T.Group()
o.name=name;if(name==='yellow_trim')o.visible=false;o.position.fromArray(n.translation||[0,0,0]);o.quaternion.fromArray(n.rotation||[0,0,0,1]);o.scale.fromArray(n.scale||[1,1,1])
for(let j of n.children||[])o.add(make(j))
return o}
let m=make(0),rotors=[]
for(let wheel of m.children.slice().filter(o=>o.name.startsWith('wheel_'))){
let axis=new T.Group();axis.position.copy(wheel.position);wheel.position.set(0,0,0);axis.add(wheel);m.add(axis);rotors.push(axis)
let patch=new T.Mesh(quad,pad22);patch.rotation.x=-pi/2;patch.scale.set(.68,.89,1);patch.position.set(axis.position.x,.018,axis.position.z);m.add(patch)}
let contact=shadow.clone();contact.scale.set(.85,.93,1);contact.position.y=.046;m.add(contact)
lineup.push({name:'Ferrari 458 Italia',m,rotors,len:4.53,w:1.94,detail:true})
types.push('S');prices.push(0)}
sports23()
for(let model of balkanCars){lineup.push(model);types.push(bcSpec[model.bc][18]);prices.push(0)}

function driver23(target){
let root=new T.Group();root.position.set(-.346,0,0);target.add(root)
let fabric=new T.MeshStandardMaterial({color:0x1b2129,roughness:.84})
let redSuit=new T.MeshStandardMaterial({color:0x8a1422,roughness:.55})
let shell=paint.clone();shell.color.set(0xeee9db);shell.roughness=.22
function ball(pos,scale,mat){let p=obj9(root,orb,mat,...pos);p.scale.set(...scale);return p}
ball([0,.64,.17],[.424,.61,.238],fabric).rotation.x=.18
ball([0,.86,.18],[.43,.19,.245],redSuit)
pipe9(root,[0,.834,.146],[0,.995,.14],.077,fabric)
ball([0,1.024,.118],[.312,.339,.351],shell)
ball([0,1.037,.061],[.316,.182,.305],glass)
ball([0,.958,.031],[.268,.13,.258],shell)
for(let f of [-1,1]){
let elbow=[f*.228,.63,-.054],hand=[f*.147,.82,-.343]
pipe9(root,[f*.147,.84,.157],elbow,.081,redSuit,.062)
ball(elbow,[.128,.129,.143],fabric)
pipe9(root,elbow,hand,.062,fabric,.044)
ball(hand,[.091,.127,.102],redSuit)
curve10(root,[[f*.045,1.016,.285],[f*.045,1.137,.236],[f*.045,1.188,.12],[f*.045,1.158,.018]],.009,redSuit)
ball([f*.149,1.021,.102],[.029,.068,.067],trim)}
consolidate(root)}
types[11]=bcSpec[lineup[11].bc][18];prices[11]=0

// World-space rock projection keeps bedding continuous across streamed sections.
const relief36=new T.MeshLambertMaterial({side:T.DoubleSide})
relief36.onBeforeCompile=sh=>{
 sh.uniforms.stone36={value:earth[3].map}
 sh.uniforms.grass36={value:earth[1].map}
 sh.vertexShader='attribute vec2 biome36; varying vec2 land36; varying vec3 wp36, wn36;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nland36=biome36;wp36=position;wn36=normal;')
 sh.fragmentShader='uniform sampler2D stone36,grass36; varying vec2 land36; varying vec3 wp36,wn36;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 n36=abs(normalize(wn36)), weights=pow(n36,vec3(4.));
 weights/=dot(weights,vec3(1.));
 vec3 p36=wp36*.083;
 vec3 rock36=texture2D(stone36,p36.zy).rgb*weights.x+texture2D(stone36,p36.xz).rgb*weights.y+texture2D(stone36,p36.xy).rgb*weights.z;
 vec3 turf=texture2D(grass36,p36.xz*.68).rgb;
 float patch36=texture2D(grass36,p36.xz*.138).g;
 vec2 wallUV=vec2(wp36.x*.73+wp36.z,wp36.y);
 float vein=texture2D(stone36,wallUV*vec2(.039,.017)).r;
 float grit=texture2D(stone36,wallUV*.22).g;
 float bed=.61+.72*smoothstep(.08,.42,vein+.33*grit);
 float slit=abs(sin(wallUV.x*.82+wallUV.y*.2+vein*3.7+grit*.58));
 bed*=.78+.22*smoothstep(.03,.21,slit);
 vec3 crag=(vec3(.045,.044,.042)+rock36*vec3(1.23,1.26,1.31))*bed;
 float meadow=smoothstep(.64,.94,n36.y+patch36*.18)*(1.-smoothstep(15.,54.,land36.x));
 vec3 field=mix(vec3(.15,.229,.038),vec3(.35,.39,.095),smoothstep(.03,.37,patch36))*(.53+2.9*turf.g);
 vec3 base36=mix(crag,field,meadow);
 float line36=land36.y+18.*sin(wp36.z*.047)+9.*sin(wp36.x*.19)+26.*(rock36.r-.2);
 float frost=smoothstep(-5.,9.,land36.x-line36+(n36.y-.55)*65.)*smoothstep(.19,.58,n36.y+vein*.33);
 vec3 snow36=vec3(.8,.885,.98)*(.58+.5*bed+.25*rock36.g);
 diffuseColor.rgb=mix(base36,snow36,frost);
 `)
}
function field36(group,vertices,land,faces){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('biome36',new T.Float32BufferAttribute(land,2))
 g.setIndex(faces);g.computeVertexNormals()
 const m=new T.Mesh(g,relief36);m.receiveShadow=true;m.userData.unique=true;group.add(m)
}
function noise36(x,z){
 const h=(a,b)=>mod(sin(a*127.1+b*311.7)*43758.5453,1)
 let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j
 u*=u*(3-2*u);v*=v*(3-2*v)
 return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v
}
function alpine36(group,start,side){
 let xyz=[],land=[],faces=[],steps=60
 const snowy=stage20(start)===6
 for(let j=0;j<=steps;j++){
  const q=start+j*2,u=mod(q,1200),p=path(q,side*12,side<0?true:2)
  const fade=clamp(min(u,1200-u)/85,0,1)
  let outer=mode?path(q,side*280,side<0):new V(base(q).x+side*280,p.y,-q)
  let range=q+side*471
  for(let k=0;k<=60;k++){
   let d=k<25?k*1.76:44+(k-25)*6.4
   let f=d/268
   let x=p.x+(outer.x-p.x)*f,z=p.z+(outer.z-p.z)*f
   let low=noise36(range*.012,d*.018),mid=noise36(range*.045,d*.047),fine=noise36(range*.16,d*.127)
   let cliffLine=34+28*noise36(range*.008,side*3)
   let ridge=1-abs(2*noise36(range*.009+d*.003,d*.009)-1)
   let apron=clamp((d-4)/28,0,1)
   let grassSlope=apron*(1.9+low*9+mid*1.7+fine*.31)
   let rockFace=clamp((d-cliffLine+mid*14+fine*5)/11,0,1)*(8+19*noise36(range*.006,side)+mid*9+fine*5)
   let summit=clamp((d-66)/102,0,1)*(23+ridge*71+mid*34+fine*17)
   let h=(grassSlope+rockFace+summit)*fade-1.12
   if(side>0&&abs(fork37(q)-112)<30&&d<32)h=-1
   if(abs(u-132)<10||abs(u-504)<10)h*=d<56?.01:clamp((d-56)/18,0,1)
   if(side>0&&u<96&&d<32)h=min(h,-.85)
   let idx=xyz.length/3
   xyz.push(x,p.y+h,z);land.push(h,snowy?57:88)
   if(k&&j){let a=idx-62,b=idx-61,c=idx-1
    if(side>0)faces.push(a,b,c,c,b,idx);else faces.push(a,c,b,c,idx,b)}
  }
 }
 field36(group,xyz,land,faces)
 for(let i=0;i<4;i++){
  let q=start+i*26+13,u=mod(q,1200)
  if(fork37(q)>-38&&fork37(q)<260||u<105||u>1140||abs(u-132)<33||abs(u-780)<35||u>440&&u<760)continue
  let c=path(q,side*(45+noise36(q,side)*17))
  for(let j=-55;j<=55;j+=5)if(c.distanceTo(path(q+j))<36){c=null;break}
  if(!c)continue
  let h=17+noise36(q*.013,side)*45
  buttress36(group,c,14+noise36(q,7)*6,h,q,snowy?70:107)
 }
}
const glow36=new T.SpriteMaterial({map:texture(128,128,g=>{
 let c=g.createRadialGradient(64,64,0,64,64,64)
 c.addColorStop(0,'#fff');c.addColorStop(.12,'#ffe9b3dd');c.addColorStop(.34,'#ffd88b55');c.addColorStop(1,'#ffb54000')
 g.fillStyle=c;g.fillRect(0,0,128,128)
}),blending:T.AdditiveBlending,depthWrite:false,transparent:true})
const white36=new T.MeshStandardMaterial({color:0xf1e8d6,map:soil,roughness:.83})
const red36=new T.MeshStandardMaterial({color:0xc33022,map:soil,roughness:.48})
const iron36=new T.MeshStandardMaterial({color:0x23303a,metalness:.58,roughness:.37,envMap:env.texture})
const lamp36=new T.MeshBasicMaterial({color:0xffedb1})
const glass36=new T.MeshStandardMaterial({color:0x528798,transparent:true,opacity:.37,roughness:.13,envMap:env.texture,depthWrite:false})
function island36(group,q){
 const origin=path(q,68,2),xyz=[],land=[],faces=[],rows=24,segments=96
 const h=8.6
 for(let row=0;row<=rows;row++)for(let j=0;j<segments;j++){
  let a=TAU*j/segments,r=row/rows
  let rough=noise36(3*cos(a)+q,3*sin(a))
  let scale=1+.19*(rough-.5)+.055*sin(9*a)
  let x=29*cos(a)*r*scale,z=22*sin(a)*r*scale
  let rock=noise36(x*.28,z*.28),rugged=noise36(x*.68,z*.68)
  let y=h-clamp((r-.25)*1.55,0,1)*(3.6+rock*2.9)-clamp((r-.66+rough*.095)*6,0,1)*6.7+clamp((r-.15)*3,0,1)*(rugged-.5)*2.4
  xyz.push(origin.x+x,origin.y+y,origin.z+z);land.push(y<3?46:y,300)
  if(row){let i=row*segments+j,b=row*segments+(j+1)%segments;faces.push(i-segments,b-segments,i,b-segments,b,i)}
 }
 field36(group,xyz,land,faces)
 const root=new T.Group();root.position.copy(origin);root.position.y+=h;group.add(root)
 function cylinder(y,top,base,height,mat){
  let m=new T.Mesh(new T.CylinderGeometry(top,base,height,40),mat);m.position.y=y;m.userData.unique=true;m.castShadow=true;m.receiveShadow=true;root.add(m);return m
 }
 function block(x,y,z,w,H,d,c,mat=lit,a=0,geo=cube){box(origin.x+x,origin.y+h+y,origin.z+z,w,H,d,c,mat,a,geo)}
 for(let i=0;i<3;i++)cylinder(i*.22,3.97-.32*i,4.08-.32*i,.24,white36)
 for(let i=0;i<5;i++)cylinder(2.34+i*3.5,3.02-(i+1)*.253,3.02-i*.253,3.5,i%2?red36:white36)
 for(let j=0;j<4;j++){
  let a=j*pi/2
  for(let i=0;i<4;i++){
   let y=3.1+i*3.95,r=3.08-y*.072
   block(r*sin(a),y,r*cos(a),.56,1.1,.19,0x192732,lit,a)
   block(r*sin(a),y-.61,r*cos(a),.77,.12,.33,0xe1dcd3,lit,a)
  }
 }
 cylinder(18.38,2.82,1.72,.64,white36)
 cylinder(18.8,2.89,2.89,.22,iron36)
 cylinder(19.36,1.71,1.78,.93,red36)
 cylinder(21,1.56,1.56,2.45,glass36)
 cylinder(21,.64,.64,1.86,lamp36)
 cylinder(22.39,1.94,1.94,.24,iron36)
 cylinder(23.12,.22,1.94,1.23,red36)
 cylinder(24.25,.052,.105,1.55,iron36)
 for(let i=0;i<24;i++){
  let a=TAU*i/24,x=sin(a),z=cos(a)
  block(2.72*x,19.46,2.72*z,.07,1.13,.07,0x1a242b)
  if(i%2===0)block(1.6*x,21,1.6*z,.094,2.54,.094,0x111e28)
  for(let y of [19.42,20])block(2.75*x,y,2.75*z,.75,.076,.076,0x19232a,lit,a)
 }
 block(-3.01,1.91,0,.31,2.7,1.22,0x43322a)
 block(4.3,.58,4.7,6,4.75,4.62,0xffefd9)
 box(origin.x+4.3,origin.y+h+3.02,origin.z+4.7,6.72,2.45,5.14,0xb0331d,lit,0,roofGeo)
 for(let k of [2.45,4.3,6.15])block(k,1.71,7.04,.87,1.26,.13,0xffda82,neon)
 for(let j=0;j<52;j++){
  let a=j*2.4,t=1+noise36(j,q)*3.3
  if(j%2===0)buttress36(group,new V(origin.x+26*cos(a),origin.y-1.25,origin.z+20*sin(a)),t*1.16,t*1.48,q+j,300)
 }
 const flare=new T.Sprite(glow36);flare.position.y=21;root.add(flare);group.userData.beacon36=flare
}
function beacons36(){
 for(let g of chunks.values()){
  let f=g.userData.beacon36;if(!f)continue
  let p=f.parent.position,a=Math.atan2(car.position.x-p.x,car.position.z-p.z)
  f.scale.setScalar(3+(1-clamp(.5+.67*cos(clock*.042+phase),0,1)) * 9 + 18*Math.pow(max(0,cos(clock*1.79-a)),22))
 }
}

// Fractured buttresses, with narrower ledges above the talus.
function buttress36(group,p,rad,height,seed36,snow){
 const xyz=[],land=[],faces=[],n=22
 for(let i=0;i<=12;i++){
  let t=i/12
  for(let j=0;j<n;j++){
   let a=TAU*j/n
   let f=noise36(4*cos(a)+seed36,4*sin(a))
   let v=noise36(j*2.81+seed36,i*.76)
   let r=rad*(1.05-.47*t-.32*Math.pow(t,5))*(.72+.56*f+.18*v)
   if(i===12)r=0
   let y=height*(t-.23+.12*(f-.5)+.055*v)
   if(i===12)y=height*.8
   xyz.push(p.x+cos(a)*r+rad*.22*t,p.y+y,p.z+sin(a)*r*1.14)
   land.push(46+max(0,y),snow)
   if(i){let e=i*n+j,b=i*n+(j+1)%n;faces.push(e-n,e,b,b,b-n,e-n)}
  }
 }
 field36(group,xyz,land,faces)
}
