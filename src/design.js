// Vehicle coachwork. Distances are in metres, nose points toward -Z.
function panels24(group,bodyColor){
for(let part of [...group.children]){
if(part.geometry!==cube||part.isInstancedMesh||part.material.map)continue
let size=part.scale,small=min(size.x,size.y,size.z),large=max(size.x,size.y,size.z)
if(small<=0||large<.084)continue
let c=part.material.color.getHex(),isWindow=[0x16243a,0x152135,0x162239,0x263945].includes(c)
if(!part.material.isMeshBasicMaterial){
if(isWindow){part.material=glass.clone();part.material.color.set(0x14222b);part.material.roughness=.115;part.material.userData.window=true}
else if(c===bodyColor){part.material=paint.clone();part.material.color.set(c)}
else if([0x9da7b0,0xa9b3bc,0x879198,0xc2cbd8].includes(c)){part.material=brushed.clone();part.material.color.set(c)}}
let radius=min(.185,small*.245,large*.072)
let g=new T.BoxGeometry(1,1,1,5,5,5),p=g.attributes.position,n=g.attributes.normal
let dim=size.clone().multiplyScalar(.5),inner=dim.clone().addScalar(-radius)
for(let j=0;j<p.count;j++){
let a=new V().fromBufferAttribute(p,j)
for(let k of ['x','y','z']){
let v=a[k]*2
a[k]=Math.sign(v)*(inner[k]+radius*clamp((abs(v)-.2)/.8,0,1))}
let b=a.clone().clamp(inner.clone().negate(),inner),normal=a.sub(b).normalize()
b.addScaledVector(normal,radius)
p.setXYZ(j,b.x,b.y,b.z);n.setXYZ(j,normal.x,normal.y,normal.z)}
part.scale.setScalar(1);part.geometry=g}
}
function loft24(rows){
let result=rows.map(r=>[...r.slice(0,4),r[4]??.52])
for(let pass=0;pass<2;pass++){
let next=[result[0]]
for(let i=1;i<result.length;i++){
let a=result[i-1],b=result[i]
for(let u of [.18,.82])next.push(a.map((v,j)=>v*(1-u)+b[j]*u))}
next.push(result.at(-1));result=next}
return result}
function cabin24(m,suv,H){
let leather=new T.MeshStandardMaterial({color:0x201e1f,roughness:.74})
let base=suv?.11:0
for(let x of [-.43,.43]){
for(let z of [.21,1.039]){
let back=obj9(m,orb,leather,x,.929+base,z);back.scale.set(.542,.596,.217);back.rotation.x=.17
let head=obj9(m,orb,leather,x,1.216+base,z+.068);head.scale.set(.276,.184,.155)
for(let sign of [-1,1])pipe9(m,[x+sign*.069,1.12+base,z+.05],[x+sign*.069,1.203+base,z+.069],.011,brushed)}
curve10(m,[[x*.18,.977,-1.07],[x,.977,-1.004],[x*1.82,.938,-.95]],.041,graphite)}
let dashboard=obj9(m,orb,leather,0,.952,-.875);dashboard.scale.set(1.71,.164,.53)
let wheel=ring9(m,-.42,1.02,-.59,.169,.018,trim);wheel.rotation.set(-.28,0,0)
pipe9(m,[-.42,1.02,-.79],[-.42,1.02,-.57],.053,trim)
pipe9(m,[-.583,1.02,-.59],[-.256,1.02,-.59],.023,brushed)
let mirror=obj9(m,orb,graphite,0,H-.15,-.605);mirror.scale.set(.282,.09,.062)
pipe9(m,[0,H-.034,-.58],[0,H-.145,-.606],.014,trim)
for(let sign of [-1,1]){
curve10(m,[[sign*.992,.397,-1.049],[sign*1.01,.358,-.719],[sign*1.019,.354,.58],[sign*1.001,.387,1.046]],.013,brushed)
for(let z of [-.099,.95]){
let recess=obj9(m,orb,trim,sign*.995,.816,z);recess.scale.set(.029,.079,.244)}
for(let z of [-1.48,1.48]){
let points=[]
for(let j=0;j<=32;j++){let t=pi*j/32;points.push([sign*1.008,.352+.432*sin(t),z+.422*cos(t)])}
curve10(m,points,.009,graphite)}
curve10(m,[[sign*.919,.964,-1.173],[sign*.803,H-.144,-.613],[sign*.768,H-.064,-.434],[sign*.767,H-.042,.189],[sign*.768,H-.068,suv?1.437:.703]],.012,brushed)}
}
function heavy24(m,truck,col,b,i){
let dark=0x151a20,silver=0x9da7b0
for(let side of [-1,1]){
for(let z of truck?[-2.83,1.8,2.85]:[-2.632,2.632]){
let rim=[]
for(let j=0;j<=24;j++){let t=pi*j/24;rim.push([side*1.23,.45+.519*sin(t),z+.523*cos(t)])}
curve10(m,rim,.045,graphite)
b(side*1.12,.283,z+.512,.344,.327,.036,dark)}
for(let z=-1.45;z<3.94;z+=.47)b(side*1.252,.816,z,.018,.039,.391,(Math.floor(z*2)%2?0xc93316:0xe5e1cc))
for(let u of [-1,1]){
let x=side*(.887+u*.089)
pipe9(m,[x,.619,-4.11],[x,.619,-4.16],.072,brushed)
pipe9(m,[x,.619,-4.16],[x,.619,-4.165],.052,led)}
for(let y of [1.47,2.353])b(side*1.113,y,-3.948,.11,.062,.25,dark)
if(truck){
for(let x of [.265,.887]){
let u=x*side
pipe9(m,[u,.81,4.115],[u,3.18,4.115],.022,brushed)
for(let y of [.895,1.73,2.39,3.093])b(u,y,4.129,.095,.043,.063,silver)}
for(let y of [.702,3.314])b(side*1.25,y,1.118,.049,.07,5.8,silver)
for(let z of [-1.61,3.893])b(side*1.258,2.017,z,.047,2.558,.065,silver)
for(let z of [-1.34,-.39])b(side*1.242,.642,z,.022,.405,.067,dark)
for(let z of [-3.697,-2.364])b(side*1.179,1.5,z,.023,1.428,.023,dark)
for(let k=0;k<3;k++)b(side*1.175,.7+k*.13,-3.62,.035,.058,.357,dark)
}else{
for(let j=0;j<7;j++){
let z=-3.32+j*1.09
b(side*1.205,1.982,z,.032,.021,1.07,silver)
b(side*1.199,1.905,z+.517,.061,1.069,.049,dark)
b(side*1.213,2.348,z,.037,.048,1.02,dark)
b(side*1.194,.485,z,.021,.056,.867,0x35373b)}
for(let j=0;j<9;j++)b(side*1.209,.764+.048*j,3.474,.035,.024,.608,dark)
b(side*1.191,.385,0,.091,.121,7.833,dark)
for(let z of [-3.72,-2.415,2.43,3.79])b(side*1.224,2.594,z,.042,.047,.124,0xff9423,true)
}}
for(let j=0;j<12;j++)b(0,.742+j*.047,-4.116,1.349,.012,.025,dark)
for(let j=-5;j<=5;j++)b(j*.119,.937,-4.105,.019,.44,.021,silver)
b(0,.374,-4.048,2.177,.054,.08,silver)
if(!truck){b(0,2.761,0,2.014,.159,6.672,0xbdbfc2)
for(let n=0;n<13;n++)b(0,2.999,-.85+n*.188,1.488,.04,.059,dark)}
}
function bike24(m,kind,F,B,R,seat,coat){
let rubber24=new T.MeshStandardMaterial({color:0x11151a,roughness:.76})
for(let f of [-1,1]){
let fork=[f*.11,R+.025,F+.024]
pipe9(m,fork,[f*.11,R+.164,F+.067],.041,brushed,.032)
for(let z of [F,B]){
let y=R+.086
pipe9(m,[f*.072,y,z+.082],[f*.092,y,z+.082],.046,graphite)
pipe9(m,[f*.082,y-.021,z+.086],[f*.082,y+.052,z+.06],.023,kind===0?coat:brushed)}
curve10(m,[[f*.091,R+.08,F+.063],[f*.114,.628,F+.134],[f*.19,seat+.204,-.423],[f*.327,seat+(kind===0?.2:.4),-.38]],.006,rubber24)
let pipe=[[f*.14,.51,-.189],[f*.161,.366,-.241],[f*.151,.241,-.131],[f*.178,.234,.283],[f*.181,.332,.588]]
curve10(m,pipe,.024,brushed)
for(let j=0;j<8;j++){
let z=.622+j*.022
pipe9(m,[f*.189,.353+.007*j,z],[f*.189,.36+.007*j,z+.013],.066,graphite)}
for(let j=0;j<12;j++){
let t=j*pi/6
pipe9(m,[f*.207,.45+.113*cos(t),.069+.113*sin(t)],[f*.224,.45+.113*cos(t),.069+.113*sin(t)],.006,brushed)}
for(let j=0;j<4;j++){
let z=.378+j*.051
curve10(m,[[f*.128,seat+.047,z],[f*.086,seat+.068,z],[0,seat+.077,z]],.003,graphite)}
if(kind===1){
for(let y of [.577,.889])for(let z of [.379,.817])part(m,f*.441,y,z,.037,.082,.114,0x2b2e32)
for(let z of [.414,.781])part(m,f*.449,.721,z,.016,.33,.034,0x0d1013)}
if(kind===2||kind===3){
for(let j=0;j<2;j++){
let h=.504+j*.09
pipe9(m,[f*.081,h,-.069],[f*.17,h+.11,-.19],.09,graphite,.079)
for(let n=0;n<6;n++)pipe9(m,[f*(.112+n*.012),h+.038+.013*n,-.108-.015*n],[f*(.115+n*.012),h+.041+.013*n,-.111-.015*n],.092,brushed)}}
if(kind===4)curve10(m,[[f*.24,seat+.372,-.431],[f*.336,seat+.4,-.479],[f*.41,seat+.393,-.445],[f*.415,seat+.412,-.379]],.021,coat)}
for(let j=0;j<26;j++)for(let f of [-1,1]){
let t=j/26
pipe9(m,[.121+.029*t,R+f*.109+t*(.448+f*.049-R-f*.109),B+(.068-B)*t],[.134+.029*t,R+f*.109+t*(.448+f*.049-R-f*.109),B+(.068-B)*t],.007,brushed)}
let gauge=obj9(m,orb,graphite,0,seat+.269,-.447);gauge.scale.set(.226,.155,.086);gauge.rotation.x=.46
}
function coach24(m,truck,col,b){
let smoked=glass.clone();smoked.color.set(0x19313d);smoked.transparent=true;smoked.opacity=.56;smoked.depthWrite=false;smoked.side=T.DoubleSide;smoked.envMapIntensity=.72
function pane(x,y,z,W,H,D){
let glassPanel=obj9(m,new T.BoxGeometry(W,H,D),smoked,x,y,z)
return glassPanel}
let count=truck?1:7
b(0,1.359,truck?-3:0,2.28,.138,truck?1.95:7.92,0x252a30)
b(0,2.51,truck?-3:0,2.34,.201,truck?2.03:7.95,col)
b(0,1.481,-3.737,2.163,.189,.448,0x23262a)
pane(0,1.94,-4.019,2.138,1.013,.012).rotation.x=.052
for(let f of [-1,1]){
for(let j=0;j<count;j++){
let z=truck?-3.065:-3.32+j*1.09
pane(f*1.174,1.915,z,.014,1.037,truck?1.69:1.093)
b(f*1.164,1.92,z+(truck?.811:.532),.106,1.071,.074,0x1a2023)
for(let q of truck?[.567]:[.427,.861]){
let back=obj9(m,orb,graphite,f*q,1.567,z+.106);back.scale.set(.429,.658,.181)
let head=obj9(m,orb,trim,f*q,1.917,z+.117);head.scale.set(.298,.181,.169)
if(!truck)pipe9(m,[f*q-.13,1.924,z+.107],[f*q+.13,1.924,z+.107],.022,brushed)}
if(!truck&&j%2===1)pipe9(m,[f*.289,1.32,z],[f*.289,2.51,z],.021,bronze)}
b(f*1.117,1.91,-3.928,.142,1.072,.188,col)
b(f*1.157,1.91,truck?-2.109:3.876,.112,1.065,truck?.48:.209,col)}
b(0,1.949,truck?-1.996:3.935,2.268,1.118,.11,truck?0x1c2028:col)
let wheel=ring9(m,-.57,1.644,-3.539,.208,.024,trim);wheel.rotation.set(-.78,0,0)
pipe9(m,[-.57,1.26,-3.77],[-.57,1.644,-3.539],.052,graphite)
if(truck)for(let f of [-1,1])b(f*1.13,1.972,-2.215,.154,1.056,.52,col)
}
function farm24(m,b){
b(0,1.086,0,1.58,.927,3.51,0x387838)
b(0,1.471,-1.14,1.49,.409,1.42,0x387838)
b(0,2.068,.51,1.665,1.602,1.756,0x16243a)
b(0,2.922,.51,2.023,.179,2.12,0xe8e3d0)
b(0,1.119,-1.87,1.287,.764,.077,0x191e1e)
for(let i=0;i<10;i++)b(0,.803+i*.068,-1.929,1.218,.023,.016,0x838788)
pipe9(m,[.603,1.55,-.712],[.603,2.821,-.712],.072,graphite)
for(let k of [-1,1]){
for(let j of [-1,1]){
let r=j>0?.84:.605
pipe9(m,[k*.76,r,j*1.1],[k*1.323,r,j*1.1],r,rubber)
pipe9(m,[k*1.32,r,j*1.1],[k*1.34,r,j*1.1],r*.6,bronze)
pipe9(m,[k*1.338,r,j*1.1],[k*1.408,r,j*1.1],r*.221,graphite)
for(let t=0;t<26;t++){
let a=t*TAU/26
let tread=b(k*1.062,r+r*cos(a),j*1.1+r*sin(a),.555,.069,.106,0x181a1c)
tread.rotation.x=a;tread.rotateY(.28*k)}
b(k*.842,2.042,.51+j*.84,.068,1.693,.065,0x14191b)}
b(k*1.024,1.706,1.09,.661,.093,1.505,0x387838)
b(k*.703,2.824,-.544,.26,.103,.073,0xffffdf,true)}
panels24(m,0x387838);consolidate(m)}
