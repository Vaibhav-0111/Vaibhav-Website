import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeScreenProps {
  onComplete: () => void;
}

export const WelcomeScreen = ({ onComplete }: WelcomeScreenProps) => {
  const [phase, setPhase] = useState<'drawing' | 'filling' | 'bar' | 'exit' | 'done'>('drawing');

  const finish = useCallback(() => {
    setPhase('done');
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Only "V" drawn with lines → fill → bar sweep → scale-exit
    const t1 = setTimeout(() => setPhase('filling'), 1400); // lines done
    const t2 = setTimeout(() => setPhase('bar'),     2100); // solid fill in
    const t3 = setTimeout(() => setPhase('exit'),    2700); // bar done
    const t4 = setTimeout(finish,                    3500); // exit + reveal
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [finish]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="welcome"
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* ── Logo ── */}
        <motion.div
          className="relative flex items-center justify-center"
          animate={
            phase === 'exit'
              ? { scale: 7, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={
            phase === 'exit'
              ? { duration: 0.72, ease: [0.4, 0, 0.2, 1] }
              : {}
          }
        >
          <svg
            width="180"
            height="160"
            viewBox="0 0 180 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* === OUTLINE phase: stroke lines draw themselves === */}
            {/* Left leg of V */}
            <motion.line
              x1="20" y1="15"
              x2="90" y2="148"
              stroke="#aaff00"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase === 'drawing' ? 1 : 1 }}
              transition={{ duration: 0.65, ease: 'easeInOut', delay: 0 }}
            />
            {/* Right leg of V */}
            <motion.line
              x1="160" y1="15"
              x2="90"  y2="148"
              stroke="#aaff00"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase === 'drawing' ? 1 : 1 }}
              transition={{ duration: 0.65, ease: 'easeInOut', delay: 0.4 }}
            />

            {/* === FILL phase: solid V polygon fades in === */}
            <motion.polygon
              points="20,15 45,15 90,135 135,15 160,15 90,155"
              fill="#aaff00"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'filling' || phase === 'bar' ? 1 : 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </svg>

          {/* Radial glow */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 260, height: 260,
              background: 'radial-gradient(circle, rgba(170,255,0,0.22) 0%, transparent 70%)',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
            }}
            animate={{ scale: [1, 1.18, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.3, repeat: Infinity }}
          />
        </motion.div>

        {/* ── Bottom progress bar sweeps left → right ── */}
        <motion.div
          className="absolute bottom-0 left-0 h-[3px]"
          style={{ background: '#aaff00', boxShadow: '0 0 14px #aaff00, 0 0 4px #fff' }}
          initial={{ width: '0%' }}
          animate={{ width: phase === 'bar' || phase === 'exit' ? '100%' : '0%' }}
          transition={{ duration: 0.52, ease: 'easeInOut' }}
        />

        {/* Subtle scanline texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.04) 3px,rgba(0,0,0,0.04) 4px)',
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};
