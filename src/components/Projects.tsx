import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Globe2, Radar, Satellite, ShieldAlert } from 'lucide-react';
import SignalText from './SignalText';

const SECONDARY_PROJECTS = [
  {
    number: '02',
    category: 'Team Project · Completed · Computer Vision',
    title: 'PPE Violation Detection & People Counting',
    domain: 'github.com/gverma0007/ppe_violation_counting',
    href: 'https://github.com/gverma0007/ppe_violation_counting',
    labelLeft: 'YOLOV11N · OPENCV · STREAMLIT',
    labelRight: 'GITHUB REPOSITORY',
    description:
      'Trained YOLOv11n models to detect safety helmets and reflective vests in construction-site video, paired with cross-frame ByteTrack people counting, annotated H.264/CSV export, and automated email notifications.',
    tags: ['Python', 'YOLOv11n', 'OpenCV', 'Email Alerts'],
  },
  {
    number: '03',
    category: 'Neural Network · TensorFlow & Keras',
    title: 'Customer Churn Prediction (ANN)',
    domain: 'github.com/gverma0007/Customer-Churn',
    href: 'https://github.com/gverma0007/Customer-Churn',
    labelLeft: 'DEEP LEARNING · CLASSIFICATION',
    labelRight: 'GITHUB REPOSITORY',
    description:
      'Artificial Neural Network built with TensorFlow and Keras covering data preprocessing, feature engineering, standardization, training, and evaluation to classify bank customer churn.',
    tags: ['Python', 'TensorFlow', 'Keras', 'Jupyter'],
  },
];

const MORE_WORK = [
  {
    index: '04 / MACHINE LEARNING · SCIKIT-LEARN',
    title: 'House Price Prediction',
    badge: 'LINEAR REGRESSION',
    href: 'https://github.com/gverma0007/House-Price-Prediction-',
  },
  {
    index: '05 / MACHINE LEARNING · SCIKIT-LEARN',
    title: 'Loan Defaulter Prediction',
    badge: 'LOGISTIC REGRESSION',
    href: 'https://github.com/gverma0007/Loan-Defaulter',
  },
];

const Projects = () => {
  const leadFrameRef = useRef<HTMLElement>(null);
  const { scrollYProgress: leadProgress } = useScroll({
    target: leadFrameRef,
    offset: ['start 95%', 'start 40%'],
  });
  const leadClip = useTransform(
    leadProgress,
    [0, 1],
    ['inset(6% 3% 6% 3%)', 'inset(0% 0% 0% 0%)']
  );

  return (
    <section id="work" className="chapter bg-[var(--bg)]">
      <div className="section-label">
        <span>
          <SignalText>02 / SELECTED WORK</SignalText>
        </span>
        <span>BACKEND. MACHINE LEARNING. DEPLOYED.</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45 }}
        className="mt-[42px] mb-[35px] md:mt-[72px] md:mb-[70px] flex flex-col lg:flex-row lg:items-end justify-between gap-[25px] lg:gap-[50px]"
      >
        <h2 className="font-display max-w-[850px] font-normal text-[var(--ink)]">
          Ideas are a start.
          <br />
          <em className="editorial-em">This is the work.</em>
        </h2>
        <p className="max-w-sm text-[13px] md:text-[15px] leading-[1.8] text-[#b8b1a8]">
          From live geospatial anomaly detection to YOLOv11n safety-vision systems—real
          projects built, trained, and shipped.
        </p>
      </motion.div>

      {/* Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[45px] lg:gap-y-[70px] lg:gap-x-[40px]">
        {/* Featured Full-Width Flagship: SkyNexus */}
        <motion.article
          ref={leadFrameRef}
          style={{ clipPath: leadClip }}
          className="lg:col-span-2 group"
        >
          <a
            href="https://skynexus-delta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open SkyNexus live deployment"
            className="card-sheen block relative overflow-hidden border border-[#6e5b474f] bg-[#090909] transition-colors duration-300 group-hover:border-[var(--accent)]"
          >
            {/* Browser chrome bar */}
            <div className="font-mono-label flex items-center justify-between border-b border-[#7f6a503b] bg-gradient-to-r from-[#1d1b18] to-[#0e0d0c] px-[13px] py-[11px] md:px-[24px] md:py-[16px] text-[8px] md:text-[9px] text-[#bdb2a8]">
              <span className="flex items-center gap-[5px]" aria-hidden="true">
                <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
                <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
                <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
              </span>
              <span className="lowercase tracking-wider text-[#d6cec4]">
                skynexus-delta.vercel.app
              </span>
              <span aria-hidden="true">↗</span>
            </div>

            {/* Telemetry preview matching SkyNexus capabilities */}
            <div className="relative p-6 md:p-12 lg:px-14 lg:py-16 bg-[radial-gradient(circle_at_75%_25%,rgba(255,140,89,0.14),transparent_52%),linear-gradient(180deg,#0e0d0c_0%,#060606_100%)]">
              <div className="grid md:grid-cols-[1.2fr_0.95fr] gap-8 lg:gap-12 items-center">
                <div>
                  <div className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#ff8c5944] bg-[#ff8c5914] px-3 py-1 text-[8px] md:text-[9px] text-[var(--accent-soft)]">
                    <i className="live-dot" aria-hidden="true" />
                    TEAM PROJECT · COMPLETED &amp; DEPLOYED
                  </div>

                  <h3 className="font-display mt-5 text-[42px] md:text-[64px] leading-[1.02] font-normal tracking-[-0.025em] text-[var(--ink)]">
                    Sky<em className="editorial-em">Nexus</em>
                  </h3>

                  <p className="mt-4 max-w-xl text-[13px] md:text-[15px] leading-[1.7] text-[#c9c4bc]">
                    AI-powered monitoring platform integrating ADS-B, Celestrak TLE
                    orbits, Open-Meteo weather APIs, and GDELT event feeds across 16
                    regions—scoring anomalies (0–100) via Z-score and Isolation Forest on
                    30-day baselines.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      'Python & FastAPI',
                      'PostgreSQL / PostGIS',
                      'Isolation Forest & Z-Score',
                      'React 3D Dashboard',
                      '6-Hour Forecasts',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="font-mono-label rounded-full border border-[var(--line)] bg-[#141311] px-3 py-1 text-[8px] text-[var(--muted)]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Telemetry schematic card */}
                <div className="rounded-xl border border-[var(--line)] bg-[#090908]/90 p-5 space-y-3">
                  <div className="font-mono-label flex items-center justify-between text-[8px] md:text-[9px] text-[var(--muted)] border-b border-[var(--line)] pb-2.5">
                    <span>INGESTED SIGNALS</span>
                    <span className="text-[var(--accent-soft)]">16 REGIONS · 0–100 INDEX</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-[var(--line)] bg-[#11100f] p-3">
                      <Globe2 size={16} className="text-[var(--accent)] mb-2" />
                      <div className="text-[12px] text-[var(--ink)] font-medium">
                        ADS-B Air Traffic
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                        Corridor traffic &amp; route deviation
                      </div>
                    </div>
                    <div className="rounded-lg border border-[var(--line)] bg-[#11100f] p-3">
                      <Satellite size={16} className="text-[var(--accent)] mb-2" />
                      <div className="text-[12px] text-[var(--ink)] font-medium">
                        TLE Satellites
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                        SGP4 orbital pass tracking
                      </div>
                    </div>
                    <div className="rounded-lg border border-[var(--line)] bg-[#11100f] p-3">
                      <Radar size={16} className="text-[var(--accent)] mb-2" />
                      <div className="text-[12px] text-[var(--ink)] font-medium">
                        Weather Filtering
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                        Storm-explained anomaly separation
                      </div>
                    </div>
                    <div className="rounded-lg border border-[var(--line)] bg-[#11100f] p-3">
                      <ShieldAlert size={16} className="text-[var(--accent)] mb-2" />
                      <div className="text-[12px] text-[var(--ink)] font-medium">
                        GDELT &amp; PostGIS
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                        Geospatial correlation &amp; reports
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="font-mono-label flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[#080807] px-4 md:px-6 py-3 text-[8px] md:text-[9px] text-[var(--muted)]">
              <span>GLOBAL ACTIVITY ANOMALY &amp; IMPACT INTELLIGENCE</span>
              <span className="hidden sm:inline text-[var(--accent-soft)]">
                LIVE ON VERCEL · RENDER · SUPABASE
              </span>
            </div>

            {/* Floating circular action arrow matching .work-artwork-arrow */}
            <span
              aria-hidden="true"
              className="hidden sm:grid place-items-center absolute bottom-[48px] right-[22px] z-10 w-[48px] h-[48px] rounded-full border border-[#e7dfcc50] bg-[#0d0d0dcc] backdrop-blur-md text-[var(--ink)] transition-all duration-200 group-hover:bg-[var(--ink)] group-hover:text-[#030303] group-hover:rotate-45"
            >
              <ArrowUpRight size={24} />
            </span>
          </a>

          <div className="pt-[22px] md:pt-[27px] grid grid-cols-[20px_1fr] md:grid-cols-[25px_1fr_auto] items-start gap-[13px] md:gap-[22px]">
            <span className="font-mono-label text-[11px] text-[#c8b5a4] pt-[5px]">
              01
            </span>
            <div>
              <span className="font-mono-label block text-[9px] text-[#b6a593]">
                Python · FastAPI · React · PostgreSQL/PostGIS · Machine Learning
              </span>
              <h3 className="font-display mt-[10px] mb-[15px] md:mt-[12px] md:mb-[18px] text-[31px] md:text-[clamp(30px,3.1vw,50px)] leading-[1.08] tracking-[-0.025em] font-normal text-[var(--ink)]">
                <a
                  href="https://skynexus-delta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ffb68e] transition-colors"
                >
                  SkyNexus — Global Activity Anomaly &amp; Impact System
                </a>
              </h3>
              <p className="max-w-[640px] text-[13px] md:text-[14px] leading-[1.7] text-[#b3ada4]">
                Contributed to Python/FastAPI backend development, ML integration,
                PostgreSQL/PostGIS database management, system integration, and live
                deployment—supporting 3D anomaly reports, AI-generated explanations, and
                six-hour disruption forecasts.
              </p>
            </div>
            <div className="col-span-2 md:col-span-1 md:pt-[32px] flex flex-wrap md:flex-col items-start gap-4">
              <a
                href="https://skynexus-delta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <SignalText>Live demo</SignalText>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/gverma0007/skynexus"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <SignalText>Source on GitHub</SignalText>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Secondary 2-up work cards */}
        {SECONDARY_PROJECTS.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: idx * 0.04 }}
            className="group"
          >
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative overflow-hidden border border-[#6e5b474f] bg-[#090909] transition-colors duration-300 group-hover:border-[#8e7963]"
            >
              <div className="font-mono-label flex items-center justify-between border-b border-[#7f6a503b] bg-gradient-to-r from-[#1d1b18] to-[#0e0d0c] px-[13px] py-[11px] md:px-[20px] md:py-[14px] text-[8px] md:text-[9px] text-[#bdb2a8]">
                <span className="flex items-center gap-[5px]" aria-hidden="true">
                  <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
                  <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
                  <i className="h-[5px] w-[5px] rounded-full bg-[#796e62]" />
                </span>
                <span className="lowercase truncate max-w-[70%]">{project.domain}</span>
                <span aria-hidden="true">↗</span>
              </div>

              <div className="flex h-[220px] md:h-[260px] flex-col justify-between p-6 bg-[radial-gradient(circle_at_top_right,rgba(255,140,89,0.08),transparent_60%)]">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-label rounded-full border border-[var(--line)] px-2.5 py-1 text-[8px] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-display text-[30px] md:text-[38px] leading-[1.08] text-[var(--ink)] tracking-[-0.025em]">
                  {project.title}
                </div>
              </div>

              <div className="font-mono-label flex items-center justify-between border-t border-[var(--line)] bg-[#080807] px-4 py-2.5 text-[8px] text-[var(--muted)]">
                <span>{project.labelLeft}</span>
                <span>{project.labelRight}</span>
              </div>
            </a>

            <div className="pt-[22px] md:pt-[27px] grid grid-cols-[20px_1fr] md:grid-cols-[25px_1fr] gap-[13px] md:gap-[22px] items-start">
              <span className="font-mono-label text-[11px] text-[#c8b5a4] pt-[5px]">
                {project.number}
              </span>
              <div>
                <span className="font-mono-label block text-[9px] text-[#b6a593]">
                  {project.category}
                </span>
                <h3 className="font-display mt-[10px] mb-[15px] md:mt-[12px] md:mb-[18px] text-[31px] md:text-[clamp(32px,3vw,48px)] leading-[1.08] tracking-[-0.025em] font-normal text-[var(--ink)]">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ffb68e] transition-colors"
                  >
                    {project.title}
                  </a>
                </h3>
                <p className="max-w-[600px] text-[13px] md:text-[14px] leading-[1.7] text-[#b3ada4]">
                  {project.description}
                </p>
                <div className="mt-5">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    <span>View repository</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* More repositories */}
      <div className="mt-[60px] md:mt-[90px] border-t border-[var(--line)] pt-[28px]">
        <span className="font-mono-label block text-[10px] text-[#ac9a86] mb-[24px] md:mb-[30px]">
          MORE REPOSITORIES ON GITHUB
        </span>

        {MORE_WORK.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-[20px] border-b border-[var(--line)] py-[22px] md:py-[25px] transition-colors hover:text-[#ffb68e]"
          >
            <div>
              <small className="font-mono-label block text-[9px] leading-[1.6] text-[#b6a998] mb-[10px]">
                {item.index}
              </small>
              <span className="font-display text-[clamp(26px,3vw,44px)] leading-[1.2] text-[var(--ink)] group-hover:text-[#ffb68e] transition-colors">
                {item.title}
              </span>
              <em className="font-mono-label not-italic ml-[7px] md:ml-[15px] inline-block rounded-[30px] border border-[#8d6747] px-[10px] py-[5px] text-[8px] md:text-[9px] text-[var(--accent-soft)] align-middle">
                {item.badge}
              </em>
            </div>
            <ArrowUpRight
              size={24}
              className="shrink-0 text-[var(--muted)] group-hover:text-[#ffb68e] transition-colors"
            />
          </a>
        ))}

        <details className="border-b border-[var(--line)] group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-[22px] text-[14px] text-[var(--ink)] hover:text-[var(--accent)] transition-colors">
            <span>Inside the SkyNexus anomaly &amp; PostGIS pipeline</span>
            <span className="font-mono-label text-[18px] text-[var(--muted)] group-open:rotate-45 transition-transform">
              +
            </span>
          </summary>
          <div className="pb-6 text-[13px] leading-[1.7] text-[var(--muted)] max-w-2xl">
            <p>
              SkyNexus computes a weighted Regional Disruption Index (0.35 air traffic +
              0.30 conflict/threats + 0.20 storm + 0.15 satellites), combines Z-score and
              Isolation Forest anomaly scoring across 30-day baselines, separates
              weather-explained route deviations, and runs across Vercel (React), Render
              (FastAPI), and Supabase (PostgreSQL 16 + PostGIS).
            </p>
            <div className="mt-4 flex flex-wrap gap-6">
              <a
                href="https://skynexus-delta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>Open live dashboard</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/gverma0007/skynexus"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>Inspect repository</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
};

export default Projects;
