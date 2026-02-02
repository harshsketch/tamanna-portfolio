import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Youtube, Video, Mail, Send, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showDialog, setShowDialog] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const galleryItems = galleryRef.current?.querySelectorAll('.gallery-item');
      if (galleryItems && galleryItems.length > 0) {
        gsap.fromTo(
          galleryItems,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDialog(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/_tamannasingh17_', color: 'hover:text-pink-500' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@tamannasingh17', color: 'hover:text-red-500' },
    { name: 'TikTok', icon: Video, url: '#', color: 'hover:text-cyan-500' },
  ];

  // Real photos gallery - User's personal moments
  const galleryImages = [
    '/images/moment-1.png',
    '/images/moment-2.png',
    '/images/moment-3.png',
    '/images/moment-4.png',
    '/images/moment-5.jpg',
    '/images/moment-6.png',
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative w-full bg-[#111216] py-20 md:py-32 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          {/* Left Column */}
          <div ref={leftRef}>
            <h2 className="font-heading font-black text-white text-[clamp(48px,8vw,80px)] tracking-[-0.04em] mb-6">
              Say hello.
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-md mb-8">
              For collaborations, brand partnerships, or just to say hi—send me a message!
            </p>

            {/* Email */}
            <a
              href="mailto:hello@tamanna.studio"
              className="inline-flex items-center gap-2 text-[#FF4D7A] font-mono text-sm mb-10 group"
            >
              <Mail size={18} />
              hello@tamanna.studio
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all hover:bg-white/10 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-gray-400 text-sm font-mono uppercase tracking-wider mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4D7A]/50 focus:ring-2 focus:ring-[#FF4D7A]/20 transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-400 text-sm font-mono uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4D7A]/50 focus:ring-2 focus:ring-[#FF4D7A]/20 transition-all"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-400 text-sm font-mono uppercase tracking-wider mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4D7A]/50 focus:ring-2 focus:ring-[#FF4D7A]/20 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF4D7A] text-white font-medium py-4 px-8 rounded-xl flex items-center justify-center gap-2 hover:bg-[#e0446a] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF4D7A]/20"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Gallery Grid */}
        <div ref={galleryRef} className="mb-16">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-gray-500 mb-6">
            Moments
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="gallery-item aspect-square rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-mono">
            © Tamanna Singh — Built with light.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </footer>
      </div>

      {/* Success Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-[#1a1a1f] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-heading">Message Sent!</DialogTitle>
            <DialogDescription className="text-gray-400">
              Thank you for reaching out. I&apos;ll get back to you within 24-48 hours.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#FF4D7A]/20 flex items-center justify-center">
              <Send size={24} className="text-[#FF4D7A]" />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ContactSection;
