import React, { useEffect, useRef, useState } from 'react';
import { Music, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { soundFx, type AudioPreferences } from '../services/sound';

interface AudioControlsProps {
  compact?: boolean;
}

export const AudioControls: React.FC<AudioControlsProps> = ({ compact = false }) => {
  const [prefs, setPrefs] = useState<AudioPreferences>(() => soundFx.getPreferences());
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return soundFx.subscribe(setPrefs);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const musicPct = Math.round(prefs.musicVolume * 100);
  const sfxPct = Math.round(prefs.sfxVolume * 100);

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => {
          soundFx.toggleMute();
          if (prefs.muted) soundFx.playClick();
        }}
        title={prefs.muted ? 'Unmute all audio' : 'Mute all audio'}
        aria-label={prefs.muted ? 'Unmute all audio' : 'Mute all audio'}
        className={`inline-flex items-center gap-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
          compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
        } ${
          prefs.muted
            ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
        }`}
      >
        {prefs.muted ? (
          <VolumeX className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
        )}
        <span className="hidden sm:inline">{prefs.muted ? 'Muted' : 'Audio'}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          soundFx.playClick();
          setOpen((v) => !v);
        }}
        title="Music & SFX volume controls"
        aria-label="Open audio volume controls"
        aria-expanded={open}
        className={`inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors ${
          compact ? 'p-1.5' : 'p-2'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-68 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-sm text-slate-900">Audio Settings</span>
            <button
              type="button"
              onClick={() => soundFx.toggleMute()}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                prefs.muted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {prefs.muted ? 'Unmute All' : 'Mute All'}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="cq-music-vol"
                className="font-semibold text-slate-700 inline-flex items-center gap-1.5"
              >
                <Music className="w-3.5 h-3.5 text-teal-600" />
                Music Volume
              </label>
              <span className="font-mono font-semibold text-slate-600 tabular-nums">
                {prefs.muted ? 'Muted' : `${musicPct}%`}
              </span>
            </div>
            <input
              id="cq-music-vol"
              type="range"
              min={0}
              max={100}
              value={musicPct}
              onChange={(e) => {
                const v = Number(e.target.value) / 100;
                if (prefs.muted && v > 0) soundFx.setMuted(false);
                soundFx.setMusicVolume(v);
              }}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="cq-sfx-vol"
                className="font-semibold text-slate-700 inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                Sound Effects
              </label>
              <span className="font-mono font-semibold text-slate-600 tabular-nums">
                {prefs.muted ? 'Muted' : `${sfxPct}%`}
              </span>
            </div>
            <input
              id="cq-sfx-vol"
              type="range"
              min={0}
              max={100}
              value={sfxPct}
              onChange={(e) => {
                const v = Number(e.target.value) / 100;
                if (prefs.muted && v > 0) soundFx.setMuted(false);
                soundFx.setSfxVolume(v);
              }}
              onPointerUp={() => soundFx.playClick()}
              onKeyUp={() => soundFx.playClick()}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
};
