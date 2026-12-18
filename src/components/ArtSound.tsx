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
  const pending = useRef<{ kind: string; x: number; y: number } | null>(null);
  const active = useRef(true);
  const [enabled, setEnabled] = useState(true);

  const unlock = useCallback(() => {
    if (!active.current || typeof AudioContext === "undefined") return;
    const player = instrument.current ??= makeInstrument(new AudioContext());
    const flush = () => {
      if (!active.current || instrument.current !== player || player.ctx.state !== "running") return;
      const note = pending.current;
      pending.current = null;
      if (note) player.play(note.kind, note.x, note.y);
    };
    if (player.ctx.state === "running") {
      flush();
      return;
    }

    // Start a silent source and request resume inside the native activation event.
    const pulse = player.ctx.createBufferSource();
    pulse.buffer = player.ctx.createBuffer(1, 1, player.ctx.sampleRate);
    pulse.connect(player.ctx.destination);
    pulse.onended = () => pulse.disconnect();
    pulse.start();
    void player.ctx.resume().then(flush).catch(() => {});
  }, []);

  const play = useCallback((kind: string, x: number, y: number) => {
    if (!active.current) return;
    if (instrument.current?.ctx.state === "running") {
      pending.current = null;
      instrument.current.play(kind, x, y);
    } else {
      pending.current = { kind, x, y };
      if (!instrument.current) unlock();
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
    const clearPending = () => { pending.current = null; };
    const options = { capture: true, passive: true };
    // A touch drag can lose its pointerup when the browser takes over scrolling.
    window.addEventListener("touchstart", clearPending, options);
    window.addEventListener("touchcancel", clearPending, options);
    const gestures = ["pointerdown", "pointerup", "touchstart", "touchend", "click", "keydown"];
    gestures.forEach(type => window.addEventListener(type, unlock, options));
    window.addEventListener("print-sound", respond);
    return () => {
      window.removeEventListener("touchstart", clearPending, true);
      window.removeEventListener("touchcancel", clearPending, true);
      gestures.forEach(type => window.removeEventListener(type, unlock, true));
      window.removeEventListener("print-sound", respond);
      stop();
    };
  }, [play, unlock]);

  return <Sound.Provider value={{ enabled, toggle, play }}>{children}</Sound.Provider>;
}
