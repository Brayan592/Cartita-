import { useEffect, useRef, useState } from 'react';
import { Mic, RotateCcw, Sparkles } from 'lucide-react';
import { BirthdayLetter } from '../types/letter';
import { musicBox } from '../utils/musicBox';

interface WishCandleCanvasProps {
  letter: BirthdayLetter;
  onSaveWish: (wish: string, blown: boolean) => void;
  compact?: boolean;
}

interface Lantern {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: string;
}

export function WishCandleCanvas({ letter, onSaveWish, compact = false }: WishCandleCanvasProps) {
  const [wishText, setWishText] = useState(letter.wishSaved || '');
  const [isBlown, setIsBlown] = useState(Boolean(letter.candleBlown));
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lanternsRef = useRef<Lantern[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    setWishText(letter.wishSaved || '');
    setIsBlown(Boolean(letter.candleBlown));
  }, [letter.id, letter.wishSaved, letter.candleBlown]);

  const stopMic = () => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => {
      stopMic();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const launchLanterns = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;
    const colors = ['#F59E0B', '#FBBF24', '#F97316', '#FB7185', '#FDE68A', '#FFFFFF'];

    lanternsRef.current = Array.from({ length: 48 }, () => ({
      x: width * 0.08 + Math.random() * width * 0.84,
      y: height * 0.88 + Math.random() * 50,
      vx: (Math.random() - 0.5) * 0.85,
      vy: -(0.75 + Math.random() * 1.65),
      size: 2.8 + Math.random() * 6,
      alpha: 0.72 + Math.random() * 0.28,
      hue: colors[Math.floor(Math.random() * colors.length)],
    }));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      lanternsRef.current.forEach((p) => {
        p.x += p.vx + Math.sin(p.y * 0.025) * 0.3;
        p.y += p.vy;
        p.alpha -= 0.0026;

        if (p.alpha > 0.02 && p.y > -24) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.hue;
          ctx.shadowColor = p.hue;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      if (alive) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = requestAnimationFrame(tick);
  };

  const handleBlowCandle = () => {
    stopMic();
    setIsBlown(true);
    musicBox.playWishSparkle();
    onSaveWish(wishText.trim(), true);
    launchLanterns();
  };

  const handleRelight = () => {
    setIsBlown(false);
    onSaveWish(wishText.trim(), false);
  };

  const handleToggleMic = async () => {
    setMicError('');
    if (micActive) {
      stopMic();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Usa el botón de abajo para soplar la vela.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      setMicActive(true);

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!micStreamRef.current) {
          void ctx.close();
          return;
        }
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
        }
        if (sum / data.length > 44) {
          void ctx.close();
          handleBlowCandle();
          return;
        }
        requestAnimationFrame(checkVolume);
      };

      requestAnimationFrame(checkVolume);
    } catch {
      setMicError('No se pudo activar el micrófono. Toca el botón para soplar la vela.');
      setMicActive(false);
    }
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center text-center"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <canvas
        ref={canvasRef}
        width={680}
        height={340}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 w-full max-w-md">
        <p className="text-xs font-medium tracking-widest uppercase text-[#B6AC9A]">
          Tarjeta 07 · Tu Deseo de Cumpleaños
        </p>

        <h2 className="mt-2 font-serif text-3xl font-medium text-[#FAF6EE] sm:text-4xl">
          {isBlown ? 'Deseo enviado al cielo' : 'Cierra los ojos y pide un deseo'}
        </h2>

        {/* Candle */}
        <div className={`${compact ? 'my-5' : 'my-7'} flex flex-col items-center justify-center`}>
          <div className="relative flex h-36 w-24 flex-col items-center justify-end">
            {!isBlown && (
              <div
                className="pointer-events-none absolute top-0 h-24 w-24 rounded-full blur-xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251,191,36,0.5) 0%, rgba(245,158,11,0) 72%)',
                }}
              />
            )}

            <svg width="60" height="62" viewBox="0 0 64 68" className="-mb-2">
              {!isBlown ? (
                <g className="animate-candle-flame">
                  <path
                    d="M32 8 C32 8 47 28 47 41 C47 50 40.3 57 32 57 C23.7 57 17 50 17 41 C17 28 32 8 32 8 Z"
                    fill="#F59E0B"
                  />
                  <path
                    d="M32 20 C32 20 41 33 41 42 C41 48 37 53 32 53 C27 53 23 48 23 42 C23 33 32 20 32 20 Z"
                    fill="#FEF3C7"
                  />
                </g>
              ) : (
                <path
                  d="M32 52 C28 42 38 35 31 24 C27 17 34 11 33 6"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              )}
              <line
                x1="32"
                y1="56"
                x2="32"
                y2="65"
                stroke="#3F3A34"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="h-20 w-10 rounded-t-md border border-[#473E32] bg-gradient-to-b from-[#FAF0DC] to-[#D6BC8B] shadow-inner" />
            <div className="h-2 w-20 rounded-full bg-[#B48A4E]" />
          </div>
        </div>

        {!isBlown ? (
          <div className="space-y-3.5">
            <label htmlFor="deck-wish-input" className="sr-only">
              Escribe tu deseo de cumpleaños
            </label>
            <input
              id="deck-wish-input"
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Escribe tu deseo secreto aquí (opcional)..."
              maxLength={140}
              className="w-full rounded-xl border border-[#2D3852] bg-[#0B101B] px-4 py-3 text-center text-sm text-[#FAF6EE] placeholder-[#7B849B] focus:border-[#F59E0B] focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleBlowCandle}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#BE123C] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:bg-[#9F1239] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Pedir deseo y soplar
              </button>

              <button
                type="button"
                onClick={handleToggleMic}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2D3852] bg-[#141B2D] px-4 py-2.5 text-xs font-medium text-[#D6CFC2] hover:border-[#475569] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                {micActive ? 'Escuchando...' : 'Soplar con micrófono'}
              </button>
            </div>

            {micError && <p className="text-xs text-rose-400">{micError}</p>}
          </div>
        ) : (
          <div className="space-y-4">
            {wishText ? (
              <div className="rounded-xl border border-[#2D3852] bg-[#0B101B] px-5 py-3.5">
                <p className="text-[11px] tracking-widest uppercase text-[#94A3B8]">
                  Tu deseo guardado
                </p>
                <p className="mt-1 font-serif text-xl italic text-[#FDE68A]">«{wishText}»</p>
              </div>
            ) : (
              <p className="text-sm text-[#CBD5E1]">
                Que cada cosa bonita que pediste se cumpla en este nuevo año de vida.
              </p>
            )}

            <button
              type="button"
              onClick={handleRelight}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#2D3852] bg-[#141B2D] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#475569] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Encender vela otra vez
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
