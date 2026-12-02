import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Pause, Volume2 } from 'lucide-react';
import { sfx } from '../lib/audio';

const TRACK = {
  src: '/music/bgm.mp3',
  title: 'Như Người Lại Nói Đâu',
  artist: 'LKN x Zang',
};

const LS_MUSIC = 'nekohack.music.v1';

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [showHint, setShowHint] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.loop = true;
  }, [volume]);

  useEffect(() => {
    let dismissed = false;
    try {
      if (localStorage.getItem(LS_MUSIC) === 'off') dismissed = true;
    } catch {
      /* ignore */
    }
    if (dismissed) return;
    const t = setTimeout(() => setShowHint(true), 2200);
    return () => clearTimeout(t);
  }, []);

  const start = async () => {
    const el = audioRef.current;
    if (!el) return;
    try {
      el.volume = volume;
      await el.play();
      setPlaying(true);
      setShowHint(false);
      try {
        localStorage.setItem(LS_MUSIC, 'on');
      } catch {
        /* ignore */
      }
    } catch {
      setPlaying(false);
    }
  };

  const stop = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    setPlaying(false);
    try {
      localStorage.setItem(LS_MUSIC, 'off');
    } catch {
      /* ignore */
    }
  };

  const toggle = () => {
    sfx.play('click');
    if (playing) stop();
    else void start();
  };

  return (
    <div className="fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showHint && !playing && (
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="max-w-[220px] rounded-2xl border border-primary/40 bg-surface-dark/95 px-3.5 py-2.5 shadow-[0_0_30px_rgba(182,255,60,0.22)] backdrop-blur"
          >
            <p className="text-[0.74rem] font-bold leading-snug text-text-white">Bật nhạc cho có không khí 🎧</p>
            <p className="mt-0.5 text-[0.66rem] leading-snug text-text-dark">Nhạc nền nhẹ, có nút tắt bất cứ lúc nào.</p>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => {
                  void start();
                  setShowHint(false);
                }}
                className="rounded-full bg-primary px-3 py-1 text-[0.68rem] font-bold text-[#06050c]"
              >
                Bật nhạc
              </button>
              <button
                onClick={() => {
                  setShowHint(false);
                  stop();
                }}
                className="rounded-full border border-white/15 px-3 py-1 text-[0.68rem] text-text-dark hover:text-white"
              >
                Không cần
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="w-[210px] rounded-2xl border border-white/12 bg-surface-dark/95 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.6)] backdrop-blur"
          >
            <p className="truncate text-[0.76rem] font-bold text-text-white">{TRACK.title}</p>
            <p className="truncate text-[0.66rem] text-text-dark">{TRACK.artist}</p>
            <div className="mt-2.5 flex items-center gap-2">
              <Volume2 size={13} className="shrink-0 text-primary" />
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(volume * 100)}
                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#b6ff3c]"
                aria-label="Âm lượng"
              />
            </div>
            <p className="mt-2 text-[0.62rem] leading-snug text-text-dark">
              {playing ? 'Đang phát · bấm nút để tạm dừng' : 'Đang tắt · bấm nút để phát'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            setExpanded((v) => !v);
            sfx.play('click');
          }}
          aria-label="Tuỳ chọn nhạc"
          className="grid h-8 w-8 place-items-center rounded-full border border-white/12 bg-black/50 text-text-dark backdrop-blur transition hover:text-primary"
        >
          <Volume2 size={13} />
        </button>
        <motion.button
          onClick={toggle}
          aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'}
          whileTap={{ scale: 0.92 }}
          className={`relative grid h-12 w-12 place-items-center rounded-full border-2 transition ${
            playing
              ? 'border-primary bg-primary text-[#06050c] shadow-[0_0_26px_rgba(182,255,60,0.55)]'
              : 'border-primary/40 bg-black/60 text-primary'
          } backdrop-blur`}
        >
          {playing ? (
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="grid place-items-center"
            >
              <Pause size={18} fill="currentColor" />
            </motion.span>
          ) : (
            <Music2 size={18} className={showHint ? 'animate-bounce' : ''} />
          )}
          {playing && (
            <>
              <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-primary/40" />
              <span className="pointer-events-none absolute -inset-1 rounded-full border border-primary/20" />
            </>
          )}
        </motion.button>
      </div>

      <audio ref={audioRef} src={TRACK.src} preload="none" loop />
    </div>
  );
}
