import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Video, Instagram, Youtube } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContentPillarsSectionProps {
  className?: string;
}

const ContentPillarsSection = ({ className = '' }: ContentPillarsSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const circle1Ref = useRef<HTMLDivElement>(null);
  const circle2Ref = useRef<HTMLDivElement>(null);
  const circle3Ref = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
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
        { opacity: 0, y: '-10vh', scale: 1.06 },
        { opacity: 1, y: 0, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        circle1Ref.current,
        { opacity: 0, x: '-40vw', scale: 0.65, rotate: -10 },
        { opacity: 1, x: 0, scale: 1, rotate: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        circle2Ref.current,
        { opacity: 0, y: '40vh', scale: 0.65 },
        { opacity: 1, y: 0, scale: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        circle3Ref.current,
        { opacity: 0, x: '40vw', scale: 0.65, rotate: 10 },
        { opacity: 1, x: 0, scale: 1, rotate: 0, ease: 'none' },
        0.1
      );

      if (labelsRef.current) {
        const labels = labelsRef.current.querySelectorAll('.label');
        scrollTl.fromTo(
          labels,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, stagger: 0.02, ease: 'none' },
          0.15
        );
      }

      scrollTl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, ease: 'none' },
        0.2
      );

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [circle1Ref.current, circle2Ref.current, circle3Ref.current],
        { y: 0, scale: 1, opacity: 1 },
        { y: '-18vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (labelsRef.current) {
        const labels = labelsRef.current.querySelectorAll('.label');
        scrollTl.fromTo(
          labels,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, ease: 'power2.in' },
          0.75
        );
      }

      scrollTl.fromTo(
        buttonsRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: 20, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToVlogs = () => {
    const vlogSection = document.getElementById('vlogs-section');
    if (vlogSection) {
      vlogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReels = () => {
    const reelsSection = document.getElementById('reels-section');
    if (reelsSection) {
      reelsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToYouTube = () => {
    const youtubeSection = document.getElementById('youtube-section');
    if (youtubeSection) {
      youtubeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pillars = [
    { name: 'Lifestyle', image: '/images/tamanna-pool.jpg', ref: circle1Ref },
    { name: 'Travel', image: '/images/tamanna-beach.jpg', ref: circle2Ref },
    { name: 'College', image: '/images/tamanna-garden.png', ref: circle3Ref },
  ];

  return (
    <section
      ref={sectionRef}
      id="content-pillars"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img
          src="/images/tamanna-pool.jpg"
          alt="Tamanna Singh"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute top-[14vh] left-1/2 -translate-x-1/2 font-heading font-black text-white text-[clamp(48px,10vw,120px)] tracking-[-0.04em] text-shadow-hero"
        >
          I CREATE
        </h2>

        {/* Circles */}
        <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center gap-6 md:gap-12 lg:gap-20 px-4">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.name}
              ref={pillar.ref}
              className="relative group"
            >
              <div className="relative w-[26vw] h-[26vw] md:w-[16vw] md:h-[16vw] max-w-[200px] max-h-[200px] rounded-full overflow-hidden border-2 border-white/60 animate-breathe"
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <img
                  src={pillar.image}
                  alt={pillar.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-[15%] right-[15%] w-3 h-3 bg-[#FF4D7A] rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Labels */}
        <div
          ref={labelsRef}
          className="absolute top-[68vh] left-1/2 -translate-x-1/2 w-full flex items-center justify-center gap-6 md:gap-12 lg:gap-20 px-4"
        >
          {pillars.map((pillar) => (
            <span
              key={pillar.name}
              className="label text-white font-mono text-xs md:text-sm uppercase tracking-[0.08em] text-center w-[26vw] md:w-[16vw] max-w-[200px]"
            >
              {pillar.name}
            </span>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div
          ref={buttonsRef}
          className="absolute bottom-[8vh] left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4"
        >
          <button
            onClick={scrollToVlogs}
            className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white text-xs md:text-sm font-medium hover:bg-white/20 hover:border-white/50 transition-all"
          >
            <Video size={16} />
            <span className="hidden sm:inline">Vlogs</span>
          </button>
          <button
            onClick={scrollToReels}
            className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-xs md:text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all"
          >
            <Instagram size={16} />
            <span className="hidden sm:inline">Reels</span>
          </button>
          <button
            onClick={scrollToYouTube}
            className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-red-500 rounded-full text-white text-xs md:text-sm font-medium hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/30 transition-all"
          >
            <Youtube size={16} />
            <span className="hidden sm:inline">YouTube</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContentPillarsSection;
