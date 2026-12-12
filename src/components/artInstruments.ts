import { sustainScene } from "./sustainScene";
import { scores } from "./scores";

export function makeInstrument(ctx:AudioContext) {
  const master=ctx.createGain();
  master.gain.value=.105;
  master.connect(ctx.destination);
  let scene="",bed:ReturnType<typeof sustainScene> | undefined;
  let release:ReturnType<typeof setTimeout>;
  function dispose(){clearTimeout(release);bed?.dispose();bed=undefined;}
  function play(kind:string,x:number,y:number){
    if(ctx.state!=="running" || !scores[kind])return;
    if(!bed || scene!==kind){
      const previous=bed;
      if(previous){previous.fade();setTimeout(()=>previous.dispose(),390);}
      scene=kind;bed=sustainScene(ctx,master,kind);
    }
    bed.move(x,y);
    clearTimeout(release);release=setTimeout(dispose,4200);
  }
  return {ctx,play,dispose};
}
