import React, { useRef, useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface HoloTiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  interactive?: boolean;
}

export const HoloTiltCard: React.FC<HoloTiltCardProps> = ({
  children,
  className = '',
  glowColor = '#a855f7',
  maxTilt = 12,
  interactive = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactive) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY });
    setGlare({ x: glareX, y: glareY, opacity: 0.35 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className="h-full w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
          mass: 0.5,
        }}
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: isHovered
            ? `0 20px 40px -15px ${glowColor}35, 0 0 25px 2px ${glowColor}25`
            : 'none',
        }}
        className={`relative overflow-hidden rounded-2xl transition-shadow duration-300 ${className}`}
      >
        {/* Prismatic rainbow edge reflection when hovered */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 z-30 rounded-2xl transition-opacity duration-300"
            style={{
              padding: '1.5px',
              background: `linear-gradient(${120 + tilt.y * 5}deg, ${glowColor}80, rgba(100,255,218,0.7), rgba(255,107,157,0.7), ${glowColor}80)`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        )}

        {/* Dynamic Specular Light Glare following cursor */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 260px at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 80%)`,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Holographic Iridescent Shimmer Sheen */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 z-10 opacity-20 transition-opacity duration-300"
            style={{
              background: `linear-gradient(${tilt.x * 8 + 45}deg, transparent 20%, rgba(100,255,218,0.5) 40%, rgba(168,85,247,0.5) 60%, rgba(255,107,157,0.5) 80%, transparent 100%)`,
              mixBlendMode: 'color-dodge',
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

