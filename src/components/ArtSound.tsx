import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { makeInstrument } from "./artInstruments";

const Sound = createContext({
  enabled: true,
  toggle: () => {},
  play: (_kind: string, _x: number, _y: number) => {},
});
export const useArtSound = () => useContext(Sound);

export function ArtSound({ children }: { children: ReactNode }) {
  const instrument = useRef<ReturnType<typeof makeInstrument> | null>(null);
  const pending = useRef<{ kind: string; x: number; y: number; time: number } | null>(null);
  const active = useRef(true);
  const [enabled, setEnabled] = useState(true);

  const unlock = useCallback(() => {
    if (!active.current || typeof AudioContext === "undefined") return;
    const player = instrument.current ??= makeInstrument(new AudioContext());
    if (player.ctx.state === "running") return;
    void player.ctx.resume().then(() => {
      if (instrument.current !== player) return;
      const note = pending.current;
      pending.current = null;
      if (note && performance.now() - note.time < 500) player.play(note.kind, note.x, note.y);
    }).catch(() => {});
  }, []);

  const play = useCallback((kind: string, x: number, y: number) => {
    if (!active.current) return;
    if (!instrument.current) unlock();
    if (instrument.current?.ctx.state === "running") {
      pending.current = null;
      instrument.current.play(kind, x, y);
    } else {
      pending.current = { kind, x, y, time: performance.now() };
    }
  }, [unlock]);

  function stop() {
    const player = instrument.current;
    instrument.current = null;
    pending.current = null;
    player?.dispose();
    if (player) void player.ctx.close();
  }

  function toggle() {
    active.current = !active.current;
    setEnabled(active.current);
    try { localStorage.setItem("artwork-muted", String(!active.current)); } catch {}
    if (active.current) unlock();
    else stop();
  }

  useEffect(() => {
    try { active.current = localStorage.getItem("artwork-muted") !== "true"; } catch {}
    setEnabled(active.current);
    const respond = (event: Event) => {
      const { kind, x, y } = (event as CustomEvent).detail;
      play(kind, x, y);
    };
    const gestures = ["pointerdown", "pointerup", "keydown"];
    gestures.forEach(type => window.addEventListener(type, unlock, true));
    window.addEventListener("print-sound", respond);
    return () => {
      gestures.forEach(type => window.removeEventListener(type, unlock, true));
      window.removeEventListener("print-sound", respond);
      stop();
    };
  }, [play, unlock]);

  return <Sound.Provider value={{ enabled, toggle, play }}>{children}</Sound.Provider>;
}
