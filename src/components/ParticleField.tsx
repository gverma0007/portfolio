import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  mode: number;
}

const COUNT = 1200;

const ParticleField = ({ mode }: ParticleFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const grid = new Float32Array(COUNT * 3);
    const rings = new Float32Array(COUNT * 3);
    const sphere = new Float32Array(COUNT * 3);
    const current = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const col = (i % 40) / 39;
      const row = Math.floor(i / 40) / 29;
      grid[i * 3] = (col - 0.5) * 2.8;
      grid[i * 3 + 1] = (row - 0.5) * 2.4;
      grid[i * 3 + 2] = 0.14 * Math.sin(16 * col);

      const angle = col * Math.PI * 2;
      const radius = 0.18 + 1.35 * row;
      rings[i * 3] = Math.cos(angle) * radius;
      rings[i * 3 + 1] = Math.sin(angle) * radius;
      rings[i * 3 + 2] = 0.18 * Math.sin(8 * radius);

      const y = 1 - (2 * i) / (COUNT - 1);
      const golden = 2.399963 * i;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      sphere[i * 3] = Math.cos(golden) * r * 1.45;
      sphere[i * 3 + 1] = y * 1.45;
      sphere[i * 3 + 2] = Math.sin(golden) * r * 1.45;

      current[i * 3] = grid[i * 3];
      current[i * 3 + 1] = grid[i * 3 + 1];
      current[i * 3 + 2] = grid[i * 3 + 2];
    }

    let pointerX = 4;
    let pointerY = 4;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 3.6 - 1.8;
      pointerY = ((e.clientY - rect.top) / rect.height) * 3.6 - 1.8;
    };
    const onPointerLeave = () => {
      pointerX = 4;
      pointerY = 4;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const render = (now: number) => {
      const motionOff =
        reduced.matches || document.documentElement.dataset.motion === 'off';
      const t = motionOff ? 0 : now * 0.001;
      const target =
        modeRef.current === 0 ? grid : modeRef.current === 1 ? rings : sphere;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const rotY = 0.22 * Math.sin(t * 0.55);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      for (let i = 0; i < COUNT; i++) {
        const idx = i * 3;
        const lerpRate = motionOff ? 1 : 0.08;
        current[idx] += (target[idx] - current[idx]) * lerpRate;
        current[idx + 1] += (target[idx + 1] - current[idx + 1]) * lerpRate;
        current[idx + 2] += (target[idx + 2] - current[idx + 2]) * lerpRate;

        const px = current[idx];
        const py = current[idx + 1];
        let pz = current[idx + 2];

        const distLen = Math.hypot(px, py);
        const wave = Math.sin(distLen * 7 - t * 2.4);
        pz += wave * (modeRef.current === 1 ? 0.2 : 0.07);

        const rx = px * cosY - pz * sinY;
        const rz = px * sinY + pz * cosY;

        const dPointer = Math.hypot(px - pointerX, py - pointerY);
        const glow = Math.min(
          1,
          0.38 + 0.52 * Math.exp(-dPointer * 1.8) + 0.14 * wave
        );

        const persp = 3.8 / (4.5 - rz);
        const sx = w * 0.5 + rx * (w * 0.22) * persp;
        const sy = h * 0.5 + py * (h * 0.24) * persp;
        const radius = Math.max(0.8, 1.8 * persp);

        const rCol = Math.round(173 + (255 - 173) * glow);
        const gCol = Math.round(166 + (140 - 166) * glow);
        const bCol = Math.round(150 + (89 - 150) * glow);

        ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},${0.35 + glow * 0.55})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!motionOff) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    const onMotionToggle = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    };
    const attrObs = new MutationObserver(onMotionToggle);
    attrObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion'],
    });
    reduced.addEventListener('change', onMotionToggle);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      attrObs.disconnect();
      reduced.removeEventListener('change', onMotionToggle);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block cursor-crosshair"
    />
  );
};

export default ParticleField;

