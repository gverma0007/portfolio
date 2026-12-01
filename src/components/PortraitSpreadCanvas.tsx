import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';
import type { RefObject } from 'react';

interface PortraitSpreadCanvasProps {
  src: string;
  targetRef: RefObject<HTMLImageElement | null>;
  progress: MotionValue<number>;
  onReady: () => void;
  onFailure: () => void;
}

const VERT_SRC = `
attribute vec3 aPosition;
attribute vec3 aColor;
attribute float aSeed;
uniform float uTime;
uniform float uProgress;
uniform float uDpr;
uniform vec2 uPointerNdc;
uniform vec2 uCenterNdc;
uniform vec2 uSizeNdc;
varying vec3 vColor;
varying float vAlpha;

void main() {
  // Respond immediately on scroll with minimal stagger between edge and center
  float edge = smoothstep(0.10, 0.48, length(aPosition.xy * vec2(1.15, 0.9)));
  float delay = (1.0 - edge) * 0.035 + aSeed * 0.04;
  float p = smoothstep(delay, 0.42 + delay, uProgress);
  float mid = p * (1.0 - p) * 4.0;

  vec2 restXy = uCenterNdc + aPosition.xy * uSizeNdc;

  // Direction away from portrait center + stratified signal bands
  vec2 dir = normalize(aPosition.xy + vec2((aSeed - 0.5) * 0.35, 0.001));
  float band = (floor(aPosition.x * 5.0 + 2.5) - 2.5) * 0.19;
  vec2 spreadXy = vec2(
    (aSeed - 0.5) * 2.18 + dir.x * 0.22,
    uCenterNdc.y + band + sin(aSeed * 25.1327 + uTime * 0.45) * 0.11
  );

  // Curved arc + subtle swirl mid-flight so particles disperse organically
  vec2 arcOffset = vec2(
    dir.x * 0.18 + sin(aSeed * 19.0 + uTime * 0.7) * 0.08,
    dir.y * 0.14 + cos(aSeed * 31.0 - uTime * 0.6) * 0.09
  ) * mid;

  vec2 posXy = mix(restXy, spreadXy, p) + arcOffset;

  // Subtle ambient breathing at edges + gentle cursor ripple
  posXy.x += sin(uTime * 0.45 + aSeed * 42.0) * 0.006 * (edge * 0.55 + p * 2.2);
  posXy.y += cos(uTime * 0.35 + aSeed * 33.0) * 0.005 * (edge * 0.45 + p * 1.6);

  float dCursor = distance(posXy, uPointerNdc);
  vec2 pushDir = normalize(posXy - uPointerNdc + vec2(0.0001));
  float cursorForce = exp(-dCursor * 4.2) * (0.018 * edge + 0.055 * p);
  posXy += pushDir * cursorForce;

  gl_Position = vec4(posXy, 0.0, 1.0);

  float lum = dot(aColor, vec3(0.299, 0.587, 0.114));
  gl_PointSize = (1.15 + lum * 1.05 + mid * 0.85) * uDpr;

  vec3 ember = vec3(1.0, 0.48, 0.22);
  vColor = mix(aColor, ember, clamp(p * 0.68 + mid * 0.25, 0.0, 0.85));

  float bottomFade = smoothstep(-0.46, -0.02, aPosition.y);
  vAlpha = (0.95 - p * 0.22 + mid * 0.12) * bottomFade;
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float alpha = smoothstep(0.5, 0.18, d) * vAlpha;
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(vColor * 1.22, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const PortraitSpreadCanvas = ({
  src,
  targetRef,
  progress,
  onReady,
  onFailure,
}: PortraitSpreadCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) {
      onFailure();
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      onFailure();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      onFailure();
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      onFailure();
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let pointCount = 0;
    let smoothedProgress = progress.get();
    let pointerNdcX = 4;
    let pointerNdcY = 4;
    let smoothedPointerX = 4;
    let smoothedPointerY = 4;
    let imgAspect = 1;
    let centerNdcX = 0;
    let centerNdcY = 0;
    let sizeNdcX = 0.6;
    let sizeNdcY = 0.8;

    const posBuf = gl.createBuffer();
    const colBuf = gl.createBuffer();
    const seedBuf = gl.createBuffer();

    const syncBounds = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, canvas.clientWidth);
      const ch = Math.max(1, canvas.clientHeight);
      const targetW = Math.floor(cw * dpr);
      const targetH = Math.floor(ch * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const targetEl = targetRef.current;
      if (!targetEl) return;

      const cRect = canvas.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();
      if (tRect.width <= 0 || tRect.height <= 0) return;

      // Exact rendered square/aspect box for object-contain + object-top
      let renderedW = tRect.width;
      let renderedH = renderedW / imgAspect;
      if (renderedH > tRect.height) {
        renderedH = tRect.height;
        renderedW = renderedH * imgAspect;
      }

      const boxLeft = tRect.left - cRect.left + (tRect.width - renderedW) * 0.5;
      const boxTop = tRect.top - cRect.top;

      centerNdcX = ((boxLeft + renderedW * 0.5) / cw) * 2 - 1;
      centerNdcY = 1 - ((boxTop + renderedH * 0.5) / ch) * 2;
      sizeNdcX = (renderedW / cw) * 2;
      sizeNdcY = (renderedH / ch) * 2;
    };

    syncBounds();
    const ro = new ResizeObserver(syncBounds);
    ro.observe(canvas);
    if (targetRef.current) ro.observe(targetRef.current);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdcY = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    };
    const onPointerLeave = () => {
      pointerNdcX = 4;
      pointerNdcY = 4;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        imgAspect = img.naturalWidth / img.naturalHeight;
      }
      syncBounds();

      const sampleW = window.innerWidth < 700 ? 170 : 260;
      const sampleH = Math.max(1, Math.round(sampleW / imgAspect));
      const off = document.createElement('canvas');
      off.width = sampleW;
      off.height = sampleH;
      const ctx = off.getContext('2d');
      if (!ctx) {
        onFailure();
        return;
      }
      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

      const positions: number[] = [];
      const colors: number[] = [];
      const seeds: number[] = [];

      for (let y = 0; y < sampleH; y++) {
        for (let x = 0; x < sampleW; x++) {
          const i = (y * sampleW + x) * 4;
          const alpha = data[i + 3];
          if (alpha < 40) continue;
          const r = data[i] / 255;
          const g = data[i + 1] / 255;
          const b = data[i + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum < 0.03) continue;

          positions.push(
            (x + 0.5) / sampleW - 0.5,
            0.5 - (y + 0.5) / sampleH,
            0
          );
          colors.push(r, g, b);
          seeds.push(((127 * x + 311 * y) % 997) / 997);
        }
      }

      pointCount = seeds.length;
      if (pointCount === 0) {
        onFailure();
        return;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

      gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(seeds), gl.STATIC_DRAW);

      onReady();

      const aPosition = gl.getAttribLocation(program, 'aPosition');
      const aColor = gl.getAttribLocation(program, 'aColor');
      const aSeed = gl.getAttribLocation(program, 'aSeed');
      const uTime = gl.getUniformLocation(program, 'uTime');
      const uProgress = gl.getUniformLocation(program, 'uProgress');
      const uDpr = gl.getUniformLocation(program, 'uDpr');
      const uPointerNdc = gl.getUniformLocation(program, 'uPointerNdc');
      const uCenterNdc = gl.getUniformLocation(program, 'uCenterNdc');
      const uSizeNdc = gl.getUniformLocation(program, 'uSizeNdc');

      const draw = (now: number) => {
        if (cancelled) return;
        const motionOff =
          document.documentElement.dataset.motion === 'off' ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (motionOff) {
          onFailure();
          return;
        }

        const targetProgress = progress.get();
        smoothedProgress += (targetProgress - smoothedProgress) * 0.45;
        smoothedPointerX += (pointerNdcX - smoothedPointerX) * 0.22;
        smoothedPointerY += (pointerNdcY - smoothedPointerY) * 0.22;

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(program);

        gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
        gl.enableVertexAttribArray(aColor);
        gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
        gl.enableVertexAttribArray(aSeed);
        gl.vertexAttribPointer(aSeed, 1, gl.FLOAT, false, 0, 0);

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        gl.uniform1f(uTime, now * 0.001);
        gl.uniform1f(uProgress, smoothedProgress);
        gl.uniform1f(uDpr, dpr);
        gl.uniform2f(uPointerNdc, smoothedPointerX, smoothedPointerY);
        gl.uniform2f(uCenterNdc, centerNdcX, centerNdcY);
        gl.uniform2f(uSizeNdc, sizeNdcX, sizeNdcY);

        gl.drawArrays(gl.POINTS, 0, pointCount);
        rafId = requestAnimationFrame(draw);
      };

      rafId = requestAnimationFrame(draw);
    };

    img.onerror = () => {
      if (!cancelled) onFailure();
    };
    img.src = src;

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(colBuf);
      gl.deleteBuffer(seedBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, targetRef, progress, onReady, onFailure]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default PortraitSpreadCanvas;
