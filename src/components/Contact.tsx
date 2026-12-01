import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section
      id="contact"
      className="chapter pb-[25px] md:pb-[22px] bg-[linear-gradient(90deg,#030303f5_35%,#03030366)] border-t border-[var(--line)]"
    >
      <div className="section-label">
        <span>05 / THE NEXT CHAPTER</span>
        <span>LET&apos;S MAKE IT MATTER</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45 }}
        className="py-[50px] pb-[65px] md:py-[85px] md:pb-[110px]"
      >
        <span className="font-mono-label block text-[9px] text-[#c4a88b]">
          OPEN TO AI/ML, PYTHON BACKEND &amp; SOFTWARE DEVELOPMENT ROLES
        </span>

        <h2 className="font-display mt-[26px] mb-[26px] md:my-[30px] text-[48px] md:text-[clamp(50px,6.5vw,105px)] leading-[0.98] tracking-[-0.065em] font-normal text-[var(--ink)]">
          Something great
          <br />
          starts with
          <br />
          <em className="editorial-em">a hello.</em>
        </h2>

        <a
          href="mailto:gauravvermamsd@gmail.com"
          className="inline-flex items-center gap-[40px] border-b border-[#cdcdcd] pt-[10px] pb-[13px] md:pb-[15px] text-[22px] md:text-[25px] tracking-[-0.7px] text-[var(--ink)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        >
          <span>gauravvermamsd@gmail.com</span>
          <ArrowUpRight size={22} />
        </a>

        <p className="mt-[26px] max-w-md text-[11px] md:text-[12px] leading-[1.75] text-[var(--muted)]">
          Based in Delhi NCR, India. Interested in AI/ML, Python backend, computer
          vision, and software development opportunities—let&apos;s connect.
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;
