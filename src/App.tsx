import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { ResearchSection } from './components/ResearchSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TutoringContactSection } from './components/TutoringContactSection';
import {
  MAGAZINE_FOLIOS,
  MagazinePageControls,
} from './components/MagazineChrome';

export default function App() {
  const [activeFolioIndex, setActiveFolioIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateReadingState = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(progress);

      const triggerLine = scrollTop + window.innerHeight * 0.35;
      let currentIndex = 0;

      for (let i = 0; i < MAGAZINE_FOLIOS.length; i += 1) {
        const el = document.getElementById(MAGAZINE_FOLIOS[i].id);
        if (el && el.offsetTop <= triggerLine) {
          currentIndex = i;
        }
      }

      setActiveFolioIndex(currentIndex);
    };

    updateReadingState();
    window.addEventListener('scroll', updateReadingState, { passive: true });
    window.addEventListener('resize', updateReadingState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateReadingState);
      window.removeEventListener('resize', updateReadingState);
    };
  }, []);

  const activeSectionId = MAGAZINE_FOLIOS[activeFolioIndex]?.id ?? 'top';

  return (
    <div className="min-h-screen bg-[#0B1324] text-[#0B1324]">
      <Navbar activeSectionId={activeSectionId} />
      <MagazinePageControls
        activeFolioIndex={activeFolioIndex}
        scrollProgress={scrollProgress}
      />
      <main>
        <HeroSection />
        <ExperienceEducationSection />
        <ResearchSection />
        <ProjectsSection />
        <TutoringContactSection />
      </main>
    </div>
  );
}
