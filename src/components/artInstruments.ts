import { sustainScene } from "./sustainScene";
import { scores } from "./scores";

export function makeInstrument(ctx:AudioContext) {
  const master=ctx.createGain();
  master.gain.value=.085;
  master.connect(ctx.destination);
  const wind=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);
  const samples=wind.getChannelData(0);
  for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
  let scene="",bed:ReturnType<typeof sustainScene> | undefined;
  let release:ReturnType<typeof setTimeout>;
  function dispose(){clearTimeout(release);bed?.dispose();bed=undefined;}
  function play(kind:string,x:number,y:number){
    if(ctx.state!=="running" || !scores[kind])return;
    if(!bed || scene!==kind){
      const previous=bed;
      if(previous){previous.fade();setTimeout(()=>previous.dispose(),390);}
      scene=kind;bed=sustainScene(ctx,master,kind,wind);
    }
    bed.move(x,y);
    clearTimeout(release);release=setTimeout(dispose,4200);
  }
  return {ctx,play,dispose};
}
