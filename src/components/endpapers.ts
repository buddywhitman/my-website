// Engraved endpapers. u follows a stroke, v steps through the ink passes.
type Curve = (u:number, a:number, v:number, p:number) => number[];
const { cos, sin, tanh, floor, exp, PI:pi } = Math;
export const endpapers = {
  horizon: { name:"Two suns", line:"Their shared horizon is a small emblem of non-duality, two apparent centres in one field.", hue:24, curve: ((u,a,v,p) => [128*cos(a)+63*cos(2*a+v),43*sin(a)+17*sin(2*a+v+p)]) as Curve },
  apex: { name:"Late apex", line:"A driver who delays the apex leaves more room to accelerate out of the bend.", hue:354, curve: ((u,a,v,p) => [185*sin(a)+34*sin(2*a), (44+12*v)*cos(a)+27*sin(2*a+p)]) as Curve },
  junction: { name:"Night interchange", line:"A flyover turns a crossing in a street plan into two paths at different heights.", hue:211, curve: ((u,a,v,p) => [202*u,46*tanh(3*u+(v-.5)*2)+15*sin(3*a+p)*v]) as Curve },
  ventricle: { name:"Ventricular fibres", line:"Spiralling muscle fibres help the heart twist as it pumps.", hue:341, curve: ((u,a,v,p) => [(90+24*cos(3*a))*sin(a)*(1+.32*v), (37+15*v)*cos(a)+16*sin(2*a+3*v+p)]) as Curve },
  square: { name:"The assembly", line:"A public square gives strangers a place to gather and speak within earshot of each other.", hue:43, curve: ((u,a,v,p) => [151*u+9*sin(v*22), 44*v+17*cos(a*2+v+p)-38]) as Curve },
  seating: { name:"The amphitheatre", line:"Banked seats gave ancient audiences a sightline over the heads in front of them.", hue:16, curve: ((u,a,v,p) => [(67+139*v)*cos(a*.5), (13+39*v)*sin(a*.5)+9*cos(a+p)-30]) as Curve },
  stave: { name:"Festival rig", line:"A line array suspends many loudspeakers together to reach the back of a crowd.", hue:284, curve: ((u,a,v,p) => [156*u, (20+24*v)*sin(3*a+p)+12*cos(2*a+4*v)]) as Curve },
  frond: { name:"Unfurling fern", line:"A fern shelters its growing tip inside the coil of a young frond.", hue:123, curve: ((u,a,v,p) => [158*u+18*cos(2*a+v*2),31*sin(a)+v*26*sin(12*a+p)]) as Curve },
  strata: { name:"Folded strata", line:"A tilted bed of rock can preserve the order of events even after the ground has folded.", hue:32, curve: ((u,a,v,p) => [192*u+8*sin(3*a+v),38*v-24+27*sin(a+v*1.1)+9*sin(3*a+p)]) as Curve },
  grating: { name:"Diffraction grating", line:"Closely spaced grooves send different wavelengths of light in different directions.", hue:253, curve: ((u,a,v,p) => [174*u+15*cos(2*a+v*5), (34*v+9)*sin(5*a+9*v+p)]) as Curve },
  mangrove: { name:"Mangrove roots", line:"A mangrove’s exposed roots slow the water and give small fish shelter.", hue:142, curve: ((u,a,v,p) => [170*u+24*sin(2*a+2*v),-39+76*v*v+19*cos(4*a+3*v+p)]) as Curve },
  relay: { name:"Telephone exchange", line:"An exchange turns two lengths of wire into a conversation between distant rooms.", hue:195, curve: ((u,a,v,p) => [174*u,35*sin(a*(1+floor(v*4))+v*4+p)*sin(pi*(u+1)/2)]) as Curve },
  pendulum: { name:"Pendulum clock", line:"A swinging weight gave clockmakers a repeatable interval to count.", hue:47, curve: ((u,a,v,p) => [(44+120*v)*sin(a+p),39*cos(2*a)+10*v*sin(a)]) as Curve },
  blocks: { name:"City blocks", line:"A street grid can outlast the shops and households that first gave it shape.", hue:18, curve: ((u,a,v,p) => [174*u,34*sin(v*5)+16*tanh(6*sin(4*a+p+v))]) as Curve },
  slip: { name:"Slipstream", line:"The wake behind a moving vehicle changes the drag felt by the one following it.", hue:161, curve: ((u,a,v,p) => [189*u, (8+32*v)*sin(a+v+p)*(.55+.45*u)+16*sin(2*a)]) as Curve },
  pulse: { name:"Radial pulse", line:"Each beat sends a pressure wave far enough along an artery to feel at the wrist.", hue:356, curve: ((u,a,v,p) => [185*u,19*v-9-38*exp(-28*(sin(a+p*.15)-v*.18)**2)+13*sin(2*a)]) as Curve },
  lung: { name:"Bronchial tree", line:"Each division of an airway brings a breath closer to the blood.", hue:194, curve: ((u,a,v,p) => [(35+128*v)*cos(a), (24+24*v)*sin(a)+12*sin(5*a+v*3+p)]) as Curve },
  migration: { name:"Migration routes", line:"Migrating animals can meet in the same corridor after travelling by different routes.", hue:219, curve: ((u,a,v,p) => [183*u,40*sin(a+v*2)+11*cos(3*a+p+v)]) as Curve },
  turnstile: { name:"Festival gates", line:"A turnstile makes a crowd countable one arrival at a time.", hue:323, curve: ((u,a,v,p) => [(92+74*v)*cos(3*a+p*.2),38*sin(2*a)+10*cos(a+v)]) as Curve },
  loom: { name:"Jacquard loom", line:"Punched cards once carried a woven pattern from the designer to the loom.", hue:269, curve: ((u,a,v,p) => [170*u,28*cos(7*a+v*5+p)*sin(a)+24*v-12]) as Curve },
  wing: { name:"Butterfly scales", line:"Microscopic structures in some wing scales produce colour by reflecting light.", hue:281, curve: ((u,a,v,p) => [(105+48*cos(2*a)+20*v)*sin(a),(30+15*v)*cos(2*a)+11*sin(4*a+p)]) as Curve },
  compass: { name:"Compass rose", line:"A compass rose makes a direction legible even when a familiar landmark is gone.", hue:202, curve: ((u,a,v,p) => [(32+109*cos(4*a)**2+22*v)*cos(a),(18+27*cos(4*a)**2+9*v)*sin(a+p*.2)]) as Curve },
};
export type Endpaper = keyof typeof endpapers;
export const endpaperRoutes: Record<string,Endpaper | undefined> = {
  "/":"horizon",
  "/hardware":"apex",
  "/software":"junction",
  "/research":"ventricle",
  "/open-source":"square",
  "/talks":"seating",
  "/blog":"stave",
  "/about":"frond",
  "/resume":"strata",
  "/work":"grating",
  "/contact":"mangrove",
  "/blog/hello-world":"relay",
  "/blog/interruptible-computer-use":"pendulum",
  "/blog/when-a-job-listing-disappears":"blocks",
  "/blog/what-a-solar-race-controller-needs":"slip",
  "/blog/what-a-sensor-validation-can-tell-you":"pulse",
  "/blog/reading-a-biofeedback-pilot":"lung",
  "/blog/when-the-regime-is-hidden":"migration",
  "/blog/the-last-ticket":"turnstile",
  "/blog/restart-a-document-at-page-nine":"loom",
  "/blog/garment-search-is-about-bindings":"wing",
  "/404":"compass",
};

export function engrave(ctx:CanvasRenderingContext2D,kind:Endpaper,light:boolean,phase:number,location:number) {
  const {curve,hue}=endpapers[kind];
  for(let row=0;row<36;row++){
    const band=row/35;
    ctx.beginPath();
    for(let i=0;i<=144;i++){
      const at=i/144;
      const pressure=phase*Math.exp(-3*(at-location)**2);
      const [x,y]=curve(2*at-1,2*pi*at,band,pressure);
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.strokeStyle=`hsla(${hue+band*76},68%,${light?32:71}%,.63)`;
    ctx.lineWidth=.8;
    ctx.stroke();
  }
}
