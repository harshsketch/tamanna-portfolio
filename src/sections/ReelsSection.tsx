import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Play, Heart, MessageCircle, ArrowLeft, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ReelsSectionProps {
  className?: string;
}

// Instagram Reels data - Using Tamanna's real photos as thumbnails
const reelsData = [
  {
    id: 'reel1',
    thumbnail: '/images/moment-1.png',
    title: 'Peace out ✌️😄',
    likes: '1.2K',
    comments: '45',
    views: '5.6K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel2',
    thumbnail: '/images/moment-2.png',
    title: 'Casual vibes 💛',
    likes: '892',
    comments: '32',
    views: '4.1K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel3',
    thumbnail: '/images/moment-3.png',
    title: 'Wedding ready 👰✨',
    likes: '2.5K',
    comments: '89',
    views: '12K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel4',
    thumbnail: '/images/moment-4.png',
    title: 'Traditional festive look 🌟',
    likes: '1.8K',
    comments: '67',
    views: '8.9K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel5',
    thumbnail: '/images/moment-5.jpg',
    title: 'Golden hour saree vibes 💫',
    likes: '3.2K',
    comments: '156',
    views: '18K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel6',
    thumbnail: '/images/tamanna-beach.jpg',
    title: 'Beach vibes 🌊✨',
    likes: '2.1K',
    comments: '78',
    views: '9.5K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel7',
    thumbnail: '/images/tamanna-pool.jpg',
    title: 'Resort life 🏖️',
    likes: '1.5K',
    comments: '52',
    views: '7.2K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel8',
    thumbnail: '/images/tamanna-garden.png',
    title: 'Peaceful moments 🌿',
    likes: '945',
    comments: '38',
    views: '4.7K',
    url: 'https://instagram.com/_tamannasingh17_'
  },
  {
    id: 'reel9',
    thumbnail: '/images/reel-challenge.png',
    title: '21 Day Challenge 💪',
    likes: '1.5K',
    comments: '42',
    views: '6.8K',
    url: 'https://instagram.com/_tamannasingh17_'
  }
];

const ReelsSection = ({ className = '' }: ReelsSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const reelsRef = useRef<HTMLDivElement>(null);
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

      const reelCards = reelsRef.current?.querySelectorAll('.reel-card');
      if (reelCards && reelCards.length > 0) {
        gsap.fromTo(
          reelCards,
          { opacity: 0, y: 50, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: reelsRef.current,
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
      id="reels-section"
      className={`relative w-full min-h-screen bg-black py-16 md:py-24 ${className}`}
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-pink-600/10" />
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
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Instagram size={18} className="text-white" />
                </div>
                <h2 className="font-heading font-black text-white text-[clamp(32px,5vw,56px)] tracking-[-0.04em]">
                  Reels
                </h2>
              </div>
              <p className="text-gray-400 text-sm md:text-base">
                @_tamannasingh17_ • Short & sweet moments
              </p>
            </div>
          </div>
          <a
            href="https://instagram.com/_tamannasingh17_"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all"
          >
            <ExternalLink size={16} />
            Follow on Instagram
          </a>
        </div>

        {/* Reels Grid - Instagram Style */}
        <div
          ref={reelsRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4"
        >
          {reelsData.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reel-card group relative aspect-[9/16] rounded-xl overflow-hidden bg-gray-900"
            >
              {/* Thumbnail */}
              <img
                src={reel.thumbnail}
                alt={reel.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Play Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play size={20} className="text-white ml-0.5" fill="white" />
                </div>
              </div>

              {/* Top Right - Views */}
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                <Play size={10} className="text-white" fill="white" />
                <span className="text-white text-xs font-medium">{reel.views}</span>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-xs font-medium line-clamp-2 mb-2">
                  {reel.title}
                </p>
                <div className="flex items-center gap-3 text-white/80">
                  <div className="flex items-center gap-1">
                    <Heart size={12} className="text-pink-500" fill="#ec4899" />
                    <span className="text-xs">{reel.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle size={12} />
                    <span className="text-xs">{reel.comments}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile Follow Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <a
            href="https://instagram.com/_tamannasingh17_"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-medium"
          >
            <Instagram size={18} />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReelsSection;
