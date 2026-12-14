(async()=>{
const paint=()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
const artwork=document.querySelector('#apx img')
await artwork.decode().catch(()=>{})
await paint()
for(const source of document.querySelectorAll('script[type="application/apex"]')){
 if(source.dataset.step){
   apexStep(Number(source.dataset.step),source.dataset.label)
   await paint()
 }
 const script=document.createElement('script')
 if(source.dataset.url){
   await new Promise((ok,fail)=>{
     script.onload=ok; script.onerror=fail;script.src=source.dataset.url
     document.body.append(script)
   })
 }else{
   script.textContent=source.textContent
   document.body.append(script)
 }
 source.remove()
}
await paint()
apexStep(100,'SPREMNO')
})().catch(e=>{console.error(e);document.getElementById('apxState').textContent='GREŠKA PRI UČITAVANJU · OSVEŽI STRANICU'})
