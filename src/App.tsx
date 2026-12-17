import { useCallback, useState } from 'react';
import { InteractiveCubeStage } from './components/InteractiveCubeStage';
import { PoeticMessageCard } from './components/PoeticMessageCard';
import { CUBE_FACES } from './data/cubeFaces';

export default function App() {
  const [currentFace, setCurrentFace] = useState<number>(0);
  const [isAutoOrbit, setIsAutoOrbit] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const handleSelectFace = useCallback((index: number) => {
    const normalized = ((index % CUBE_FACES.length) + CUBE_FACES.length) % CUBE_FACES.length;
    setCurrentFace(normalized);
  }, []);

  const handlePrevFace = useCallback(() => {
    setCurrentFace((prev) => (prev - 1 + CUBE_FACES.length) % CUBE_FACES.length);
  }, []);

  const handleNextFace = useCallback(() => {
    setCurrentFace((prev) => (prev + 1) % CUBE_FACES.length);
  }, []);

  const activeFaceData = CUBE_FACES[currentFace];

  return (
    <div className="min-h-screen flex flex-col justify-between px-gutter-md sm:px-gutter-xl py-gutter-md sm:py-gutter-lg max-w-md sm:max-w-6xl mx-auto gap-gutter-md sm:gap-gutter-lg">
      {/* Minimal Top Header */}
      <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm sm:pb-gutter-md">
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0 flex-1">
          <span
            className="material-symbols-outlined text-light-primary text-headline-lg-mobile sm:text-headline-lg shrink-0"
            aria-hidden="true"
          >
            deployed_code
          </span>
          <span className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-surface uppercase text-balance">
            <span className="sm:hidden">FELIZ NATAL &amp; 2027</span>
            <span className="hidden sm:inline">UM FELIZ NATAL E UM FANTÁSTICO 2027 !!</span>
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="hidden sm:inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-mono text-mono-sm">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              360
            </span>
            <span>{isAutoOrbit ? 'ÓRBITA ATIVA' : 'ÓRBITA PAUSADA'}</span>
          </span>

          <button
            type="button"
            onClick={() => setIsAutoOrbit((prev) => !prev)}
            className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-gutter-md py-gutter-xs font-label text-label-sm sm:text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-label-lg sm:text-title-lg"
              aria-hidden="true"
            >
              {isAutoOrbit ? 'pause_circle' : 'play_circle'}
            </span>
            <span className="sm:hidden">{isAutoOrbit ? 'Pausar' : 'Girar'}</span>
            <span className="hidden sm:inline">
              {isAutoOrbit ? 'Pausar órbita' : 'Retomar órbita'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Split Paradox Stage */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md sm:gap-gutter-xl items-center my-auto">
        <InteractiveCubeStage
          currentFace={currentFace}
          isAutoOrbit={isAutoOrbit}
          onSelectFace={handleSelectFace}
          onPrevFace={handlePrevFace}
          onNextFace={handleNextFace}
        />

        <PoeticMessageCard
          face={activeFaceData}
          onPrevFace={handlePrevFace}
          onNextFace={handleNextFace}
        />
      </main>

      {/* Minimal Footer */}
      <footer className="flex flex-wrap items-center justify-center gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm sm:pt-gutter-md">
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          Desenvolvido por Pvolker - 2026
        </span>
      </footer>
    </div>
  );
}
