import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import SignalText from './SignalText';

const CAPABILITIES = [
  {
    index: '01 / PYTHON & BACKEND SYSTEMS',
    title: 'Architect reliable APIs.',
    summary:
      'Building FastAPI backends, geospatial PostGIS pipelines, and multi-database data flows across PostgreSQL, MySQL, MongoDB, and SQLite.',
    strengths:
      'Python (Advanced) · FastAPI · PostgreSQL / PostGIS · MySQL · MongoDB · SQLite',
    steps: ['Ingest live feeds', 'Structure schemas', 'Serve low-latency APIs'],
  },
  {
    index: '02 / AI, ML & COMPUTER VISION',
    title: 'Turn signals into insight.',
    summary:
      'Implementing statistical and ML anomaly detection (Z-score, Isolation Forest) alongside YOLOv11n and OpenCV models for safety-critical object detection.',
    strengths:
      'Machine Learning · YOLOv11n · Computer Vision · Object Detection · OpenCV',
    steps: ['Train & fine-tune models', 'Baseline normal behavior', 'Score & explain anomalies'],
  },
  {
    index: '03 / TOOLS, WORKFLOWS & DEPLOYMENT',
    title: 'Ship from notebook to cloud.',
    summary:
      'Collaborating across Git/GitHub, Linux, Docker, and cloud services to take ML prototypes from Colab and Jupyter into live production deployments.',
    strengths:
      'Git · GitHub · Linux · Docker · JavaScript (Intermediate) · Java (Intermediate) · Colab · Jupyter',
    steps: ['Prototype in Jupyter/Colab', 'Containerize with Docker', 'Deploy & monitor live'],
  },
];

const Expertise = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const active = CAPABILITIES[openIndex];

  return (
    <section id="expertise" className="chapter pt-[50px] bg-[var(--bg)]">
      <div className="section-label">
        <span>03 / TECHNICAL SKILLS &amp; WORKFLOW</span>
        <span>DEPTH MEETS EXECUTION</span>
      </div>

      <div className="mt-[38px] md:mt-[75px] grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[9%] items-start">
        <div>
          <h2 className="font-display text-[37px] md:text-[clamp(36px,3.5vw,55px)] leading-[1.06] tracking-[-0.035em] font-normal text-[var(--ink)]">
            How I build.
            <br />
            <em className="editorial-em">From data to deployment.</em>
          </h2>
          <p className="mt-[23px] md:mt-[30px] text-[12px] md:text-[13px] text-[var(--muted)]">
            Choose a domain. Follow the engineering workflow.
          </p>

          <div
            aria-live="polite"
            className="mt-[28px] md:mt-[44px] max-w-[430px] border-t border-[var(--line)] py-[28px]"
          >
            <span className="font-mono-label block text-[10px] text-[#cda882]">
              <SignalText>{active.index}</SignalText>
            </span>

            <ol key={active.index} className="my-[25px] space-y-0">
              {active.steps.map((step, idx) => (
                <li
                  key={step}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className="path-arrive-item font-display relative flex items-center gap-[20px] py-[16px] text-[24px] md:text-[27px] leading-[1.2] text-[var(--ink)]"
                >
                  <span className="font-mono-label relative z-10 grid h-[33px] w-[33px] shrink-0 place-items-center rounded-full border border-[#917252] bg-[#090806] text-[9px] text-[#e0b58a]">
                    0{idx + 1}
                  </span>
                  {idx < active.steps.length - 1 && (
                    <i
                      aria-hidden="true"
                      className="absolute left-[16px] top-[49px] h-[32px] w-[1px] bg-[#91725265]"
                    />
                  )}
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <a href="#work" className="editorial-link">
              <span>See projects in action</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div>
          {CAPABILITIES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={item.index}
                className="border-b border-[var(--line)] first:border-t"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`expertise-panel-${idx}`}
                    onClick={() => setOpenIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 py-[25px] text-left tracking-[-0.7px] cursor-pointer"
                  >
                    <span>
                      <small className="font-mono-label block text-[7px] tracking-[0.8px] text-[#a8a8a8] mb-[12px]">
                        <SignalText>{item.index}</SignalText>
                      </small>
                      <span className="font-display text-[24px] md:text-[32px] leading-[1.15] font-normal text-[var(--ink)]">
                        {item.title}
                      </span>
                    </span>
                    {isOpen ? (
                      <Minus size={20} className="text-[#b9b9b9]" />
                    ) : (
                      <Plus size={20} className="text-[#b9b9b9]" />
                    )}
                  </button>
                </h3>

                <div
                  id={`expertise-panel-${idx}`}
                  hidden={!isOpen}
                  className="pb-[30px] md:pr-[30px]"
                >
                  <p className="text-[12px] leading-[1.75] text-[var(--muted)]">
                    {item.summary}
                  </p>
                  <p className="mt-[20px] text-[13px] leading-[1.9] text-[#d2d2d2]">
                    {item.strengths}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
