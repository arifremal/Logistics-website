import FadeInUp from './FadeInUp'

export default function SectionHeading({ badge, title, description, center = false }) {
  return (
    <FadeInUp className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {badge && (
        <span className="mb-4 inline-block rounded-full border border-brand-accent/20 bg-brand-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-accent">
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-brand-muted">{description}</p>
      )}
    </FadeInUp>
  )
}
