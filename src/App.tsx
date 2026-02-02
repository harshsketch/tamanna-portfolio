import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import ContentPillarsSection from './sections/ContentPillarsSection';
import VlogsSection from './sections/VlogsSection';
import ReelsSection from './sections/ReelsSection';
import YouTubeSection from './sections/YouTubeSection';
import WorkMosaicSection from './sections/WorkMosaicSection';
import SignatureFrameSection from './sections/SignatureFrameSection';
import CommunitySection from './sections/CommunitySection';
import CollaborationSection from './sections/CollaborationSection';
import ContactSection from './sections/ContactSection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative">
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <main className="relative">
        <HeroSection className="z-10" />
        <ContentPillarsSection className="z-20" />
        <VlogsSection className="z-[25]" />
        <ReelsSection className="z-[26]" />
        <YouTubeSection className="z-[27]" />
        <WorkMosaicSection className="z-30" />
        <SignatureFrameSection className="z-40" />
        <CommunitySection className="z-50" />
        <CollaborationSection className="z-[60]" />
        <ContactSection className="z-[70]" />
      </main>
    </div>
  );
}

export default App;
