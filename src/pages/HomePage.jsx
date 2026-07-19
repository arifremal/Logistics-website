import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  FileStack,
  Globe2,
  GraduationCap,
  MessageSquare,
  Settings,
  Shield,
  TrendingUp,
  Users,
  Eye,
  Sparkles,
  Layers,
} from 'lucide-react'
import Seo from '../components/Seo'
import CTASection from '../components/CTASection'
import { MAIN_SITE } from '../data/site'
import { useLanguage } from '../i18n'

const problemMeta = [
  {
    icon: FileStack,
    iconColor: 'bg-blue-600',
    image: '/assets/section-documents-chaos.png',
    layout: 'image-wide',
  },
  {
    icon: MessageSquare,
    iconColor: 'bg-violet-500',
    image: '/assets/section-whatsapp-overload.png',
    layout: 'light',
  },
  {
    icon: Eye,
    iconColor: 'bg-amber-500',
    layout: 'dark',
  },
  {
    icon: TrendingUp,
    iconColor: 'bg-emerald-500',
    image: '/assets/paperwork.webp',
    layout: 'image-wide-bottom',
  },
]

const phaseMeta = [
  { icon: GraduationCap, color: '#0065d2', link: { to: '/copilot-training' } },
  { icon: Layers, color: '#f59e0b', link: null },
  { icon: Bot, color: '#10b981', link: { to: '/ai-agents' } },
  { icon: Settings, color: '#8b5cf6', link: { href: MAIN_SITE, external: true } },
]

const serviceMeta = [
  { icon: GraduationCap, image: '/assets/service-copilot.png', to: '/copilot-training' },
  { icon: Bot, image: '/assets/service-agents.png', to: '/ai-agents' },
  { icon: Settings, image: '/assets/service-ops.png', href: MAIN_SITE },
]

const whyMeta = [
  { icon: Globe2, iconBg: 'bg-emerald-500 shadow-emerald-500/30' },
  { icon: Shield, iconBg: 'bg-blue-600 shadow-blue-600/30' },
  { icon: TrendingUp, iconBg: 'bg-amber-500 shadow-amber-500/30' },
  { icon: Users, iconBg: 'bg-violet-500 shadow-violet-500/30' },
]

export default function HomePage() {
  const { m, isRtl } = useLanguage()
  const c = m.pages.home
  const arrowClass = `h-4 w-4 ${isRtl ? 'rotate-180' : ''}`

  const problems = useMemo(
    () => c.problems.items.map((item, i) => ({ ...problemMeta[i], ...item })),
    [c],
  )

  const phases = useMemo(
    () =>
      c.approach.phases.map((phase, i) => ({
        ...phaseMeta[i],
        ...phase,
        link: phaseMeta[i].link
          ? { ...phaseMeta[i].link, label: phase.linkLabel }
          : null,
      })),
    [c],
  )

  const services = useMemo(
    () => c.services.items.map((item, i) => ({ ...serviceMeta[i], ...item })),
    [c],
  )

  const whyUs = useMemo(
    () => c.why.items.map((item, i) => ({ ...whyMeta[i], ...item })),
    [c],
  )

  return (
    <>
      <Seo title={c.seoTitle} description={c.seoDesc} />

      {/* Hero */}
      <section className="relative min-h-[80vh]">
        <div className="absolute inset-0">
          <img
            src="/assets/hero-jeddah-port.png"
            alt="Jeddah port and logistics operations"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-navy/80 to-brand-navy/40" />
        </div>

        <div className="section-shell relative flex min-h-[80vh] flex-col justify-center pb-28 pt-10 md:pb-32 md:pt-14">
          <div className="animate-fade-in-up max-w-2xl">
            <span className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
              {c.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">{c.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#assessment"
                className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-accent/30 transition hover:bg-brand-blue"
              >
                {c.hero.cta1}
                <ArrowRight className={arrowClass} />
              </a>
              <a
                href="#approach"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {c.hero.cta2}
              </a>
            </div>
          </div>
        </div>

        {/* Floating stats bar */}
        <div className="section-shell absolute bottom-0 left-0 right-0 translate-y-1/2">
          <div className="animate-fade-in-up-delay grid grid-cols-2 divide-x divide-brand-secondary/60 rounded-2xl border border-brand-secondary/80 bg-white shadow-2xl md:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.label} className="px-4 py-6 text-center md:px-6 md:py-8">
                <p className="text-2xl font-extrabold text-brand-accent md:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium text-brand-muted md:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro — split image + text */}
      <section className="section-y pt-24 md:pt-32">
        <div className="section-shell">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <img
                src="/assets/section-copilot-training.png"
                alt={c.intro.imageAlt}
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
              />
              <div className="absolute -bottom-5 -right-2 rounded-2xl border border-brand-secondary bg-white p-4 shadow-xl md:-right-6 md:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-primary">{c.intro.cardTitle}</p>
                    <p className="text-xs text-brand-muted">{c.intro.cardDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
                {c.intro.eyebrow}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.intro.title}
              </h2>
              <p className="mt-4 text-brand-muted leading-relaxed">{c.intro.body}</p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {c.intro.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-brand-accent/10 px-3 py-4 text-center"
                  >
                    <p className="text-lg font-extrabold text-brand-accent">{metric.value}</p>
                    <p className="mt-0.5 text-[11px] font-medium leading-tight text-brand-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href="#problems"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
              >
                {c.intro.cta}
                <ArrowRight className={arrowClass} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problems — Bento grid */}
      <section id="problems" className="section-y bg-[#EEF3F8]">
        <div className="section-shell">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-accent">
                {c.problems.eyebrow}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                {c.problems.title}
              </h2>
            </div>
            <p className="max-w-sm text-base text-brand-muted md:text-right">
              {c.problems.subtitle}
            </p>
          </div>

          <div className="grid gap-4 md:gap-5 lg:grid-cols-3 lg:grid-rows-[minmax(260px,1fr)_minmax(260px,1fr)]">
            {/* Top-left: wide image */}
            <ProblemImageCard problem={problems[0]} className="min-h-[280px] lg:col-span-2 lg:row-start-1" />

            {/* Top-right: light card with image accent */}
            <ProblemLightCard problem={problems[1]} className="min-h-[240px] lg:col-span-1 lg:row-start-1" />

            {/* Bottom-left: dark card */}
            <ProblemDarkCard problem={problems[2]} className="min-h-[240px] lg:col-span-1 lg:row-start-2" />

            {/* Bottom-right: wide image */}
            <ProblemImageCard
              problem={problems[3]}
              className="min-h-[280px] lg:col-span-2 lg:row-start-2"
              gradient="from-brand-deep/95 via-brand-deep/55 to-brand-deep/20"
            />
          </div>
        </div>
      </section>

      {/* Land & Expand — horizontal process cards */}
      <section id="approach" className="section-y">
        <div className="section-shell">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
              {c.approach.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
              {c.approach.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-brand-muted">{c.approach.subtitle}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {phases.map((phase) => (
              <article
                key={phase.phase}
                className="group relative rounded-2xl border border-brand-secondary bg-white p-6 shadow-sm transition hover:border-brand-accent/30 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md"
                    style={{ backgroundColor: phase.color }}
                  >
                    <phase.icon className="h-5 w-5" />
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                  Phase {phase.phase}
                </span>
                <h3 className="mt-1 text-lg font-bold text-brand-primary">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{phase.body}</p>
                {phase.link &&
                  (phase.link.external ? (
                    <a
                      href={phase.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent hover:underline"
                    >
                      {phase.link.label}
                      <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </a>
                  ) : (
                    <Link
                      to={phase.link.to}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent hover:underline"
                    >
                      {phase.link.label}
                      <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </Link>
                  ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services — image overlay cards */}
      <section className="section-y bg-brand-secondary/30">
        <div className="section-shell">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
              {c.services.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
              {c.services.title}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => {
              const inner = (
                <>
                  <img
                    src={s.image}
                    alt={s.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/70 to-brand-deep/30" />
                  <div className="relative z-10 flex min-h-[300px] flex-col justify-end p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm text-white/85">{s.body}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-white group-hover:underline">
                      {s.cta} <span className={`ml-1 inline-block ${isRtl ? 'rotate-180' : ''}`}>→</span>
                    </span>
                  </div>
                </>
              )

              const cls =
                'group relative min-h-[300px] overflow-hidden rounded-3xl border border-brand-secondary/60 transition hover:shadow-2xl'

              return s.to ? (
                <Link key={s.title} to={s.to} className={cls}>
                  {inner}
                </Link>
              ) : (
                <a
                  key={s.title}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="relative overflow-hidden section-y">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand-navy to-brand-blue" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,101,210,0.4),transparent_45%)]" />

        <div className="section-shell relative">
          <div className="mb-10 max-w-2xl md:mb-14">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-300">
              {c.why.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {c.why.title}
            </h2>
            <p className="mt-4 text-lg text-white/80">{c.why.subtitle}</p>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
            {/* Image panel */}
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/assets/section-why-us-center.png"
                alt={c.why.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{c.why.badgeTitle}</p>
                    <p className="text-xs text-white/75">{c.why.badgeDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact feature rows */}
            <div className="flex flex-col justify-center gap-4 sm:gap-5">
              {whyUs.map((f) => (
                <WhyFeatureCard key={f.title} {...f} isRtl={isRtl} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual showcase strip */}
      <section className="relative h-64 overflow-hidden md:h-80">
        <img
          src="/assets/section-ai-agents.png"
          alt="AI agents for logistics operations"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-deep/70" />
        <div className="section-shell relative flex h-full flex-col items-center justify-center text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">
            {c.strip.eyebrow}
          </p>
          <h2 className="mt-2 max-w-xl text-2xl font-bold text-white md:text-3xl">
            {c.strip.title}
          </h2>
          <Link
            to="/ai-agents"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-primary transition hover:bg-brand-secondary"
          >
            {c.strip.cta}
            <ArrowRight className={arrowClass} />
          </Link>
        </div>
      </section>

      <CTASection
        heading={c.ctaHeading}
        subtext={c.ctaSub}
        defaultService="Not sure yet"
      />
    </>
  )
}

function WhyFeatureCard({ icon: Icon, iconBg, title, body, isRtl }) {
  return (
    <article className="group flex items-center gap-5 rounded-2xl bg-white p-5 shadow-lg shadow-brand-deep/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-6">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${iconBg}`}
      >
        <Icon className="h-6 w-6" strokeWidth={2.25} />
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-bold text-brand-primary">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-brand-muted">{body}</p>
      </div>
      <ArrowRight
        className={`ml-auto h-5 w-5 shrink-0 text-brand-secondary transition group-hover:translate-x-1 group-hover:text-brand-accent ${
          isRtl ? 'rotate-180' : ''
        }`}
      />
    </article>
  )
}

function ProblemImageCard({ problem, className = '', gradient }) {
  const Icon = problem.icon
  const grad =
    gradient ?? 'from-brand-deep/95 via-brand-deep/45 to-brand-deep/10'

  return (
    <article
      className={`group relative overflow-hidden rounded-[1.4rem] shadow-sm ${className}`}
    >
      <img
        src={problem.image}
        alt={problem.title}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${grad}`} />
      <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-end p-6 md:p-8">
        <div
          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg ${problem.iconColor}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="max-w-md text-xl font-bold text-white md:text-2xl">
          {problem.title}
        </h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
          {problem.body}
        </p>
      </div>
    </article>
  )
}

function ProblemLightCard({ problem, className = '' }) {
  const Icon = problem.icon

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[1.4rem] bg-white shadow-sm ${className}`}
    >
      <div className="relative h-36 shrink-0 overflow-hidden sm:h-40">
        <img
          src={problem.image}
          alt=""
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-2 md:p-7 md:pt-3">
        <div
          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md ${problem.iconColor}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold text-brand-primary">{problem.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
          {problem.body}
        </p>
      </div>
    </article>
  )
}

function ProblemDarkCard({ problem, className = '' }) {
  const Icon = problem.icon

  return (
    <article
      className={`relative flex flex-col justify-between overflow-hidden rounded-[1.4rem] bg-brand-primary p-6 shadow-sm md:p-8 ${className}`}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg ${problem.iconColor}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-auto pt-8">
        <h3 className="text-xl font-bold text-white md:text-2xl">{problem.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/75 md:text-base">
          {problem.body}
        </p>
      </div>
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-brand-accent/20 blur-2xl" />
    </article>
  )
}
