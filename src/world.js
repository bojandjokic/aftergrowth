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
for(let j=0;j<5;j++){let d=18+rand()*22,h=6+rand()*15;B(d,h*.32,.56,h,.59,0x5e3832)
for(let k=0;k<3;k++)B(d,h*(.45+k*.199),6-k*1.1,h*.58,6-k*1.1,k>0&&z===6?0xf1f6ff:0x184633,lit,cone)}}
if(z===8){for(let k=0;k<3;k++){let col=[0xb34928,0x126875,0xcb9a36][mod(k+q/12,3)]
B(13.5,1.3+2.65*k,3,2.58,10,col);B(13.5,2.52+2.65*k,3.1,.11,10.1,steel)}
if(u%120===0){B(19,15,1.6,32,2,0xffb227);B(18,30,34,1.27,1.6,0xffa52b);B(12,25,.14,9,.14,black);B(12,21,.9,.9,.91,steel)}}
if(z===9||z===5||z===14){
if(z===9&&u%120===0){B(11,13,2,35,3,0x9c3e29);B(11,28.8,14,.84,2,0xb74937)}
if(side===1&&u%96===0){B(62,4,34,12,28,0x79995c,lit,rock);B(61,15,3.8,21,3.8,0xf2ead3);B(61,24,4.3,3,4.3,0xf15634);B(61,26,2.9,1,2.9,0xffd780,neon)}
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
if(id==='boat'){b(0,0,0,4,2,12,0xffffff);b(0,1.4,0,3,2,5,0x345474);b(0,3,0,.144,6,.155,0x292940)}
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
if(ev==='DEER')show('deer',q,sin(clock*.86)*7)
if(ev==='BREAKDOWN')show('breakdown',q,5.8)
if(z===11)show('plane',s+150,130-mod(clock*22,260)).position.y+=41
if([4,5,9,14,15].includes(z))show('boat',s+84,32).position.y+=sin(clock*1.25)*.32
if(z===0||z===13){let m=show('service',start+695,7.6);m.children[1].visible=sin(clock*13)>0;m.children[2].visible=!m.children[1].visible}
if(z===1||z===12)show('tractor',start+875,7.61)
for(let [name,q0,d] of [['tractor',875,7.61],['service',695,7.6]])if(moving[name].visible&&abs(s-start-q0)<3.8&&abs(lane-d)<2&&cool<=0&&!quick&&!paused&&!replaying&&n&&!done)crash(['TRAFFIC',d,0])
}
