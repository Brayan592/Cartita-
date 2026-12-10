import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  color: string;
  isBurst?: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

interface AmbientParticlesProps {
  tone?: 'warm' | 'night';
  burstTrigger?: number;
}

export function AmbientParticles({ tone = 'night', burstTrigger = 0 }: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const starRef = useRef<ShootingStar | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const palette =
      tone === 'night' ? ['#FDE68A', '#FBBF24', '#FDBA74', '#E2E8F0'] : ['#D97706', '#B45309'];

    if (particlesRef.current.length === 0) {
      particlesRef.current = Array.from({ length: 48 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.12 + Math.random() * 0.32),
        alpha: 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
    }

    let frameId = 0;
    let tickCount = 0;
    let starCooldown = 140;

    const render = () => {
      tickCount += 0.02;
      starCooldown -= 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Occasional shooting star in night sky
      if (tone === 'night' && !starRef.current && starCooldown <= 0) {
        starRef.current = {
          x: canvas.width * (0.2 + Math.random() * 0.5),
          y: canvas.height * (0.06 + Math.random() * 0.22),
          vx: 7.5 + Math.random() * 3,
          vy: 2.8 + Math.random() * 1.4,
          len: 75 + Math.random() * 45,
          alpha: 0.85,
        };
        starCooldown = 280 + Math.floor(Math.random() * 240);
      }

      if (starRef.current) {
        const s = starRef.current;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.018;

        if (s.alpha > 0.02) {
          const grad = ctx.createLinearGradient(
            s.x,
            s.y,
            s.x - s.vx * 6,
            s.y - s.vy * 6
          );
          grad.addColorStop(0, `rgba(253, 230, 138, ${s.alpha})`);
          grad.addColorStop(1, 'rgba(253, 230, 138, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 6, s.y - s.vy * 6);
          ctx.stroke();
        } else {
          starRef.current = null;
        }
      }

      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx + Math.sin(tickCount + p.phase) * 0.16;
        p.y += p.vy;

        if (p.isBurst) {
          p.vy += 0.03;
          p.alpha -= 0.013;
          if (p.alpha <= 0.02) continue;
        } else {
          if (p.y < -12) {
            p.y = canvas.height + 12;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -12) p.x = canvas.width + 12;
          if (p.x > canvas.width + 12) p.x = -12;
        }

        const twinkle = p.isBurst ? 1 : 0.65 + 0.35 * Math.sin(tickCount * 1.7 + p.phase);
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.isBurst ? 12 : 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        nextParticles.push(p);
      }

      particlesRef.current = nextParticles;
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [tone]);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const burstColors = ['#FDE68A', '#F59E0B', '#FB7185', '#FBBF24', '#FFFFFF'];

    const burst: Particle[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.2;
      const speed = 1.6 + Math.random() * 3.2;
      return {
        x: w * 0.56,
        y: h * 0.48,
        r: 1.8 + Math.random() * 2.6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        alpha: 0.9,
        phase: 0,
        color: burstColors[i % burstColors.length],
        isBurst: true,
      };
    });
    particlesRef.current = [...particlesRef.current.filter((p) => !p.isBurst), ...burst];
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 no-print"
    />
  );
}
