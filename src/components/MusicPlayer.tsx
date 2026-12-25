import { useEffect, useRef } from 'react';
import { Music2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { MusicConfig } from '../config/birthdayConfig';

interface MusicPlayerProps {
  config: MusicConfig;
  isPlaying: boolean;
  onTogglePlay: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  visible: boolean;
}

// Gentle romantic music-box lullaby (arpeggio chords + sweet high melody note)
const LULLABY_SEQUENCE: Array<{ notes: number[]; melody: number; duration: number }> = [
  { notes: [523.25, 659.25, 783.99, 987.77], melody: 1046.5, duration: 2.8 },  // Cmaj7 -> C6
  { notes: [440.0, 523.25, 659.25, 783.99], melody: 987.77, duration: 2.8 },   // Am7 -> B5
  { notes: [349.23, 440.0, 523.25, 659.25], melody: 880.0, duration: 2.8 },    // Fmaj7 -> A5
  { notes: [392.0, 493.88, 587.33, 783.99], melody: 783.99, duration: 2.8 },   // G6 -> G5
];

export function MusicPlayer({
  config,
  isPlaying,
  onTogglePlay,
  motionPaused,
  onToggleMotion,
  visible,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const chordIndexRef = useRef(0);

  const hasCustomAudio = Boolean(config.audioSrc && config.audioSrc.trim().length > 0);

  // Sync HTML5 audio element if user provided a custom song
  useEffect(() => {
    if (!hasCustomAudio) return;
    const el = audioRef.current;
    if (!el) return;
    el.volume = Math.min(Math.max(config.volume ?? 0.45, 0), 1);

    if (isPlaying) {
      el.play().catch(() => {
        // Ignore browser autoplay rejection until explicit user gesture
      });
    } else {
      el.pause();
    }
  }, [hasCustomAudio, isPlaying, config.volume]);

  // Built-in gentle Web Audio music-box lullaby fallback
  useEffect(() => {
    if (hasCustomAudio) return;

    const stopSynth = () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.suspend().catch(() => {});
      }
    };

    if (!isPlaying) {
      stopSynth();
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }

    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const playChord = () => {
      if (!ctxRef.current || ctxRef.current.state !== 'running') return;
      const chord = LULLABY_SEQUENCE[chordIndexRef.current % LULLABY_SEQUENCE.length];
      chordIndexRef.current += 1;

      const masterGain = (config.volume ?? 0.35) * 0.14;
      const now = ctxRef.current.currentTime;

      chord.notes.forEach((freq, idx) => {
        const osc = ctxRef.current!.createOscillator();
        const overtone = ctxRef.current!.createOscillator();
        const gain = ctxRef.current!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.34);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, now + idx * 0.34);

        const start = now + idx * 0.34;
        const end = start + 2.35;

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(masterGain, start + 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);

        const overtoneGain = ctxRef.current!.createGain();
        overtoneGain.gain.setValueAtTime(0.18, start);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(ctxRef.current!.destination);

        osc.start(start);
        overtone.start(start);
        osc.stop(end + 0.05);
        overtone.stop(end + 0.05);
      });

      // Soft twinkling melody note floating gently above the chord
      const melOsc = ctxRef.current.createOscillator();
      const melGain = ctxRef.current.createGain();
      const melStart = now + 1.15;
      const melEnd = melStart + 2.1;
      melOsc.type = 'sine';
      melOsc.frequency.setValueAtTime(chord.melody, melStart);
      melGain.gain.setValueAtTime(0.0001, melStart);
      melGain.gain.exponentialRampToValueAtTime(masterGain * 0.72, melStart + 0.05);
      melGain.gain.exponentialRampToValueAtTime(0.0001, melEnd);
      melOsc.connect(melGain);
      melGain.connect(ctxRef.current.destination);
      melOsc.start(melStart);
      melOsc.stop(melEnd + 0.05);
    };

    playChord();
    timerRef.current = window.setInterval(playChord, 2800);

    return stopSynth;
  }, [hasCustomAudio, isPlaying, config.volume]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  if (!visible || !config.enabled) return null;

  return (
    <>
      {hasCustomAudio && (
        <audio ref={audioRef} src={config.audioSrc} loop preload="none" />
      )}

      <div
        className="safe-top safe-right fixed top-0 right-0 z-40 flex items-center gap-1.5 sm:gap-2 sm:pt-5 sm:pr-5"
        role="region"
        aria-label="Ambient experience controls"
      >
        <button
          type="button"
          onClick={onToggleMotion}
          title={motionPaused ? 'Resume floating animations' : 'Pause floating animations'}
          aria-label={motionPaused ? 'Resume floating animations' : 'Pause floating animations'}
          className="glass-dark flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium tracking-wide text-blush-soft transition hover:border-blush/45 hover:bg-[#3a1a33]/90 active:scale-95 sm:h-10"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span className="hidden sm:inline">{motionPaused ? 'Motion Off' : 'Motion On'}</span>
          {motionPaused ? (
            <Play className="h-3 w-3 shrink-0 text-blush" aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3 shrink-0 text-blush" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={
            hasCustomAudio
              ? `${isPlaying ? 'Pause' : 'Play'} ${config.title}`
              : `${isPlaying ? 'Pause' : 'Play'} gentle music-box lullaby`
          }
          className="glass-dark flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 text-xs font-medium tracking-wide text-cream transition hover:border-blush/45 hover:bg-[#3a1a33]/90 active:scale-95 sm:h-10"
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4 shrink-0 text-blush" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0 text-blush/75" aria-hidden="true" />
          )}
          <span className="hidden max-w-[130px] truncate sm:inline">
            {isPlaying ? config.title : 'Music Off'}
          </span>
          <Music2
            className={`hidden h-3.5 w-3.5 shrink-0 text-gold transition-opacity sm:block ${
              isPlaying ? 'opacity-100' : 'opacity-45'
            }`}
            aria-hidden="true"
          />
        </button>
      </div>
    </>
  );
}
