const snowMat=new T.MeshLambertMaterial({color:0xf3f8ff,map:soil,side:T.DoubleSide})
const redRock=new T.MeshLambertMaterial({color:0xb14e32,map:soil})
const terrainTags=['JUNCTION','DEER','SAND','LANDSLIDE','HIGH WATER','SOS','SNOW','FOG','PORT','BRIDGE','DETOUR','AIRPORT','RAIL','ICE','DEER','CANYON'].map(l=>signMat(l,'#ffd780'))
function landmarks(add,q,side){
let z=stage20(q),u=mod(q,1200),ev=incident(q),safe=u<432||u>768
let B=(d,y,w,h,l,c,m=lit,g=cube)=>add(q,d*side,y,w,h,l,c,m,g)
if(safe&&u===228) {B(11,3,5,1.35,1,0xffffff,terrainTags[z],quad);B(11,1,.14,4,.14,steel)}
if(u===324&&side==1){
if(ev==='WORKS'||ev==='CLOSED'){for(let j=-2;j<=2;j++){add(q+j*3,5.9-j*.93,.49,.82,1.1,.82,0xff670e,lit,cone);add(q+j*3,5.9-j*.93,.5,.48,.18,.48,0xffffff,neon)}
B(6,1,5,.66,.32,0xff6816);for(let j=-2;j<=2;j++)B(6+j,1,.44,.71,.37,0xffffff,neon)}
if(ev==='ROCKS')for(let k=0;k<5;k++)add(q+2*k,-3.85-.75*k,.48,2.8,1.6+rand()*2,3,0x66544b,cliff,rock)
if(ev==='TRAIN'){for(let o of [-1,1])add(q+o*.82,0,.08,72,.12,.16,steel)
for(let d of [-10,10]){B(d,2,.18,4,.18,steel);B(d,3,.42,.42,.4,0xff0033,neon)}}
if(ev==='FLOOD')for(let k=0;k<5;k++)add(q+6*k,0,.11,18,.05,6.6,0x587276,lit)
}
if(!safe)return
if(z===6||z===7){
for(let j=0;j<3;j++)pine35(q+j*3,side*(19+rand()*22),9+rand()*12,z===6?2:j%2)}
if(z===8){for(let k=0;k<3;k++){let col=[0xb34928,0x126875,0xcb9a36][mod(k+q/12,3)]
B(13.5,1.3+2.65*k,3,2.58,10,col);B(13.5,2.52+2.65*k,3.1,.11,10.1,steel)}
if(u%120===0){B(19,15,1.6,32,2,0xffb227);B(18,30,34,1.27,1.6,0xffa52b);B(12,25,.14,9,.14,black);B(12,21,.9,.9,.91,steel)}}
if(z===9||z===5||z===14){
if(z===9&&u%120===0){B(11,13,2,35,3,0x9c3e29);B(11,28.8,14,.84,2,0xb74937)}
if(side===-1&&z===14){B(16,5,.55,11,.55,0x835633);for(let k=-2;k<3;k++)B(16+k,10-abs(k)*.28,2.8,.9,4.1,0x3b873d,lit,leaf)}}
if(z===10||z===15&&side===-1){
let h=29+rand()*52
B(34,h*.31,31,h,29,0xffffff,z===10?redRock:cliff,rock)
for(let j=1;j<5;j++)B(29,j*h*.122,28,1.7,18,z===10?0x9c4532:0x6a6953,lit,rock)}
if(z===11&&side===1){
B(47,-.19,45,.24,16,0x3b434b);B(44,-.02,.47,.095,7,0xffffff,neon)
if(u%240===0){B(27,13,5,31,6,0x959699);B(27,27,11,5,11,0x273747);B(27,30,12,.57,12,0xffe697,neon)}}
if(z===12&&u%240===0){B(38,7,12,17,17,0xf7e8bc);B(38,16,14,6,18,0x9f4534,lit,roofGeo);B(44,19,5,18,5,0xe3d0a6);B(44,31,7,9,7,0x4b525a,lit,cone)}
if(z===13){B(13,.5,3.55,2,6,0x64615b,lit,leaf);B(14,4,.65,9,.73,0x363936)}
if((z===0||z===8)&&u%36===0){
let d=12.2;B(d,1.64,.34,.41,.34,0xbe836b,lit,leaf);B(d,1.16,.47,.66,.31,side===1?0x894237:0x314451)
for(let x of [-1,1])B(d+.128*x,.525,.16,.79,.22,0x181b2b)}
if(u===1080||u===180){B(9,6.22,1.4,.17,7.88,0x151a25);for(let x of [-1,1])B(9+x*.49,6.09,.087,.097,7.92,0xffce82,neon)}
}
function movable20(){
let result={}
for(let id of ['train','bridge','plane','deer','boat','breakdown','service','tractor']){let m=new T.Group();result[id]=m;S.add(m)
const b=(...args)=>part(m,...args)
if(id==='train'){for(let i=-2;i<=2;i++){b(i*11,2,0,10.9,3.8,3,0xb02124);b(i*11,2.8,0,10.94,1.2,3.12,0x172338);b(i*11,1.88,0,10.94,.29,3.2,0xffea77)}}
if(id==='plane'){b(0,0,0,3,3,28,0xeeeeef);b(0,0,2,31,.5,5,0xbac6cb);b(0,3,11,1,6,4,0xc73320);b(0,1,11,12,.37,3,0xaaaaad);for(let f of [-1,1])b(f*6,-1,2,2,2,5,0x364557)}
if(id==='deer'){b(0,1,0,1.54,.64,.6,0x865136);b(.68,1.55,0,.43,.75,.46,0x966444);b(.94,1.92,0,.64,.3,.41,0x8c603f);for(let f of [-1,1])for(let h of [-1,1])b(f*.51,.44,h*.22,.1,.9,.1,0x3c2e27)}
if(id==='bridge'){for(let f of [-1,1]){let deck=new T.Group();deck.position.x=f*9;m.add(deck);part(deck,-f*4.5,.3,0,9,.5,8,0x65717b);part(deck,-f*4.5,.76,4,9,.46,.29,0xffaf19)}}
if(id==='boat')vessel35(m,b)
if(id==='breakdown'||id==='service'){let p=copy20(id==='breakdown'?6:7);m.add(p);if(id==='service'){b(0,1.438,0,1.12,.2,.35,0x175cff,true);b(0,1.522,0,.52,.24,.36,0xff1633,true)}}
if(id==='tractor')farm24(m,b)
}
return result}
let moving=null
function animateWorld(){
if(!moving)moving=movable20()
for(let m of Object.values(moving))m.visible=false
let z=stage20(s),start=Math.floor(s/1200)*1200,q=start+327,ev=incident(s)
function show(id,x,d){let m=moving[id];m.visible=true;place(m,x,d);return m}
if(ev==='TRAIN'&&mod(clock,15)<6.5)show('train',q,mod(clock,15)*13-42)
if(ev==='BRIDGE'){let m=show('bridge',q,0);m.children.forEach((p,i)=>p.rotation.z=(i? -1:1)*clamp(min(mod(clock,15),6.5-mod(clock,15)),0,1)*1.07)}
if(ev==='DEER')show('deer',start+194,gap37(start+194,true)-16+sin(clock*.86)*.65)
if(ev==='BREAKDOWN')show('breakdown',q,5.8)
if(z===11)show('plane',s+150,130-mod(clock*22,260)).position.y+=41
if(zone(s)>=4){
 let slot=Math.floor((s-start+70)/240),qBoat=start+slot*240+116+sin(clock*.09)*16
 if(qBoat<start+1200){
 let ship=show('boat',qBoat,(zone(s)===4?28:37)+gap37(qBoat,2))
 ship.position.y+=-.56+sin(clock*1.25)*.094;ship.rotation.z=.034*sin(clock*.82)
 }}
if(z===0||z===13){let m=show('service',start+695,7.6);m.children[1].visible=sin(clock*13)>0;m.children[2].visible=!m.children[1].visible}
if(z===1||z===12)show('tractor',start+875,7.61)
for(let [name,q0,d] of [['tractor',875,7.61],['service',695,7.6]])if(moving[name].visible&&abs(s-start-q0)<3.8&&abs(lane-d)<2&&cool<=0&&!quick&&!paused&&!replaying&&n&&!done)crash(['TRAFFIC',d,0])
}

function panel35(lines,bg,accent){
 return graphic(512,128*lines.length,g=>{
 g.fillStyle=bg;g.fillRect(0,0,512,128*lines.length)
 g.textAlign='center'
 lines.forEach((l,i)=>{g.font='italic 900 92px Arial';g.fillStyle=i?i===1?'#dcffb0':'#ffd28b':accent;g.fillText(l,256,96+128*i,480)})
 })
}
const fuelLogo35=panel35(['R / DRIVE   24H'],'#064448','#e8ff67'),fuelSign35=panel35(['R / DRIVE','PREMIUM','24 HOURS','SERVIS  ↗'],'#09252e','#e8ff67'),fuelRead35=panel35(['00.00 L','95   /   D'],'#071619','#ffffff'),shop35=panel35(['MARKET    /    CAFÉ'],'#09252e','#fff8d4')
const forecourt35=new T.MeshLambertMaterial({color:0x999ba1,map:soil,side:T.DoubleSide})
const prices43=[30,27,34,36,28,32].map(n=>panel35(['R / DRIVE','PREMIUM',(n/10).toFixed(2)+' $/L','SERVIS  ↗'],'#09252e','#e8ff67'))
function station35(q,route=false){
 const pos=path(q,17,route),angle=heading(q,route),white=0xf1f1e8,green=0x036763,yellow=0xdafa43,dark=0x192733
 function B(x,y,z,w,h,l,c,m=lit,a=0,g=cube){
 box(pos.x+cos(angle)*x+sin(angle)*z,pos.y+y,pos.z-sin(angle)*x+cos(angle)*z,w,h,l,c,m,angle+a,g)}
 const face=(x,y,z,w,h,m,a=0)=>B(x,y,z,w,h,1,0xffffff,m,a,quad)
 B(4,-1.05,0,16,2,31.7,0x77797e)
 if(zone(q)===0){
  for(let i=-3;i<=3;i++){
   let h=21+11*(3+sin(q+i*7))
   B(32+6*cos(i*5),h*.5-3,i*17,20,h,16.6,0x96a8b7,towers[mod(i+4,towers.length)])
   B(15,1,i*9,1.2,2,9,0x314d31,lit,hedge)
  }
 }
 for(let side of [-1,1]){
  B(4,.08,15.6*side,16,.23,.28,0xc7c4bd)
  B(4,.33,15.6*side,15.9,.41,.15,0x535b61)
 }
 for(let x of [-4.4,-1.55,1.55,4.4])B(x,.009,0,.075,.018,18,0xffdb72)
 B(.4,5.34,0,11.8,.68,19,green);B(.4,5.1,0,11.89,.13,19.1,yellow,neon)
 B(.4,4.93,0,11.72,.23,18.97,white);face(.4,5.43,9.52,6.5,.58,fuelLogo35)
 for(let z of [-6,0,6]){
  B(0,2.37,z,.48,5,.54,white);B(0,.52,z,.49,1.1,.56,green)
  for(let x of [-3,3]){
   B(x,4.79,z,.4,.055,2.9,0xfff7dd,neon)
   B(x,.02,z,1.35,.34,3.3,0xb0b4b0);B(x,.74,z,1,1.17,.68,green)
   B(x,1.68,z,1.08,.86,.66,white);B(x,2.16,z,1.16,.16,.75,yellow,neon)
   face(x,1.7,z+.34,.87,.49,fuelRead35)
   for(let side of [-1,1]){
    B(x+side*.61,1.06,z,.063,1.43,.08,dark)
    B(x+side*.56,.37,z,.18,.09,.08,dark)
    B(x+side*.53,1.26,z+.29,.11,.36,.14,side<0?0x1a322c:0xe95524)
    B(x,.46,z+side*1.36,.13,.91,.13,yellow);B(x,.69,z+side*1.36,.139,.16,.139,dark)
   }
  }
 }
 B(8.7,1.44,0,4.5,5.4,18,dark);B(8.45,4.24,0,5.6,.3,18.6,white)
 for(let j=-5;j<=5;j++){
  B(6.42,1.85,j*1.54,.1,2.76,1.45,0x395766)
  B(6.34,2.99,j*1.54,.09,.085,1.34,0xffd699,neon)
  for(let k=0;k<3;k++)B(6.35,.8+k*.36,j*1.54,.08,.2,1.26,[0xb77746,0x819592,0xc1a572][(j+k+6)%3])
 }
 face(6.33,3.69,0,7,.69,shop35,-pi/2)
 B(-6,1.6,14,.36,5.6,.41,white);B(-6,5.4,14,3.35,4.3,.45,dark)
 face(-6,5.4,14.24,3.18,4.1,prices43[zone(q)])
}
let atFuel35=false
const fuelBtn35=document.createElement('button'),buy35=document.createElement('button')
fuelBtn35.style.cssText='position:fixed;top:23%;left:50%;transform:translateX(-50%);z-index:20;background:#09252eee;color:#e8ff67;border-bottom:3px solid #c8ef32;display:none'
document.body.append(fuelBtn35)
function fuelNear35(){return (quick===2?abs(fork37(s)-112)<17:!quick&&abs(mod(s,1200)-60)<17)&&lane>=5.5&&v<=25/3.6}
function fuelHud35(){
 const u=mod(s,1200),near=fuelNear35()
 fuelBtn35.style.display=!parking43&&!done&&!paused&&!photo&&!replaying&&!menuOpen&&!servicing&&n&&(quick===2?fork37(s)<129:u<77||u>1120)?'block':'none'
 fuelBtn35.textContent=near?'F  ·  UĐI NA PUMPU':'PUMPA ↗  '+Math.ceil(quick===2?max(0,112-fork37(s)):u>1120?1260-u:max(0,60-u))+' m   /   DESNO  ≤ 25 km/h'
}
function fuelRefresh35(){
 stage11.textContent='R / DRIVE    •    $'+profile.cash.toLocaleString('en-US')
 clock11.textContent=(hasClock()?left.toFixed(1)+' s   /   ':'')+'ŠTETA '+damage+'%'
 buy35.disabled=!hasClock()||profile.cash<1000
 buy35.textContent=!hasClock()?'BEZ ODBROJAVANJA':profile.cash<1000?'NEDOVOLJNO NOVCA':'T  ·  +25 s   /   $1,000'
 buy35.style.opacity=buy35.disabled?.5:1
 fix11.disabled=choice===4||(!damage&&!wear.some(x=>x>=1))||(hasClock()&&left<=15)
 fix11.textContent='F  ·  POPRAVKA  /  15 s'
 fix11.style.opacity=fix11.disabled?.45:1
 cost11.textContent=choice===4?'SURVIVAL · SERVIS ISKLJUČEN':!damage?'VOZILO ISPRAVNO':hasClock()&&left<=15?'DOPUNI VREME ZA SERVIS':'SERVIS DOSTUPAN'
 skip11.textContent='ENTER  ·  NASTAVI'
}
function enterFuel35(){
 if(!n||paused||done||menuOpen||servicing||photo||replaying||(!fuelNear35()&&lane<10))return
 v=0;steer=steering35=tailSlip35=slide=0;driveYaw=heading(s,quick)
 open11(false);atFuel35=true;fuelBtn35.style.display='none'
 service.children[1].textContent='R / DRIVE   •   24H'
 fix11.after(buy35);buy35.hidden=false;fuelRefresh35()
}
fuelBtn35.onclick=()=>park43()
buy35.onclick=()=>{
 if(!atFuel35||!servicing||!hasClock()||profile.cash<1000)return
 profile.cash-=1000;left+=25;save();fuelRefresh35()
}

const spruce35=[0,1,2].map(kind=>{
 let state=4587+kind,random=()=>((state=state*16807%2147483647)/2147483647)
 let mat=graphic(512,1024,g=>{
 g.lineCap='round'
 function line(x,y,X,Y,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 line(256,1015,256,44,'#533e31',10);line(253,1018,253,220,'#836549',3)
 for(let i=0;i<245;i++){
 let t=(245-i)/245,ang=i*2.4,shade=sin(ang)
 let y=26+t*(kind===1?606:835)+random()*43,dx=cos(ang)*(18+223*Math.pow(t,kind===1?.58:.84))*(.42+.58*random())
 let dy=(kind===1?-18:48)*t+shade*38*t+random()*32
 line(256,y,256+dx,y+dy,'#453e31',1+4*t)
 for(let k=0;k<26;k++){
 let f=k/26,x=256+dx*f,Y=y+f*dy+16*sin(pi*f),l=8+random()*(12+33*t)
 let dir=random()-.5,ex=x+l*dir*2,ey=Y+l*(kind===1?-.75:.57)
 let palette=kind===2?['#203739','#41615b','#9baea9','#e5eee9']:['#0d2c25','#194034','#27563f','#42734e','#749455']
 let col=palette[clamp(Math.floor(random()*2+shade+1),0,palette.length-1)]
 line(x,Y,ex,ey,col,2+t*4)
 for(let a=0;a<7;a++){let u=random(),X=x+(ex-x)*u,Z=Y+(ey-Y)*u
 line(X,Z,X+(random()-.5)*23,Z-4-random()*12,kind===2&&a<3?'#e8f0ec':a===0?palette[palette.length-1]:col,1.6+random()*2)}
 }
 }
 },false)
 mat.alphaTest=.39;mat.side=T.DoubleSide;return mat
})
function pine35(q,d,h,k){
 let a=path(q,d,d<0)
 for(let i=0;i<3;i++)box(a.x,a.y+h*.49-.32,a.z,h*(k===1?.63:.51),h,1,0xffffff,spruce35[k],q+i*pi/3,quad)
}
function vessel35(m,b){
 const ivory=0xf0eee4,deck=0xb58658,glass=0x123044,steel=0x8797a2
 const form=[[-8,.06,1.94],[-6,1.54,1.43],[-3,2.26,1.22],[3,2.36,1.19],[7,2.05,1.21]]
 for(let [lower,upper,color] of [[-1,.05,0x9b3026],[.05,.66,0x12354e],[.66,.74,0xe6b563],[.74,.97,ivory],[.97,1,deck]]){
 let points=[],indices=[]
 form.forEach(([z,w,h],i)=>{
 for(let [x,y] of [[-1,lower],[1,lower],[1,upper],[-1,upper]])points.push(x*w*(y<0?.62:1),y*h,z)
 if(i)for(let k=0;k<4;k++){let a=i*4+k,c=i*4+(k+1)%4;indices.push(a-4,c-4,c,a-4,c,a)}
 })
 indices.push(16,17,18,16,18,19)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(indices);g.computeVertexNormals()
 m.add(new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide})))
 }
 b(0,1.72,.9,3.72,1.07,7.6,ivory);b(0,2.77,.9,3.54,1.1,7.3,glass)
 b(0,3.41,.9,4.12,.19,8.12,ivory);b(0,3.87,.1,2.92,.76,3.2,glass);b(0,4.33,.1,3.52,.19,4.12,ivory)
 b(0,5.35,1,.11,2.2,.13,steel);b(0,5.88,1,1.53,.16,.36,ivory);b(0,6.53,1,.18,.18,.18,0xffbb45,true)
 for(let side of [-1,1]){
 for(let z=-3;z<7;z++)b(side*2.07,1.56,z,.047,.84,.05,steel)
 b(side*2.07,1.97,1.63,.06,.06,9.33,steel)
 for(let z=-2.64;z<=4.6;z+=1.43){b(side*1.78,2.75,z,.11,1.15,.12,ivory);b(side*1.87,1.78,z,.06,.32,.64,glass)}
 b(side*1.96,3.54,-2.86,.2,.22,.19,side<0?0xe54b3c:0x29ea76,true)
 for(let z of [2,4]){let ring=new T.Mesh(new T.TorusGeometry(.37,.088,8,28),new T.MeshStandardMaterial({color:0xff5324}));ring.rotation.y=pi/2;ring.position.set(side*1.96,2.18,z);m.add(ring)}
 }
}

// Batch crossed clumps along dry shoulders and in the space between fork lanes.
const meadow41=new T.MeshLambertMaterial({side:T.DoubleSide,alphaTest:.44,map:texture(512,160,g=>{
 let seed=94,R=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<1450;i++){
  let x=R()*512,h=25+R()*(90+35*sin(x*.07)),d=(R()-.5)*65
  let grad=g.createLinearGradient(x,160,x,160-h)
  grad.addColorStop(0,'#212112');grad.addColorStop(1,R()<.24?'#f3d992':'#abc16b')
  g.fillStyle=grad;g.beginPath();g.moveTo(x-3,160);g.quadraticCurveTo(x,160-h*.74,x+d,160-h);g.lineTo(x+3,160);g.fill()
  if(i%17===0){g.fillStyle='#ffeaa2';g.fillRect(x+d,153-h,3,10)}
 }
})})
function verge41(q,id){
 const n=fork37(q),r=mod(q,1200),branch=n>=0&&n<=228
 if(stage20(q)===6||(!branch&&(!id||r<95||r>852))||branch&&(n<36||n>192))return
 const rows=branch?[[offset37(q,true)+8,offset37(q,false)-13],[offset37(q,false)+13,offset37(q,2)-14]]:[[-17,-11],[11,17]]
 for(let [a,b] of rows){
  if(b<a+2||id>=4&&b>0)continue
  for(let i=0;i<5;i++){
   let t=q+i*1.95,d=a+1+(b-a-2)*(.5+.48*sin(t*3.1))
   if(branch&&[true,false,2].some(k=>abs(d-offset37(t,k))<(k===true?7:12)))continue
   let p=path(t,d,3),h=.76+.33*sin(t*5),angle=heading(t,3)
   for(let sign of [-1,1])box(p.x,p.y-.37+h*.5,p.z,2.9,h,1,id===2||id===5?0xfeba84:0xa7bc92,meadow41,angle+sign*.97,quad)
   if(i===2){
    for(let j=0;j<3;j++)box(p.x+j*.45,p.y-.29,p.z+j*.34,1.4-j*.21,h*(1.5-.32*j),1.23,id===2?0xd89864:0x959387,earth[3],t+j,leaf)
   }
  }
 }
}
