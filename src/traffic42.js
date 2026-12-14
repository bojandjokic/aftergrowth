let honk42=0,incident42=0
function horn42(){
 if(paused||done||!n)return
 audio();honk42=clock+1.7
 for(let f of [392,493]){
  let a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
  a.frequency.value=f;a.type='sawtooth';a.connect(g).connect(ctx.destination)
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.043,t+.025)
  g.gain.setTargetAtTime(.0001,t+.31,.04);a.start();a.stop(t+.58)
 }
}
function limit42(q){return [50,90,110,70,80,90][zone(q)]||70}
function init42(p,i){
 p.style42=(i+Math.floor(p.q/320))%3
 p.base42=p.to=p.d;p.route42=false;p.plan42=null;p.next42=-1
 p.stall42=p.wait42=p.side42=p.trail42=0
 p.velocity=Math.sign(p.cruise)*min(abs(p.cruise),limit42(p.q)/3.6)
}
function blinker42(p,side){
 if(!p.led42)p.led42=[-1,1].flatMap(end=>[-1,1].map(k=>{
  let lamp=part(p.m,k*p.w*.39,p.bike?.69:.73,end*(p.len*.5+.06),p.bike?.105:.22,.105,.085,0xff9b05,true)
  lamp.userData.side42=k;return lamp
 }))
 for(let lamp of p.led42)lamp.visible=clock%0.72<.37&&(side===2||lamp.userData.side42===side)
}
function accelerationAI(dt){
 const police=chase32.time>0
 for(let [i,p] of cars.entries()){
  if(p.base42==null)init42(p,i)
  let dir=Math.sign(p.cruise),q=p.q,u=mod(q,1200),city=zone(q)===0
  let style=p.style42,cap=limit42(q)/3.6,pace=[1,.8,.91+.075*sin(clock*1.75+i)][style]
  let goal=min(cap,abs(p.cruise))*pace*(1-.13*wet-.21*snow42.value)
  let j=q-u+(dir>0?(u<=132?132:u<=504?504:1332):(u>=504?504:u>=132?132:-696))
  j=Math.round(j)
  let dist=(j-q)*dir,stop=dist-8-p.len*.5
  if(abs(stop)<.02)stop=0
  const branch=fork37(q)
  let red=clock%24>=9,queue=city&&mod(clock,48)>6&&mod(clock,48)<27
  if(queue)goal*=.67
  if(dist<60&&stop>=0&&red)goal=min(goal,Math.sqrt(10*stop),stop/dt)
  if(dir>0&&dist<42&&p.next42!==j){
   p.next42=j;p.plan42=i%6===0?true:i%6===2?2:false
   if(p.plan42){
    let desired=p.plan42===true?2.2:6.5
    if(cars.some(b=>b!==p&&abs(b.q-q)<13&&abs(b.d-desired)<2))p.plan42=false
    else{p.to=desired;p.wait42=.58}
   }
  }
  if(branch>=0&&branch<228&&p.next42===Math.round(q-branch))p.route42=p.plan42||false
  else if(branch<0||branch>=228)p.route42=false
  let turn=dir>0&&((dist<42&&p.plan42)||(p.route42&&branch<24))
  if(turn||p.route42&&branch>196)goal=min(goal,8)
  let gap=Infinity,lead=null,clear=true,other=dir*(abs(p.base42)>4?2.2:6.5)
  for(let b of cars){
   if(b===p)continue
   let delta=(b.q-q)*dir,sep=delta-(b.len+p.len)*.5
   if(abs(delta)<19&&(abs(b.d-other)<2.1||b.to===other))clear=false
   if(delta>0&&sep<gap&&abs(b.d-p.d)<(p.w+b.w)*.5+.28){lead=b;gap=sep}
  }
  let siren=police&&chase32.units.some(b=>abs(q-s+b.gap)<52)
  let yieldTo=(dir>0&&q>s&&q-s<52&&honk42>clock)||siren
  let block=hazardAt(q+dir*12),avoid=block&&abs(p.d-block.d)<2.75
  let pass=lead&&gap<28&&goal>abs(lead.velocity)+1&&(!queue||style===0)
  if(!turn&&!p.route42&&dist>44&&abs(p.base42-p.to)<.05&&clear&&abs(q-s)>9&&p.signal<=0&&(avoid||pass||yieldTo&&abs(other)>4)){
   p.to=other;p.signal=3;p.wait42=[.45,.93,.74][style]
  }
  if(yieldTo)goal*=police?.47:.78
  if(avoid)goal=min(goal,4)
  if(lead){
   // A distracted novice can react late to abrupt braking. Contact still requires physical proximity.
   let late=style===2&&mod(Math.floor(clock/6)+i,9)===0&&abs(p.velocity)>abs(lead.velocity)+3
   let safe=[1.5,4,2.2][style]+abs(p.velocity)*[.67,1.45,.95][style]
   if(!late)goal=min(goal,max(0,abs(lead.velocity)+(gap-safe)*.86))
   if(gap<.35&&p.velocity*dir-abs(lead.velocity)>1.8&&clock>incident42&&!lead.stall42){
    p.stall42=lead.stall42=4.7;lead.velocity=0;incident42=clock+26
   }
  }
  p.signal=max(0,p.signal-dt);p.wait42=max(0,p.wait42-dt);p.stall42=max(0,p.stall42-dt)
  let side=turn?(p.plan42===true?-1:1):abs(p.to-p.base42)>.06?Math.sign(p.to-p.base42)*dir:0
  if(p.stall42){goal=0;p.velocity=0;side=2}
  blinker42(p,side)
  if(!p.wait42&&!p.stall42)p.base42+=clamp(p.to-p.base42,-dt*3,dt*3)
  p.d=p.base42+gap37(q,p.route42)
  let speed=max(0,abs(p.velocity)+clamp(goal-abs(p.velocity),-dt*[7,8.5,3.4][style],dt*[4,2.4,3][style]))
  if(red&&stop>=0)speed=min(speed,stop/dt)
  p.velocity=dir*min(speed,cap,max(0,gap/dt))
 }
}
