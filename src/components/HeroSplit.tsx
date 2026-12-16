import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HERO_CONTENT } from '../data/portfolio';

const SPRING_CONFIG = { stiffness: 170, damping: 28, mass: 0.65 };

const PORTRAIT_EDGE_MASK: React.CSSProperties = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 100%)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
};

export function HeroSplit() {
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const introTimersRef = useRef<number[]>([]);

  // splitPercent: 0 = 100% software, 50 = 50/50 split, 100 = 100% hardware
  const splitTarget = useMotionValue(50);
  const smoothSplit = useSpring(splitTarget, SPRING_CONFIG);

  // Top software layer clips from the left up to splitPercent%
  const softwareClipPath = useTransform(smoothSplit, (v) => `inset(0 0 0 ${v.toFixed(2)}%)`);

  // Subtle opposite horizontal parallax (~16px)
  const portraitX = useTransform(smoothSplit, [0, 50, 100], [-16, 0, 16]);
  const copyX = useTransform(smoothSplit, [0, 50, 100], [12, 0, -12]);

  // Dynamic opposing typography fade
  const hardwareOpacity = useTransform(smoothSplit, [0, 30, 50, 100], [0.14, 0.55, 1, 1]);
  const softwareOpacity = useTransform(smoothSplit, [0, 50, 70, 100], [1, 1, 0.55, 0.14]);

  // Subtle accent underline scale under each heading
  const hardwareLineScale = useTransform(smoothSplit, [45, 85], [0.3, 1]);
  const softwareLineScale = useTransform(smoothSplit, [15, 55], [1, 0.3]);

  const cancelIntro = () => {
    for (const timer of introTimersRef.current) {
      window.clearTimeout(timer);
    }
    introTimersRef.current = [];
  };

  // Subtle one-time gentle spring reveal on first mount so visitors feel the interactivity
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const t1 = window.setTimeout(() => splitTarget.set(64), 380);
    const t2 = window.setTimeout(() => splitTarget.set(36), 920);
    const t3 = window.setTimeout(() => splitTarget.set(50), 1460);

    introTimersRef.current = [t1, t2, t3];
    return cancelIntro;
  }, [splitTarget]);

  const updateFromClientX = (clientX: number, bounds: DOMRect) => {
    cancelIntro();
    const rawNorm = (clientX - bounds.left) / bounds.width;
    const clamped = Math.max(0, Math.min(1, (rawNorm - 0.1) / 0.8));
    // Left side expands hardware (split -> 100); right side expands software (split -> 0)
    const nextSplit = (1 - clamped) * 100;
    splitTarget.set(nextSplit);
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    updateFromClientX(e.clientX, heroRef.current.getBoundingClientRect());
  };

  const handleHeroMouseLeave = () => {
    cancelIntro();
    splitTarget.set(50);
  };

  const handlePortraitPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    cancelIntro();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (portraitRef.current) {
      updateFromClientX(e.clientX, portraitRef.current.getBoundingClientRect());
    }
  };

  const handlePortraitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !portraitRef.current) return;
    updateFromClientX(e.clientX, portraitRef.current.getBoundingClientRect());
  };

  const handlePortraitPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      aria-label="Sivasankaran G — Hardware and Software Engineering Identity"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Balanced Editorial Frame: Portrait anchored flush to bottom border */}
        <div className="relative grid grid-cols-1 items-center gap-x-4 pt-6 pb-8 md:min-h-[min(64vh,490px)] md:grid-cols-[1fr_minmax(300px,min(56vh,420px))_1fr] md:pt-8 md:pb-0 lg:min-h-[min(68vh,540px)] lg:grid-cols-[1fr_minmax(380px,min(64vh,500px))_1fr]">
          {/* Left Copy — hardware */}
          <motion.div
            style={{ opacity: hardwareOpacity, x: copyX }}
            className="order-2 z-10 mt-5 text-center md:order-1 md:mt-0 md:pb-12 md:text-left lg:pb-14"
          >
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111111] md:text-4xl lg:text-5xl xl:text-[3.75rem]">
              {HERO_CONTENT.hardware.heading}
              <span className="text-[#C26D3A]">.</span>
            </h1>
            <motion.div
              style={{ scaleX: hardwareLineScale }}
              className="mx-auto mt-3.5 h-[2px] w-16 origin-center rounded-full bg-[#C26D3A] md:mx-0 md:origin-left"
            />
            <p className="mx-auto mt-4 max-w-[290px] text-[15px] leading-relaxed text-[#4B5563] md:mx-0 md:text-sm lg:text-[15px]">
              {HERO_CONTENT.hardware.subtitle}
            </p>
          </motion.div>

          {/* Center — Pure Interactive Split-Face Portrait */}
          <div className="order-1 relative flex items-end justify-center self-end md:order-2">
            <motion.div
              ref={portraitRef}
              style={{ x: portraitX, ...PORTRAIT_EDGE_MASK }}
              onPointerDown={handlePortraitPointerDown}
              onPointerMove={handlePortraitPointerMove}
              onPointerUp={handlePortraitPointerUp}
              onPointerCancel={handlePortraitPointerUp}
              className="relative aspect-square w-full max-w-[320px] touch-pan-y select-none sm:max-w-[380px] md:h-[min(56vh,420px)] md:w-[min(56vh,420px)] md:max-w-none lg:h-[min(64vh,500px)] lg:w-[min(64vh,500px)]"
            >
              {/* Base Layer: Hardware Portrait */}
              <div className="pointer-events-none absolute inset-0 bg-white">
                <picture className="block h-full w-full">
                  <source srcSet={HERO_CONTENT.hardwareImageWebp} type="image/webp" />
                  <img
                    src={HERO_CONTENT.hardwareImage}
                    alt="Sivasankaran G — Hardware and PCB engineering portrait"
                    width={1200}
                    height={1200}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    draggable={false}
                    className="h-full w-full object-contain object-bottom mix-blend-multiply brightness-[1.02] contrast-[1.02]"
                  />
                </picture>
              </div>

              {/* Top Layer: Software Portrait clipped dynamically */}
              <motion.div
                style={{ clipPath: softwareClipPath }}
                className="pointer-events-none absolute inset-0 bg-white will-change-[clip-path]"
              >
                <picture className="block h-full w-full">
                  <source srcSet={HERO_CONTENT.softwareImageWebp} type="image/webp" />
                  <img
                    src={HERO_CONTENT.softwareImage}
                    alt="Sivasankaran G — Software and robotics engineering portrait"
                    width={1200}
                    height={1200}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    draggable={false}
                    className="h-full w-full object-contain object-bottom mix-blend-multiply brightness-[1.02] contrast-[1.02]"
                  />
                </picture>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Copy — <software> */}
          <motion.div
            style={{ opacity: softwareOpacity, x: copyX }}
            className="order-3 z-10 mt-6 text-center md:mt-0 md:pb-12 md:text-right lg:pb-14"
          >
            <h2 className="font-mono text-3xl font-semibold tracking-[-0.03em] text-[#111111] md:text-3xl lg:text-4xl xl:text-[3.2rem]">
              <span className="text-[#0F766E]">&lt;</span>
              software
              <span className="text-[#0F766E]">&gt;</span>
            </h2>
            <motion.div
              style={{ scaleX: softwareLineScale }}
              className="mx-auto mt-3.5 h-[2px] w-16 origin-center rounded-full bg-[#0F766E] md:mr-0 md:ml-auto md:origin-right"
            />
            <p className="mx-auto mt-4 max-w-[290px] text-[15px] leading-relaxed text-[#4B5563] md:mr-0 md:ml-auto md:text-sm lg:text-[15px]">
              {HERO_CONTENT.software.subtitle}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
