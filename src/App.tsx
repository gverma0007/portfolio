import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Mail, Pause, Play } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Expertise from './components/Expertise';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

const PROFILE_LINKS = [
  { label: 'GitHub', href: 'https://github.com/gverma0007' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gverma0007' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/gverma0007/' },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/gverma0007' },
];

function App() {
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const saved = sessionStorage.getItem('motion');
      if (saved === 'off') return false;
      if (saved === 'on') return true;
    } catch {
      // ignore storage errors
    }
    return !reduced;
  });

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
    try {
      sessionStorage.setItem('motion', motionEnabled ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
  }, [motionEnabled]);

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-xs focus:text-[#030303]"
        >
          Skip to content
        </a>

        <button
          type="button"
          onClick={() => setMotionEnabled((prev) => !prev)}
          aria-pressed={motionEnabled}
          aria-label={
            motionEnabled
              ? 'Motion on — pause animations'
              : 'Motion off — enable animations'
          }
          className="font-mono-label fixed bottom-[10px] right-[12px] md:bottom-5 md:right-5 z-40 inline-flex items-center gap-[7px] min-h-[40px] rounded-[3px] border border-[#e4d6bd55] bg-[#12100fef] px-[12px] py-[8px] text-[9px] tracking-[1px] text-[#d2c6ba] backdrop-blur-[10px] hover:border-[var(--accent)] hover:text-[var(--ink)] transition-colors cursor-pointer"
        >
          {motionEnabled ? (
            <Pause size={11} className="text-[var(--accent)]" />
          ) : (
            <Play size={11} className="text-[var(--muted)]" />
          )}
          <span>MOTION {motionEnabled ? 'ON' : 'OFF'}</span>
        </button>

        <Navbar />

        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Expertise />
          <Timeline />
          <Contact />
        </main>

        <footer className="chapter !py-0 pb-[22px] bg-[#030303]">
          <div className="border-t border-[var(--line)] pt-[35px] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto] items-center gap-[20px] md:gap-[30px]">
            <a
              href="#top"
              className="font-display text-[18px] md:text-[20px] tracking-[-0.6px] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              Gaurav Verma<span className="text-[var(--accent)]">.</span>
            </a>

            <div className="flex flex-wrap items-center gap-5 md:gap-6 text-[12px] text-[var(--muted)]">
              {PROFILE_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
              <a
                href="mailto:gauravvermamsd@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <Mail size={14} />
                <span>gauravvermamsd@gmail.com</span>
              </a>
            </div>

            <a
              href="#top"
              aria-label="Back to top"
              className="hidden md:grid place-items-center w-[40px] h-[40px] rounded-full border border-[#636363] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowUp size={19} />
            </a>

            <div className="font-mono-label col-span-full border-t border-[var(--line)] py-[20px] pb-[35px] md:pb-[20px] flex flex-wrap items-center justify-between gap-[10px] text-[6px] tracking-[0.6px] text-[#929292]">
              <span>© 2026 GAURAV VERMA</span>
              <span className="hidden md:inline">
                AI/ML · PYTHON BACKEND · SOFTWARE DEV
              </span>
              <span className="md:mr-[125px]">DELHI NCR, INDIA</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
