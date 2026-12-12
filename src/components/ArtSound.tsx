import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { makeInstrument } from "./artInstruments";
const Sound = createContext({
  enabled: false,
  toggle: () => {},
  play: (_kind: string, _x: number, _y: number) => {},
});
export const useArtSound = () => useContext(Sound);
export function ArtSound({ children }: { children: ReactNode }) {
  const instrument = useRef<ReturnType<typeof makeInstrument> | null>(null);
  const [enabled, setEnabled] = useState(false);
  const play = (kind: string, x: number, y: number) =>
    instrument.current?.play(kind, x, y);
  async function toggle() {
    const old = instrument.current;
    if (old) {
      instrument.current = null;
      setEnabled(false);
      old.dispose();
      await old.ctx.close();
      return;
    }
    const ctx = new AudioContext();
    instrument.current = makeInstrument(ctx);
    await ctx.resume();
    if (instrument.current?.ctx === ctx) {
      setEnabled(true);

    }
  }
  useEffect(() => {
    const respond = (event: Event) => {
      const { kind, x, y } = (event as CustomEvent).detail;
      play(kind, x, y);
    };
    window.addEventListener("print-sound", respond);
    return () => {
      window.removeEventListener("print-sound", respond);
      instrument.current?.dispose();
      void instrument.current?.ctx.close();
    };
  }, []);
  return (
    <Sound.Provider value={{ enabled, toggle, play }}>
      {children}
    </Sound.Provider>
  );
}
