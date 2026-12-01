import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CERTIFICATIONS = [
  'NPTEL — Enhancing Soft Skill and Personality Development',
  'NPTEL — Mobile Virtual Reality and Artificial Intelligence',
  'Infosys Springboard — Programming Fundamentals using Python (Part 1)',
  'Infosys Springboard — Programming Fundamentals using Python (Part 2)',
];

const JOURNEY = [
  {
    period: 'B.TECH CSE · EXPECTED 2028',
    title: 'ABES Institute of Technology, AKTU',
    subtitle: 'CGPA: 7.6/10',
    detail:
      'Pursuing Computer Science & Engineering while building real-world Python/FastAPI backends, machine learning pipelines, and computer vision applications.',
  },
  {
    period: 'TEAM PROJECT · DEPLOYED',
    title: 'SkyNexus — Global Activity Anomaly & Impact System',
    subtitle: 'Python · FastAPI · PostGIS · ML',
    detail:
      'Built backend services, Z-score and Isolation Forest anomaly scoring, PostGIS geospatial processing, and live cloud deployment across Vercel, Render, and Supabase.',
  },
  {
    period: 'TEAM PROJECT · COMPLETED',
    title: 'PPE Violation Detection & People Counting',
    subtitle: 'YOLOv11n · OpenCV · Streamlit',
    detail:
      'Trained YOLOv11n models for helmet and reflective vest detection, implemented cross-frame tracking, and added automated email alerts for processed reports.',
  },
  {
    period: 'SCHOOLING',
    title: 'JKG International School',
    subtitle: 'Class XII: 80% · Class X: 84%',
    detail:
      'Completed senior secondary and secondary education with a strong foundation in mathematics and computer science.',
  },
];

const Timeline = () => {
  const impactLeadRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: impactProgress } = useScroll({
    target: impactLeadRef,
    offset: ['start end', 'start 35%'],
  });
  const statTracking = useTransform(impactProgress, [0, 1], ['-0.08em', '-0.045em']);

  return (
    <>
      {/* Coding Profiles, Metrics & Certifications Stage */}
      <section
        id="impact"
        className="chapter impact-ring relative overflow-hidden bg-[#050504] pb-[65px] md:pb-[100px] border-y border-[var(--line)]"
      >
        <div className="relative z-10">
          <div className="section-label">
            <span>04 / CODING PROFILES &amp; CREDENTIALS</span>
            <span>CODECHEF · LEETCODE · CERTIFICATIONS</span>
          </div>

          <div className="mt-[42px] mb-[35px] md:mt-[72px] md:mb-[60px] flex flex-col md:flex-row md:items-end justify-between gap-[25px] md:gap-[35px]">
            <h2 className="font-display font-normal text-[var(--ink)]">
              Consistent practice.
              <br />
              <em className="editorial-em">Applied in production.</em>
            </h2>
            <p className="max-w-xs text-[13px] md:text-[15px] leading-[1.8] text-[#b8b1a8]">
              Verified problem-solving activity across CodeChef and LeetCode alongside
              NPTEL and Infosys Springboard certifications.
            </p>
          </div>

          <div
            ref={impactLeadRef}
            className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-[30px] lg:gap-[50px] items-center border-b border-[#8d7f633f] py-[35px] pb-[58px]"
          >
            <motion.div
              style={{ letterSpacing: statTracking }}
              className="font-display text-[clamp(90px,15vw,245px)] leading-[0.88] whitespace-nowrap flex items-baseline text-[var(--ink)]"
            >
              <span>322</span>
              <em className="not-italic text-[#ff9864] text-[0.5em]">+</em>
            </motion.div>

            <div className="pt-[10px]">
              <h3 className="font-display text-[clamp(28px,3vw,42px)] leading-[1.15] font-normal text-[var(--ink)] mb-[20px]">
                Problems solved.
                <br />
                288 CodeChef · 34 LeetCode.
              </h3>
              <p className="text-[13px] leading-[1.75] text-[#c2b7a8] max-w-md">
                Active algorithmic practice across CodeChef and LeetCode (18 Easy, 14
                Medium, 2 Hard) sharpening data structures, Python fluency, and problem
                decomposition.
              </p>
              <div className="mt-6 flex flex-wrap gap-6">
                <a
                  href="https://www.codechef.com/users/gverma0007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>CodeChef (@gverma0007)</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://leetcode.com/u/gverma0007/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>LeetCode (@gverma0007)</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] lg:gap-[60px] py-[45px] md:py-[55px] md:pb-[80px]">
            <div>
              <strong className="font-display block text-[clamp(65px,8vw,130px)] leading-none tracking-[-0.03em] font-normal text-[var(--ink)]">
                16
              </strong>
              <h3 className="mt-[20px] text-[15px] font-medium text-[var(--ink)]">
                Monitored global regions
              </h3>
              <p className="mt-[12px] max-w-[320px] text-[13px] leading-[1.7] text-[#bfb4a6]">
                Real-time SkyNexus tracking across aviation, orbital passes, weather, and
                GDELT events on 30-day ML baselines.
              </p>
            </div>

            <div>
              <strong className="font-display block text-[clamp(65px,8vw,130px)] leading-none tracking-[-0.03em] font-normal text-[var(--ink)]">
                9
              </strong>
              <h3 className="mt-[20px] text-[15px] font-medium text-[var(--ink)]">
                Public GitHub repositories
              </h3>
              <p className="mt-[12px] max-w-[320px] text-[13px] leading-[1.7] text-[#bfb4a6]">
                Spanning SkyNexus, YOLOv11n PPE safety detection, TensorFlow ANN churn
                classification, and scikit-learn models.
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[var(--line)] pt-6 md:pt-0 md:pl-8">
              <span className="font-mono-label block text-[9px] text-[#c4a88b] mb-4">
                VERIFIED CERTIFICATIONS (4)
              </span>
              <ul className="space-y-2.5 text-[12px] leading-[1.55] text-[#e9e0d5]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="flex gap-2">
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      ·
                    </span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Project Journey */}
      <section id="journey" className="chapter pt-[30px] bg-[var(--bg)]">
        <div className="section-label">
          <span>INTERLUDE / EDUCATION &amp; MILESTONES</span>
          <span>A JOURNEY IN MOTION</span>
        </div>

        <div className="mt-[38px] md:mt-[70px] grid grid-cols-1 lg:grid-cols-2 gap-[45px] lg:gap-[9%] items-start">
          <div>
            <h2 className="font-display text-[38px] md:text-[clamp(35px,3.5vw,57px)] leading-[1.06] tracking-[-0.035em] font-normal text-[var(--ink)]">
              Learning by building.
              <br />
              <em className="editorial-em">Shipping real systems.</em>
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-[1.75] text-[var(--muted)]">
              Academic foundation in Computer Science paired with hands-on team projects
              in Python backend engineering, ML anomaly detection, and computer vision.
            </p>
          </div>

          <div className="pt-[10px]">
            {JOURNEY.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="relative border-l border-[#8d74564d] pl-[25px] pb-[28px] last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-[7px] h-[5px] w-[5px] border border-[#d09764] bg-[#050504]"
                />
                <span className="font-mono-label block text-[10px] text-[#dcab84]">
                  {item.period}
                </span>
                <h3 className="my-[10px] text-[19px] tracking-[-0.5px] font-normal text-[#e6ddd2]">
                  {item.title}{' '}
                  <span className="text-[var(--muted)] text-[14px]">
                    · {item.subtitle}
                  </span>
                </h3>
                <p className="max-w-[440px] text-[12px] md:text-[13px] leading-[1.7] text-[#bcb0a2]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Timeline;
