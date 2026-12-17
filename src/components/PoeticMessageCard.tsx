import { CubeFaceData } from '../data/cubeFaces';

interface PoeticMessageCardProps {
  face: CubeFaceData;
  onPrevFace: () => void;
  onNextFace: () => void;
}

export function PoeticMessageCard({
  face,
  onPrevFace,
  onNextFace,
}: PoeticMessageCardProps) {
  return (
    <section aria-label="Mensagem da face ativa" className="lg:col-span-6 flex flex-col gap-gutter-lg">
      <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm sm:border-b sm:border-light-outline-variant sm:pb-gutter-md">
          <span className="font-mono text-mono-sm text-light-primary uppercase">
            {face.eyebrow}
          </span>
          <span className="hidden sm:inline font-mono text-mono-sm text-light-on-surface-variant uppercase">
            {face.tech}
          </span>
        </header>

        <div key={face.id} className="flex flex-col gap-gutter-sm sm:gap-gutter-md animate-text-reveal">
          <h1 className="font-headline sm:font-display text-headline-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
            {face.title}
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {face.body}
          </p>
        </div>

        {/* Mobile Footer */}
        <footer className="flex sm:hidden items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <button
            type="button"
            aria-label="Face anterior"
            onClick={onPrevFace}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <button
            type="button"
            onClick={onNextFace}
            className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Próxima face</span>
          </button>
        </footer>

        {/* Desktop Footer */}
        <footer className="hidden sm:flex flex-row items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <span className="font-body text-body-md text-light-on-surface-variant">
            Com carinho, para começar 2027 mais presente.
          </span>
          <button
            type="button"
            onClick={onNextFace}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>Virar próxima face</span>
          </button>
        </footer>
      </article>
    </section>
  );
}
