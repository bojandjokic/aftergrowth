let radioPlayer=new Audio(),files20=[],song20=0,radioTimer=null,beat20=0,windSound,engine2,engineMix,echoGain
function motor20(){
if(engineOn||!ctx)return
engineOn=true;osc.type='sawtooth';osc.disconnect()
let filter=ctx.createBiquadFilter();filter.frequency.value=420;osc.connect(filter).connect(vol)
engine2=ctx.createOscillator();engine2.type='triangle';engine2.connect(filter);engine2.start()
let delay=ctx.createDelay();echoGain=ctx.createGain();echoGain.gain.value=0;delay.delayTime.value=.18;vol.connect(delay).connect(echoGain).connect(ctx.destination)
let noise=ctx.createBufferSource(),sample=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=sample.getChannelData(0)
for(let i=0;i<data.length;i++)data[i]=Math.random()-.5
noise.buffer=sample;noise.loop=true;windSound=ctx.createGain();windSound.gain.value=0;let lp=ctx.createBiquadFilter();lp.frequency.value=1400;noise.connect(lp).connect(windSound).connect(ctx.destination);noise.start()}
function motorFrame(){
if(!ctx)return;motor20()
let quiet=paused||done||menuOpen||inspect||servicing||photo
osc.frequency.setTargetAtTime(rpm/(lineup[driveId].bike?44:69),ctx.currentTime,.036)
engine2.frequency.setTargetAtTime(rpm/31,ctx.currentTime,.056)
vol.gain.setTargetAtTime(quiet?0:.024+v*.00024,ctx.currentTime,.04)
windSound.gain.setTargetAtTime(quiet?0:wet*.031+v*.00041+skid*.057+abs(spin20)*.068,ctx.currentTime,.09)
echoGain.gain.value=sheltered(s)?.36:0}
function note20(freq,type,dur,level,down=false){
let t=ctx.currentTime,source=ctx.createOscillator(),gain=ctx.createGain()
source.type=type;source.frequency.value=freq;if(down)source.frequency.exponentialRampToValueAtTime(34,t+dur)
gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level,t+.009);gain.gain.exponentialRampToValueAtTime(.0001,t+dur)
source.connect(gain).connect(ctx.destination);source.start(t);source.stop(t+dur+.02)}
function setStation(id){
audio();ctx.resume();motor20();clearInterval(radioTimer);radioPlayer.pause();profile.station=id;save();say20(stations[id])
if(id===6){if(!files20.length){say20('Učitaj MP3 u opcijama');return}
radioPlayer.volume=.35;radioPlayer.src=files20[song20%files20.length];radioPlayer.play().catch(()=>say20('Audio nije podržan'));return}
if(!id)return
let bpm=[0,104,89,120,112,93][id],scale=[[],[0,0,3,0,7,6,0,10],[0,4,7,11,9,7,4,2],[0,7,10,12,14,10,7,5],[0,0,5,7,10,7,5,3],[0,0,3,7,5,3,0,-2]][id]
beat20=0;radioTimer=setInterval(()=>{
if(paused||servicing||inspect||menuOpen||done)return
let j=beat20++%32,f=55*2**((scale[j%8]+[0,-2,3,-5][j>>3])/12)
if(j%4===0||j%8===5)note20(129,'sine',.17,.093,true)
if(j%4===2)note20(228,'triangle',.13,.044,true)
note20(6100,'triangle',.032,.007)
if(j%3||id===3)note20(f,id===1?'sawtooth':'triangle',.27,.035)
if(id===2&&j%4===0)for(let k of [1,1.26,1.5,1.88])note20(f*4*k,'sine',.66,.017)
if(id===3||id===4&&j%2===0)note20(f*3,id===4?'sawtooth':'triangle',.23,.015)
},30000/bpm)}
mp320.onchange=()=>{if(!mp320.files.length)return;files20.forEach(u=>URL.revokeObjectURL(u));files20=Array.from(mp320.files,x=>URL.createObjectURL(x));song20=0;setStation(6);refresh20()}
radioPlayer.onended=()=>{song20++;setStation(6)}
