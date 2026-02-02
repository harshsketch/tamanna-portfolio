import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Youtube, ArrowLeft, ExternalLink, Eye, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface YouTubeSectionProps {
  className?: string;
}

// All YouTube videos from Tamanna's channel
const allYouTubeVideos = [
  {
    id: 'qIYLF6ZuDvA',
    title: 'Is 2025 really the WORST year??',
    views: '189 views',
    duration: '19:29',
    date: '1 month ago'
  },
  {
    id: 'IHfMkb1gt00',
    title: 'Subah se kuch khaane nahi mila hume',
    views: '99 views',
    duration: '14:40',
    date: '1 month ago'
  },
  {
    id: 'acxC7Ti6-iQ',
    title: 'Last minute pe mummy ke suit ne bacha liya | Shaadi Vlog Part 2',
    views: '253 views',
    duration: '15:51',
    date: '1 month ago'
  },
  {
    id: 'VYiakrf5bG0',
    title: 'Every BIHARI wedding ever',
    views: '281 views',
    duration: '12:47',
    date: '1 month ago'
  },
  {
    id: 'sS9NEcZPOOA',
    title: 'Pehli baar itni raat ko ghumne nikle hum | Girls nightout Part 2',
    views: '137 views',
    duration: '13:16',
    date: '1 month ago'
  },
  {
    id: 'xlH2wm9H_iM',
    title: 'Ex Roommate se meetup hogaya | Part 1',
    views: '176 views',
    duration: '16:16',
    date: '1 month ago'
  },
  {
    id: '-nvFjRsc-KM',
    title: 'Yeh konsi jagah aagye hum',
    views: '208 views',
    duration: '18:00',
    date: '1 month ago'
  },
  {
    id: '6fG55VMDbek',
    title: 'Our First college Diwali Party | SRM UNIVERSITY KTR',
    views: '386 views',
    duration: '17:51',
    date: '3 months ago'
  },
  {
    id: '7mpxeV8wsPQ',
    title: 'Worst Experience in Pondicherry',
    views: '224 views',
    duration: '5:31',
    date: '3 months ago'
  },
  {
    id: 'oU0zBUTnfII',
    title: 'Whole TRIP plan changed Suddenly | KERALA TRIP WITH FAMILY',
    views: '387 views',
    duration: '18:57',
    date: '3 months ago'
  },
  {
    id: 'UX9s1Z_dbpU',
    title: 'Language Barrier in KANYAKUMARI | Family Trip',
    views: '185 views',
    duration: '17:17',
    date: '3 months ago'
  },
  {
    id: 'hI-_eOpw17M',
    title: 'College Fest at SRM KTR | Ahsaas Channa, Madhur Virli, Anuj Rehan | AARUUSH 2025',
    views: '632 views',
    duration: '19:29',
    date: '4 months ago'
  },
  {
    id: 'lTUg9_aaYyM',
    title: 'First Nightout with friends in COLLEGE (all plans flopped) | College Life',
    views: '571 views',
    duration: '17:52',
    date: '5 months ago'
  },
  {
    id: '6T1lGBOn_yw',
    title: 'THINGS TO KNOW BEFORE STARTING COLLEGE',
    views: '639 views',
    duration: '21:03',
    date: '5 months ago'
  },
  {
    id: 'pCCz_Xlidtw',
    title: 'Most affordable Education Loan In INDIA 2025 | Lowest interest rate guaranteed',
    views: '440 views',
    duration: '10:41',
    date: '6 months ago'
  },
  {
    id: 'ChEvT7zqrxI',
    title: 'HOSTEL PACKING ESSENTIALS | Everything you need to bring to college & hostel | SRM UNIVERSITY',
    views: '5,940 views',
    duration: '19:29',
    date: '6 months ago'
  }
];

const YouTubeSection = ({ className = '' }: YouTubeSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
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

      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems && statItems.length > 0) {
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const videoCards = videosRef.current?.querySelectorAll('.youtube-card');
      if (videoCards && videoCards.length > 0) {
        gsap.fromTo(
          videoCards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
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

  const stats = [
    { label: 'Subscribers', value: '870+' },
    { label: 'Videos', value: '63' },
    { label: 'Views', value: '50K+' }
  ];

  return (
    <section
      ref={sectionRef}
      id="youtube-section"
      className={`relative w-full min-h-screen bg-[#0f0f0f] py-16 md:py-24 ${className}`}
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-red-600/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headingRef} className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={scrollBack}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <Youtube size={28} className="text-red-500" />
                <h2 className="font-heading font-black text-white text-[clamp(32px,5vw,56px)] tracking-[-0.04em]">
                  YouTube
                </h2>
              </div>
              <p className="text-gray-400 text-sm md:text-base">
                @tamannasingh17 • All my videos in one place
              </p>
            </div>
          </div>
          <a
            href="https://youtube.com/@tamannasingh17"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-red-500 rounded-full text-white text-sm font-medium hover:bg-red-600 transition-colors w-fit"
          >
            <ExternalLink size={16} />
            Visit Channel
          </a>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="flex items-center gap-6 md:gap-10 mb-10 pb-10 border-b border-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center">
              <div className="font-heading font-bold text-white text-2xl md:text-3xl">{stat.value}</div>
              <div className="text-gray-500 text-xs md:text-sm font-mono uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Videos Grid */}
        <div
          ref={videosRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
        >
          {allYouTubeVideos.map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-card group relative bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10"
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
                  <div className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/30">
                    <Play size={24} className="text-white ml-1" fill="white" />
                  </div>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded font-mono flex items-center gap-1">
                  <Clock size={10} />
                  {video.duration}
                </div>
              </div>
              {/* Info */}
              <div className="p-3">
                <h3 className="text-white font-medium text-sm line-clamp-2 group-hover:text-red-400 transition-colors leading-snug mb-2">
                  {video.title}
                </h3>
                <div className="flex items-center justify-between text-gray-500 text-xs">
                  <span className="flex items-center gap-1">
                    <Eye size={12} />
                    {video.views}
                  </span>
                  <span className="font-mono">{video.date}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;
