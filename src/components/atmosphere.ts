import { scores } from "./scores";
import { fieldLayer, isField } from "./fieldLayer";

type Scene = {
  voices: number[]; roots: number[]; wave: OscillatorType;
  colour: number; breath: number; drift: number; air?: number;
};

// Open voicings leave room between the bass and the moving upper harmonics.
const scenes: Record<string,Scene> = {
  home: {voices:[0,7,14,19],roots:[48,53,50,55],wave:"sine",colour:1100,breath:.13,drift:4,air:380},
  hardware: {voices:[0,12,19,24,28],roots:[45,45,45,45],wave:"sine",colour:940,breath:.095,drift:1},
  software: {voices:[0,7,14,17],roots:[42,47,49,44],wave:"sawtooth",colour:720,breath:.075,drift:9},
  research: {voices:[0,12,19,26],roots:[54,57,61,59],wave:"sine",colour:2800,breath:.19,drift:2},
  "open-source": {voices:[0,7,14,19,24],roots:[47,43,38,45],wave:"sawtooth",colour:910,breath:.46,drift:5},
  talks: {voices:[0,7,12,19],roots:[41,46,48,43],wave:"triangle",colour:1350,breath:.17,drift:3},
  blog: {voices:[0,10,14,19],roots:[50,55,48,53],wave:"triangle",colour:1120,breath:.08,drift:4},
  galaxy: {voices:[0,7,12,16,26],roots:[47,43,45,38],wave:"triangle",colour:1250,breath:.07,drift:5},
  loop: {voices:[0,7,14],roots:[43,43,43,43],wave:"sine",colour:680,breath:.11,drift:0},
  tide: {voices:[0,7,14,16],roots:[45,41,43,48],wave:"sine",colour:430,breath:.09,drift:3,air:780},
  ember: {voices:[0,12,19],roots:[38,38,41,38],wave:"triangle",colour:430,breath:.29,drift:5,air:450},
  canopy: {voices:[0,7,14,21],roots:[52,55,50,52],wave:"sine",colour:1150,breath:.21,drift:5,air:2450},
  interference: {voices:[0,12,19],roots:[49,51,54,56],wave:"sine",colour:1450,breath:.34,drift:7},
  flock: {voices:[0,7,9,16],roots:[55,57,60,62],wave:"sine",colour:1750,breath:.16,drift:6,air:1450},
  chimes: {voices:[0,7,16,23],roots:[54,54,59,54],wave:"sine",colour:2600,breath:.065,drift:2},
};

// Later engravings have their own register, modulation rate and resonance.
const extra: Record<string, [OscillatorType, number[], number, number, number, number?]> = {
  contact: ["triangle",[0,7,12,21],880,.082,3],
  horizon: ["sine",[0,12,26],760,.052,2],
  apex: ["sawtooth",[0,7,19],520,.31,4,820],
  junction: ["triangle",[0,14,21],730,.23,6,340],
  ventricle: ["sine",[0,12,19],460,.98,1],
  square: ["triangle",[0,7,16,24],1160,.14,7],
  seating: ["sine",[0,19,28],1550,.095,3],
  stave: ["sawtooth",[0,7,12,26],840,.42,5],
  frond: ["triangle",[0,14,19],980,.115,4,1850],
  strata: ["sine",[0,7,12],370,.037,3],
  grating: ["sine",[0,19,26,31],2450,.18,2],
  mangrove: ["triangle",[0,12,21],620,.075,3,450],
  relay: ["triangle",[0,7,26],1460,.26,2],
  pendulum: ["sine",[0,12,28],1220,.5,1],
  blocks: ["triangle",[0,7,14],640,.16,6],
  slip: ["sawtooth",[0,12,19],480,.19,7,1160],
  pulse: ["sine",[0,7,24],410,1.12,1],
  lung: ["sine",[0,12,26],920,.18,2,990],
  migration: ["triangle",[0,9,19],1790,.13,5,1240],
  turnstile: ["sawtooth",[0,7,14,24],960,.36,4],
  loom: ["triangle",[0,14,24],1320,.27,4],
  wing: ["sine",[0,16,26],2150,.33,3,2800],
  compass: ["sine",[0,7,21],1020,.058,2],
};
const major = [0,2,4,5,7,9,11];
for (const [kind, [wave,voices,colour,breath,drift,air]] of Object.entries(extra)) {
  const { tonic, changes } = scores[kind];
  scenes[kind] = { roots: Array.from(changes, d => tonic + major[Number(d)]), voices, wave, colour, breath, drift, air };
}
export function sceneRoot(kind: string, x: number) {
  return scenes[kind].roots[Math.max(0, Math.min(3, Math.floor(4*x)))];
}

export function atmosphere(ctx:AudioContext, output:AudioNode, noise:AudioBuffer, kind:string) {
  const score=scenes[kind];
  const gain=ctx.createGain(), colour=ctx.createBiquadFilter();
  gain.gain.value=.0001;
  colour.Q.value=.6; colour.connect(gain).connect(output);
  const nodes: AudioNode[]=[gain,colour];
  const sources: AudioScheduledSourceNode[]=[];
  const field = isField(kind) ? fieldLayer(ctx, kind, gain) : undefined;
  const music = ctx.createGain();
  music.connect(colour);
  nodes.push(music);
  // A pair of dark early reflections gives the chords depth without smearing the field stereo.
  for (const side of [-1, 1]) {
    const tap = ctx.createDelay(.5), damping = ctx.createBiquadFilter();
    const placement = ctx.createStereoPanner(), send = ctx.createGain();
    tap.delayTime.value = (field ? .135 : .09) + side * .031;
    damping.frequency.value = Math.min(3200, score.colour * 1.5);
    placement.pan.value = side * .76;
    send.gain.value = .14;
    music.connect(tap).connect(damping).connect(placement).connect(send).connect(gain);
    nodes.push(tap, damping, placement, send);
  }
  const voices=score.voices.map((interval,i)=>{
    const osc=ctx.createOscillator(),level=ctx.createGain(),pan=ctx.createStereoPanner();
    osc.type=score.wave; osc.frequency.value=440*2**((score.roots[0]+interval-69)/12);
    osc.detune.value=(i%3-1)*score.drift;
    level.gain.value=(score.air ? .13 : .25)/(1+i*.23);
    pan.pan.value=Math.sin(i*2.4)*.75;
    osc.connect(level).connect(pan).connect(music);
    const breath=ctx.createOscillator(),depth=ctx.createGain();
    breath.frequency.value=score.breath*(1+i*.19);
    depth.gain.value=level.gain.value*.32;
    breath.connect(depth).connect(level.gain);
    sources.push(osc,breath);nodes.push(osc,level,pan,breath,depth);
    return osc;
  });
  if(score.air && !field) {
    const source=ctx.createBufferSource(), band=ctx.createBiquadFilter(),level=ctx.createGain();
    source.buffer=noise;source.loop=true;band.type="bandpass";band.frequency.value=score.air;band.Q.value=.46;
    const gust=ctx.createOscillator(),range=ctx.createGain();
    gust.frequency.value=score.breath;range.gain.value=score.air*.42;gust.connect(range).connect(band.frequency);
    level.gain.value=kind === "ember" ? .13 : .25;source.connect(band).connect(level).connect(gain);
    sources.push(source,gust);nodes.push(source,band,level,gust,range);
  }
  if(kind==="loop") {
    [196,202].forEach((f,i)=>{
      const osc=ctx.createOscillator(),pan=ctx.createStereoPanner(),level=ctx.createGain();
      osc.frequency.value=f;pan.pan.value=i?1:-1;level.gain.value=.32;
      osc.connect(level).connect(pan).connect(gain);sources.push(osc);nodes.push(osc,level,pan);
    });
  }
  sources.forEach(source=>source.start());
  let beat=-1,last=-1;
  return {
    move(x:number,y:number) {
      const now=ctx.currentTime;
      if(now-last<.045)return;
      last=now;
      const step=Math.max(0,Math.min(3,Math.floor(x*4)));
      if(step!==beat) {
        const intervals=kind==="galaxy" && step===0 ? [0,7,10,15,22] : kind==="galaxy" && step===2 ? [0,7,12,17,24] : score.voices;
        voices.forEach((osc,i)=>osc.frequency.setTargetAtTime(440*2**((score.roots[step]+intervals[i]-69)/12),now,.22));
        beat=step;
      }
      colour.frequency.setTargetAtTime(score.colour*(.7+.9*(1-y)),now,.24);
      field?.move(x, y);
      music.gain.setTargetAtTime(field ? .29 + y * .19 : kind === "hardware" ? .39 : .8, now, .26);
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(field ? 1.65 : .82,now,.18);
      gain.gain.setTargetAtTime(.0001,now+.62,.49);
    },
    fade() {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(.0001, now, .055);
    },
    dispose() {
      field?.dispose();
      sources.forEach(source=>source.stop());
      nodes.forEach(node=>node.disconnect());
    }
  };
}
