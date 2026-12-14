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
road23.call(this,sh);sh.uniforms.tar23={value:asphalt23}
sh.fragmentShader='uniform sampler2D tar23;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
#include <map_fragment>
vec3 tar=texture2D(tar23,vMapUv*vec2(4.,14.)).rgb;
float mask=smoothstep(.096,.32,diffuseColor.g);
diffuseColor.rgb=mix(tar*.67+diffuseColor.rgb*.39,diffuseColor.rgb,mask);`)}
for(let [id,key] of [[1,'aerial_grass_rock'],[3,'rocky_terrain_02'],[4,'aerial_grass_rock']]){
let mat=new T.MeshStandardMaterial({map:texture23(key+'_diff',2,8),normalMap:texture23(key+'_nor_gl',2,8),roughnessMap:texture23(key+'_rough',2,8),side:T.DoubleSide})
if(id!==3)mat.color.setHex(0xb3efad);mat.normalScale.set(.55,.55);earth[id]=mat;relief22(mat)}
function sports23(){
let raw=raw23('mesh').buffer
let colors={body:0x9f0710,trim:0x25252b,lights_red:0xc00b11,metal:0x9f9fa3,lights:0xe1eaf5,leds:0xffab32,leather:0x28211e,chrome:0xbfc3ce,brakes:0xcc0012,glass:0x607884,grills:0x111114,tire:0x19191b,brake:0x92959a,nuts:0x999999,centre:0xffbc00,blue:0x234a90,yellow_trim:0xffbb00}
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
o.name=name;o.position.fromArray(n.translation||[0,0,0]);o.quaternion.fromArray(n.rotation||[0,0,0,1]);o.scale.fromArray(n.scale||[1,1,1])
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
