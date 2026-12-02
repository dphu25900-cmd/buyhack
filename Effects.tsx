import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Neon progress bar pinned to the very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX: width }}
      className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-violet shadow-[0_0_14px_rgba(182,255,60,0.7)]"
    />
  );
}

/** Soft neon blob that follows the cursor (desktop only, cheap + pointer-events-none). */
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setActive(true);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-0 hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[90px] transition-opacity duration-500 md:block"
      style={{
        left: pos.x,
        top: pos.y,
        background:
          'radial-gradient(circle, rgba(182,255,60,0.30) 0%, rgba(255,79,163,0.16) 45%, transparent 70%)',
      }}
    />
  );
}

/** Floating sticker-style badges — pure CSS loops, no JS per frame. */
export function FloatingStickers() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
      <span className="animate-float-slow absolute left-[6%] top-[22%] rotate-[-12deg] text-3xl opacity-70">🎮</span>
      <span className="animate-float-slower absolute right-[8%] top-[30%] rotate-[14deg] text-3xl opacity-60">⚡</span>
      <span className="animate-float-slow absolute left-[14%] bottom-[16%] rotate-[8deg] text-2xl opacity-50">🐱</span>
    </div>
  );
}
