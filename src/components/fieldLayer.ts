export const fieldCredits = {
  home: { artist: "TwoWings", title: "Brook sound", url: "https://commons.wikimedia.org/wiki/File:Brook_sound.ogg", license: "CC BY 3.0", terms: "https://creativecommons.org/licenses/by/3.0/", trim: 2.7 },
  tide: { artist: "digifishmusic", title: "Gentle Sea On Flat Beach.wav", url: "https://freesound.org/people/digifishmusic/sounds/43760/", license: "CC BY 4.0", terms: "https://creativecommons.org/licenses/by/4.0/", trim: 3.8 },
  canopy: { artist: "Anya_Media", title: "Forest, close up of trees rustling in the wind.wav", url: "https://freesound.org/people/Anya_Media/sounds/523389/", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/", trim: 2.45 },
  flock: { artist: "squashy555", title: "dawn chorus.wav", url: "https://freesound.org/people/squashy555/sounds/269244/", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/", trim: 1.9 },
} as const;

export type Field = keyof typeof fieldCredits;
export function isField(kind: string): kind is Field {
  return Object.prototype.hasOwnProperty.call(fieldCredits, kind);
}

// Decode on first interaction. A late response belongs only to its original scene.
const libraries = new WeakMap<AudioContext, Map<Field, Promise<AudioBuffer>>>();
export function fieldLayer(ctx: AudioContext, kind: Field, output: AudioNode) {
  const cache = libraries.get(ctx) ?? new Map<Field, Promise<AudioBuffer>>();
  libraries.set(ctx, cache);
  let pending = cache.get(kind);
  if (!pending) {
    pending = fetch("/audio/" + kind + ".m4a").then(async response => {
      if (!response.ok) throw new Error("Recording unavailable");
      return ctx.decodeAudioData(await response.arrayBuffer());
    }).catch(error => { cache.delete(kind); throw error; });
    cache.set(kind, pending);
  }

  const level = ctx.createGain();
  const distance = ctx.createBiquadFilter();
  const pan = ctx.createStereoPanner();
  distance.type = "lowpass";
  distance.Q.value = 0.65;
  level.gain.value = 0;
  distance.connect(pan).connect(level).connect(output);
  let active = true;
  let source: AudioBufferSourceNode | undefined;
  let target = 0;
  pending.then(buffer => {
    if (!active) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(distance);
    source.start(0, Math.random() * buffer.duration);
    level.gain.setTargetAtTime(target, ctx.currentTime, .24);
  }).catch(() => { /* The instrumental voices continue if a recording is unavailable. */ });

  return {
    move(x: number, y: number) {
      const now = ctx.currentTime;
      const proximity = 1 - y;
      target = fieldCredits[kind].trim * (.66 + .54 * proximity);
      if (source) level.gain.setTargetAtTime(target, now, .23);
      distance.frequency.setTargetAtTime(2400 * 2 ** (2.7 * proximity), now, .3);
      pan.pan.setTargetAtTime((x - .5) * .65, now, .28);
    },
    dispose() {
      active = false;
      source?.stop();
      source?.disconnect();
      distance.disconnect();
      pan.disconnect();
      level.disconnect();
    },
  };
}
