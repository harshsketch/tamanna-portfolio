import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const microRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background fade in
      tl.fromTo(
        bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 }
      );

      // Headline character animation
      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char');
        tl.fromTo(
          chars,
          { opacity: 0, y: 24, rotateX: 55 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.02 },
          '-=0.3'
        );
      }

      // Pills stagger
      if (pillsRef.current) {
        const pills = pillsRef.current.querySelectorAll('.pill');
        tl.fromTo(
          pills,
          { opacity: 0, x: -40, scale: 0.92 },
          { opacity: 1, x: 0, scale: 1, duration: 0.5, stagger: 0.1 },
          '-=0.4'
        );
      }

      // Circle label
      tl.fromTo(
        circleRef.current,
        { opacity: 0, scale: 0.6, rotate: -12 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.6 },
        '-=0.3'
      );

      // CTA pill
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.3'
      );

      // Microcopy
      tl.fromTo(
        microRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        '-=0.2'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([headlineRef.current, pillsRef.current, circleRef.current, ctaRef.current, microRef.current], {
              opacity: 1, x: 0, y: 0, scale: 1, rotate: 0
            });
          }
        },
      });

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        pillsRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        circleRef.current,
        { x: 0, rotate: 0, opacity: 1 },
        { x: '18vw', rotate: 18, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const workSection = document.getElementById('content-pillars');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headlineText = 'HELLO';
  const chars = headlineText.split('').map((char, i) => (
    <span key={i} className="char inline-block" style={{ transformStyle: 'preserve-3d' }}>
      {char}
    </span>
  ));

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned ${className}`}
    >
      {/* Background Image - Real Photo */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/tamanna-beach.jpg"
          alt="Tamanna Singh at beach"
          className="w-full h-full object-cover object-top"
        />
        <div className="vignette-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {/* Top-left pills cluster */}
        <div
          ref={pillsRef}
          className="absolute left-[6vw] top-[10vh] flex flex-col gap-3"
        >
          <span className="pill pill-pink">Tamanna Singh</span>
          <span className="pill pill-white">Content Creator</span>
          <span className="pill pill-white">SRM University</span>
        </div>

        {/* Top-right circle label */}
        <div
          ref={circleRef}
          className="absolute right-[6vw] top-[10vh] animate-float"
        >
          <div className="circle-ring w-24 h-24 md:w-28 md:h-28 bg-white/10 backdrop-blur-sm">
            <span className="text-white text-xs md:text-sm font-mono uppercase tracking-wider text-center leading-tight">
              870+<br />Subs
            </span>
          </div>
        </div>

        {/* Center headline */}
        <h1
          ref={headlineRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 font-heading font-black text-white text-[clamp(80px,15vw,180px)] tracking-[-0.05em] text-shadow-hero"
          style={{ perspective: '1000px' }}
        >
          {chars}
        </h1>

        {/* Bottom-right CTA pill */}
        <button
          ref={ctaRef}
          onClick={scrollToWork}
          className="absolute right-[6vw] bottom-[10vh] pill pill-pink gap-2 group animate-pulse-soft"
        >
          Explore
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>

        {/* Bottom-left microcopy */}
        <p
          ref={microRef}
          className="absolute left-[6vw] bottom-[10vh] text-white/70 text-xs md:text-sm font-mono"
        >
          Lifestyle • Travel • College Life
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
