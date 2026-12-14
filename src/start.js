function frame(now){
let dt=last?min(.35,Math.max(0,(now-last)/1000)):0;last=now
requestAnimationFrame(frame)
if(menuOpen){homeFrame(dt);return}
if(inspect||servicing){render9();motorFrame();return}
if(replaying){updateReplay(dt);draw();return}
if(!paused)introTime=max(0,introTime-dt);controller()
if(!paused&&!done&&!photo){
wet+=clamp((weather<0?+(mod(clock,74)>39):weather)-wet,-dt*.7,dt*.7)
if(choice===6)phase=Math.PI-clock*.042
for(let j=dt;j>0&&!done&&!servicing;j-=.016)tick(min(.016,j))}
if(servicing)render9();else draw()
if(done&&!paid)end20()}
pilot=read20('active',0);profile=load20();selected=driveId=profile.pick
let resize20=onresize;onresize=()=>{resize20();quality20()}
quality20();ensureWeatherTarget();R.compile(rainPass,rainCam);openHub();requestAnimationFrame(frame)
