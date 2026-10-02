export function SectionHeading({
  index,
  tag,
  title,
  subtitle,
  accent,
  className = '',
}) {
  return (
    <div className={`mb-12 sm:mb-16 md:mb-20 ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        {index && (
          <span className="font-mono text-xs font-semibold text-brand-iris dark:text-[#8fabf6]">
            {index}
          </span>
        )}
        {tag && (
          <span className="section-tag font-mono text-[11px] uppercase tracking-[0.2em] text-content-muted">
            {tag}
          </span>
        )}
        <span
          className="h-px flex-1 bg-gradient-to-r from-canvas-border to-transparent"
          aria-hidden="true"
        />
      </div>

      <h2 className="font-display text-h1 font-bold text-content-primary">
        {accent && title.includes(accent) ? (
          <>
            {title.split(accent)[0]}
            <span className="serif-accent text-[1.08em] text-brand-iris dark:text-[#8fabf6]">
              {accent}
            </span>
            {title.split(accent)[1]}
          </>
        ) : (
          title
        )}
      </h2>

      {subtitle && (
        <p className="mt-3.5 max-w-2xl text-lede text-content-secondary">
          {subtitle}
        </p>
      )}
    </div>
  );
}
