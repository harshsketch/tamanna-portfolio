import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CollaborationSectionProps {
  className?: string;
}

const CollaborationSection = ({ className = '' }: CollaborationSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const microRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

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
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 0, scale: 1.22, y: '12vh' },
        { opacity: 1, scale: 1, y: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        pillsRef.current,
        { opacity: 0, x: '-18vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        circleRef.current,
        { opacity: 0, scale: 0.7, rotate: 12 },
        { opacity: 1, scale: 1, rotate: 0, ease: 'none' },
        0.15
      );

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 0, y: '18vh' },
        { opacity: 1, y: 0, ease: 'none' },
        0.2
      );

      scrollTl.fromTo(
        microRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'none' },
        0.25
      );

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-14vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [pillsRef.current, circleRef.current, ctaRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.8
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="collaboration"
      className={`section-pinned ${className}`}
    >
      {/* Background Image - Real Photo */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img
          src="/images/tamanna-pool.jpg"
          alt="Tamanna Singh"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {/* Top-left pills */}
        <div
          ref={pillsRef}
          className="absolute left-[6vw] top-[10vh] flex flex-col gap-3"
        >
          <span className="pill pill-pink flex items-center gap-2">
            <Sparkles size={14} />
            Collaboration
          </span>
          <span className="pill pill-white">Brand Partnerships</span>
        </div>

        {/* Top-right circle label */}
        <div
          ref={circleRef}
          className="absolute right-[6vw] top-[10vh] animate-float"
        >
          <div className="circle-ring w-28 h-28 md:w-32 md:h-32 bg-white/10 backdrop-blur-sm">
            <span className="text-white text-xs md:text-sm font-mono uppercase tracking-wider text-center leading-tight">
              Open to<br />ideas
            </span>
          </div>
        </div>

        {/* Center headline */}
        <h2
          ref={headlineRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 font-heading font-black text-white text-[clamp(48px,12vw,140px)] tracking-[-0.05em] text-shadow-hero text-center"
        >
          LET&apos;S WORK
        </h2>

        {/* Bottom-right CTA pill */}
        <button
          ref={ctaRef}
          onClick={scrollToContact}
          className="absolute right-[6vw] bottom-[10vh] pill pill-pink gap-2 group animate-pulse-soft"
        >
          Start a project
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>

        {/* Bottom-left microcopy */}
        <p
          ref={microRef}
          className="absolute left-[6vw] bottom-[10vh] text-white/70 text-xs md:text-sm font-mono flex items-center gap-2"
        >
          <Mail size={14} />
          hello@tamanna.studio
        </p>
      </div>
    </section>
  );
};

export default CollaborationSection;
