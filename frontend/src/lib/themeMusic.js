/**
 * lib/themeMusic.js
 *
 * The site's background theme: an original, heroic orchestral loop played
 * live with the Web Audio API. A driving string ostinato, a brass melody,
 * low brass, string pads, timpani and cymbal swells, in a small concert-hall
 * reverb. Nothing is downloaded; the browser plays it note by note.
 *
 * It's written in the spirit of superhero film scores but quotes none of
 * them, so there's nothing licensed in here.
 *
 * Browsers only allow sound after the visitor interacts with the page, so
 * startMusic() has to be called from a click, tap or key press the first time.
 *
 *   startMusic()   begin, or carry on after pauseMusic()
 *   pauseMusic()   fade out and stop using the CPU
 *   duckMusic(on)  drop to silence for a moment (the snap), then come back
 */

const BPM = 100;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const VOLUME = 0.2; // master level going into the compressor: quiet, it is background music
const SCHEDULE_AHEAD = 0.4; // seconds: queue the next bar this early
const TICK_MS = 100;

/* ── The score ──────────────────────────────────────────────────────────── */

const NOTE_INDEX = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };

/** 'A4' → 440 */
function hz(name) {
  const [, letter, octave] = name.match(/^([A-G][#b]?)(\d)$/);
  const midi = NOTE_INDEX[letter] + (Number(octave) + 1) * 12;
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Each chord: pad voicing, bass note, and the two notes the ostinato uses. */
const CHORDS = {
  Dm: { pad: ['D3', 'F3', 'A3', 'D4'], bass: 'D2', low: 'D3', fifth: 'A3' },
  Bb: { pad: ['Bb2', 'D3', 'F3', 'Bb3'], bass: 'Bb1', low: 'Bb2', fifth: 'F3' },
  F: { pad: ['F3', 'A3', 'C4', 'F4'], bass: 'F2', low: 'F3', fifth: 'C4' },
  C: { pad: ['C3', 'E3', 'G3', 'C4'], bass: 'C2', low: 'C3', fifth: 'G3' },
  Gm: { pad: ['G2', 'Bb2', 'D3', 'G3'], bass: 'G1', low: 'G2', fifth: 'D3' },
  A: { pad: ['A2', 'C#3', 'E3', 'A3'], bass: 'A1', low: 'A2', fifth: 'E3' },
};

/** Sixteen bars: an eight-bar theme, then an eight-bar bridge that builds back into it. */
const PROGRESSION = ['Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'A', 'Bb', 'C', 'Dm', 'F', 'Bb', 'C', 'A', 'A'];
const THEME_BARS = 8;

/** The brass tune over the theme. Each bar is a list of [note, beats]. */
const THEME = [
  [['D5', 1.5], ['E5', 0.5], ['F5', 2]],
  [['D5', 1], ['Bb4', 1], ['F5', 2]],
  [['C5', 1.5], ['D5', 0.5], ['C5', 1], ['A4', 1]],
  [['G4', 3], ['E5', 1]],
  [['D5', 1.5], ['E5', 0.5], ['F5', 1], ['A5', 1]],
  [['Bb5', 2], ['A5', 1], ['F5', 1]],
  [['G5', 1.5], ['F5', 0.5], ['D5', 1], ['Bb4', 1]],
  [['A4', 4]],
];

/** The horns' answer in the bridge: slower, lower, softer. */
const BRIDGE = [
  [['F4', 2], ['D4', 2]],
  [['E4', 2], ['G4', 2]],
  [['A4', 4]],
  [['C5', 2], ['A4', 2]],
  [['D5', 2], ['F4', 2]],
  [['E5', 2], ['C5', 2]],
  [['C#5', 4]],
  [['E5', 2], ['A4', 2]],
];

/** Eighth-note string ostinato, grouped 3+3+2 for that driving feel. */
const OSTINATO = ['low', 'low', 'fifth', 'low', 'low', 'fifth', 'high', 'fifth'];
const ACCENTS = [1, 0.55, 0.6, 0.95, 0.55, 0.6, 0.95, 0.65];

/* ── The orchestra ──────────────────────────────────────────────────────── */

/** A decaying burst of stereo noise: a cheap but convincing hall reverb. */
function hallImpulse(ctx, seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  return buffer;
}

function noiseBuffer(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/**
 * Builds the signal chain on any AudioContext (live or offline) and returns
 * the master gain plus scheduleBar(index, time), which queues one bar.
 */
export function buildOrchestra(ctx) {
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -18;
  compressor.knee.value = 12;
  compressor.ratio.value = 4;
  compressor.attack.value = 0.01;
  compressor.release.value = 0.3;

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(compressor).connect(ctx.destination);

  const bus = ctx.createGain();
  bus.connect(master);
  const reverb = ctx.createConvolver();
  reverb.buffer = hallImpulse(ctx, 2.8);
  const send = ctx.createGain();
  send.gain.value = 0.34;
  bus.connect(send).connect(reverb).connect(master);

  const channel = (pan) => {
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    if (panner.pan) panner.pan.value = pan;
    panner.connect(bus);
    return panner;
  };
  const out = {
    strings: channel(-0.3),
    violins: channel(0.3),
    pad: channel(0),
    brass: channel(0.1),
    horns: channel(-0.15),
    low: channel(0),
    drums: channel(0),
    cymbal: channel(0.2),
  };
  const noise = noiseBuffer(ctx, 2);

  const osc = (type, freq, t, stop, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.start(t);
    o.stop(stop);
    return o;
  };
  const gain = (value = 0) => {
    const g = ctx.createGain();
    g.gain.value = value;
    return g;
  };
  const filter = (type, freq, q = 0.7) => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  };
  const noiseHit = (t, length) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.start(t, Math.random());
    src.stop(t + length);
    return src;
  };

  /** Brass: two detuned saws and a square an octave down, with a filter "blat" and late vibrato. */
  function brass(freq, t, length, level, bright = 1, dest = out.brass) {
    const end = t + length + 0.6;
    const amp = gain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.05);
    amp.gain.setTargetAtTime(level * 0.72, t + 0.08, 0.18);
    amp.gain.setTargetAtTime(0, t + length, 0.09);

    const tone = filter('lowpass', freq, 1.1);
    tone.frequency.setValueAtTime(freq * 1.2, t);
    tone.frequency.linearRampToValueAtTime(Math.min(freq * 7 * bright, 12000), t + 0.07);
    tone.frequency.exponentialRampToValueAtTime(Math.min(freq * 3.4 * bright, 9000), t + 0.4);

    const vibrato = osc('sine', 5.2, t, end);
    const depth = gain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(length > 0.7 ? 7 : 0, t + 0.45);
    vibrato.connect(depth);

    const a = osc('sawtooth', freq, t, end, -5);
    const b = osc('sawtooth', freq, t, end, 6);
    const body = osc('square', freq / 2, t, end);
    const bodyLevel = gain(0.22);
    depth.connect(a.detune);
    depth.connect(b.detune);
    a.connect(tone);
    b.connect(tone);
    body.connect(bodyLevel).connect(tone);
    tone.connect(amp).connect(dest);
  }

  /** String pad: each chord note as two detuned saws, slow swell and long release. */
  function pad(notes, t, length, level) {
    const end = t + length + 1.6;
    const amp = gain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.6);
    amp.gain.setTargetAtTime(0, t + length, 0.35);
    const tone = filter('lowpass', 1500, 0.5);
    tone.connect(amp).connect(out.pad);
    notes.forEach((freq) => {
      osc('sawtooth', freq, t, end, -9).connect(tone);
      osc('sawtooth', freq, t, end, 9).connect(tone);
    });
  }

  /** One short, bowed eighth note. */
  function stab(freq, t, level, dest) {
    const end = t + 0.24;
    const amp = gain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.006);
    amp.gain.exponentialRampToValueAtTime(0.0008, t + 0.2);
    const tone = filter('lowpass', 2600, 0.9);
    tone.frequency.exponentialRampToValueAtTime(800, t + 0.14);
    osc('sawtooth', freq, t, end, -4).connect(tone);
    osc('sawtooth', freq * 2, t, end, 5).connect(gain(0.35)).connect(tone);
    tone.connect(amp).connect(dest);
  }

  function bass(freq, t, length, level) {
    const end = t + length + 0.5;
    const amp = gain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.03);
    amp.gain.setTargetAtTime(0, t + length, 0.12);
    const tone = filter('lowpass', 320, 0.8);
    osc('sawtooth', freq, t, end).connect(tone);
    osc('sine', freq, t, end).connect(gain(0.8)).connect(tone);
    tone.connect(amp).connect(out.low);
  }

  /** Timpani: a pitched sine thump plus a felt-mallet tap of noise. */
  function timpani(freq, t, level) {
    const amp = gain();
    amp.gain.setValueAtTime(level, t);
    amp.gain.exponentialRampToValueAtTime(0.0008, t + 1.3);
    const o = osc('sine', freq * 1.6, t, t + 1.4);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.05);
    o.connect(amp).connect(out.drums);

    const tap = gain();
    tap.gain.setValueAtTime(level * 0.45, t);
    tap.gain.exponentialRampToValueAtTime(0.0008, t + 0.09);
    noiseHit(t, 0.12).connect(filter('bandpass', 260, 1)).connect(tap).connect(out.drums);
  }

  /** A deep hit for the big moments. */
  function boom(t, level) {
    const amp = gain();
    amp.gain.setValueAtTime(level, t);
    amp.gain.exponentialRampToValueAtTime(0.0008, t + 1.1);
    const o = osc('sine', 70, t, t + 1.2);
    o.frequency.exponentialRampToValueAtTime(36, t + 0.6);
    o.connect(amp).connect(out.drums);
  }

  function crash(t, level) {
    const amp = gain();
    amp.gain.setValueAtTime(level, t);
    amp.gain.exponentialRampToValueAtTime(0.0008, t + 2.4);
    noiseHit(t, 2.5).connect(filter('highpass', 4200)).connect(amp).connect(out.cymbal);
  }

  /** A reversed-cymbal rush that lands on the next downbeat. */
  function swell(t, length, level) {
    const amp = gain();
    amp.gain.setValueAtTime(0.0008, t);
    amp.gain.exponentialRampToValueAtTime(level, t + length);
    amp.gain.linearRampToValueAtTime(0, t + length + 0.04);
    noiseHit(t, length + 0.05).connect(filter('highpass', 3200)).connect(amp).connect(out.cymbal);
  }

  /** Orchestral snare, for the roll into the theme. */
  function snare(t, level) {
    const amp = gain();
    amp.gain.setValueAtTime(level, t);
    amp.gain.exponentialRampToValueAtTime(0.0008, t + 0.1);
    noiseHit(t, 0.12).connect(filter('bandpass', 1900, 0.8)).connect(amp).connect(out.drums);
  }

  function melody(bar, t, level, bright, dest, octaveDouble) {
    let beat = 0;
    bar.forEach(([name, beats]) => {
      const freq = hz(name);
      const start = t + beat * BEAT;
      const length = beats * BEAT * 0.94;
      brass(freq, start, length, level, bright, dest);
      if (octaveDouble) brass(freq / 2, start, length, level * 0.5, bright * 0.8, out.horns);
      beat += beats;
    });
  }

  /** Queue bar `index` (0–15) to start at time `t`. */
  function scheduleBar(index, t) {
    const chord = CHORDS[PROGRESSION[index]];
    const inTheme = index < THEME_BARS;
    const bridgeStep = index - THEME_BARS; // 0–7 in the bridge

    pad(chord.pad.map(hz), t, BAR, inTheme ? 0.035 : 0.045);
    bass(hz(chord.bass), t, BAR * 0.96, 0.2);

    const ostinatoLevel = inTheme ? 0.075 : 0.045 + bridgeStep * 0.006;
    const notes = { low: hz(chord.low), fifth: hz(chord.fifth), high: hz(chord.low) * 2 };
    OSTINATO.forEach((key, i) => {
      const at = t + i * (BEAT / 2);
      stab(notes[key], at, ostinatoLevel * ACCENTS[i], i % 2 ? out.violins : out.strings);
    });

    // Timpani on the root, tuned into a comfortable range.
    let drum = hz(chord.bass);
    while (drum < 60) drum *= 2;
    timpani(drum, t, inTheme ? 0.55 : 0.4);
    timpani(drum, t + 2 * BEAT, inTheme ? 0.32 : 0.22);
    if (inTheme && index % 2 === 1) timpani(drum * 1.5, t + 3.5 * BEAT, 0.25);

    if (inTheme) melody(THEME[index], t, 0.1, 1, out.brass, true);
    else melody(BRIDGE[bridgeStep], t, 0.065, 0.7, out.horns, false);

    // Big moments: the downbeat of the theme and of the bridge.
    if (index === 0) {
      boom(t, 0.7);
      crash(t, 0.09);
    }
    if (index === THEME_BARS) crash(t, 0.05);
    if (index === THEME_BARS - 1) swell(t + BEAT * 2, BEAT * 2, 0.06);

    // The last bar rolls on the snare and swells back into the theme.
    if (index === PROGRESSION.length - 1) {
      for (let i = 0; i < 16; i += 1) snare(t + i * (BEAT / 4), 0.05 + i * 0.012);
      swell(t, BAR, 0.1);
    }
  }

  return { master, scheduleBar, bars: PROGRESSION.length };
}

/* ── Playback ───────────────────────────────────────────────────────────── */

let ctx = null;
let orchestra = null;
let timer = 0;
let barIndex = 0;
let nextBarAt = 0;
let playing = false;
let ducked = false;
let suspendTimer = 0;

export function musicSupported() {
  return typeof window !== 'undefined' && Boolean(window.AudioContext || window.webkitAudioContext);
}

function tick() {
  while (nextBarAt < ctx.currentTime + SCHEDULE_AHEAD) {
    orchestra.scheduleBar(barIndex, nextBarAt);
    barIndex = (barIndex + 1) % orchestra.bars;
    nextBarAt += BAR;
  }
}

function setLevel(value, smoothing) {
  const gainParam = orchestra.master.gain;
  gainParam.cancelScheduledValues(ctx.currentTime);
  gainParam.setValueAtTime(gainParam.value, ctx.currentTime);
  gainParam.setTargetAtTime(value, ctx.currentTime, smoothing);
}

/**
 * Starts (or resumes) the theme. Call it from a user gesture the first time.
 * Resolves to true once sound is actually running.
 */
export async function startMusic() {
  if (!musicSupported()) return false;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();
    orchestra = buildOrchestra(ctx);
  }
  clearTimeout(suspendTimer);
  const resumed = ctx.resume(); // must be called synchronously inside the gesture
  try {
    await resumed;
  } catch {
    return false;
  }
  if (ctx.state !== 'running') return false;
  if (!playing) {
    playing = true;
    // Carry on where it paused; if that moment has passed, start the next bar now.
    if (nextBarAt < ctx.currentTime) nextBarAt = ctx.currentTime + 0.05;
    tick();
    timer = window.setInterval(tick, TICK_MS);
    setLevel(ducked ? 0 : VOLUME, 0.5);
  }
  return true;
}

/** Fades out, then suspends the audio context so it costs nothing. */
export function pauseMusic() {
  if (!ctx || !playing) return;
  playing = false;
  window.clearInterval(timer);
  setLevel(0, 0.15);
  suspendTimer = window.setTimeout(() => ctx.suspend(), 700);
}

/** Drops the music out (on = true) and brings it back (on = false). */
export function duckMusic(on) {
  ducked = on;
  if (!ctx || !playing) return;
  setLevel(on ? 0 : VOLUME, on ? 0.12 : 0.9);
}
