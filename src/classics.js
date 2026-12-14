const lenses26=[]
// Original parametric meshes. The fore/aft axis is Z, units are metres.
function classic25(i){
let k=({0:0,1:1,5:2,6:3,10:0,11:1})[i],yugo=k===0,sto=k===1,fiat=k===2,vw=k===3
let [name,len,w,wb,r,belt,top,paintHex]=[
['Yugo 55',3.49,1.55,2.15,.279,.853,1.388,0xb01917],
['Zastava 101',3.84,1.59,2.448,.285,.894,1.387,0xd46716],
['Fiat 125',4.223,1.61,2.505,.306,.918,1.435,0x32534c],
['VW Beetle',4.07,1.55,2.4,.319,.915,1.51,0x78b5c8]][k]
if(i===10){name='Yugo 45';paintHex=0xe0ddd1}
if(i===11){name='Zastava 101 Mediteran';paintHex=0x1f5286}
let three=yugo||vw||i===11
let m=new T.Group(),rotors=[],nose=len/2-.096,tail=nose,A=-(wb/2)+(fiat?-.106:sto?-.077:-.016),B=A+wb,W=w/2
let coat=paint.clone();coat.color.set(paintHex);coat.metalness=vw?.29:.34;coat.roughness=.258
let silver=new T.MeshStandardMaterial({color:0xc7cbcb,metalness:.87,roughness:.18,envMap:env.texture})
let steel=new T.MeshStandardMaterial({color:0x989c9b,metalness:.69,roughness:.36,envMap:env.texture})
let vinyl=new T.MeshStandardMaterial({color:0x14171a,roughness:.72})
let seatMat=new T.MeshStandardMaterial({color:vw?0x865e40:fiat?0x674131:0x34383b,roughness:.84})
let windowMat=glass.clone();Object.assign(windowMat,{transparent:true,opacity:.555,depthWrite:false,side:T.DoubleSide,envMapIntensity:.88});windowMat.color.set(0x203541)
let redL=new T.MeshStandardMaterial({color:0xa20c09,emissive:0x620400,metalness:.26,roughness:.19,envMap:env.texture})
let amber=new T.MeshStandardMaterial({color:0xf77506,emissive:0x7c2700,roughness:.21,envMap:env.texture})
let white=new T.MeshStandardMaterial({color:0xd8dad3,metalness:.42,roughness:.17,envMap:env.texture})
const box=(x,y,z,a,b,c,mat,g=m)=>{let o=obj9(g,cube,mat,x,y,z);o.scale.set(a,b,c);return o}
const oval=(x,y,z,a,b,c,mat,g=m)=>{let o=obj9(g,orb,mat,x,y,z);o.scale.set(a,b,c);return o}
const tube=(points,r,ma,g=m)=>curve10(g,points,r,ma)
const beam=(a,b,r,ma,g=m)=>pipe9(g,a,b,r,ma)
function patch(n,h,fn,mat,flip=false){
let pts=[],ix=[]
for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
let v=fn(i/n,j/h);pts.push(...v)
let a=j*(n+1)+i,b=a+1,c=a+n+1
if(j<h&&i<n)ix.push(a,b,c,b,c+1,c)}
if(flip)ix.reverse()
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(ix);geo.computeVertexNormals();obj9(m,geo,mat,0,0,0)}
function badge(label,x,y,z,ww,hh,front=false,bg='#16191b',fg='#f5f4e8'){
let t=graphic(512,112,g=>{g.fillStyle=bg;g.fillRect(0,0,512,112);g.strokeStyle='#aaaaa4';g.lineWidth=5;g.strokeRect(2,2,508,108);g.font='bold 85px Arial';g.textAlign='center';g.fillStyle=fg;g.fillText(label,256,86,476)},false)
let o=obj9(m,quad,t,x,y,z);o.scale.set(ww,hh,1);if(front)o.rotation.y=pi;return o}
// Reflector, filament, fluted cover and retaining frame.
function head26(x,y,z,wx,hy,round){
let bezel=round?.009:.007
function shape(t,u,depth){
let a=t*TAU,ex=round?1:.24
let xx=Math.sign(cos(a))*abs(cos(a))**ex,yy=Math.sign(sin(a))*abs(sin(a))**ex
return [x+xx*wx*u,y+yy*hy*u,z+depth]}
function band(r1,r2,z1,z2,mat){
patch(64,3,(u,v)=>shape(u,r1+(r2-r1)*v,z1+(z2-z1)*v),mat)}
band(1.16,1.14,.068,.009,vinyl)
band(1.14,1.09,.009,-.003,silver)
band(1.09,1.012,-.003,-.004,steel)
band(1.012,.965,-.004,.001,silver)
band(.966,.931,.001,.003,trim)
patch(64,18,(t,u)=>shape(t,.932*u,.043*(1-u*u)+.006),silver)
oval(x,y,z+.014,.034,.023,.027,white)
let face=new T.MeshPhysicalMaterial({color:0xb9c5c5,transparent:true,opacity:.41,metalness:.13,roughness:.19,clearcoat:1,envMap:env.texture,side:T.DoubleSide,depthWrite:false})
lenses26.push(face)
patch(96,18,(t,u)=>{
let v=shape(t,.953*u,-.001-.01*(1-u*u))
v[2]+=.00057*cos(660*v[0])*(.7+.3*cos(120*v[1]));return v},face)
for(let i=-9;i<=9;i++){
let s=i/10,h=hy*(round?Math.sqrt(1-s*s):.96)
beam([x+s*wx*.956,y-h*.91,z+.004],[x+s*wx*.956,y+h*.91,z+.004],.00116,steel)}
for(let i of [-1,1])for(let j of [-1,1]){
let d=round?.756:.935
oval(x+i*wx*d,y+j*hy*d,z-.004,.007,.007,.004,graphite)}
}
function thread26(f,z1,z2,y0,y1,radius,material){
tube(along(28,t=>{let z=z1+(z2-z1)*t,y=y0+(y1-y0)*t;return [f*(sideAt(z,y)+.002),y,z]}),radius,material)}
function rubberMark26(hub,f,rr,r){
let map=texture(512,512,g=>{
g.translate(256,256)
g.fillStyle='#656466';g.textAlign='center';g.font='bold 15px sans-serif'
for(let [t,off] of [[vw?'RADIAL   165 R 15':'RADIAL  155 / 70 R 13',0],['TOURING   •   TUBELESS',pi]]){
g.save();g.rotate(off-t.length*.028)
for(let ch of t){g.fillText(ch,0,-197);g.rotate(.056)}g.restore()}
g.strokeStyle='#444447';g.lineWidth=1.7
for(let rad of [184,189,218,222]){g.beginPath();g.arc(0,0,rad,0,TAU);g.stroke()}})
let o=obj9(hub,quad,new T.MeshStandardMaterial({map,transparent:true,opacity:.6,depthWrite:false,roughness:.92}),f*(rr+.001),0,0)
o.rotation.y=f*pi/2;o.scale.set(2*r,2*r,1)}

coat.userData.surface26='body26';silver.userData.surface26='chrome26';steel.userData.surface26='steel26'
for(let lens of [white,amber,redL])lens.userData.surface26='lens26'
function along(n,f){return Array.from({length:n+1},(_,j)=>f(j/n))}
let arch=r+.034
function cut(z){let d=min(abs(z-A),abs(z-B));return d<arch?r+.019+Math.sqrt(arch*arch-d*d):.22}
function width(z){return W-(vw?.124:.01)-(vw?.318:.047)*Math.pow(abs(z/nose),vw?3.9:9)}
function shoulder(z){return belt+(vw?-.46*abs(z/nose)**3.48:z<0?-(yugo?.075:sto?.082:.053)*(-z/nose)**2.7:-(fiat?.071:.012)*(z/nose)**2)}
function sideAt(z,y){
let edge=vw?0:.007*Math.exp(-(((y-belt+.114)/.026)**2))
return width(z)-.038*((y-.558)/.38)**2+edge+.009*cos(1.89*z)-.006*sin(5.8*y+z*.15)}
function upper(z,u){return [u*(sideAt(z,shoulder(z))-.044),shoulder(z)+(1-u*u)*(vw?.094:.038)+.006*(1-u*u)*cos(u*5.2),z]}
let cabinFront=[-.965,-1.026,-.953,-.733][k],cabinEnd=[1.589,1.767,1.202,1.49][k]
for(let [l,h] of [[-nose,cabinFront],[cabinEnd,nose]])patch(48,24,(u,t)=>upper(l+(h-l)*u,2*t-1),coat)
let insideW=vw?.56:W-.084
box(0,.407,0,insideW*2,.132,wb-.37,vinyl)
box(0,.706,cabinFront+.145,insideW*2,.37,.199,vinyl)
box(0,.718,.98,insideW*2,.339,.163,vinyl)
box(0,belt-.052,(.945+cabinEnd)/2,insideW*(vw?1.39:1.93),.061,cabinEnd-.945,vinyl)
for(let f of [-1,1]){
box(f*insideW,.616,.08,.068,.398,vw?1.489:1.953,vinyl)
box(f*(insideW-.055),.699,.119,.088,.072,.432,seatMat)
for(let z of [-.079,.68])oval(f*.331,.501,z,.487,.164,.578,seatMat)
for(let z of [A,B]){
let cavity=obj9(m,new T.CylinderGeometry(arch+.018,arch+.018,.166,48,1,false,0,pi),vinyl,f*(W-.242),r,z)
cavity.rotation.z=pi/2
beam([f*(W-.319),r,z],[f*(W-.167),r,z],r*.91,vinyl)}}

box(0,.254,0,W*1.39,.108,len-.36,vinyl)
for(let f of [-1,1]){
let div=[-nose,A-arch,A+arch,B-arch,B+arch,tail]
for(let j=0;j<5;j++){
let coord=u=>j%2?div[j]+arch*(1-cos(pi*u)):div[j]+u*(div[j+1]-div[j])
let low=z=>vw?.222:j%2?max(.22,r+.019+Math.sqrt(max(0,arch**2-(z-(j===1?A:B))**2))):.216
patch(j%2?48:20,12,(u,t)=>{
let z=coord(u),y=low(z)+(shoulder(z)-.052-low(z))*t
return [f*sideAt(z,y),y,z-Math.sign(z)*max(0,.421-y)*.44*(abs(z)/nose)**6]},coat,f>0)}
patch(132,9,(u,t)=>{
let z=-nose+2*nose*u,a=t*pi*.5,y=shoulder(z)-.052+.052*sin(a)
return [f*(sideAt(z,y)-.044*(1-cos(a))),y,z]},coat,f>0)
for(let z of [A,B]){
if(vw){
let back=z>0
let outer=back?1:-1
function fender(u,v){
let t=2*u-1,q=z+t*(t*outer>0?.692:.543),d=abs(q-z)
let low=.193+.145*Math.exp(-max(0,d-arch)*10)+Math.sqrt(max(0,arch*arch-d*d))
let high=.838-.222*t*t-.238*t**6
let wing=.771-.172*t**4
let angle=v*pi*.5
let x=wing-(wing-.347)*(1-cos(angle))+.047*sin(pi*v)
return [f*x,low+(high-low)*sin(angle),q]}
patch(156,32,fender,coat,f>0)
tube(along(120,t=>fender(t,.008)),.009,coat)
for(let end of [0,1])patch(24,6,(u,t)=>{let [x,y,q]=fender(end,u);return [x, y*(1-t)+fender(end,0)[1]*t,q]},coat,!!end!==(f>0))
}else{
let lip=along(56,t=>{let y=r+.018+arch*sin(t*pi),q=z-arch*cos(t*pi);return [f*(sideAt(q,y)+.006),y,q]})
patch(56,5,(t,u)=>{let h=arch+.037*u,y=r+.018+h*sin(t*pi),q=z-h*cos(t*pi);return [f*(sideAt(q,y)+.012*(1-u)**2+.001),y,q]},coat,f<0)
tube(lip,.01,coat);tube(lip.map(([x,y,z])=>[x-f*.009,y-.012,z]),.009,trim)}
let hub=new T.Group(),rr=vw?.088:.084
hub.position.set(f*(W-rr-.026),r,z);m.add(hub);rotors.push(hub)
let rim=r*(vw?.636:.629)
let profile=[[rim,-rr],[r*.88,-rr],[r*.957,-rr*.87],[r,-rr*.64],[r,rr*.64],[r*.956,rr*.89],[r*.84,rr],[rim,rr],[rim,-rr]]
obj9(hub,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),72),rubber,0,0,0).rotation.z=-pi/2
for(let q of [-.51,-.2,.2,.51])ring9(hub,q*rr,0,0,r-.001,.0023,vinyl)
for(let j=0;j<50;j++){let a=j*TAU/50
beam([-rr*.62,r*cos(a),r*sin(a)],[rr*.62,r*cos(a+.028),r*sin(a+.028)],.00165,trim,hub)}
beam([-rr*.75,0,0],[rr*.75,0,0],rim,graphite,hub)
beam([f*rr*.72,0,0],[f*rr*.981,0,0],rim*.921,steel,hub)
ring9(hub,f*rr,0,0,rim,.009,brushed)
ring9(hub,f*rr*.97,0,0,rim*.864,.005,trim)
for(let j=0;j<12;j++){let t=j*TAU/12
oval(f*rr,.755*rim*cos(t),.755*rim*sin(t),.013,.032,.049,trim,hub).rotation.x=t}
oval(f*rr,0,0,vw?.104:.056,rim*(vw?1.33:1.16),rim*(vw?1.33:1.16),yugo?graphite:silver,hub)
if(!vw)for(let j=0;j<4;j++)beam([f*(rr+.019),.051*cos(j*pi/2),.051*sin(j*pi/2)],[f*(rr+.032),.051*cos(j*pi/2),.051*sin(j*pi/2)],.01,alloy,hub)
ring9(hub,f*(rr+(vw?.053:.027)),0,0,.026,.004,brushed)
rubberMark26(hub,f,rr,r)
for(let d of [.707,.899])ring9(hub,f*rr,0,0,r*d,.0018,graphite)
beam([f*rr,.122,.065],[f*(rr+.022),.123,.066],.005,trim,hub)
consolidate(hub)}
if(vw){
box(f*.69,.208,.012,.187,.056,1.723,vinyl);box(f*.783,.207,.012,.012,.034,1.715,silver)}
else box(f*(W-.046),.248,(A+B)/2,.069,.067,wb-arch*2,yugo?vinyl:coat)
}
// Greenhouse and window openings
let front=cabinFront,end=cabinEnd
let a=[-.466,-.548,-.567,-.392][k],b=[1.141,1.009,.766,.677][k],ww=vw?.546:W-(fiat?.091:sto?.118:.135)
let cabin=vw?[[front,.569,.908,.048],[-.64,.562,1.076,.061],[-.48,.546,1.29,.064],[a,.532,1.35,.07],[-.18,.535,1.414,.071],[.193,.539,1.445,.065],[.51,.526,1.421,.066],[b,.5,1.374,.068],[.933,.469,1.287,.071],[1.197,.434,1.112,.071],[end,.39,.839,.071]]:[[front,W-.078,shoulder(front),.03],[a-.054,ww+.02,top-.085,.046],[a,ww,top-.05,.044],[a+.091,ww-.01,top-.041,.046],[(b+a)/2,ww-.012,top-.042,.042],[b-.103,ww-.01,top-.042,.045],[b,ww,top-.065,.046],[b+.052,ww+.014,top-.107,.043],[end,W-.089,shoulder(end),.034]]
function roof(z){
let i=clamp(cabin.findIndex(v=>v[0]>=z),1,cabin.length-1);if(z>=end)i=cabin.length-1
let l=cabin[i-1],h=cabin[i],t=clamp((z-l[0])/(h[0]-l[0]),0,1)
return l.map((v,j)=>{
if(j===0)return z
let a=cabin[max(0,i-2)],b=cabin[min(cabin.length-1,i+1)]
let d=(h[j]-v)/(h[0]-l[0])
let slope=(q,z)=>q*z<=0?0:2*q*z/(q+z)
let s0=i===1?d:slope((v-a[j])/(l[0]-a[0]),d),s1=i===cabin.length-1?d:slope(d,(b[j]-h[j])/(b[0]-h[0]))
return v+(h[j]-v)*t*t*(3-2*t)+(h[0]-l[0])*t*(1-t)*((1-t)*s0-t*s1)})}
function skinPoint(z,x){let [,w,y,c]=roof(z);return [w*x,y+c*(1-x*x),z]}
for(let [u,v,mat] of [[front,a,windowMat],[a,b,coat],[b,end,windowMat]]){
patch(39,24,(t,h)=>skinPoint(u+(v-u)*t,2*h-1),mat)
for(let z of [u,v])tube(along(18,t=>skinPoint(z,t*2-1)),.014,trim)}
let post=vw?.314:yugo?.372:three?.34:fiat?.014:.076
function sideGlass(f,z,t){
let [,w,y]=roof(z),x=sideAt(z,shoulder(z))-.027
return [f*(x+(w-x)*t+.013*sin(t*pi)),shoulder(z)+(y-shoulder(z))*t,z]}
for(let f of [-1,1]){
let rear=vw?.879:fiat?.962:yugo?1.214:1.343
for(let [x1,x2,mat] of [[front,post-.034,windowMat],[post-.034,post+.034,trim],[post+.034,rear,windowMat],[rear,end,coat]]){
patch(33,8,(u,t)=>sideGlass(f,x1+(x2-x1)*u,t),mat,f>0)}
for(let z of [post-.035,post+.035,rear]){
tube(along(8,t=>sideGlass(f,z,t)),.016,yugo?trim:coat)}
patch(45,3,(u,t)=>{let z=front+u*(end-front),v=sideGlass(f,z,0);return [v[0]-f*.099*t,v[1]-.027*t,z]},coat,f<0)
tube(along(42,t=>sideGlass(f,front+(end-front)*t,0)),.016,yugo?trim:silver)
tube(along(55,t=>skinPoint(front+(end-front)*t,f)),vw?.024:.032,coat)
tube(along(20,t=>skinPoint(a+(b-a)*t,f*1.026)),.009,yugo?trim:silver)
if(sto||yugo){
for(let j=0;j<(sto?5:3);j++){
let z=rear+.041+j*.024
tube(along(9,t=>sideGlass(f,z+.026*t,.16+t*.43)),.007,vinyl)}}
if(fiat||sto&&!three)tube(along(12,t=>sideGlass(f,rear-.166+.053*t,t)),.012,silver)
if(!yugo)tube(along(9,t=>sideGlass(f,front+.246,t)),.011,silver)
for(let z of three?[front+.133,post]:[front+.107,post,B-.088]){
let off=z>B-.19?-.39:0
if(off) {
thread26(f,z,z-.01,shoulder(z)-.022,r+arch+.05,.0032,trim)
tube(along(24,t=>{let y=r+arch+.05-.382*t,q=z-.01-.382*Math.sqrt(t);return [f*(sideAt(q,y)+.002),y,q]}),.0031,trim)
}else thread26(f,z,z,shoulder(z)-.018,.292,.0034,trim)}
thread26(f,front+.129,three?post:B-.469,.293,.293,.003,trim)
for(let h of [post-.033,post+.033,rear])tube(along(14,t=>sideGlass(f,h,t)),.0095,trim)
tube(along(80,t=>{let q=front+(end-front)*t;return sideGlass(f,q,.975)}),.009,trim)
for(let d of [-1,1])tube(along(23,t=>skinPoint(d<0?front+(a-front)*t:b+(end-b)*t,f*.948)),.012,trim)
for(let z of three?[post-.161]:[post-.153,B-.276]){
let y=belt-.095,x=sideAt(z,y)
oval(f*(x+.001),y,z,.019,.061,.179,vinyl)
beam([f*(x+.016),y+.009,z-.076],[f*(x+.016),y+.009,z+.067],.011,yugo?graphite:silver)
for(let d of [-1,1])oval(f*(x+.01),y+.009,z+d*.07,.026,.023,.026,steel)
beam([f*x,y-.029,z+.066],[f*(x+.013),y-.029,z+.066],.009,silver)}
let fuelZ=B+.335,fy=vw?.725:belt-.094
if(f===1&&!vw)tube(along(48,t=>{let y=fy+.048*cos(t*TAU),z=fuelZ+.048*sin(t*TAU);return [f*(sideAt(z,y)+.002),y,z]}),.003,trim)
let stripY=yugo?.636:vw?.808:.734
tube(along(36,t=>{let z=(vw?-.87:-nose+.095)+t*(vw?1.8:2*nose-.19);return [f*(sideAt(z,stripY)+.006),stripY,z]}),yugo?.016:.006,yugo?vinyl:silver)
let mz=front+.24
beam([f*(W-.099),belt+.034,mz],[f*(W+.06),belt+.102,mz+.012],.017,yugo?trim:silver)
oval(f*(W+.075),belt+.129,mz+.028,.165,.112,.078,yugo?trim:silver)
oval(f*(W+.075),belt+.129,mz+.059,.142,.084,.026,graphite)
for(let z of [.124,.89]){
let back=box(f*.331,.778,z,.462,.559,.145,seatMat);back.rotation.x=.186
for(let d of [-1,1]){
oval(f*.331+d*.192,.806,z-.028,.117,.468,.166,seatMat).rotation.x=.186
tube([[f*.331+d*.141,.627,z-.097],[f*.331+d*.141,.842,z-.068],[f*.331+d*.141,1.015,z-.028]],.003,trim)}
for(let n=0;n<6;n++)box(f*.331,.708+.048*n,z-.087+.009*n,.258,.004,.005,trim)
box(f*.331,1.124,z+.064,.256,.142,.115,seatMat)
for(let d of [-1,1])beam([f*.331+.07*d,.991,z+.043],[f*.331+.07*d,1.085,z+.06],.009,steel)}
if(f<0){
box(0,belt+.012,front+.193,1.249,.128,.315,vinyl)
box(-.332,belt+.091,front+.205,.401,.124,.246,graphite)
box(0,top-.145,a+.012,.231,.067,.028,vinyl)
beam([0,top-.053,a],[0,top-.151,a+.014],.009,steel)
for(let j of [-1,1])beam([-.334,.952,front+.399],[-.334+j*.157,.965,front+.39],.015,graphite)}
beam([f*.32,belt+.062,front+.039],[f*.32+.364,belt+.092,front+.071],.009,trim)
}
ring9(m,-.334,.952,front+.399,.168,.014,vinyl).rotation.set(-.406,0,0)
beam([-.334,.822,front+.204],[-.334,.949,front+.401],.042,trim)
// Front and rear panels
for(let side of [-1,1]){
let z=nose*side,ww=width(z)
patch(36,12,(t,u)=>{
let x=t*2-1,y=.225+(shoulder(z)-.225)*u
return [x*(sideAt(z,y)-.044*u**8),y+(1-x*x)*(vw?.073:.031)*u**7,z-side*max(0,.421-y)*.44]},coat,side<0)
let bumper=vw?silver:yugo?vinyl:silver
let bumperLine=along(52,t=>{
let x=2*t-1
return [x*(W-.028),.439,side*(nose+.069-(vw?.268:.067)*x**4)]})
if(vw)tube(bumperLine,.037,bumper)
else{
let h=yugo?.069:.046
patch(66,28,(u,t)=>{
let q=2*u-1,a=t*TAU,p=v=>Math.sign(v)*abs(v)**.42
return [q*(W-.014),.443+p(sin(a))*h,side*(nose+.051-.064*q**8+.055*p(cos(a)))]},bumper,side<0)
for(let j of [-1,1])box(j*(W-.046),.443,side*(nose-.041),.093,h*2,.147,bumper)}
tube(bumperLine.map(([x,y,z])=>[x,y,z+side*(yugo?.043:.038)]),.014,yugo?graphite:vinyl)
for(let f of [-1,1]){
if(!vw)box(f*(W-.041),.437,side*(nose-.119),.074,yugo?.132:.092,.264,yugo?trim:silver)
if(!yugo)box(f*.456,.448,side*(nose+(vw?.051:.114)),.046,.183,.074,trim)
beam([f*.395,.433,side*(nose-.313)],[f*.395,.433,side*(nose+.052)],.028,graphite)}
}
if(!vw){
box(0,.313,-nose+.015,.821,.094,.037,trim)
for(let j=0;j<3;j++)box(0,.287+j*.024,-nose-.008,.788,.006,.016,graphite)
let gz=-nose-.052
box(0,.658,-nose-.017,1.419,fiat?.248:.224,.04,vinyl)
for(let n=0;n<(yugo?6:9);n++)box(0,.567+n*(yugo?.035:.023),gz,fiat?.639:yugo?.805:.872,yugo?.014:.007,.021,yugo?graphite:sto?steel:silver)
if(!yugo){
for(let j=-6;j<=6;j++)box(j*(sto?.062:.048),.659,gz+.007,.008,.198,.016,steel)
for(let d of [-1,1]){
box(0,.658+d*.119,gz,1.423,.016,.026,silver)
box(d*.707,.658,gz,.016,.247,.025,silver)
box(d*(fiat?.319:.437),.658,gz,.012,.217,.022,silver)}}
for(let f of [-1,1]){
tube(along(44,t=>{let z=-nose+.033+(nose+front-.053)*t;let [x,y]=upper(z,f*(fiat?.888:.91));return [x,y+.003,z]}),.0036,trim)
if(sto){
head26(f*.565,.661,-nose-.084,.097,.097,true)
box(f*.55,.525,gz,.19,.045,.053,silver)
box(f*.55,.525,gz-.019,.175,.036,.032,amber)}
else for(let j=0;j<(fiat?2:1);j++){
let x=f*(fiat?.417+j*.183:.539),dx=fiat?.157:.242
head26(x,.659,-nose-.082,dx*.49,fiat?.079:.078,false)
if(fiat&&j===1){box(x,.523,gz,.185,.046,.053,silver);box(x,.523,gz-.02,.17,.036,.028,amber)}}
if(yugo)box(f*.691,.655,-nose-.055,.052,.172,.062,amber)
if(!yugo)oval(f*(sideAt(A-.38,.662)+.003),.662,A-.38,.028,.042,.065,amber)
let ty=fiat?.685:sto?.644:.652,tw=fiat?.178:sto?.289:.313,th=fiat?.245:sto?.135:.183,tx=fiat?.599:sto?.548:.552
box(f*tx,ty,tail+.013,tw+.022,th+.021,.04,trim)
box(f*tx,ty,tail+.033,tw+.012,th+.013,.03,yugo?vinyl:silver)
box(f*tx,ty,tail+.048,tw,th,.014,vinyl)
let parts=fiat?[[.0,.32,.94,.29,amber],[0,-.005,.94,.32,redL],[0,-.33,.94,.27,redL]]:
sto?[[.306,0,.35,.9,amber],[-.18,0,.59,.9,redL]]:
[[.342,0,.28,.92,amber],[-.005,0,.38,.92,redL],[-.352,.165,.28,.57,white],[-.352,-.317,.28,.29,redL]]
for(let [u,v,w,h,col] of parts){
let x=f*(tx+u*tw),y=ty+v*th
box(x,y,tail+.064,w*tw,h*th,.024,col)
for(let j=1;j<9;j++)box(x,y+h*th*(j/9-.5),tail+.077,w*tw*.976,.002,.004,col)
for(let d of [-1,1])oval(x+d*w*tw*.387,y,tail+.08,.006,.006,.004,steel)}
if(sto||fiat){box(f*.295,.554,tail+.025,.124,.052,.041,silver);box(f*.295,.554,tail+.047,.111,.041,.02,white)}
tube([[f*.673,.532,tail+.011],[f*.679,belt-.064,tail+.008],[f*.679,belt,tail-.017]],.005,vinyl)}
badge(fiat?'FIAT':sto?'Z':'YUGO',0,.668,-nose-.079,yugo?.166:.103,yugo?.049:.078,true,fiat?'#831d19':'#122c4b')
badge(yugo?'YUGO':sto?'ZASTAVA':'FIAT',-.415,fiat?.828:sto?.786:.784,tail+.037,.237,.048)
badge(yugo?i===10?'45':'55':sto?'101':'125',.431,fiat?.828:sto?.786:.784,tail+.037,.121,.052)
if(!fiat)for(let j=0;j<7;j++){let z=b+.07+(end-b-.162)*j/7;tube(along(14,t=>{let [x,y,q]=skinPoint(z,(t*2-1)*.886);return [x,y+.006,q+.004]}),.0021,graphite)}
}else{
for(let f of [-1,1]){
let x=f*.605
patch(64,26,(u,v)=>{
let a=TAU*u,q=.111+.038*sin(v*pi*.74)
return [x+q*cos(a)-f*.034*v,.651-.071*v+q*sin(a)*(1+.39*v),-1.75+.417*v]},coat,false)
oval(x,.581,-1.445,.287,.362,.411,coat)
head26(x,.651,-1.763,.098,.102,true)
oval(x,.815,-1.307,.087,.068,.192,silver)
oval(x,.824,-1.351,.076,.055,.112,amber)
oval(x,.536,1.628,.187,.244,.249,coat)
oval(x,.568,1.718,.154,.171,.081,redL);oval(x,.637,1.719,.15,.075,.074,amber)
tube(along(32,t=>{let z=-1.927+t*1.19;return upper(z,f*(.62+.268*t))}),.009,silver)
tube(along(32,t=>{let z=1.31+t*.59;return upper(z,f*.746)}),.007,trim)}
for(let d of [-1,1])tube(along(34,t=>{let z=-1.895+1.108*t;let [x,y]=upper(z,d*(.32+.37*t));return [x,y+.005,z]}),.006,coat)
tube(along(35,t=>upper(-1.925+t*1.176,0)),.008,silver)
for(let j=0;j<8;j++){
let z=1.534+.024*j
for(let f of [-1,1])tube(along(9,t=>upper(z,f*(.066+.455*t))),.007,graphite)}
oval(0,.686,1.801,.213,.076,.109,silver)
for(let sign of [-1,1])for(let f of [-1,1]){
oval(f*.519,.359,sign*1.749,.333,.263,.304,coat)
tube([[f*.689,.432,sign*1.741],[f*.728,.443,sign*1.664],[f*.744,.446,sign*1.562]],.032,silver)}
for(let x of [-.182,.182])beam([x,.246,1.58],[x,.246,2.024],.026,silver)
}
let plateZ=vw?1.922:tail+.049,plateY=vw?.612:.631
let rearPlate=badge('BL • '+(317+i*23)+' • AG',0,plateY,plateZ,.409,.106,false,'#e6e6df','#16171a')
rearPlate.name='plate25';if(vw)rearPlate.rotation.x=-.63
badge('BL • '+(317+i*23)+' • AG',0,.392,-nose-.139,.409,.104,true,'#e6e6df','#16171a')
if(!vw){
beam([-.461,.213,tail-.323],[-.461,.21,tail+.034],.026,steel)
beam([-.461,.21,tail+.034],[-.461,.21,tail+.036],.02,trim)
for(let side of [-1,1])box(0,.269,side*(nose-.088),1.31,.107,.102,coat)
for(let d of [-1,1])for(let j=0;j<7;j++)box(d*(.206+j*.032),shoulder(front)-.002,front-.058,.014,.006,.073,graphite).rotation.x=-.128}
for(let side of [-1,1])for(let sign of [-1,1]){
if(!vw){
let z=nose*side
tube([[sign*.639,.447,z+side*.025],[sign*.698,.453,z],[sign*.752,.452,z-side*.076]],.031,yugo?trim:silver)
box(sign*.633,.302,z-side*.108,.113,.124,.074,coat)}
}
panels24(m,paintHex);consolidate(m)
let driver=new T.Group();driver.name='driver25'
let jacket=new T.MeshStandardMaterial({color:0x293341}),face=new T.MeshStandardMaterial({color:0xa66f50})
oval(-.334,.867,-.049,.386,.431,.223,jacket,driver)
oval(-.334,1.151,-.082,.181,.234,.203,face,driver)
oval(-.334,1.207,-.064,.192,.157,.206,trim,driver)
for(let f of [-1,1]){
beam([-.334+f*.16,.958,-.084],[-.334+f*.191,.83,-.23],.058,jacket,driver)
beam([-.334+f*.191,.83,-.23],[-.334+f*.152,.942,front+.412],.046,jacket,driver)
oval(-.334+f*.152,.944,front+.412,.089,.112,.094,face,driver)}
consolidate(driver);m.add(driver)
let sh=shadow.clone();sh.scale.set(w*.443,len*.224,1);sh.position.y=.042;m.add(sh)
let reflection=new T.Mesh(quad,shine.clone());reflection.visible=false;m.add(reflection)
S.add(m);return {m,name,len,w,rotors,reflection,classic:true,radius:r,plateY,plateZ,kind:k}}
