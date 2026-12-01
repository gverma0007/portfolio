import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ParticleField from './ParticleField';
import SignalText from './SignalText';

const DISCIPLINES = [
  {
    key: 'backend',
    label: 'Backend',
    code: '01 / 03',
    centerLabel: 'STRUCTURE',
    heading: 'Python & FastAPI APIs.',
    description:
      'Building REST backends, PostGIS geospatial pipelines, and multi-database integrations across PostgreSQL, MySQL, MongoDB, and SQLite.',
    linkLabel: 'Explore SkyNexus backend',
    href: '#work',
  },
  {
    key: 'ml',
    label: 'AI / ML',
    code: '02 / 03',
    centerLabel: 'SIGNALS',
    heading: 'Anomaly & Vision Models.',
    description:
      'Implementing Z-score and Isolation Forest baselines with 30-day histories, plus training YOLOv11n and OpenCV models for object detection.',
    linkLabel: 'See technical skills',
    href: '#expertise',
  },
  {
    key: 'deploy',
    label: 'Ship',
    code: '03 / 03',
    centerLabel: 'SYSTEMS',
    heading: 'End-to-End Delivery.',
    description:
      'Taking team projects from Colab and Jupyter notebooks to containerized Linux/Docker workflows and live cloud deployments.',
    linkLabel: 'View academic & project path',
    href: '#journey',
  },
] as const;

const SKILLS = [
  'Python (Advanced)',
  'FastAPI',
  'YOLOv11n',
  'Computer Vision',
  'PostgreSQL / PostGIS',
  'MongoDB',
  'MySQL',
  'SQLite',
  'JavaScript',
  'Java',
  'Docker',
  'Linux',
];

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DISCIPLINES[activeIndex];

  return (
    <section id="about" className="chapter bg-[var(--bg)]">
      <div className="section-label">
        <span>01 / THE PERSON BEHIND THE WORK</span>
        <span>DELHI NCR, INDIA · B.TECH CSE 2028</span>
      </div>

      <div className="mt-[35px] md:mt-[80px] grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[9%] items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="font-display text-[36px] md:text-[clamp(40px,3.8vw,62px)] leading-[1.15] tracking-[-1.7px] md:tracking-[-2px] font-normal text-[var(--ink)]">
            Code is the foundation.
            <br />
            <em className="editorial-em">Applied intelligence is the craft.</em>
          </h2>

          <p className="mt-[30px] text-[16px] md:text-[17px] text-[#d6d6d6] font-normal leading-[1.6]">
            Computer Science undergraduate (B.Tech, 2028) focused on AI/ML, Python
            backend systems, and computer vision.
          </p>

          <p className="mt-[20px] max-w-[470px] text-[12px] md:text-[14px] leading-[1.75] text-[var(--muted)]">
            I have hands-on team project experience across{' '}
            <strong className="font-medium text-[var(--ink)]">
              backend engineering, ML integration, database management, and live cloud
              deployment
            </strong>
            —from shipping a live aviation and satellite anomaly monitor to training
            YOLOv11n safety-detection models.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="font-mono-label rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[9px] text-[#d4d0c8]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-[28px] flex flex-wrap items-center gap-6">
            <a href="#work" className="editorial-link">
              <SignalText>Explore deployed projects</SignalText>
              <ArrowUpRight size={16} />
            </a>
            <a
              href="https://github.com/gverma0007"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>GitHub (@gverma0007)</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="font-mono-label mt-9 flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-[#9c9286]">
            <span>PYTHON BACKEND.</span>
            <span>APPLIED ML.</span>
            <span>COMPUTER VISION.</span>
          </div>
        </motion.div>

        {/* Open Signal Explorer matching reference .signal-about */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <div className="font-mono-label flex items-center justify-between border-t border-[var(--line)] pt-[18px] text-[9px] text-[#bda58d]">
            <span className="text-[8px]">THREE PILLARS. ONE STACK.</span>
            <span aria-hidden="true">{current.code}</span>
          </div>

          <div className="relative my-2 md:-mx-4 h-[260px] md:h-[clamp(380px,38vw,560px)] bg-[radial-gradient(#ae722619,transparent_67%)] overflow-hidden">
            <ParticleField mode={activeIndex} />
            <span className="font-mono-label pointer-events-none absolute bottom-[16px] inset-x-0 text-center text-[8px] tracking-[4px] text-[#beaa91]">
              <SignalText>{current.centerLabel}</SignalText>
            </span>
          </div>

          <div
            role="group"
            aria-label="Explore my focus areas"
            className="grid grid-cols-3 gap-2.5"
          >
            {DISCIPLINES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between border px-3 py-2.5 md:px-4 md:py-3 text-[12px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[#ff8c5914] text-[var(--ink)]'
                      : 'border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#f1eee855] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className={active ? 'text-[var(--accent)]' : ''}>
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-6 min-h-[145px]">
            <h3 className="font-display text-[30px] md:text-[32px] leading-[1.1] tracking-[-0.02em] font-normal text-[var(--ink)]">
              {current.heading}
            </h3>
            <p className="mt-[13px] max-w-[520px] text-[13px] leading-[1.75] text-[#bdb0a0]">
              {current.description}
            </p>
            <div className="mt-5">
              <a href={current.href} className="editorial-link">
                <span>{current.linkLabel}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <p className="font-mono-label mt-[15px] text-[8px] text-[#b6a38d]">
            CHOOSE A FOCUS AREA.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
