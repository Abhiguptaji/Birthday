import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ROMANTIC_EASE } from '../animations/variants';

export interface SectionLink {
  id: string;
  label: string;
}

interface NavigationDotsProps {
  sections: SectionLink[];
  visible: boolean;
}

export function NavigationDots({ sections, visible }: NavigationDotsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!visible) return;
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const probeY = window.innerHeight * 0.42;
      let matched = sections[0]?.id ?? '';
      let closestDist = Number.POSITIVE_INFINITY;

      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = id;
          break;
        }
        const centerDist = Math.abs((rect.top + rect.bottom) / 2 - probeY);
        if (centerDist < closestDist) {
          closestDist = centerDist;
          matched = id;
        }
      }

      setActiveId(matched);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    const mountTimer = window.setTimeout(updateActive, 950);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.clearTimeout(mountTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections, visible]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!visible) return null;

  const activeLabel = sections.find((s) => s.id === activeId)?.label ?? sections[0]?.label;

  return (
    <>
      {/* Desktop Chapter Dots */}
      <nav
        aria-label="Chapter navigation"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
      >
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex items-center gap-3 focus-visible:outline-offset-4"
            >
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide shadow-sm backdrop-blur-md transition ${
                  isActive
                    ? 'border-blush/50 bg-[#241121]/92 text-cream opacity-100'
                    : 'border-white/20 bg-[#1b0f1a]/88 text-blush-soft opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                }`}
              >
                {section.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 bg-gradient-to-br from-blush to-gold shadow-[0_0_12px_rgba(244,199,212,0.85)] ring-1 ring-velvet/35'
                    : 'h-2.5 w-2.5 bg-blush/70 ring-1 ring-velvet/30 group-hover:scale-125 group-hover:bg-blush'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Compact Chapter Switcher (safe-area aware for notched phones) */}
      <div className="safe-top safe-left fixed top-0 left-0 z-40 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Open chapter navigation"
          className="glass-dark flex h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-xs font-medium tracking-wide text-cream transition active:scale-95 sm:h-10"
        >
          {mobileOpen ? (
            <X className="h-3.5 w-3.5 shrink-0 text-blush" aria-hidden="true" />
          ) : (
            <Menu className="h-3.5 w-3.5 shrink-0 text-blush" aria-hidden="true" />
          )}
          <span className="max-w-[96px] truncate sm:max-w-[125px]">{activeLabel}</span>
          <ChevronDown
            className={`h-3 w-3 shrink-0 text-gold transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: ROMANTIC_EASE }}
              aria-label="Mobile chapter navigation"
              className="glass-dark mt-2 w-[min(78vw,220px)] overflow-hidden rounded-2xl p-2"
            >
              {sections.map((section, idx) => {
                const isActive = section.id === activeId;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      isActive
                        ? 'bg-blush/24 text-white'
                        : 'text-blush-soft/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="font-serif text-sm text-gold/95">
                      0{idx + 1}
                    </span>
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
