export function VisionSection(): React.JSX.Element {
  return (
    <section className="vision-band border-b border-white/15 py-24">
      <div className="site-shell grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
        <div>
          <span className="text-sm font-semibold text-[var(--orange)]">
            01 — OUR VISION
          </span>
          <div className="mt-10 h-px w-24 bg-[var(--yellow)]" />
        </div>
        <div>
          <h2 className="vision-statement">
            Think creatively. Build together.
          </h2>
          <p className="vision-detail">
            To foster a collaborative environment that inspires students to
            think creatively, develop strong business acumen and connect with
            entrepreneurial communities across the nation.
          </p>
        </div>
      </div>
    </section>
  );
}
