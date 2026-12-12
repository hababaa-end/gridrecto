import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  titleId,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'

  return (
    <Reveal className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-lime">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        id={titleId}
        className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl leading-[1.08]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{description}</p>
      )}
    </Reveal>
  )
}
