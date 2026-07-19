import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Mail,
  FileText,
  BarChart3,
  Users,
  DollarSign,
  CheckCircle2,
} from 'lucide-react'
import Seo from '../components/Seo'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { useLanguage } from '../i18n'
import { interpolate } from '../i18n/utils'

const problemMeta = [
  {
    icon: Mail,
    color: 'blue',
    image: '/assets/copilot-email.png',
  },
  {
    icon: FileText,
    color: 'violet',
    image: '/assets/copilot-documents.png',
  },
  {
    icon: BarChart3,
    color: 'emerald',
    image: '/assets/copilot-reporting.png',
  },
  {
    icon: Users,
    color: 'amber',
    image: '/assets/copilot-meetings.png',
  },
  {
    icon: DollarSign,
    color: 'rose',
    image: '/assets/copilot-sales.png',
  },
]

export default function CopilotTrainingPage() {
  const { m, isRtl } = useLanguage()
  const c = m.pages.copilot
  const arrowClass = `h-4 w-4 ${isRtl ? 'rotate-180' : ''}`

  const problems = useMemo(
    () => c.problems.items.map((item, i) => ({ ...problemMeta[i], ...item })),
    [c],
  )

  return (
    <>
      <Seo title={c.seoTitle} description={c.seoDesc} />
      <section className="relative overflow-hidden section-y">
        <div className="absolute inset-0">
          <img
            src="/assets/section-copilot-training.png"
            alt="Microsoft Copilot training for logistics teams"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-navy/88 to-brand-primary/70" />
        </div>
        <div className="section-shell relative max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              {c.hero.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/80">{c.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#assessment"
                className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-blue"
              >
                {c.hero.cta1}
                <ArrowRight className={arrowClass} />
              </a>
              <a
                href="#problems"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {c.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="problems" className="section-y bg-brand-secondary/30">
        <div className="section-shell">
          <SectionHeading title={c.problems.title} description={c.problems.description} />
          <div className="space-y-10">
            {problems.map((p, i) => {
              const Icon = p.icon
              const imageFirst = i % 2 === 0

              return (
                <article
                  key={p.title}
                  className="overflow-hidden rounded-3xl border border-brand-secondary bg-white shadow-sm"
                >
                  <div className="grid lg:grid-cols-2">
                    {/* Image panel — no text overlay */}
                    <div
                      className={`relative min-h-[240px] bg-brand-secondary sm:min-h-[280px] lg:min-h-full ${
                        imageFirst ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        className="absolute inset-0 h-full w-full object-cover object-center"
                        loading="lazy"
                      />
                      <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent shadow-sm">
                        {interpolate(c.problems.problemLabel, { n: i + 1 })}
                      </div>
                    </div>

                    {/* Text panel — solid background for full readability */}
                    <div
                      className={`flex flex-col p-6 sm:p-8 ${
                        imageFirst ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="mb-5 flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-lg ${
                            {
                              blue: 'bg-blue-500 shadow-blue-500/30',
                              violet: 'bg-violet-500 shadow-violet-500/30',
                              emerald: 'bg-emerald-500 shadow-emerald-500/30',
                              amber: 'bg-amber-500 shadow-amber-500/30',
                              rose: 'bg-rose-500 shadow-rose-500/30',
                            }[p.color]
                          }`}
                        >
                          <Icon className="h-6 w-6" strokeWidth={2} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-2xl font-bold tracking-tight text-brand-primary">
                            {p.title}
                          </h3>
                          <p className="mt-1.5 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                            {c.problems.timeSavedLabel} {p.timeSaved}
                          </p>
                        </div>
                      </div>

                      <div className="grid flex-1 gap-5 sm:grid-cols-2">
                        <div className="rounded-2xl bg-rose-50/80 p-4 sm:p-5">
                          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-rose-700">
                            {c.problems.before}
                          </h4>
                          <ul className="space-y-3">
                            {p.before.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 text-sm leading-relaxed text-brand-primary/80"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-2xl bg-emerald-50/80 p-4 sm:p-5">
                          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-700">
                            {c.problems.after}
                          </h4>
                          <ul className="space-y-3">
                            {p.after.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 text-sm leading-relaxed text-brand-primary/80"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-secondary/40">
        <div className="section-shell">
          <SectionHeading title={c.program.title} description={c.program.description} />

          <div className="mb-10 overflow-hidden rounded-2xl">
            <img
              src="/assets/copilot-workshop.png"
              alt={c.program.workshopAlt}
              className="aspect-[21/9] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {c.program.steps.map((s) => (
              <article
                key={s.step}
                className="rounded-xl border border-brand-secondary bg-white p-6"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-brand-accent px-3 py-1 text-xs font-bold text-white">
                    {s.step}
                  </span>
                  <span className="text-sm text-brand-muted">{s.period}</span>
                </div>
                <h3 className="mb-4 text-lg font-bold text-brand-primary">{s.title}</h3>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-relaxed text-brand-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-accent/20 bg-white p-6 md:p-8">
            <h3 className="mb-4 text-lg font-bold text-brand-primary">{c.program.getTitle}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {c.program.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2 text-sm text-brand-muted">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" />
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.roles.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.roles.description}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/assets/service-copilot.png"
                alt={c.roles.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-brand-secondary">
            <div className="hidden md:grid md:grid-cols-[1fr_2fr] md:bg-brand-secondary/50">
              <div className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-brand-primary">
                {c.roles.roleHeader}
              </div>
              <div className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-brand-primary">
                {c.roles.learnHeader}
              </div>
            </div>
            {c.roles.items.map((r, i) => (
              <div
                key={r.role}
                className={`grid gap-2 border-t border-brand-secondary p-6 md:grid-cols-[1fr_2fr] md:gap-0 md:p-0 ${
                  i === 0 ? 'border-t-0' : ''
                }`}
              >
                <div className="font-semibold text-brand-primary md:px-6 md:py-4">
                  {r.role}
                </div>
                <div className="text-sm leading-relaxed text-brand-muted md:px-6 md:py-4">
                  {r.learn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-brand-secondary/40">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 overflow-hidden rounded-2xl lg:order-1">
              <img
                src="/assets/copilot-agents-transition.png"
                alt={c.limits.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.limits.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.limits.description}
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.limits.items.map((t) => (
              <div
                key={t.says}
                className="rounded-xl border border-brand-secondary bg-white p-5"
              >
                <p className="mb-3 text-sm italic text-brand-muted">&ldquo;{t.says}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <ArrowRight className={`h-4 w-4 text-brand-accent ${isRtl ? 'rotate-180' : ''}`} />
                  <p className="text-sm font-semibold text-brand-primary">
                    {c.limits.buildPrefix} {t.build}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/ai-agents"
              className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
            >
              {c.limits.cta}
              <ArrowRight className={arrowClass} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        heading={c.ctaHeading}
        subtext={c.ctaSub}
        defaultService="Copilot Training"
      />
    </>
  )
}
