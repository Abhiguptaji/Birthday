import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Music2,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { MusicConfig } from '../config/birthdayConfig';
import { ROMANTIC_EASE } from '../animations/variants';

interface MusicPlayerProps {
  config: MusicConfig;
  isPlaying: boolean;
  onTogglePlay: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  visible: boolean;
}

const LULLABY_SEQUENCE: Array<{ notes: number[]; melody: number }> = [
  { notes: [523.25, 659.25, 783.99, 987.77], melody: 1046.5 },
  { notes: [440.0, 523.25, 659.25, 783.99], melody: 987.77 },
  { notes: [349.23, 440.0, 523.25, 659.25], melody: 880.0 },
  { notes: [392.0, 493.88, 587.33, 783.99], melody: 783.99 },
];

export function MusicPlayer({
  config,
  isPlaying,
  onTogglePlay,
  motionPaused,
  onToggleMotion,
  visible,
}: MusicPlayerProps) {
  const tracks = config.tracks;
  const [selectedTrackId, setSelectedTrackId] = useState(
    config.defaultTrackId || tracks[0]?.id || '',
  );
  const [volume, setVolume] = useState(Math.min(Math.max(config.volume ?? 0.65, 0), 1));
  const [panelOpen, setPanelOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const chordIndexRef = useRef(0);

  const activeTrack =
    tracks.find((t) => t.id === selectedTrackId) ?? tracks[0] ?? null;
  const hasAudioFile = Boolean(activeTrack?.audioSrc && activeTrack.audioSrc.trim().length > 0);

  // Sync HTML5 audio element (never restarts when scrolling or moving across scenes)
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;

    if (!hasAudioFile) {
      el.pause();
      return;
    }

    if (isPlaying) {
      el.play().catch(() => {
        // Ignore browser autoplay rejection before explicit interaction
      });
    } else {
      el.pause();
    }
  }, [hasAudioFile, isPlaying, volume, activeTrack?.audioSrc]);

  // Trigger audio playback synchronously inside user tap gesture (iOS Safari / Android Chrome)
  useEffect(() => {
    const onGestureStart = () => {
      const el = audioRef.current;
      if (!el || !hasAudioFile) return;
      el.volume = volume;
      el.play().catch(() => {});
    };
    window.addEventListener('birthday-play-audio', onGestureStart);
    return () => window.removeEventListener('birthday-play-audio', onGestureStart);
  }, [hasAudioFile, volume]);

  // Built-in gentle Web Audio music-box lullaby track
  useEffect(() => {
    if (hasAudioFile) return;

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

      const masterGain = volume * 0.14;
      const now = ctxRef.current.currentTime;

      chord.notes.forEach((freq, idx) => {
        const osc = ctxRef.current!.createOscillator();
        const overtone = ctxRef.current!.createOscillator();
        const gain = ctxRef.current!.createGain();
        const start = now + idx * 0.34;
        const end = start + 2.35;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(Math.max(masterGain, 0.0002), start + 0.045);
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

      const melOsc = ctxRef.current.createOscillator();
      const melGain = ctxRef.current.createGain();
      const melStart = now + 1.15;
      const melEnd = melStart + 2.1;
      melOsc.type = 'sine';
      melOsc.frequency.setValueAtTime(chord.melody, melStart);
      melGain.gain.setValueAtTime(0.0001, melStart);
      melGain.gain.exponentialRampToValueAtTime(Math.max(masterGain * 0.72, 0.0002), melStart + 0.05);
      melGain.gain.exponentialRampToValueAtTime(0.0001, melEnd);
      melOsc.connect(melGain);
      melGain.connect(ctxRef.current.destination);
      melOsc.start(melStart);
      melOsc.stop(melEnd + 0.05);
    };

    playChord();
    timerRef.current = window.setInterval(playChord, 2800);

    return stopSynth;
  }, [hasAudioFile, isPlaying, volume]);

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

  const handleSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId);
    if (!isPlaying) {
      onTogglePlay();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={hasAudioFile ? activeTrack?.audioSrc : undefined}
        loop
        preload="auto"
        playsInline
      />

      {visible && config.enabled && (
        <div
          className="safe-top safe-right fixed top-0 right-0 z-40 flex flex-col items-end gap-2 sm:pt-5 sm:pr-5"
          role="region"
          aria-label="Ambient experience controls"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Motion Pause/Resume */}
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

            {/* Play/Pause with live equalizer status indicator */}
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              title={
                activeTrack
                  ? `${isPlaying ? 'Pause' : 'Play'} ${activeTrack.title}`
                  : 'Toggle music'
              }
              className="glass-dark flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 text-xs font-medium tracking-wide text-cream transition hover:border-blush/45 hover:bg-[#3a1a33]/90 active:scale-95 sm:h-10"
            >
              {isPlaying && volume > 0 ? (
                <Volume2 className="h-4 w-4 shrink-0 text-blush" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 shrink-0 text-blush/75" aria-hidden="true" />
              )}
              <span className="hidden max-w-[116px] truncate sm:inline">
                {isPlaying ? activeTrack?.title ?? 'Playing' : 'Music Off'}
              </span>
              {/* Live 3-bar status indicator */}
              <span className="hidden items-end gap-[2px] h-3.5 sm:flex" aria-hidden="true">
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2.5px] rounded-full bg-gold transition-all duration-300 ${
                      isPlaying && !motionPaused
                        ? 'animate-eq-bar'
                        : isPlaying
                          ? 'h-2.5 opacity-90'
                          : 'h-1 opacity-35'
                    }`}
                    style={{
                      height: isPlaying ? undefined : '4px',
                      animationDelay: `${bar * 0.18}s`,
                    }}
                  />
                ))}
              </span>
            </button>

            {/* Sound Settings / Volume & Track Drawer Button */}
            <button
              type="button"
              onClick={() => setPanelOpen((o) => !o)}
              aria-expanded={panelOpen}
              aria-label="Open sound settings"
              title="Volume & tracks"
              className="glass-dark flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-blush-soft transition hover:border-blush/45 hover:bg-[#3a1a33]/90 active:scale-95 sm:h-10 sm:w-10"
            >
              {panelOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Expandable Volume & Track Selection Popover */}
          <AnimatePresence>
            {panelOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.22, ease: ROMANTIC_EASE }}
                className="glass-dark w-[min(86vw,256px)] rounded-2xl p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                    <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Sound & Volume
                  </span>
                  <span className="text-[11px] font-medium text-blush-soft/80 tabular-nums">
                    {Math.round(volume * 100)}%
                  </span>
                </div>

                {/* Volume Slider */}
                <div className="mt-3 flex items-center gap-2.5">
                  <VolumeX className="h-3.5 w-3.5 shrink-0 text-blush/65" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Music volume"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-blush/25 accent-[#e892aa]"
                  />
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-blush" aria-hidden="true" />
                </div>

                {/* Optional Track Switcher */}
                {tracks.length > 1 && (
                  <div className="mt-4 border-t border-white/12 pt-3">
                    <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-blush/70 uppercase">
                      Select Track
                    </p>
                    <div className="space-y-1.5">
                      {tracks.map((track) => {
                        const selected = track.id === activeTrack?.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => handleSelectTrack(track.id)}
                            className={`flex min-h-10 w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                              selected
                                ? 'bg-rose/35 text-white ring-1 ring-blush/35'
                                : 'text-blush-soft/80 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium">{track.title}</p>
                              {track.artist && (
                                <p className="truncate text-[10px] text-blush/70">
                                  {track.artist}
                                </p>
                              )}
                            </div>
                            {selected && isPlaying && (
                              <span className="ml-2 h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_8px_#e5c38a]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
