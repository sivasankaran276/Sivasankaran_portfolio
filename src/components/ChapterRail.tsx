import { useEffect, useState } from 'react';

interface ChapterItem {
  id: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'top', label: 'Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      if (window.scrollY < 140) {
        setActiveId('top');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveId('contact');
        return;
      }

      const threshold = window.innerHeight * 0.36;
      let current = 'top';
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = chapter.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleJump = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Page chapters"
      className="group/rail fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => handleJump(chapter.id)}
            aria-label={`Jump to ${chapter.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group/item flex items-center gap-2.5 py-1 focus:outline-none"
          >
            <span
              className={`pointer-events-none font-mono text-[9.5px] tracking-[0.16em] uppercase transition-all duration-200 ${
                isActive
                  ? 'translate-x-0 font-semibold text-[#111111] opacity-0 group-hover/rail:opacity-100 group-focus-visible/item:opacity-100'
                  : 'translate-x-1 text-[#9CA3AF] opacity-0 group-hover/rail:translate-x-0 group-hover/rail:opacity-80 group-hover/item:text-[#111111] group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100'
              }`}
            >
              {chapter.label}
            </span>

            <span className="flex h-3 w-6 items-center justify-end">
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-[2px] w-5 bg-[#C26D3A]'
                    : 'h-[1.5px] w-2 bg-[#D1D5DB] group-hover/item:w-3.5 group-hover/item:bg-[#111111]'
                }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
