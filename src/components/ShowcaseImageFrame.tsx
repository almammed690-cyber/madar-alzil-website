import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { computePointerSpotlight, computeSubtleTilt } from '../utils/quoteUtils';

interface ShowcaseImageFrameProps {
  id?: string;
  children: ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
  enableDepth?: boolean;
}

const SPRING_CONFIG = { stiffness: 175, damping: 24, mass: 0.65 };
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ShowcaseImageFrame({
  id,
  children,
  className = '',
  delayMs = 0,
  immediate = false,
  enableDepth = true,
}: ShowcaseImageFrameProps) {
  const depthRef = useRef<HTMLDivElement | null>(null);
  const canUsePointerTiltRef = useRef<boolean>(false);
  const [isRevealed, setIsRevealed] = useState<boolean>(immediate);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawLiftY = useMotionValue(0);
  const rawSpotX = useMotionValue(50);
  const rawSpotY = useMotionValue(50);
  const rawSheen = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);
  const y = useSpring(rawLiftY, SPRING_CONFIG);
  const spotX = useSpring(rawSpotX, SPRING_CONFIG);
  const spotY = useSpring(rawSpotY, SPRING_CONFIG);
  const sheenOpacity = useSpring(rawSheen, { stiffness: 200, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(400px circle at ${spotX}% ${spotY}%, rgba(221, 187, 116, 0.24), rgba(221, 187, 116, 0.06) 42%, transparent 70%)`;

  const [canUsePointerTilt, setCanUsePointerTilt] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fineHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const enabled = Boolean(enableDepth && fineHover && !reduced);
    canUsePointerTiltRef.current = enabled;
    setCanUsePointerTilt(enabled);
    if (reduced) {
      setIsRevealed(true);
    }
  }, [enableDepth]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canUsePointerTiltRef.current || !depthRef.current) return;
    const rect = depthRef.current.getBoundingClientRect();
    const { rotateX: rx, rotateY: ry } = computeSubtleTilt(e.clientX, e.clientY, rect, 3.2);
    const { xPercent, yPercent } = computePointerSpotlight(e.clientX, e.clientY, rect);
    rawRotateX.set(rx);
    rawRotateY.set(ry);
    rawLiftY.set(-5);
    rawSpotX.set(xPercent);
    rawSpotY.set(yPercent);
    rawSheen.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawLiftY.set(0);
    rawSheen.set(0);
  };

  const clampedDelaySec = Math.min(Math.max(delayMs, 0), 220) / 1000;

  return (
    <motion.article
      id={id}
      data-revealed={isRevealed ? 'true' : 'false'}
      initial={immediate ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay: immediate ? 0 : clampedDelaySec,
        ease: REVEAL_EASE,
      }}
      onViewportEnter={() => setIsRevealed(true)}
      className={`${canUsePointerTilt ? '[perspective:1200px] ' : ''}${className}`}
    >
      <motion.div
        ref={depthRef}
        onPointerMove={canUsePointerTilt ? handlePointerMove : undefined}
        onPointerLeave={canUsePointerTilt ? handlePointerLeave : undefined}
        style={
          canUsePointerTilt
            ? {
                rotateX,
                rotateY,
                y,
              }
            : undefined
        }
        className="image-depth-card relative h-full flex flex-col"
      >
        {children}

        {canUsePointerTilt && (
          <motion.div
            aria-hidden="true"
            style={{
              background: sheenBackground,
              opacity: sheenOpacity,
            }}
            className="pointer-events-none absolute inset-0 rounded-lg z-10"
          />
        )}
      </motion.div>
    </motion.article>
  );
}
