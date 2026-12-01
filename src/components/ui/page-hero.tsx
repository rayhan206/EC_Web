type PageHeroProps = {
  index: string;
  title: string;
  description: string;
};

export function PageHero({
  index,
  title,
  description,
}: PageHeroProps): React.JSX.Element {
  return (
    <header className="page-hero border-b border-white/15">
      <div className="site-shell grid min-h-[30rem] gap-12 py-16 lg:grid-cols-[0.32fr_1fr] lg:items-end lg:py-20">
        <div className="flex items-center gap-4 self-start lg:self-end lg:pb-3">
          <span className="text-sm font-semibold text-[var(--orange)]">
            {index}
          </span>
          <span className="h-px w-16 bg-gradient-to-r from-[var(--orange)] to-[var(--yellow)]" />
        </div>
        <div>
          <h1 className="max-w-5xl text-[clamp(3.4rem,7vw,7.4rem)] leading-[0.92] font-semibold tracking-[-0.07em] text-white">
            {title}
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-[var(--text-soft)] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}
