import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import profileImg from '../assets/profile.webp';
import PortraitSpreadCanvas from './PortraitSpreadCanvas';
import SignalText from './SignalText';

const HIGHLIGHTS = [
  {
    value: '16',
    suffix: '',
    label: 'global regions monitored in SkyNexus with 0–100 disruption scoring',
  },
  {
    value: '322',
    suffix: '+',
    label: 'problems solved across CodeChef (288) & LeetCode (34)',
  },
  {
    value: '7.6',
    suffix: '/10',
    label: 'B.Tech CSE CGPA at ABES Institute of Technology (2028)',
  },
];

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [motionActive, setMotionActive] = useState(true);

  useEffect(() => {
    const syncMotion = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setMotionActive(!reduced && document.documentElement.dataset.motion !== 'off');
    };
    syncMotion();
    const obs = new MutationObserver(syncMotion);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion'],
    });
    return () => obs.disconnect();
  }, []);

  const handleReady = useCallback(() => setWebglReady(true), []);
  const handleFailure = useCallback(() => setWebglReady(false), []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const baseOpacity = useTransform(
    scrollYProgress,
    [0, 0.06, 0.85],
    [webglReady && motionActive ? 0.42 : 0.92, webglReady && motionActive ? 0 : 0.6, 0.12]
  );

  return (
    <>
      <section
        ref={heroRef}
        id="top"
        className="relative h-[100svh] min-h-[760px] md:min-h-[850px] max-h-[1150px] flex flex-col justify-between pt-[115px] md:pt-[122px] pb-[23px] md:pb-[30px] px-[var(--gutter)] overflow-hidden isolate bg-[linear-gradient(transparent_46%,#030303_98%)]"
      >
        {/* Subtle editorial hairline grid */}
        <div
          aria-hidden="true"
          className="hero-grid-bg pointer-events-none absolute inset-x-[var(--gutter)] top-[85px] md:top-[90px] bottom-0 -z-20 opacity-[0.16]"
        />

        {/* WebGL spreading particle portrait across hero backdrop */}
        {motionActive && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <PortraitSpreadCanvas
              src={profileImg}
              targetRef={portraitImgRef}
              progress={scrollYProgress}
              onReady={handleReady}
              onFailure={handleFailure}
            />
          </div>
        )}

        {/* Centered transparent-background portrait fallback / base detail */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: baseOpacity }}
          className="pointer-events-none absolute top-[45px] md:top-[60px] left-1/2 -translate-x-1/2 -z-10 w-[min(92vw,640px)] h-[min(78svh,760px)]"
        >
          <img
            ref={portraitImgRef}
            src={profileImg}
            alt=""
            className="h-full w-full object-contain object-top contrast-[1.04] brightness-[0.94]"
            style={{
              WebkitMaskImage: 'linear-gradient(#000 50%, transparent 93%)',
              maskImage: 'linear-gradient(#000 50%, transparent 93%)',
            }}
          />
        </motion.div>

        {/* Top mono metadata strip */}
        <div className="font-mono-label relative z-10 flex items-center justify-between gap-3 text-[7px] md:text-[8px] text-[#b0aaa2]">
          <span className="inline-flex items-center gap-[10px]">
            <i className="live-dot" aria-hidden="true" />
            AI / ML. PYTHON BACKEND. COMPUTER VISION.
          </span>
          <span className="hidden sm:inline">DELHI NCR, INDIA · B.TECH CSE (2028)</span>
        </div>

        {/* Left vertical presence side-note matching reference */}
        <div
          aria-hidden="true"
          className="font-mono-label hidden lg:flex flex-col gap-[80px] absolute left-[var(--gutter)] top-[38%] z-10 text-[8px] leading-[1.8] tracking-[1.4px] text-[#a39b93]"
        >
          <span className="text-[var(--accent)]">01 / FOCUS</span>
          <span className="absolute top-[42px] text-[24px] text-[var(--accent)] leading-none">
            +
          </span>
          <span>
            PYTHON &amp; FASTAPI
            <br />
            MACHINE LEARNING
            <br />
            COMPUTER VISION
          </span>
        </div>

        {/* Centered editorial typography over lower portrait fade */}
        <div className="relative z-10 mt-auto mb-[56px] md:mb-0 pt-0 text-center flex flex-col items-center">
          <span className="font-mono-label block text-[6px] md:text-[8px] tracking-[2px] text-[#d5c5b7] mb-[12px]">
            <SignalText>B.TECH CSE UNDERGRADUATE · ABESIT, AKTU</SignalText>
          </span>

          <h1 className="font-display text-[clamp(43px,14.3vw,90px)] md:text-[clamp(90px,12.7vw,208px)] leading-[0.98] tracking-[-0.05em] font-normal text-[var(--ink)] drop-shadow-[0_4px_45px_rgba(0,0,0,0.75)]">
            <span className="line-mask">
              <motion.span
                initial={{ y: '105%', filter: 'blur(5px)' }}
                animate={{ y: '0%', filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Gaurav <em className="editorial-em block md:inline md:ml-[0.035em]">Verma</em>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-[26px] md:mt-[28px] flex flex-col items-center gap-[20px] max-w-xl"
          >
            <p className="text-[12px] md:text-[17px] font-normal leading-[1.6] text-[#dedad4]">
              Building Python backends, ML pipelines,
              <br className="hidden md:inline" /> and computer vision systems for real-world data.
            </p>

            <div className="mt-[5px] flex flex-wrap items-center justify-center gap-[20px] md:gap-[28px]">
              <a
                href="#work"
                className="pill-sheen inline-flex items-center gap-[28px] rounded-[40px] border border-[#e4d6bd55] bg-[#0d0d0dbd] backdrop-blur-[10px] px-[18px] py-[13px] md:px-[22px] md:py-[15px] text-[11px] md:text-[12px] text-[var(--ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.2)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[#0c0c0c] transition-all duration-200 hover:-translate-y-0.5"
              >
                <SignalText>Explore my work</SignalText>
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="editorial-link !text-[11px]">
                <SignalText>Get in touch</SignalText>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom cue bar */}
        <div className="font-mono-label relative z-10 flex items-center justify-between gap-[15px] pt-0 md:pt-[40px] text-[6px] md:text-[8px] text-[#b0aaa2]">
          <a
            href="#about"
            className="inline-flex items-center gap-[9px] md:gap-[16px] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="scroll-line" aria-hidden="true" />
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={13} />
          </a>
          <span className="text-right max-w-[140px] md:max-w-none">
            AI/ML · FASTAPI · SOFTWARE DEV
          </span>
          <span className="hidden lg:inline text-[var(--accent-soft)]">
            OPEN TO ROLES &amp; COLLABORATION ↗
          </span>
        </div>
      </section>

      {/* Proof strip */}
      <section
        aria-label="Profile highlights"
        className="relative z-10 grid grid-cols-3 lg:grid-cols-[1.2fr_1.5fr_1fr_1fr] gap-[16px] lg:gap-[36px] border-y border-[var(--line)] bg-[#080808] px-[var(--gutter)] py-[27px] md:py-[37px]"
      >
        {HIGHLIGHTS.map((item, idx) => (
          <div
            key={item.label}
            className={
              idx < HIGHLIGHTS.length - 1
                ? 'border-r border-[var(--line)] pr-3 md:pr-6'
                : 'lg:border-r lg:border-[var(--line)] lg:pr-6'
            }
          >
            <strong className="font-display block text-[27px] md:text-[46px] font-normal tracking-[-1.5px] md:tracking-[-1.8px] leading-none text-[var(--ink)]">
              {item.value}
              {item.suffix && (
                <span className="text-[var(--accent)]">{item.suffix}</span>
              )}
            </strong>
            <p className="mt-[7px] md:mt-[4px] max-w-[220px] text-[8px] md:text-[11px] leading-[1.5] md:leading-[1.6] text-[#b0aaa2]">
              {item.label}
            </p>
          </div>
        ))}

        <a
          href="#impact"
          className="font-mono-label hidden lg:flex items-center justify-between gap-4 text-[9px] leading-[1.9] tracking-[1px] text-[#c9c9c9] hover:text-[var(--accent)] transition-colors"
        >
          <span>
            PROFILES. CERTIFICATIONS.
            <br />
            CODING METRICS.
          </span>
          <ArrowUpRight size={22} />
        </a>
      </section>
    </>
  );
};

export default Hero;
