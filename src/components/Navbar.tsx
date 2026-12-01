import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import SignalText from './SignalText';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Journey', href: '#journey' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX }}
      />

      <header className="fixed top-3 md:top-4 left-4 right-4 md:left-8 md:right-8 z-40 mx-auto max-w-[1120px]">
        <div
          className="relative flex items-center justify-between h-[62px] md:h-[68px] rounded-[19px] md:rounded-[22px] border border-[#e7e1d52b] px-[19px] md:pl-[28px] md:pr-[22px] backdrop-blur-[20px] backdrop-saturate-[135%] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_0_rgba(255,255,255,0.024),0_12px_36px_rgba(0,0,0,0.2)]"
          style={{
            background:
              'linear-gradient(115deg, rgba(238,228,215,0.06), rgba(238,228,215,0.01) 44%, rgba(194,201,214,0.04)), rgba(17,16,15,0.72)',
          }}
        >
          {/* Specular top rim highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-[#f7f1e34d] to-transparent"
          />

          <a
            href="#top"
            className="font-display shrink-0 text-[25px] md:text-[26px] leading-[0.95] tracking-[-0.6px] text-[var(--ink)] hover:text-[#fff5e5] transition-colors"
          >
            Gaurav Verma
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-[2px]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-[12px] px-[16px] py-[14px] text-[12px] leading-none tracking-[0.1px] text-[#d5d0c8] hover:text-[#fff5e5] hover:bg-[#e9e3d510] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all"
              >
                <SignalText>{item.label}</SignalText>
              </a>
            ))}
            <a
              href="#contact"
              className="group ml-[24px] inline-flex items-center gap-[26px] min-h-[42px] rounded-[13px] border border-[#f1e7d547] px-[18px] text-[12px] leading-none font-normal text-[#f4e8d5] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_8px_rgba(0,0,0,0.12)] hover:text-[#fff6e8] transition-all"
              style={{
                background:
                  'linear-gradient(140deg, rgba(246,238,227,0.18), rgba(203,191,170,0.07))',
              }}
            >
              <SignalText>Let&apos;s talk</SignalText>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="font-mono-label md:hidden inline-flex items-center gap-[10px] p-3 text-[10px] text-[#ded0bb]"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-[10px] rounded-[20px] border border-[#e7e1d52b] px-[22px] pt-[14px] pb-[22px] backdrop-blur-[20px] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_12px_32px_rgba(0,0,0,0.35)] flex flex-col"
            style={{
              background:
                'linear-gradient(145deg, rgba(231,223,211,0.07), transparent 65%), rgba(17,16,15,0.93)',
            }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display flex items-center justify-between border-b border-[#8e796333] py-[20px] text-[30px] leading-none text-[var(--ink)]"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[17px] font-sans text-[#b69b78]">
                  ↗
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-[20px] inline-flex items-center justify-between rounded-[12px] border border-[#f1e7d547] px-[16px] py-[16px] text-[12px] text-[#f4e8d5]"
              style={{
                background:
                  'linear-gradient(140deg, rgba(246,238,227,0.18), rgba(203,191,170,0.07))',
              }}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={16} />
            </a>
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
