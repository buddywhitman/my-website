import { atmosphere, sceneRoot } from "./atmosphere";
import { accents } from "./artAccents";
import { scores, type Colour } from "./scores";
import { isField } from "./fieldLayer";

const scale = [0,2,4,5,7,9,11];
const hz = (midi:number) => 440*2**((midi-69)/12);
// Relative partial amplitudes keep the attack, body and release of each instrument distinct.
const patches: Record<Colour,{ harmonics:number[]; attack:number; release:number }> = {
  felt:{harmonics:[1,.41,.13,.046],attack:.022,release:.68},
  strings:{harmonics:[1,.48,.25,.14,.07,.035],attack:.13,release:.55},
  reed:{harmonics:[1,.09,.27,.04,.1],attack:.085,release:.44},
  guitar:{harmonics:[1,.58,.24,.08,.035],attack:.016,release:.8},
  choir:{harmonics:[1,.21,.46,.18,.05],attack:.19,release:.72},
  dulcimer:{harmonics:[1,.39,.26,.12,.11],attack:.012,release:.9},
};

export function sustainScene(ctx:AudioContext,output:AudioNode,kind:string,wind:AudioBuffer) {
  const score=scores[kind], patch=patches[score.colour], eighth=30/score.bpm;
  const bus=ctx.createGain(), tone=ctx.createBiquadFilter(), pan=ctx.createStereoPanner();
  const space = atmosphere(ctx,output,wind,kind);
  const accentLevel = ctx.createGain();
  accentLevel.gain.value = kind === "hardware" ? 1.45 : .24;
  const musicLevel = isField(kind) || kind === "hardware" ? .42 : .63;
  accentLevel.connect(bus);
  const accent = accents(ctx,accentLevel,wind);
  const nodes:AudioNode[]=[bus,tone,pan,accentLevel];
  const sources=new Set<OscillatorNode>();
  let anchor = sceneRoot(kind,.5);
  const pitch=(degree:number)=> hz(anchor+12*Math.floor(degree/7)+scale[degree%7]);
  const partials=new Float32Array([0,...patch.harmonics]);
  const instrument=ctx.createPeriodicWave(new Float32Array(partials.length),partials);
  tone.frequency.value=1900; tone.Q.value=.62;
  tone.connect(pan).connect(bus);bus.connect(output);bus.gain.value=.0001;
  for(const side of [-1,1]){
    const echo=ctx.createDelay(1),damp=ctx.createBiquadFilter(),level=ctx.createGain(),place=ctx.createStereoPanner();
    echo.delayTime.value=eighth*(side<0?.72:1.48);damp.frequency.value=1500;level.gain.value=side<0?.15:.085;place.pan.value=side*.78;
    tone.connect(echo).connect(damp).connect(level).connect(place).connect(bus);
    nodes.push(echo,damp,level,place);
  }
  function voice(f:number,start:number,length:number,volume:number,attack:number,lead=false,spread=0){
    const osc=ctx.createOscillator(), env=ctx.createGain(), position=ctx.createStereoPanner();
    if(lead) osc.setPeriodicWave(instrument); else osc.type="triangle";
    position.pan.value=spread;osc.frequency.value=f;
    const peak=start+Math.min(attack,length*.38);
    env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(volume,peak);
    env.gain.exponentialRampToValueAtTime(volume*(lead?.4:.62),start+length);
    const end=start+length+(lead?patch.release:.28);
    env.gain.exponentialRampToValueAtTime(.0001,end);
    osc.connect(env).connect(position).connect(tone);
    sources.add(osc);
    osc.onended=()=>{sources.delete(osc);osc.disconnect();env.disconnect();position.disconnect();};
    osc.start(start);osc.stop(end+.015);
  }
  let step=0,next=ctx.currentTime+.025,last=-Infinity,x=.5,y=.5,root=0;
  function schedule(){
    const now=ctx.currentTime;
    if(now-last>1.15)return;
    next=Math.max(next,now+.012);
    while(next<now+.14){
      const slot=step%8, bar=Math.floor(step/8)%4, idx=step%16;
      if(slot===0){
        anchor=sceneRoot(kind,x);
        root=0;
        voice(pitch(root)/2,next,4.5*eighth,.16,.16);
        // Keep the fifth as a common tone, opening the ninth into a sixth before the cadence.
        const colours = [[0,4,8,11],[0,4,6,8],[0,4,5,8],[0,4,7,9]];
        const chord = kind === "hardware" ? [[0,4,7,8],[0,4,5,8],[0,4,7,11],[0,4,7,9]][bar] : colours[bar];
        chord.forEach((d,i) => voice(pitch(d),next+i*.056,8.3*eighth,
          .085/(1+.16*i),.49,false,(i-1.5)*.42));
      }
      if(slot===4 || (slot===6 && score.bpm>=90)){
        voice(pitch(root+(slot===4?4:2)),next,eighth*.76,.082,.044,false,.22);
      }
      const symbol=score.phrase[idx];
      if(symbol!=="."){
        let length=1;
        while(length<6 && score.phrase[(idx+length)%16]===".")length++;
        const degree=kind==="galaxy" && x>.73 && slot===0 ? 7 : Number(symbol);
        voice(pitch(degree)*2,next,length*eighth*.85,.09+.03*(1-y),Math.max(.055,patch.attack),true);
      }
      next+=eighth;step++;
    }
  }
  const timer=setInterval(schedule,50);
  return {
    move(horizontal:number,vertical:number){
      const now=ctx.currentTime;x=horizontal;y=vertical;
      if(now-last>2.1)next=now+.02;
      last=now;schedule();space.move(x,y);accent(kind,x,y);
      pan.pan.setTargetAtTime((x-.5)*.48,now,.32);
      tone.frequency.setTargetAtTime(1150+2450*(1-y),now,.37);
      bus.gain.cancelScheduledValues(now);
      bus.gain.setTargetAtTime(musicLevel,now,.14);
      bus.gain.setTargetAtTime(.0001,now+1.1,.44);
    },
    fade(){space.fade();clearInterval(timer);bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setTargetAtTime(.0001,ctx.currentTime,.06);},
    dispose(){clearInterval(timer);space.dispose();sources.forEach(osc=>osc.stop());nodes.forEach(node=>node.disconnect());}
  };
}
