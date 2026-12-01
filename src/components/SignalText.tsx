import { useEffect, useRef } from 'react';

const GLYPHS = '01/·—';

interface SignalTextProps {
  children: string;
  className?: string;
}

const SignalText = ({ children, className = '' }: SignalTextProps) => {
  const liveRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = liveRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let startTime = 0;
    let lastTick = 0;
    let lastTrigger = -Infinity;

    const reset = () => {
      cancelAnimationFrame(rafId);
      el.textContent = children;
    };

    const canAnimate = () =>
      !reduced.matches && document.documentElement.dataset.motion !== 'off';

    const step = (now: number) => {
      if (!canAnimate() || document.hidden) {
        reset();
        return;
      }
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / 550, 1);

      if (now - lastTick > 32) {
        el.textContent = [...children]
          .map((ch, idx) =>
            ch === ' ' || idx < children.length * progress
              ? ch
              : GLYPHS[(idx + Math.floor(now / 50)) % GLYPHS.length]
          )
          .join('');
        lastTick = now;
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        reset();
      }
    };

    const trigger = () => {
      if (!canAnimate() || performance.now() - lastTrigger < 1000) return;
      reset();
      startTime = 0;
      lastTick = 0;
      lastTrigger = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const interactiveParent = el.closest('a, button, article');
    interactiveParent?.addEventListener('pointerenter', trigger);
    interactiveParent?.addEventListener('focusin', trigger);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trigger();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);

    const onMotionChange = () => {
      if (!canAnimate()) reset();
    };
    const attrObserver = new MutationObserver(onMotionChange);
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion'],
    });
    reduced.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', reset);

    return () => {
      reset();
      interactiveParent?.removeEventListener('pointerenter', trigger);
      interactiveParent?.removeEventListener('focusin', trigger);
      observer.disconnect();
      attrObserver.disconnect();
      reduced.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', reset);
    };
  }, [children]);

  return (
    <span className={`signal-text ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="signal-text-size">
        {children}
      </span>
      <span aria-hidden="true" className="signal-text-live" ref={liveRef}>
        {children}
      </span>
    </span>
  );
};

export default SignalText;

