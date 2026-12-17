import { endpapers, type Endpaper } from "./endpapers";
import { fieldCredits, isField } from "./fieldLayer";
import { useEffect, useId, useRef, useState } from "react";
import { useArtSound } from "./ArtSound";
import styles from "./HeroPrint.module.css";

const prints = {
  contact: ["Listening shell", "A conch carries across open air, a summons to gather on shores and in temples."],
  home: ["Tidal print", "Tides give the shore two clocks, the daily passage of the sun and the longer rhythm of the moon."],
  hardware: ["Lotus mandala", "A lotus mandala places a still centre inside rings of petals, a focus for contemplation."],
  software: ["Aurora braid", "An aurora traces the encounter between charged particles and the upper atmosphere."],
  research: ["Prismatic iris", "The iris regulates the light entering the eye, while a prism separates that light into colours."],
  "open-source": ["Infinity loop", "The lemniscate gives a finite length of ink to the idea of a journey without an end."],
  blog: ["Celestial folio", "A star atlas turns the distances between points of light into a map a reader can carry."],
  talks: ["Echo chamber", "An echo lets a listener hear the distance to a wall in the time a voice takes to return."],
  galaxy: ["Spiral galaxy", "Spiral arms gather gas and dust into regions where new stars form."],
  tide: ["Shore break", "Breaking waves carry energy ashore and sort the sand grain by grain."],
  ember: ["Ember bed", "Banked embers once kept a household fire alive overnight."],
  loop: ["Stereo ribbon", "A stereo pair places an imagined sound in the space between two ears."],
  canopy: ["Wind in the canopy", "A tree canopy shelters an entire community between the forest floor and open sky."],
  interference: ["Crossing waves", "Where two waves overlap, their peaks can reinforce or cancel each other."],
  flock: ["Murmuration", "In a murmuration, each bird responds to nearby birds and the flock turns together."],
  chimes: ["Wind chimes", "Long and short suspended tubes turn the same breeze into different pitches."],
} as const;

export function HeroSound({ kind, inline=false }: { kind:keyof typeof prints | Endpaper; inline?:boolean }) {
  const { enabled, toggle } = useArtSound();
  const [open,setOpen]=useState(false);
  const info=useRef<HTMLDivElement>(null);
  const id=useId();
  const paper = endpapers[kind as Endpaper];
  const [name,line]=paper ? [paper.name,paper.line] : prints[kind as keyof typeof prints];
  const credit = isField(kind) ? fieldCredits[kind] : undefined;
  useEffect(()=>{
    if(!open) return;
    const outside=(event:PointerEvent)=>{if(!info.current?.contains(event.target as Node)) setOpen(false);};
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape") setOpen(false);};
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside); document.removeEventListener("keydown",escape);};
  },[open]);
  return <div className={inline ? styles.inlineControls : styles.controls} data-art-controls="">
    <button className={styles.sound} type="button" aria-label="Artwork sound" title={enabled ? "Mute artwork" : "Enable artwork sound"} aria-pressed={enabled} onClick={toggle}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        {enabled ? <path d="M15.5 8.5a5 5 0 0 1 0 7m2.7-9.8a9 9 0 0 1 0 12.6" /> : <path d="m16 10 4 4m0-4-4 4" />}
      </svg>
    </button>
    <div ref={info} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onPointerEnter={e=>{if(e.pointerType==="mouse")setOpen(true);}} onPointerLeave={e=>{if(e.pointerType==="mouse")setOpen(false);}}>
      <button type="button" className={styles.info} aria-label={`About the ${name} artwork`} aria-controls={id} aria-expanded={open}
        onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))setOpen(true);}}
        onClick={e=>setOpen(e.detail===0 ? true : e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType==="touch" ? !open : true)}>i</button>
      <div className={styles.card} id={id} hidden={!open}><strong>{name}</strong><p>{line}</p>{credit && <p>Field recording by <a href={credit.url}>{credit.artist}</a>. Trimmed, filtered and looped under <a href={credit.terms}>{credit.license}</a>.</p>}</div>
    </div>
  </div>;
}
