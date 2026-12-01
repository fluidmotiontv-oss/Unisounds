import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, Plus, RefreshCw, Volume2 } from 'lucide-react';
import { UNISON_DEALS } from '../data/deals';

type EngineMode = 'pop' | 'funk';
type PopVibe = 'Radio Synth-Pop' | 'Modern Dance-Pop' | '80s Retro Pop' | 'Indie Electro-Pop';
type PopTone = 'Bright Pluck' | 'Warm Pad' | 'Analog Lead';
type FunkStyle = '70s Tight Pocket' | 'Neo-Funk Synth' | 'Slap Bass Boogie' | 'Disco-Funk Four';

interface StudioEnginesProps {
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
}

interface ChordProgressionPreset {
  name: string;
  numerals: string[];
  semitoneOffsets: number[][];
}

const POP_KEYS: { label: string; rootMidi: number }[] = [
  { label: 'C Major', rootMidi: 60 },
  { label: 'G Major', rootMidi: 55 },
  { label: 'D Major', rootMidi: 62 },
  { label: 'F Major', rootMidi: 53 },
  { label: 'A Minor', rootMidi: 57 },
  { label: 'E Minor', rootMidi: 52 },
];

const POP_PROGRESSIONS: ChordProgressionPreset[] = [
  {
    name: 'Classic Anthem (I – V – vi – IV)',
    numerals: ['I', 'V', 'vi', 'IV'],
    semitoneOffsets: [
      [0, 4, 7, 12],
      [-5, -1, 2, 7],
      [-3, 0, 4, 9],
      [-7, -3, 0, 5],
    ],
  },
  {
    name: 'Emotional Lift (vi – IV – I – V)',
    numerals: ['vi', 'IV', 'I', 'V'],
    semitoneOffsets: [
      [-3, 0, 4, 9],
      [-7, -3, 0, 5],
      [0, 4, 7, 12],
      [-5, -1, 2, 7],
    ],
  },
  {
    name: 'Modern Hook (I – vi – ii – V)',
    numerals: ['I', 'vi', 'ii', 'V'],
    semitoneOffsets: [
      [0, 4, 7, 12],
      [-3, 0, 4, 9],
      [2, 5, 9, 12],
      [-5, -1, 2, 7],
    ],
  },
  {
    name: 'Midnight Chorus (IV – V – iii – vi)',
    numerals: ['IV', 'V', 'iii', 'vi'],
    semitoneOffsets: [
      [-7, -3, 0, 5],
      [-5, -1, 2, 7],
      [-8, -5, -1, 4],
      [-3, 0, 4, 9],
    ],
  },
];

const POP_SECTIONS = ['Verse', 'Pre-Chorus', 'Chorus', 'Bridge'] as const;

const POP_VIBE_CONFIG: Record<PopVibe, { bpm: number; melody: number[] }> = {
  'Radio Synth-Pop': {
    bpm: 118,
    melody: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0],
  },
  'Modern Dance-Pop': {
    bpm: 124,
    melody: [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0],
  },
  '80s Retro Pop': {
    bpm: 112,
    melody: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0],
  },
  'Indie Electro-Pop': {
    bpm: 104,
    melody: [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0],
  },
};

const FUNK_KEYS: { label: string; rootMidi: number }[] = [
  { label: 'E Minor 7', rootMidi: 40 },
  { label: 'A Minor 7', rootMidi: 45 },
  { label: 'D Dorian', rootMidi: 38 },
  { label: 'G7', rootMidi: 43 },
  { label: 'C Minor 7', rootMidi: 36 },
];

type FunkPattern = {
  kick: number[];
  snare: number[];
  hat: number[];
  bass: number[];
};

const FUNK_PRESETS: Record<FunkStyle, { bpm: number; swing: number; pattern: FunkPattern }> = {
  '70s Tight Pocket': {
    bpm: 104,
    swing: 58,
    pattern: {
      kick: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1],
      hat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      bass: [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0],
    },
  },
  'Neo-Funk Synth': {
    bpm: 110,
    swing: 56,
    pattern: {
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1],
      hat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
      bass: [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0],
    },
  },
  'Slap Bass Boogie': {
    bpm: 98,
    swing: 62,
    pattern: {
      kick: [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1],
      bass: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
    },
  },
  'Disco-Funk Four': {
    bpm: 116,
    swing: 52,
    pattern: {
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
      bass: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    },
  },
};

const BASS_INTERVALS = [0, 0, 12, 3, 7, 10, 12, 7, 0, 3, 5, 7, 10, 12, 7, 3];
const MELODY_INTERVALS = [12, 16, 19, 16, 14, 12, 19, 24, 16, 14, 12, 19, 16, 14, 12, 7];

function midiToFreq(midi: number) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function StudioEngines({ shortlistIds, onToggleShortlist }: StudioEnginesProps) {
  const [mode, setMode] = useState<EngineMode>('pop');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [volume, setVolume] = useState<number>(75);

  // Pop Song Maker state
  const [popKeyIdx, setPopKeyIdx] = useState(0);
  const [popBpm, setPopBpm] = useState(POP_VIBE_CONFIG['Radio Synth-Pop'].bpm);
  const [popVibe, setPopVibe] = useState<PopVibe>('Radio Synth-Pop');
  const [popTone, setPopTone] = useState<PopTone>('Bright Pluck');
  const [activeSectionIdx, setActiveSectionIdx] = useState(2); // Chorus default
  const [sectionProgressions, setSectionProgressions] = useState<number[]>([0, 3, 0, 1]);
  const [popMelodySteps, setPopMelodySteps] = useState<number[]>(
    POP_VIBE_CONFIG['Radio Synth-Pop'].melody
  );

  // Funk Engine state
  const [funkKeyIdx, setFunkKeyIdx] = useState(0);
  const [funkStyle, setFunkStyle] = useState<FunkStyle>('70s Tight Pocket');
  const [funkBpm, setFunkBpm] = useState(FUNK_PRESETS['70s Tight Pocket'].bpm);
  const [funkSwing, setFunkSwing] = useState(FUNK_PRESETS['70s Tight Pocket'].swing);
  const [funkPattern, setFunkPattern] = useState<FunkPattern>(
    FUNK_PRESETS['70s Tight Pocket'].pattern
  );

  // Audio refs so playback loop always reads latest values smoothly
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef<number>(0);
  const barRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  const stateRef = useRef({
    mode,
    volume,
    popKeyIdx,
    popBpm,
    popTone,
    activeSectionIdx,
    sectionProgressions,
    popMelodySteps,
    funkKeyIdx,
    funkBpm,
    funkSwing,
    funkPattern,
  });

  stateRef.current = {
    mode,
    volume,
    popKeyIdx,
    popBpm,
    popTone,
    activeSectionIdx,
    sectionProgressions,
    popMelodySteps,
    funkKeyIdx,
    funkBpm,
    funkSwing,
    funkPattern,
  };

  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const triggerKick = (ctx: AudioContext, time: number, masterGain: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);
    gain.gain.setValueAtTime(0.75 * masterGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.23);
  };

  const triggerSnare = (ctx: AudioContext, time: number, masterGain: number, ghost = false) => {
    const bufferSize = ctx.sampleRate * 0.14;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(ghost ? 1800 : 1100, time);

    const gain = ctx.createGain();
    const level = (ghost ? 0.14 : 0.36) * masterGain;
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (ghost ? 0.07 : 0.14));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(time);
  };

  const triggerHat = (ctx: AudioContext, time: number, masterGain: number, open = false) => {
    const dur = open ? 0.14 : 0.045;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime((open ? 0.18 : 0.11) * masterGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(time);
  };

  const triggerSynthNote = (
    ctx: AudioContext,
    time: number,
    freq: number,
    dur: number,
    masterGain: number,
    tone: PopTone,
    level = 0.2
  ) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = tone === 'Analog Lead' ? 'sawtooth' : tone === 'Warm Pad' ? 'triangle' : 'square';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(tone === 'Warm Pad' ? 1400 : 2900, time);
    filter.frequency.exponentialRampToValueAtTime(tone === 'Warm Pad' ? 750 : 900, time + dur);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level * masterGain, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  };

  const triggerFunkBass = (
    ctx: AudioContext,
    time: number,
    freq: number,
    dur: number,
    masterGain: number
  ) => {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    sub.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    sub.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(6.5, time);
    filter.frequency.setValueAtTime(240, time);
    filter.frequency.exponentialRampToValueAtTime(1650, time + 0.02);
    filter.frequency.exponentialRampToValueAtTime(280, time + dur);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.38 * masterGain, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    sub.start(time);
    osc.stop(time + dur + 0.02);
    sub.stop(time + dur + 0.02);
  };

  const stopPlayback = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setCurrentStep(-1);
    stepRef.current = 0;
    barRef.current = 0;
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const scheduleNextStep = () => {
    const s = stateRef.current;
    const ctx = getAudioContext();
    const step = stepRef.current;
    const bar = barRef.current;
    const masterGain = s.volume / 100;

    setCurrentStep(step);

    const activeBpm = s.mode === 'pop' ? s.popBpm : s.funkBpm;
    const base16thMs = (60 / activeBpm / 4) * 1000;
    const swingRatio = s.mode === 'funk' ? (s.funkSwing - 50) / 100 : 0;
    const stepDelayMs =
      step % 2 === 0 ? base16thMs * (1 + swingRatio) : base16thMs * (1 - swingRatio);

    const now = ctx.currentTime + 0.015;

    if (s.mode === 'pop') {
      const key = POP_KEYS[s.popKeyIdx] ?? POP_KEYS[0];
      const progIdx = s.sectionProgressions[s.activeSectionIdx] ?? 0;
      const prog = POP_PROGRESSIONS[progIdx] ?? POP_PROGRESSIONS[0];
      const chordIdx = Math.floor(step / 4) % 4;
      const chordOffsets = prog.semitoneOffsets[chordIdx];

      // Pop drum pocket
      if (step % 4 === 0) triggerKick(ctx, now, masterGain);
      if (step === 4 || step === 12) triggerSnare(ctx, now, masterGain, false);
      if (step % 2 === 0) triggerHat(ctx, now, masterGain, step === 14);

      // Pop chord stab on beat 1 & upbeat of 2 of each chord block
      if (step % 4 === 0 || step % 4 === 2) {
        chordOffsets.forEach((offset) => {
          triggerSynthNote(
            ctx,
            now,
            midiToFreq(key.rootMidi + offset),
            step % 4 === 0 ? 0.34 : 0.16,
            masterGain,
            s.popTone,
            0.09
          );
        });
      }

      // Pop top-line hook melody
      if (s.popMelodySteps[step] === 1) {
        const melodyOffset = MELODY_INTERVALS[(step + bar) % MELODY_INTERVALS.length];
        triggerSynthNote(
          ctx,
          now,
          midiToFreq(key.rootMidi + melodyOffset),
          0.18,
          masterGain,
          s.popTone,
          0.18
        );
      }
    } else {
      const key = FUNK_KEYS[s.funkKeyIdx] ?? FUNK_KEYS[0];
      const p = s.funkPattern;

      if (p.kick[step]) triggerKick(ctx, now, masterGain);
      if (p.snare[step]) {
        const isBackbeat = step === 4 || step === 12;
        triggerSnare(ctx, now, masterGain, !isBackbeat);
      }
      if (p.hat[step]) triggerHat(ctx, now, masterGain, step === 14);

      if (p.bass[step]) {
        const noteMidi = key.rootMidi + BASS_INTERVALS[step % BASS_INTERVALS.length];
        triggerFunkBass(ctx, now, midiToFreq(noteMidi), 0.15, masterGain);
      }

      // Crisp funk clavinet chord chop on beats 2 & 4
      if (step === 4 || step === 12) {
        [0, 3, 7, 10].forEach((interval) => {
          triggerSynthNote(
            ctx,
            now,
            midiToFreq(key.rootMidi + 24 + interval),
            0.08,
            masterGain,
            'Bright Pluck',
            0.08
          );
        });
      }
    }

    const nextStep = (step + 1) % 16;
    stepRef.current = nextStep;
    if (nextStep === 0) {
      barRef.current = (bar + 1) % 4;
    }

    timerRef.current = window.setTimeout(scheduleNextStep, Math.max(45, stepDelayMs));
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      getAudioContext();
      stepRef.current = 0;
      barRef.current = 0;
      setIsPlaying(true);
      scheduleNextStep();
    }
  };

  const handleSwitchMode = (nextMode: EngineMode) => {
    if (nextMode === mode) return;
    stopPlayback();
    setMode(nextMode);
  };

  const handlePopVibeChange = (vibe: PopVibe) => {
    setPopVibe(vibe);
    setPopBpm(POP_VIBE_CONFIG[vibe].bpm);
    setPopMelodySteps([...POP_VIBE_CONFIG[vibe].melody]);
  };

  const handleRandomizePop = () => {
    const nextProg = Math.floor(Math.random() * POP_PROGRESSIONS.length);
    setSectionProgressions((prev) =>
      prev.map((val, idx) => (idx === activeSectionIdx ? nextProg : val))
    );
    setPopMelodySteps(
      Array.from({ length: 16 }, (_, idx) => (idx % 4 === 0 || Math.random() > 0.55 ? 1 : 0))
    );
  };

  const handleFunkStyleChange = (style: FunkStyle) => {
    setFunkStyle(style);
    const preset = FUNK_PRESETS[style];
    setFunkBpm(preset.bpm);
    setFunkSwing(preset.swing);
    setFunkPattern({
      kick: [...preset.pattern.kick],
      snare: [...preset.pattern.snare],
      hat: [...preset.pattern.hat],
      bass: [...preset.pattern.bass],
    });
  };

  const handleRandomizeFunk = () => {
    setFunkPattern({
      kick: Array.from({ length: 16 }, (_, i) => (i === 0 || (i % 4 !== 0 && Math.random() > 0.72) ? 1 : 0)),
      snare: Array.from({ length: 16 }, (_, i) => (i === 4 || i === 12 ? 1 : Math.random() > 0.84 ? 1 : 0)),
      hat: Array.from({ length: 16 }, () => (Math.random() > 0.2 ? 1 : 0)),
      bass: Array.from({ length: 16 }, (_, i) => (i === 0 || Math.random() > 0.48 ? 1 : 0)),
    });
  };

  const toggleFunkCell = (lane: keyof FunkPattern, stepIdx: number) => {
    setFunkPattern((prev) => ({
      ...prev,
      [lane]: prev[lane].map((val, idx) => (idx === stepIdx ? (val ? 0 : 1) : val)),
    }));
  };

  const activeProgIdx = sectionProgressions[activeSectionIdx] ?? 0;
  const activeProg = POP_PROGRESSIONS[activeProgIdx] ?? POP_PROGRESSIONS[0];

  const popPoweredDeals = UNISON_DEALS.filter((d) =>
    ['midi-wizard', 'unisynth', 'sound-doctor'].includes(d.id)
  );
  const funkPoweredDeals = UNISON_DEALS.filter((d) =>
    ['bass-dragon', 'drum-monkey', 'midi-drum-pack'].includes(d.id)
  );
  const activeEngineDeals = mode === 'pop' ? popPoweredDeals : funkPoweredDeals;

  return (
    <section
      id="studio-engines"
      className="border-t border-black/10 bg-[#FAF9F6] py-14 lg:py-16 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-xs font-mono text-[#D9480F] font-medium">
              Interactive Studio Workbench · Real-Time Web Audio Engine
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-display font-semibold tracking-tight text-[#141416]">
              Pop Song Maker & Funk Engine
            </h2>
            <p className="mt-2 text-sm text-[#52525B] max-w-2xl">
              Audition pop chord arrangements and syncopated funk pocket grooves directly in your
              browser, then add the matching Unison plugins to your Unified Studio Suite.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center p-1 bg-[#EAEAE5] border border-black/10"
              role="tablist"
              aria-label="Studio Engine Mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'pop'}
                onClick={() => handleSwitchMode('pop')}
                className={`h-10 px-4 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'pop'
                    ? 'bg-white text-[#141416] shadow-xs border border-black/10'
                    : 'text-[#52525B] hover:text-[#141416]'
                }`}
              >
                Pop Song Maker
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'funk'}
                onClick={() => handleSwitchMode('funk')}
                className={`h-10 px-4 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'funk'
                    ? 'bg-white text-[#141416] shadow-xs border border-black/10'
                    : 'text-[#52525B] hover:text-[#141416]'
                }`}
              >
                Funk Engine
              </button>
            </div>

            <button
              type="button"
              onClick={handleTogglePlay}
              className={`h-12 px-6 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416] ${
                isPlaying
                  ? 'bg-[#141416] text-white hover:bg-[#27272A]'
                  : 'bg-[#D9480F] text-white hover:bg-[#B83B0B]'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Stop {mode === 'pop' ? 'Pop Song' : 'Funk Groove'}</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play {mode === 'pop' ? 'Pop Song' : 'Funk Groove'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Engine Console */}
        <div className="mt-8 bg-white border border-black/10 p-6 sm:p-8 space-y-8">
          {mode === 'pop' ? (
            <>
              {/* Pop Transport & Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-6 border-b border-black/10">
                <div>
                  <label htmlFor="pop-vibe" className="block text-xs font-medium text-[#52525B] mb-2">
                    Pop Style Preset
                  </label>
                  <select
                    id="pop-vibe"
                    value={popVibe}
                    onChange={(e) => handlePopVibeChange(e.target.value as PopVibe)}
                    className="w-full h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                  >
                    {(Object.keys(POP_VIBE_CONFIG) as PopVibe[]).map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pop-key" className="block text-xs font-medium text-[#52525B] mb-2">
                    Song Key
                  </label>
                  <select
                    id="pop-key"
                    value={popKeyIdx}
                    onChange={(e) => setPopKeyIdx(Number(e.target.value))}
                    className="w-full h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                  >
                    {POP_KEYS.map((k, idx) => (
                      <option key={k.label} value={idx}>
                        {k.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pop-tone" className="block text-xs font-medium text-[#52525B] mb-2">
                    Synth Voice
                  </label>
                  <select
                    id="pop-tone"
                    value={popTone}
                    onChange={(e) => setPopTone(e.target.value as PopTone)}
                    className="w-full h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                  >
                    <option value="Bright Pluck">Bright Pluck</option>
                    <option value="Warm Pad">Warm Pad</option>
                    <option value="Analog Lead">Analog Lead</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#52525B] mb-2">
                    <label htmlFor="pop-bpm">Tempo</label>
                    <span className="font-mono tabular-nums text-[#141416]">{popBpm} BPM</span>
                  </div>
                  <input
                    id="pop-bpm"
                    type="range"
                    min={88}
                    max={136}
                    value={popBpm}
                    onChange={(e) => setPopBpm(Number(e.target.value))}
                    className="w-full accent-[#D9480F] h-10 cursor-pointer"
                  />
                </div>
              </div>

              {/* Song Arrangement Sections */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-medium text-[#52525B]">
                    01. Song Structure & Chord Progression
                  </span>
                  <button
                    type="button"
                    onClick={handleRandomizePop}
                    className="h-9 px-3.5 text-xs font-medium border border-black/15 bg-[#FAF9F6] hover:border-[#141416] text-[#141416] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Generate Hook & Chords</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {POP_SECTIONS.map((sec, idx) => {
                    const isSelected = activeSectionIdx === idx;
                    const prog = POP_PROGRESSIONS[sectionProgressions[idx] ?? 0];
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setActiveSectionIdx(idx)}
                        className={`p-4 border text-left transition-colors ${
                          isSelected
                            ? 'border-[#141416] bg-[#141416] text-white'
                            : 'border-black/10 bg-[#FAF9F6] text-[#141416] hover:border-black/30'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-mono ${
                            isSelected ? 'text-[#FDBA74]' : 'text-[#52525B]'
                          }`}
                        >
                          Part 0{idx + 1}
                        </div>
                        <div className="mt-1 text-base font-display font-semibold">{sec}</div>
                        <div
                          className={`mt-2 text-xs font-mono tabular-nums ${
                            isSelected ? 'text-white/85' : 'text-[#3F3F46]'
                          }`}
                        >
                          {prog.numerals.join(' – ')}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Progression Picker for Active Section */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {POP_PROGRESSIONS.map((prog, pIdx) => {
                    const active = activeProgIdx === pIdx;
                    return (
                      <button
                        key={prog.name}
                        type="button"
                        onClick={() =>
                          setSectionProgressions((prev) =>
                            prev.map((v, idx) => (idx === activeSectionIdx ? pIdx : v))
                          )
                        }
                        className={`px-3.5 py-2.5 text-left border text-xs transition-colors ${
                          active
                            ? 'border-[#D9480F] bg-[#FFF7ED] text-[#141416] font-semibold'
                            : 'border-black/10 bg-white text-[#52525B] hover:border-black/25'
                        }`}
                      >
                        {prog.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 16-Step Hook Melody Grid */}
              <div>
                <div className="flex items-center justify-between text-xs text-[#52525B] mb-3">
                  <span className="font-medium">
                    02. Top-Line Synth Hook ({POP_SECTIONS[activeSectionIdx]} ·{' '}
                    <span className="font-mono text-[#141416]">
                      {activeProg.numerals.join(' – ')}
                    </span>
                    )
                  </span>
                  <span className="font-mono tabular-nums">16-Step Pattern · Click steps to edit</span>
                </div>

                <div className="grid grid-cols-8 sm:grid-cols-16 gap-1.5">
                  {popMelodySteps.map((active, stepIdx) => {
                    const isHead = currentStep === stepIdx;
                    const chordBar = Math.floor(stepIdx / 4);
                    return (
                      <button
                        key={stepIdx}
                        type="button"
                        onClick={() =>
                          setPopMelodySteps((prev) =>
                            prev.map((v, i) => (i === stepIdx ? (v ? 0 : 1) : v))
                          )
                        }
                        aria-label={`Toggle pop melody step ${stepIdx + 1}`}
                        className={`h-14 border flex flex-col items-center justify-between p-1.5 transition-colors ${
                          isHead
                            ? 'border-[#D9480F] bg-[#D9480F] text-white'
                            : active
                            ? 'border-[#141416] bg-[#141416] text-white'
                            : 'border-black/10 bg-[#FAF9F6] text-[#71717A] hover:border-black/30'
                        }`}
                      >
                        <span className="text-[10px] font-mono tabular-nums">
                          {stepIdx % 4 === 0 ? activeProg.numerals[chordBar] : stepIdx + 1}
                        </span>
                        <span
                          className={`w-full h-1.5 ${
                            active
                              ? isHead
                                ? 'bg-white'
                                : 'bg-[#D9480F]'
                              : 'bg-black/10'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Funk Engine Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-6 border-b border-black/10">
                <div>
                  <label htmlFor="funk-style" className="block text-xs font-medium text-[#52525B] mb-2">
                    Funk Pocket Style
                  </label>
                  <select
                    id="funk-style"
                    value={funkStyle}
                    onChange={(e) => handleFunkStyleChange(e.target.value as FunkStyle)}
                    className="w-full h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                  >
                    {(Object.keys(FUNK_PRESETS) as FunkStyle[]).map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="funk-key" className="block text-xs font-medium text-[#52525B] mb-2">
                    Root Bass Key
                  </label>
                  <select
                    id="funk-key"
                    value={funkKeyIdx}
                    onChange={(e) => setFunkKeyIdx(Number(e.target.value))}
                    className="w-full h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                  >
                    {FUNK_KEYS.map((k, idx) => (
                      <option key={k.label} value={idx}>
                        {k.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#52525B] mb-2">
                    <label htmlFor="funk-bpm">Tempo</label>
                    <span className="font-mono tabular-nums text-[#141416]">{funkBpm} BPM</span>
                  </div>
                  <input
                    id="funk-bpm"
                    type="range"
                    min={86}
                    max={124}
                    value={funkBpm}
                    onChange={(e) => setFunkBpm(Number(e.target.value))}
                    className="w-full accent-[#D9480F] h-10 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#52525B] mb-2">
                    <label htmlFor="funk-swing">Pocket Swing</label>
                    <span className="font-mono tabular-nums text-[#D9480F] font-semibold">
                      {funkSwing}%
                    </span>
                  </div>
                  <input
                    id="funk-swing"
                    type="range"
                    min={50}
                    max={68}
                    value={funkSwing}
                    onChange={(e) => setFunkSwing(Number(e.target.value))}
                    className="w-full accent-[#D9480F] h-10 cursor-pointer"
                  />
                </div>
              </div>

              {/* 16-Step Multi-Lane Funk Matrix */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-xs font-medium text-[#52525B]">
                      16-Step Syncopated Funk Matrix
                    </span>
                    <p className="text-xs text-[#71717A] mt-0.5">
                      Toggle steps across kick, snare/ghosts, 16th hi-hats, and resonant synth bass.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRandomizeFunk}
                    className="h-9 px-3.5 text-xs font-medium border border-black/15 bg-[#FAF9F6] hover:border-[#141416] text-[#141416] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Randomize Pocket</span>
                  </button>
                </div>

                <div className="space-y-2.5 overflow-x-auto pb-1">
                  {(
                    [
                      { key: 'bass', label: 'Funk Bass', accent: true },
                      { key: 'kick', label: 'Kick Drum', accent: false },
                      { key: 'snare', label: 'Snare / Ghost', accent: false },
                      { key: 'hat', label: '16th Hi-Hat', accent: false },
                    ] as const
                  ).map((lane) => (
                    <div key={lane.key} className="grid grid-cols-[110px_1fr] items-center gap-3 min-w-[680px]">
                      <div className="text-xs font-mono text-[#3F3F46] font-medium">
                        {lane.label}
                      </div>
                      <div className="grid grid-cols-16 gap-1.5">
                        {funkPattern[lane.key].map((val, stepIdx) => {
                          const isHead = currentStep === stepIdx;
                          const beatDivider = stepIdx % 4 === 0;
                          return (
                            <button
                              key={stepIdx}
                              type="button"
                              onClick={() => toggleFunkCell(lane.key, stepIdx)}
                              aria-label={`Toggle ${lane.label} step ${stepIdx + 1}`}
                              className={`h-9 border transition-colors ${
                                isHead
                                  ? 'border-[#D9480F] ring-1 ring-[#D9480F]'
                                  : beatDivider
                                  ? 'border-black/25'
                                  : 'border-black/10'
                              } ${
                                val
                                  ? lane.accent
                                    ? 'bg-[#D9480F]'
                                    : 'bg-[#141416]'
                                  : isHead
                                  ? 'bg-[#FFF7ED]'
                                  : 'bg-[#FAF9F6] hover:bg-[#EAEAE5]'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Output Volume & Connected Unison Suite Tools */}
          <div className="pt-6 border-t border-black/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-3 w-full lg:w-64">
              <Volume2 className="h-4 w-4 text-[#52525B] shrink-0" aria-hidden="true" />
              <label htmlFor="studio-master-vol" className="text-xs text-[#52525B] whitespace-nowrap">
                Output
              </label>
              <input
                id="studio-master-vol"
                type="range"
                min={10}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 accent-[#141416] cursor-pointer"
              />
              <span className="text-xs font-mono tabular-nums text-[#141416] w-9 text-right">
                {volume}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-[#52525B] mr-1">
                Powered in your DAW by:
              </span>
              {activeEngineDeals.map((deal) => {
                const inSuite = shortlistIds.includes(deal.id);
                const shortName = deal.name.replace('Unison ', '').replace(' Plugin', '');
                return (
                  <button
                    key={deal.id}
                    type="button"
                    onClick={() => onToggleShortlist(deal.id)}
                    className={`h-9 px-3 text-xs font-medium inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
                      inSuite
                        ? 'bg-[#141416] text-white border-[#141416]'
                        : 'bg-[#FAF9F6] text-[#141416] border-black/15 hover:border-[#141416]'
                    }`}
                  >
                    {inSuite ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {shortName} ({deal.discountPercent}% Off)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
