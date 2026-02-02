import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Video, ArrowLeft } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface VlogsSectionProps {
  className?: string;
}

// Vlog style videos from Tamanna's channel
const vlogVideos = [
  {
    id: 'qIYLF6ZuDvA',
    title: 'Is 2025 really the WORST year??',
    views: '189 views',
    duration: '19:29',
    type: 'Lifestyle'
  },
  {
    id: 'acxC7Ti6-iQ',
    title: 'Last minute pe mummy ke suit ne bacha liya | Shaadi Vlog Part 2',
    views: '253 views',
    duration: '15:51',
    type: 'Wedding'
  },
  {
    id: 'VYiakrf5bG0',
    title: 'Every BIHARI wedding ever',
    views: '281 views',
    duration: '12:47',
    type: 'Wedding'
  },
  {
    id: 'sS9NEcZPOOA',
    title: 'Pehli baar itni raat ko ghumne nikle hum | Girls nightout Part 2',
    views: '137 views',
    duration: '13:16',
    type: 'Vlog'
  },
  {
    id: 'xlH2wm9H_iM',
    title: 'Ex Roommate se meetup hogaya | Part 1',
    views: '176 views',
    duration: '16:16',
    type: 'Vlog'
  },
  {
    id: '-nvFjRsc-KM',
    title: 'Yeh konsi jagah aagye hum',
    views: '208 views',
    duration: '18:00',
    type: 'Travel'
  },
  {
    id: '6fG55VMDbek',
    title: 'Our First college Diwali Party | SRM UNIVERSITY KTR',
    views: '386 views',
    duration: '17:51',
    type: 'College'
  },
  {
    id: '7mpxeV8wsPQ',
    title: 'Worst Experience in Pondicherry',
    views: '224 views',
    duration: '5:31',
    type: 'Travel'
  },
  {
    id: 'oU0zBUTnfII',
    title: 'Whole TRIP plan changed Suddenly | KERALA TRIP WITH FAMILY',
    views: '387 views',
    duration: '18:57',
    type: 'Travel'
  }
];

const VlogsSection = ({ className = '' }: VlogsSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const videoCards = videosRef.current?.querySelectorAll('.vlog-card');
      if (videoCards && videoCards.length > 0) {
        gsap.fromTo(
          videoCards,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: videosRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollBack = () => {
    const contentPillars = document.getElementById('content-pillars');
    if (contentPillars) {
      contentPillars.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="vlogs-section"
      className={`relative w-full min-h-screen bg-[#0a0a0c] py-16 md:py-24 ${className}`}
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headingRef} className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={scrollBack}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <Video size={24} className="text-[#FF4D7A]" />
                <h2 className="font-heading font-black text-white text-[clamp(32px,5vw,56px)] tracking-[-0.04em]">
                  My Vlogs
                </h2>
              </div>
              <p className="text-gray-400 text-sm md:text-base">
                Lifestyle, Travel & College moments
              </p>
            </div>
          </div>
          <a
            href="https://youtube.com/@tamannasingh17"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-red-500 rounded-full text-white text-sm font-medium hover:bg-red-600 transition-colors"
          >
            <Play size={16} fill="white" />
            Watch All
          </a>
        </div>

        {/* Videos Grid */}
        <div
          ref={videosRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {vlogVideos.map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="vlog-card group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#FF4D7A]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#FF4D7A]/10"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#FF4D7A] flex items-center justify-center shadow-lg shadow-[#FF4D7A]/30">
                    <Play size={28} className="text-white ml-1" fill="white" />
                  </div>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded font-mono">
                  {video.duration}
                </div>
                {/* Type badge */}
                <div className="absolute top-3 left-3 bg-[#FF4D7A]/90 text-white text-xs px-2 py-1 rounded-full font-medium">
                  {video.type}
                </div>
              </div>
              {/* Info */}
              <div className="p-4">
                <h3 className="text-white font-medium text-sm line-clamp-2 group-hover:text-[#FF4D7A] transition-colors leading-snug">
                  {video.title}
                </h3>
                <p className="text-gray-500 text-xs mt-2 font-mono">{video.views}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile Watch All Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <a
            href="https://youtube.com/@tamannasingh17"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-red-500 rounded-full text-white font-medium"
          >
            <Play size={18} fill="white" />
            Watch All on YouTube
          </a>
        </div>
      </div>
    </section>
  );
};

export default VlogsSection;
