import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useMotionValue, useTransform } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  MessageCircle,
  Printer,
  RotateCw,
  Send,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CURATED_ARTWORK } from '../data/presets';
import { BirthdayLetter } from '../types/letter';
import { musicBox } from '../utils/musicBox';
import { WaxSeal } from './WaxSeal';
import { WishCandleCanvas } from './WishCandleCanvas';

interface InteractiveCardDeckProps {
  letter: BirthdayLetter;
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onUpdateLetter: (updated: BirthdayLetter) => void;
  onTriggerBurst: () => void;
}

export const DECK_CHAPTERS = [
  { id: 'portada', title: 'Portada de cumpleaños', kicker: 'Tarjeta 01' },
  { id: 'saludo', title: '¡Feliz cumpleaños!', kicker: 'Tarjeta 02' },
  { id: 'recuerdos', title: 'En mis recuerdos', kicker: 'Tarjeta 03' },
  { id: 'sonrisa', title: 'Tu carisma y sonrisa', kicker: 'Tarjeta 04' },
  { id: 'confesion', title: 'Algo que guardé', kicker: 'Tarjeta 05' },
  { id: 'promesa', title: 'Siempre cuenta conmigo', kicker: 'Tarjeta 06' },
  { id: 'vela', title: 'Pide un deseo', kicker: 'Tarjeta 07' },
  { id: 'cierre', title: 'Para ti, ¡TQM!', kicker: 'Tarjeta 08' },
  { id: 'mensaje', title: 'Escríbeme algo', kicker: 'Tarjeta 09' },
] as const;

const QUICK_REPLIES = [
  '¡Muchas gracias por la carta, me encantó! ❤️',
  'Me sacaste una sonrisa enorme leyendo esto',
  'Cuando quieras platicamos con calma',
];

const PROMISE_PILLARS = [
  {
    id: 'tiempo',
    title: 'Sin importar el tiempo',
    detail: 'Aunque pasen semanas sin hablar, aquí siempre habrá alguien dispuesto a escucharte.',
  },
  {
    id: 'suenos',
    title: 'Persiguiendo tus sueños',
    detail: 'Me alegra muchísimo verte crecer, brillar y alcanzar cada meta que te propongas.',
  },
  {
    id: 'esencia',
    title: 'Siempre tú misma',
    detail: 'Tu autenticidad y tu forma tan bonita de ser son lo que te hace inolvidable.',
  },
];

const SWIPE_CONFIDENCE_THRESHOLD = 75;
const SWIPE_VELOCITY_THRESHOLD = 360;

const cardVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? 280 : -280,
    opacity: 0,
    scale: 0.94,
    rotate: dir >= 0 ? 4 : -4,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? -300 : 300,
    opacity: 0,
    scale: 0.92,
    rotate: dir >= 0 ? -5 : 5,
    transition: {
      duration: 0.28,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function InteractiveCardDeck({
  letter,
  activeIndex,
  onChangeIndex,
  onUpdateLetter,
  onTriggerBurst,
}: InteractiveCardDeckProps) {
  const [direction, setDirection] = useState<number>(1);
  const [card3Flipped, setCard3Flipped] = useState(false);
  const [card4Lit, setCard4Lit] = useState(false);
  const [confessionUnlocked, setConfessionUnlocked] = useState(false);
  const [sparkCount, setSparkCount] = useState(0);
  const [activePillar, setActivePillar] = useState<string>('tiempo');
  const [replyText, setReplyText] = useState(
    letter.replyDraft || 'Acabo de leer tu carta de cumpleaños...'
  );
  const [copiedReply, setCopiedReply] = useState(false);

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-240, 0, 240], [-7, 0, 7]);

  const total = DECK_CHAPTERS.length;
  const progressPercent = Math.round(((activeIndex + 1) / total) * 100);

  const goToIndex = useCallback(
    (next: number) => {
      if (next < 0 || next >= total || next === activeIndex) return;
      setDirection(next > activeIndex ? 1 : -1);
      musicBox.playCardSlide();
      onChangeIndex(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeIndex, onChangeIndex, total]
  );

  const goNext = useCallback(() => {
    if (activeIndex < total - 1) {
      goToIndex(activeIndex + 1);
    }
  }, [activeIndex, goToIndex, total]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      goToIndex(activeIndex - 1);
    }
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_CONFIDENCE_THRESHOLD || velocity.x < -SWIPE_VELOCITY_THRESHOLD) {
      goNext();
    } else if (offset.x > SWIPE_CONFIDENCE_THRESHOLD || velocity.x > SWIPE_VELOCITY_THRESHOLD) {
      goPrev();
    }
  };

  const handleUnlockConfession = () => {
    if (confessionUnlocked) return;
    musicBox.playWaxCrackChime();
    onTriggerBurst();
    setConfessionUnlocked(true);
  };

  const handleSendHeartPulse = () => {
    musicBox.playHeartPulse();
    onTriggerBurst();
    onUpdateLetter({ ...letter, reactionSent: true });
  };

  const handleStartJourney = () => {
    if (letter.melody !== 'ninguna' && !musicBox.getPlaying()) {
      musicBox.start(letter.melody);
    }
    onTriggerBurst();
    goToIndex(1);
  };

  const handleSparkCelebrate = () => {
    musicBox.playWishSparkle();
    onTriggerBurst();
    setSparkCount((c) => c + 1);
  };

  const renderCardBody = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="relative flex min-h-[460px] lg:h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#2D3852] bg-[#141B2D] text-[#FAF6EE]">
            <motion.img
              src={CURATED_ARTWORK[1].src}
              alt="Linternas iluminando el cielo nocturno"
              referrerPolicy="no-referrer"
              initial={{ scale: 1 }}
              animate={{ scale: 1.07 }}
              transition={{ duration: 16, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B101B] via-[#0B101B]/65 to-[#0B101B]/30" />

            <div className="relative z-10 flex items-center justify-between p-5 sm:p-10">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#FDE68A]">
                Tarjeta 01 de 09 · Para Ti
              </span>
              <span className="text-[11px] sm:text-xs text-[#CBD5E1]">{letter.dateLabel}</span>
            </div>

            <div className="relative z-10 p-5 sm:p-10">
              <div className="mb-4">
                <WaxSeal color="carmesi" emblem="corazon" size={64} />
              </div>

              <h1 className="max-w-lg font-serif text-3xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
                Feliz cumpleaños, alguien muy especial pensó en ti
              </h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                Desliza cada tarjeta hacia la izquierda para descubrir esta carta paso a paso.
              </p>

              <div
                className="mt-6 flex flex-wrap items-center gap-3"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStartJourney}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#BE123C] px-6 py-3 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Abrir esta carta con música
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex min-h-[460px] lg:h-full flex-col justify-between rounded-3xl border border-[#E6DEC8] bg-[#FAF6EE] p-5 text-[#1C1917] sm:p-11">
            <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#78716C]">
                Tarjeta 02 de 09 · El Saludo
              </span>
              <span className="font-serif text-sm italic text-[#9F1239]">¡Feliz día!</span>
            </div>

            <div className="my-auto py-5">
              <h2 className="font-serif text-2xl leading-tight font-medium text-[#1C1917] sm:text-4xl">
                Que este nuevo año esté lleno de alegría
              </h2>
              <p className="drop-cap mt-4 text-[15px] leading-[1.78] text-[#292524] sm:mt-5 sm:text-lg sm:leading-[1.85]">
                {letter.openingParagraph}
              </p>

              <AnimatePresence>
                {sparkCount > 0 && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 font-serif text-base italic text-[#9F1239]"
                  >
                    ¡Que hoy te abracen bonito y te hagan sonreír muchísimo!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5DEC9] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleSparkCelebrate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE6] cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#D97706]" />
                {sparkCount > 0 ? 'Más chispas' : 'Celebrar tu día'}
              </motion.button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1C1917] px-5 py-2 text-xs font-medium text-white hover:bg-[#292524] cursor-pointer"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="perspective-1200 min-h-[540px] lg:h-full w-full">
            <motion.div
              className="preserve-3d relative min-h-[540px] lg:h-full w-full"
              animate={{ rotateY: card3Flipped ? 180 : 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Front Side */}
              <div
                className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#2D3852] bg-[#141B2D] p-5 text-[#FAF6EE] sm:p-10"
                style={{ pointerEvents: card3Flipped ? 'none' : 'auto' }}
              >
                <div className="flex items-center justify-between border-b border-[#25304A] pb-3.5">
                  <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#94A3B8]">
                    Tarjeta 03 de 09 · Giratoria
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#FBBF24]">Siempre en mis recuerdos</span>
                </div>

                <div className="grid grid-cols-1 items-center gap-4 py-3 sm:grid-cols-12 sm:gap-6">
                  <div className="overflow-hidden rounded-2xl border border-[#2D3852] aspect-[16/9] sm:aspect-[4/3] sm:col-span-5">
                    <img
                      src={CURATED_ARTWORK[2].src}
                      alt="Dos tazas de café y un cuaderno abierto"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-[14px] leading-[1.72] text-[#E2E8F0] sm:text-base sm:leading-[1.82]">
                      {letter.bodyParagraphs[0]}
                    </p>
                  </div>
                </div>

                <div
                  className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#25304A] pt-4"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => {
                      musicBox.playCardSlide();
                      setCard3Flipped(true);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#334155] bg-[#0B101B] px-3.5 py-2 text-xs font-medium text-[#FDE68A] hover:border-[#F59E0B] cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Voltear tarjeta
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2 text-xs font-medium text-white hover:bg-[#9F1239] cursor-pointer"
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Back Side */}
              <div
                className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#473B26] bg-[#1B1712] p-5 text-[#FAF6EE] sm:p-11"
                style={{
                  transform: 'rotateY(180deg)',
                  pointerEvents: card3Flipped ? 'auto' : 'none',
                }}
              >
                <div className="flex items-center justify-between border-b border-[#3A3022] pb-3.5">
                  <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#D6B88D]">
                    Reverso de la Tarjeta 03
                  </span>
                  <span className="font-serif text-sm italic text-[#FDE68A]">Nota personal</span>
                </div>

                <div className="my-auto max-w-lg py-4">
                  <p className="font-serif text-2xl leading-relaxed italic text-[#FAF6EE] sm:text-3xl">
                    «Hay personas que, sin importar cuánto tiempo pase, siguen ocupando un lugar
                    especial en nuestros recuerdos, y tú eres una de ellas.»
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#D6CFC2]">
                    {letter.secretNotes[1]?.message}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between border-t border-[#3A3022] pt-4"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => {
                      musicBox.playCardSlide();
                      setCard3Flipped(false);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#473B26] bg-[#292218] px-4 py-2 text-xs font-medium text-[#FDE68A] cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Volver al frente
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#D97706] px-5 py-2 text-xs font-medium text-white cursor-pointer"
                  >
                    Seguir
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        );

      case 3:
        return (
          <div className="relative flex min-h-[460px] lg:h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#2D3852] bg-[#141B2D] p-5 text-[#FAF6EE] sm:p-10">
            <AnimatePresence>
              {card4Lit && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(251,191,36,0.16),transparent_65%)]"
                />
              )}
            </AnimatePresence>

            <div className="relative z-10 flex items-center justify-between border-b border-[#25304A] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#94A3B8]">
                Tarjeta 04 de 09 · Tu Esencia
              </span>
              <span className="text-[11px] sm:text-xs text-[#FDE68A]">Carisma y sonrisa</span>
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-5 py-4 sm:grid-cols-12 sm:gap-6">
              <div
                className="relative overflow-hidden rounded-2xl border border-[#2D3852] aspect-[16/9] sm:aspect-[4/3] sm:order-2 sm:col-span-5"
              >
                <img
                  src={CURATED_ARTWORK[3].src}
                  alt="Invernadero luminoso con camelias blancas"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-all duration-700 ${
                    card4Lit ? 'brightness-115 scale-105' : 'brightness-75'
                  }`}
                />
                {card4Lit && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-transparent to-amber-200/30" />
                )}
              </div>

              <div className="sm:order-1 sm:col-span-7">
                <h2 className="font-serif text-2xl font-medium sm:text-4xl">
                  Esa sonrisa que te distingue
                </h2>
                <p className="mt-3.5 text-[15px] leading-[1.78] text-[#E2E8F0] sm:mt-5 sm:text-lg sm:leading-[1.85]">
                  {letter.bodyParagraphs[1]}
                </p>
              </div>
            </div>

            <div
              className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#25304A] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  const next = !card4Lit;
                  setCard4Lit(next);
                  if (next) {
                    musicBox.playHeartPulse();
                    onTriggerBurst();
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#334155] bg-[#0B101B] px-4 py-2 text-xs font-medium text-[#FDE68A] hover:border-[#F59E0B] cursor-pointer"
              >
                <Sun className="h-4 w-4" />
                {card4Lit ? 'Luz encendida' : 'Iluminar postal'}
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2 text-xs font-medium text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="relative flex min-h-[460px] lg:h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#5C1A2B] bg-gradient-to-br from-[#230E16] via-[#17111C] to-[#111625] p-5 text-[#FAF6EE] sm:p-11">
            <div className="flex items-center justify-between border-b border-[#4A1C2A] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#FDA4AF]">
                Tarjeta 05 de 09 · Confesión Sincera
              </span>
              <span className="font-serif text-sm italic text-[#FECDD3]">Con el corazón abierto</span>
            </div>

            <AnimatePresence mode="wait">
              {!confessionUnlocked ? (
                <motion.div
                  key="locked"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.38 }}
                  className="relative my-auto flex flex-col items-center py-6 text-center"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-8 h-32 w-32 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(225,29,72,0.32) 0%, rgba(225,29,72,0) 70%)',
                    }}
                    animate={{ scale: [0.95, 1.22, 0.95], opacity: [0.45, 0.9, 0.45] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  <motion.button
                    type="button"
                    onClick={handleUnlockConfession}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    className="relative z-10 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400"
                    aria-label="Romper el sello para leer la confesión"
                  >
                    <WaxSeal color="carmesi" emblem="corazon" size={104} />
                  </motion.button>
                  <h2 className="mt-5 font-serif text-2xl font-medium sm:text-4xl">
                    Algo que nunca me atreví a decirte antes
                  </h2>
                  <p className="mt-2.5 max-w-md text-sm text-[#E2CBD2]">
                    Esta parte de la carta viene sellada. Toca el sello cuando quieras descubrirla.
                  </p>
                  <button
                    type="button"
                    onClick={handleUnlockConfession}
                    className="mt-5 inline-flex min-h-[46px] items-center rounded-xl bg-[#BE123C] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#9F1239] cursor-pointer"
                  >
                    Romper el sello y leer
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="unlocked"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="my-auto space-y-5 py-4"
                >
                  <h2 className="font-serif text-2xl font-medium text-[#FECDD3] sm:text-3xl">
                    Lo que hoy decido no callar más:
                  </h2>
                  <p className="text-[15px] leading-[1.8] text-[#FAF6EE] sm:text-lg sm:leading-[1.88]">
                    {letter.bodyParagraphs[2]}
                  </p>

                  <div onPointerDown={(e) => e.stopPropagation()}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={handleSendHeartPulse}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        letter.reactionSent
                          ? 'border-[#FB7185] bg-[#3B1321] text-[#FECDD3]'
                          : 'border-[#5C1A2B] bg-[#1E0E15] text-[#FDA4AF] hover:border-[#FB7185]'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          letter.reactionSent ? 'fill-[#FB7185] text-[#FB7185]' : ''
                        }`}
                      />
                      {letter.reactionSent
                        ? 'Gracias por leer esto con el corazón'
                        : 'Enviar un latido de vuelta'}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className="flex items-center justify-between border-t border-[#4A1C2A] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <span className="text-xs text-[#E2CBD2]">
                {confessionUnlocked ? 'Sello abierto' : 'Toca el sello'}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2 text-xs font-medium text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="flex min-h-[460px] lg:h-full flex-col justify-between rounded-3xl border border-[#2D3852] bg-[#141B2D] p-5 text-[#FAF6EE] sm:p-10">
            <div className="flex items-center justify-between border-b border-[#25304A] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#94A3B8]">
                Tarjeta 06 de 09 · Cuenta Conmigo
              </span>
              <span className="font-serif text-sm italic text-[#FDE68A]">De corazón</span>
            </div>

            <div className="my-auto space-y-4 py-4">
              <h2 className="font-serif text-2xl font-medium text-[#FAF6EE] sm:text-4xl">
                Nunca dejes de ser tú misma
              </h2>
              <p className="text-[15px] leading-[1.78] text-[#E2E8F0] sm:text-base sm:leading-[1.85]">
                {letter.bodyParagraphs[3]}
              </p>

              {/* Interactive Promise Pillars */}
              <div className="space-y-3 pt-1" onPointerDown={(e) => e.stopPropagation()}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {PROMISE_PILLARS.map((pillar) => {
                    const active = activePillar === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => {
                          setActivePillar(pillar.id);
                          musicBox.playCardSlide();
                        }}
                        className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#F59E0B] bg-[#1E293B] text-[#FDE68A]'
                            : 'border-[#2D3852] bg-[#0B101B] text-[#94A3B8] hover:text-[#E2E8F0]'
                        }`}
                      >
                        {pillar.title}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {PROMISE_PILLARS.filter((p) => p.id === activePillar).map((pillar) => (
                    <motion.p
                      key={pillar.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-xl border border-[#25304A] bg-[#0B101B]/80 px-4 py-3 font-serif text-base italic text-[#FDE68A]"
                    >
                      «{pillar.detail}»
                    </motion.p>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div
              className="flex items-center justify-end border-t border-[#25304A] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2 text-xs font-medium text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Ir a la vela del deseo
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="flex min-h-[460px] lg:h-full flex-col justify-between rounded-3xl border border-[#2D3852] bg-[#111626] p-5 text-[#FAF6EE] sm:p-10">
            <div className="my-auto py-2">
              <WishCandleCanvas
                letter={letter}
                compact
                onSaveWish={(wish, blown) => {
                  onUpdateLetter({ ...letter, wishSaved: wish, candleBlown: blown });
                  if (blown) onTriggerBurst();
                }}
              />
            </div>

            <div
              className="flex items-center justify-end border-t border-[#25304A] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2 text-xs font-medium text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Ver cierre
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="relative flex min-h-[460px] lg:h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DEC8] bg-[#FAF6EE] p-5 text-[#1C1917] sm:p-11">
            <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#78716C]">
                Tarjeta 08 de 09 · Cierre
              </span>
              <span className="font-serif text-sm italic text-[#9F1239]">Con todo cariño</span>
            </div>

            <div className="my-auto grid grid-cols-1 items-center gap-5 py-4 sm:grid-cols-12 sm:gap-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] aspect-[16/9] sm:aspect-[4/3] sm:order-2 sm:col-span-5">
                <img
                  src={CURATED_ARTWORK[0].src}
                  alt="Sobre de algodón sellado con lacre y olivo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="sm:order-1 sm:col-span-7">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="text-base leading-relaxed text-[#44403C] sm:text-xl"
                >
                  {letter.closingLine}
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="mt-2 font-serif text-4xl font-medium italic text-[#9F1239] sm:mt-3 sm:text-6xl"
                >
                  {letter.senderName}
                </motion.h2>
                <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{letter.postscript}</p>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5DEC9] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE6] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Imprimir / PDF
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#9F1239] px-5 py-2 text-xs font-medium text-white hover:bg-[#881337] cursor-pointer"
              >
                Si quieres, respóndeme
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );

      default: {
        const cleanMessage = replyText.trim() || 'Acabo de leer tu carta de cumpleaños ❤️';
        const whatsappHref = `https://wa.me/523232393295?text=${encodeURIComponent(cleanMessage)}`;
        const smsHref = `sms:3232393295?&body=${encodeURIComponent(cleanMessage)}`;

        const handleCopyReply = async () => {
          try {
            await navigator.clipboard.writeText(`${cleanMessage} (Para: 3232393295)`);
            setCopiedReply(true);
            window.setTimeout(() => setCopiedReply(false), 2200);
          } catch {
            // Ignore clipboard errors
          }
        };

        return (
          <div className="flex min-h-[460px] lg:h-full flex-col justify-between rounded-3xl border border-[#2D3852] bg-[#141B2D] p-5 text-[#FAF6EE] sm:p-10">
            <div className="flex items-center justify-between border-b border-[#25304A] pb-3.5">
              <span className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#94A3B8]">
                Tarjeta 09 de 09 · Respóndeme
              </span>
              <span className="text-xs tabular-nums text-[#FDE68A]">323 239 3295</span>
            </div>

            <div className="my-auto space-y-4 py-3" onPointerDown={(e) => e.stopPropagation()}>
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#FAF6EE] sm:text-4xl">
                  ¿Me mandas un mensaje?
                </h2>
                <p className="mt-1.5 text-sm text-[#CBD5E1]">
                  Si quieres decirme qué sentiste al leerla, escríbeme aquí y mándamelo directo.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {QUICK_REPLIES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setReplyText(preset);
                      onUpdateLetter({ ...letter, replyDraft: preset });
                    }}
                    className="min-h-[40px] rounded-lg border border-[#2D3852] bg-[#0B101B] px-3 py-2 text-left text-xs text-[#E2E8F0] transition-colors hover:border-[#F59E0B] hover:text-[#FDE68A] cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="reply-message-box" className="sr-only">
                  Tu mensaje de respuesta
                </label>
                <textarea
                  id="reply-message-box"
                  rows={3}
                  value={replyText}
                  onChange={(e) => {
                    setReplyText(e.target.value);
                    onUpdateLetter({ ...letter, replyDraft: e.target.value });
                  }}
                  placeholder="Escribe aquí lo que quieras decirme..."
                  className="w-full rounded-xl border border-[#2D3852] bg-[#0B101B] p-3.5 text-sm leading-relaxed text-[#FAF6EE] placeholder-[#64748B] focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    musicBox.playHeartPulse();
                    onTriggerBurst();
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#BE123C] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar por WhatsApp
                </a>

                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
                  <a
                    href={smsHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#2D3852] bg-[#0B101B] px-4 py-2.5 text-xs font-medium text-[#FAF6EE] transition-colors hover:border-[#64748B] whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" />
                    Enviar SMS
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyReply}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#2D3852] bg-[#0B101B] px-3.5 py-2.5 text-xs font-medium text-[#CBD5E1] hover:border-[#64748B] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedReply ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedReply ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>

            <div
              className="flex items-center justify-between border-t border-[#25304A] pt-4"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <span className="text-xs text-[#94A3B8]">Siempre me dará gusto saber de ti</span>
              <button
                type="button"
                onClick={() => goToIndex(0)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#2D3852] bg-[#0B101B] px-4 py-2 text-xs font-medium text-[#FAF6EE] hover:border-[#475569] cursor-pointer"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-8 lg:py-12 no-print">
      {/* Mobile Progress Strip (shown above card on phones) */}
      <div className="mb-3.5 lg:hidden">
        <div className="flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-[#94A3B8]">
          <span>{DECK_CHAPTERS[activeIndex].title}</span>
          <span className="tabular-nums text-[#F59E0B]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#1E293B]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#BE123C] to-[#F59E0B]"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Desktop Left Column: Editorial Chapter Navigation Rail */}
        <aside className="hidden space-y-6 lg:block lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-xs font-medium tracking-widest uppercase text-[#94A3B8]">
              <span>
                Tarjeta {String(activeIndex + 1).padStart(2, '0')} de {String(total).padStart(2, '0')}
              </span>
              <span className="tabular-nums text-[#F59E0B]">{progressPercent}%</span>
            </div>

            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#1E293B]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#BE123C] to-[#F59E0B]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <h2 className="mt-4 font-serif text-3xl font-medium text-[#FAF6EE] sm:text-4xl">
              {DECK_CHAPTERS[activeIndex].title}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Arrastra las tarjetas hacia los lados, usa las flechas o elige cualquier momento.
            </p>
          </div>

          <div className="space-y-1">
            {DECK_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#FAF6EE] font-medium'
                      : 'text-[#94A3B8] hover:bg-[#141B2D] hover:text-[#E2E8F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-chapter-bg"
                      className="absolute inset-0 rounded-xl bg-[#1E293B]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3">
                    <span className="text-xs tabular-nums text-[#F59E0B]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{chapter.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Tarjeta anterior"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#2D3852] bg-[#141B2D] px-4 py-2.5 text-xs font-medium text-[#FAF6EE] transition-colors hover:border-[#475569] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={activeIndex === total - 1}
              aria-label="Siguiente tarjeta"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#BE123C] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#9F1239] disabled:opacity-35 cursor-pointer"
            >
              Siguiente tarjeta
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </aside>

        {/* Card Stage: Fluid natural height on mobile (never clips!), fixed 590px stack on lg desktop */}
        <div className="lg:col-span-8">
          <div className="relative mx-auto w-full max-w-2xl lg:h-[600px]">
            {/* Stacked Fanned Background Cards (desktop stack depth) */}
            {activeIndex + 2 < total && (
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-0 rounded-3xl border border-[#1E293B] bg-[#0F1524]"
                style={{ transform: 'translateY(24px) scale(0.90) rotate(2.1deg)', opacity: 0.45 }}
              />
            )}
            {activeIndex + 1 < total && (
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-0 rounded-3xl border border-[#25304A] bg-[#131A2C]"
                style={{ transform: 'translateY(12px) scale(0.95) rotate(-1.6deg)', opacity: 0.74 }}
              />
            )}

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={DECK_CHAPTERS[activeIndex].id}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.44}
                style={{ x: dragX, rotate: dragRotate }}
                onDragEnd={handleDragEnd}
                whileDrag={{ cursor: 'grabbing' }}
                className="relative lg:absolute lg:inset-0 cursor-grab touch-pan-y shadow-2xl"
              >
                {renderCardBody(activeIndex)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Progress Dots */}
          <div className="hidden lg:flex mx-auto mt-11 max-w-2xl items-center justify-center gap-2">
            {DECK_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Ir a ${chap.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-9 bg-gradient-to-r from-[#BE123C] to-[#F59E0B]'
                    : 'w-2.5 bg-[#334155] hover:bg-[#64748B]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Thumb-Zone Fixed Bottom Navigation Bar (<= 64px height, within 15% cap) */}
      <nav
        aria-label="Navegación entre tarjetas"
        className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#1E293B] bg-[#0B101B]/95 px-4 py-2.5 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Tarjeta anterior"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#2D3852] bg-[#141B2D] px-3.5 text-xs font-medium text-[#FAF6EE] disabled:opacity-35 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>

          <div className="flex items-center gap-1.5">
            {DECK_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Ir a ${chap.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-5 bg-[#F59E0B]' : 'w-1.5 bg-[#334155]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            aria-label="Siguiente tarjeta"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#BE123C] px-4 text-xs font-medium text-white disabled:opacity-35 whitespace-nowrap shrink-0"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </nav>
    </section>
  );
}
