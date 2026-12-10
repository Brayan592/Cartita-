import { useEffect, useState } from 'react';
import { Music, Pause } from 'lucide-react';
import { AmbientParticles } from './components/AmbientParticles';
import { InteractiveCardDeck } from './components/InteractiveCardDeck';
import { DEFAULT_LETTER } from './data/presets';
import { BirthdayLetter } from './types/letter';
import { musicBox } from './utils/musicBox';
import { loadSavedLetters, upsertLetter } from './utils/storage';

export default function App() {
  const [letter, setLetter] = useState<BirthdayLetter>(() => {
    const saved = loadSavedLetters();
    return saved[0] || DEFAULT_LETTER;
  });
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(musicBox.getPlaying());
  const [burstTrigger, setBurstTrigger] = useState<number>(0);

  useEffect(() => {
    return musicBox.subscribe(setIsPlayingMusic);
  }, []);

  const handleUpdateLetter = (updated: BirthdayLetter) => {
    setLetter(updated);
    upsertLetter(updated);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0B101B] text-[#FAF6EE] overflow-x-hidden">
      <AmbientParticles tone="night" burstTrigger={burstTrigger} />

      {/* Top Bar Contract: Compact mobile-first 56px bar, expanding cleanly on desktop */}
      <header className="relative z-20 border-b border-[#1E293B] bg-[#0B101B]/90 backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#FAF6EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Feliz Cumpleaños
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#94A3B8]">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF6EE] cursor-pointer ${
                activeIndex === 0 ? 'text-[#FAF6EE]' : ''
              }`}
            >
              Portada
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(4)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF6EE] cursor-pointer ${
                activeIndex === 4 ? 'text-[#FAF6EE]' : ''
              }`}
            >
              Confesión
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(5)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF6EE] cursor-pointer ${
                activeIndex === 5 ? 'text-[#FAF6EE]' : ''
              }`}
            >
              Promesa
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(6)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF6EE] cursor-pointer ${
                activeIndex === 6 ? 'text-[#FAF6EE]' : ''
              }`}
            >
              Tu Deseo
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(8)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF6EE] cursor-pointer ${
                activeIndex === 8 ? 'text-[#FAF6EE]' : ''
              }`}
            >
              Escríbeme
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => musicBox.toggle(letter.melody)}
              className="inline-flex min-h-[40px] sm:min-h-[42px] items-center gap-2 rounded-lg bg-[#BE123C] px-3.5 sm:px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlayingMusic ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span className="hidden xs:inline">Pausar</span>
                  <span className="xs:hidden">Pausa</span>
                </>
              ) : (
                <>
                  <Music className="h-3.5 w-3.5" />
                  <span>Música</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Card Deck */}
      <main className="relative z-10 flex flex-1 items-start lg:items-center pb-20 lg:pb-0">
        <div className="w-full">
          <InteractiveCardDeck
            letter={letter}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            onUpdateLetter={handleUpdateLetter}
            onTriggerBurst={() => setBurstTrigger((n) => n + 1)}
          />
        </div>
      </main>

      {/* Print-Only Full Letter Sheet */}
      <section className="hidden print:block p-10 text-[#1C1917] bg-white">
        <p className="text-xs uppercase tracking-widest text-[#78716C]">{letter.editionLabel}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium">{letter.headline}</h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed">
          <p>{letter.openingParagraph}</p>
          {letter.bodyParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-10 space-y-2">
          <p>{letter.closingLine}</p>
          <p className="font-serif text-2xl italic">{letter.senderName}</p>
        </div>
      </section>

      {/* Desktop Quiet Footer (hidden on mobile because mobile uses thumb-zone bottom nav) */}
      <footer className="hidden lg:block relative z-10 border-t border-[#1E293B] py-5 text-xs text-[#64748B] no-print">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-6">
          <span>Desliza las tarjetas para recorrer tu carta</span>
          <span>¡TQM! ❤️</span>
        </div>
      </footer>
    </div>
  );
}
