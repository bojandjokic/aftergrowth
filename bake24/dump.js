id=>{
let parts=meshSet24(id),out=[],len=0
lineup[id].m.updateMatrixWorld(true)
function append(a){out.push(new Uint8Array(a.buffer));len+=a.byteLength}
for(let o of parts){
let g=o.geometry.clone().applyMatrix4(o.matrixWorld),p=g.attributes.position,n=g.attributes.normal
let idx=new Uint32Array(g.index?g.index.array:Array.from({length:p.count},(_,j)=>j))
append(new Uint32Array([p.count,idx.length]));append(p.array)
let ns=new Float32Array(p.count*3)
for(let j=0;j<p.count;j++){ns[j*3]=n.getX(j);ns[j*3+1]=n.getY(j);ns[j*3+2]=n.getZ(j)}
append(ns);append(idx);g.dispose()}
let buf=new Uint8Array(len),offset=0,s=''
for(let a of out){buf.set(a,offset);offset+=a.length}
for(let j=0;j<buf.length;j+=16384)s+=String.fromCharCode(...buf.subarray(j,j+16384))
return btoa(s)}
