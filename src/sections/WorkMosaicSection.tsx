import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface WorkMosaicSectionProps {
  className?: string;
}

// Real YouTube videos from Tamanna's channel
const youtubeVideos = [
  {
    id: 'qIYLF6ZuDvA',
    title: 'Is 2025 really the WORST year??',
    views: '189 views',
    duration: '19:29'
  },
  {
    id: 'acxC7Ti6-iQ',
    title: 'Last minute pe mummy ke suit ne bacha liya | Shaadi Vlog',
    views: '253 views',
    duration: '15:51'
  },
  {
    id: 'VYiakrf5bG0',
    title: 'Every BIHARI wedding ever',
    views: '281 views',
    duration: '12:47'
  },
  {
    id: 'hI-_eOpw17M',
    title: 'College Fest at SRM KTR | Ahsaas Channa, Madhur Virli',
    views: '632 views',
    duration: '19:29'
  },
  {
    id: 'ChEvT7zqrxI',
    title: 'HOSTEL PACKING ESSENTIALS | SRM UNIVERSITY',
    views: '5,940 views',
    duration: '19:29'
  },
  {
    id: '6fG55VMDbek',
    title: 'Our First college Diwali Party | SRM UNIVERSITY KTR',
    views: '386 views',
    duration: '17:51'
  }
];

const WorkMosaicSection = ({ className = '' }: WorkMosaicSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);
  const sideLabelRef = useRef<HTMLDivElement>(null);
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
        { opacity: 0, x: '-18vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0
      );

      const videoCards = videosRef.current?.querySelectorAll('.video-card');
      if (videoCards) {
        scrollTl.fromTo(
          videoCards,
          { opacity: 0, y: '30vh', scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, stagger: 0.03, ease: 'none' },
          0.05
        );
      }

      scrollTl.fromTo(
        sideLabelRef.current,
        { opacity: 0, x: '6vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0.15
      );

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (videoCards) {
        scrollTl.fromTo(
          videoCards,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        sideLabelRef.current,
        { x: 0, opacity: 1 },
        { x: '6vw', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work-mosaic"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full bg-[#111216]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D7A]/10 via-transparent to-purple-500/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute left-[6vw] top-[12vh] font-heading font-black text-white text-[clamp(40px,8vw,100px)] tracking-[-0.04em]"
        >
          MY VIDEOS
        </h2>

        {/* YouTube Videos Grid */}
        <div
          ref={videosRef}
          className="absolute left-[6vw] right-[6vw] top-[28vh] bottom-[10vh] overflow-y-auto scrollbar-hide"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
            {youtubeVideos.map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="video-card group relative bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-[#FF4D7A]/50 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-[#FF4D7A] flex items-center justify-center">
                      <Play size={24} className="text-white ml-1" fill="white" />
                    </div>
                  </div>
                  {/* Duration badge */}
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded font-mono">
                    {video.duration}
                  </div>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="text-white font-medium text-sm line-clamp-2 group-hover:text-[#FF4D7A] transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-2 font-mono">{video.views}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Side Label */}
        <div
          ref={sideLabelRef}
          className="absolute right-[3.5vw] top-1/2 -translate-y-1/2 hidden lg:block"
        >
          <span
            className="text-white/40 font-mono text-xs uppercase tracking-[0.15em]"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            YouTube @tamannasingh17
          </span>
        </div>
      </div>
    </section>
  );
};

export default WorkMosaicSection;
