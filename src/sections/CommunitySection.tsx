import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Youtube, Video, Mail, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CommunitySectionProps {
  className?: string;
}

const CommunitySection = ({ className = '' }: CommunitySectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const platformsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  const [counters, setCounters] = useState({ subscribers: 0, videos: 0, views: 0 });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems && statItems.length > 0) {
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const platformChips = platformsRef.current?.querySelectorAll('.platform-chip');
      if (platformChips && platformChips.length > 0) {
        gsap.fromTo(
          platformChips,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: platformsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const testimonialCards = testimonialsRef.current?.querySelectorAll('.testimonial-card');
      if (testimonialCards && testimonialCards.length > 0) {
        gsap.fromTo(
          testimonialCards,
          { opacity: 0, y: 50, rotate: -1 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Counter animation - Real stats from YouTube
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    const targets = { subscribers: 870, videos: 63, views: 50 };
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCounters({
        subscribers: Math.floor(targets.subscribers * easeProgress),
        videos: Math.floor(targets.videos * easeProgress),
        views: Math.floor(targets.views * easeProgress),
      });
      
      if (step >= steps) clearInterval(timer);
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: `${counters.subscribers}`, label: 'YouTube Subscribers', suffix: '+' },
    { value: `${counters.videos}`, label: 'Videos Published', suffix: '' },
    { value: `${counters.views}K`, label: 'Total Views', suffix: '+' },
  ];

  const platforms = [
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/_tamannasingh17_', color: 'bg-gradient-to-br from-purple-500 to-pink-500' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@tamannasingh17', color: 'bg-red-500' },
    { name: 'TikTok', icon: Video, url: '#', color: 'bg-black' },
    { name: 'Email', icon: Mail, url: 'mailto:hello@tamanna.studio', color: 'bg-blue-500' },
  ];

  const testimonials = [
    {
      quote: "Tamanna's content is so relatable and authentic. Her college vlogs helped me prepare for my life at SRM!",
      author: 'Priya S.',
      company: 'Subscriber',
    },
    {
      quote: "Love her travel vlogs and Bihari wedding content. She brings such positive energy to every video!",
      author: 'Rahul M.',
      company: 'Follower',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="community"
      className={`relative w-full min-h-screen bg-[#F4F6FA] py-20 md:py-32 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-16 md:mb-24">
          <h2 className="font-heading font-black text-[#111216] text-[clamp(40px,6vw,72px)] tracking-[-0.04em] mb-4">
            Community
          </h2>
          <p className="text-[#6B7280] text-lg md:text-xl max-w-2xl">
            Building connections through authentic stories and shared experiences.
          </p>
        </div>

        {/* Stats - Real numbers */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="font-heading font-black text-[clamp(48px,8vw,80px)] tracking-[-0.04em] text-[#111216] leading-none">
                <span className="text-[#FF4D7A]">{stat.value.charAt(0)}</span>
                {stat.value.slice(1)}{stat.suffix}
              </div>
              <p className="text-[#6B7280] text-sm md:text-base mt-2 font-mono uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div ref={platformsRef} className="mb-16 md:mb-24">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#6B7280] mb-6">
            Connect With Me
          </h3>
          <div className="flex flex-wrap gap-4">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-chip flex items-center gap-3 px-5 py-3 bg-white rounded-full shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className={`w-8 h-8 rounded-full ${platform.color} flex items-center justify-center`}>
                  <platform.icon size={16} className="text-white" />
                </div>
                <span className="font-medium text-[#111216]">{platform.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div ref={testimonialsRef}>
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#6B7280] mb-6">
            What people say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 relative"
              >
                <Quote size={24} className="text-[#FF4D7A] mb-4 opacity-50" />
                <p className="text-[#111216] text-base md:text-lg leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF4D7A] to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-[#111216] text-sm">{testimonial.author}</p>
                    <p className="text-[#6B7280] text-xs">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
