const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);

export function accents(ctx: AudioContext, master: AudioNode, wind: AudioBuffer) {
  // Every strike owns its envelope so the previous sound can ring out.
  function strike(f:number, duration:number, gain:number, pan:number, type:OscillatorType="sine", delay=0, end=f, attack=.018) {
    const osc=ctx.createOscillator(), env=ctx.createGain(), stereo=ctx.createStereoPanner();
    const start=ctx.currentTime+delay;
    osc.type=type; osc.frequency.setValueAtTime(f,start);
    osc.frequency.exponentialRampToValueAtTime(end,start+duration);
    env.gain.setValueAtTime(.0001,start);
    env.gain.exponentialRampToValueAtTime(gain,start+attack);
    env.gain.exponentialRampToValueAtTime(.0001,start+duration);
    stereo.pan.value=Math.max(-1,Math.min(1,pan));
    osc.connect(env).connect(stereo).connect(master);
    osc.onended=()=>{osc.disconnect();env.disconnect();stereo.disconnect();};
    osc.start(start);osc.stop(start+duration+.02);
  }
  function breeze(low:number, high:number, duration:number, level:number, attack:number, pan:number) {
    const noise=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), env=ctx.createGain(), stereo=ctx.createStereoPanner();
    const now=ctx.currentTime;
    noise.buffer=wind; noise.loop=true; filter.type="bandpass";filter.Q.value=.75;
    filter.frequency.setValueAtTime(low,now);filter.frequency.exponentialRampToValueAtTime(high,now+duration);
    env.gain.setValueAtTime(.0001,now);env.gain.exponentialRampToValueAtTime(level,now+attack);
    env.gain.exponentialRampToValueAtTime(.0001,now+duration);
    stereo.pan.value=pan;noise.connect(filter).connect(env).connect(stereo).connect(master);
    noise.onended=()=>{noise.disconnect();filter.disconnect();env.disconnect();stereo.disconnect();};
    noise.start(now,Math.random()*2);noise.stop(now+duration);
  }
  const last=new Map<string,number>();
  let lastGalaxy=-1;
  function play(kind:string,x:number,y:number) {
    if(ctx.state!=="running") return;
    const now=ctx.currentTime, pan=Math.min(1,Math.max(-1,2*x-1));
    const degree=Math.min(3,Math.max(0,Math.floor(4*x)));
    const elapsed=now-(last.get(kind)??-Infinity);
    if(elapsed < (kind==="galaxy" && degree!==lastGalaxy ? .45 : kind==="flock" ? 1.7 : kind==="tide" ? 2.6 : 1.2)) return;
    last.set(kind,now);
    switch(kind) {
      case "galaxy": {
        // Suspended outer voices settle into Dadd9 at the core.
        const notes=[[47,54,57,62,69],[43,55,59,62,69],[45,52,57,62,69],[38,54,57,62,76]][degree];
        notes.forEach((n,i)=>strike(hz(n),2.8,.24,Math.sin(i)*.55,"triangle",i*.024,hz(n),.26));
        lastGalaxy=degree; break;
      }
      case "home": // Bright droplets over a low, receding current.
        strike(520+y*250,.32,.6,pan,"sine",0,210+x*160);
        strike(760,.48,.18,-pan,"sine",.17,400);
        breeze(280,115,1.1,.34,.22,pan);break;
      case "hardware": { // Singing bowl partials around an Om-like vowel.
        const root=110;
        [1,2,3,5].forEach((r,i)=>strike(root*r,2.4,.32/(1+i),pan*.25,"sine",0,root*r,.32));
        [1,2.71,4.13].forEach((r,i)=>strike((220+55*degree)*r,2.1,.3/(i+1),pan,"sine"));
        break;
      }
      case "software": // Aurora: wide, slow detuned swells.
        [-1,1].forEach(side=>strike(185*2**(degree/12)+side,2.2,.18,side*.84,"sawtooth",0,247+side*2,.65));break;
      case "research": // Glass prism, split pitches and reflections.
        [1,1.5,2.39,3.13].forEach((r,i)=>strike((390+degree*58)*r,1.25,.48/(i+1),i%2?.7:-.7,"sine",i*.075));break;
      case "open-source": { // Interlocking festival chords with an alternating bass pulse.
        const root=[47,43,38,45][degree];
        [0,7,12,degree===0?15:16,26].forEach((n,i)=>strike(hz(root+n),1.25,.22,Math.sin(i)*.6,"triangle",.035*i));
        strike(hz(root-12),.28,.52,-.2);strike(hz(root),.25,.3,.2,"triangle",.32);break;
      }
      case "talks": // A resonant throat with a widening stereo echo.
        [0,.16,.34].forEach((t,i)=>[1,3,5].forEach((r,j)=>strike((122+22*degree)*r,.52,.36/(i+j+1),i%2?-.65:.65,"triangle",t,(138+22*degree)*r)));break;
      case "blog": // Celesta notes climbing the page.
        [0,7,14,19].forEach((n,i)=>strike(hz(70+n+degree),1.7,.4/(1+.35*i),-.75+i*.48,"sine",i*.145));break;
      case "loop": // Headphone-only interaural difference drives the equalizer.
        strike(392,.95,.1,pan,"sine");break;
      case "tide":
        // A distant answering fifth leaves the surf transient exposed.
        strike(hz([64, 60, 62, 67][degree]), 3, .13, -pan * .4, "sine", .4, hz([64, 60, 62, 67][degree]), .7);
        break;
      case "ember": breeze(460,210,1,.16,.23,pan);[0,.11,.31].forEach((t,i)=>strike(190+i*104,.045,.55,pan,"triangle",t,68));break;
      case "canopy":
        strike(hz([71, 74, 69, 71][degree]), 1.8, .12, pan * .45, "triangle", .16);
        break;
      case "interference": strike(330,.95,.35,pan,"sine",0,510);strike(510,.95,.35,pan,"sine",0,330);break;
      case "flock":
        strike(hz([62, 64, 67, 69][degree]), 2.6, .17, -pan * .3, "sine", 0, hz([62, 64, 67, 69][degree]), .55);
        break;
      case "chimes": [1,2.76,5.4].forEach((r,i)=>strike(hz(72+degree*2)*r,2.7,.47/(1+i),pan,"sine",i*.011));break;
    }
  }
  return play;
}
