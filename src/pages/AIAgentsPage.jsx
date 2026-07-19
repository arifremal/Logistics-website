import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  MessageCircle,
  FileSearch,
  CheckCircle2,
  Package,
  ShoppingCart,
  Banknote,
  Bot,
  Clock,
  Shield,
  Zap,
} from 'lucide-react'
import Seo from '../components/Seo'
import IconBadge from '../components/IconBadge'
import CTASection from '../components/CTASection'
import { MAIN_SITE } from '../data/site'
import { useLanguage } from '../i18n'
import { interpolate } from '../i18n/utils'

const whatsappBenefitIcons = [Clock, MessageCircle, Zap, Bot, Shield, CheckCircle2]

const platformCardMeta = [
  { icon: Package, color: 'blue', image: '/assets/section-operations-platform.png' },
  { icon: ShoppingCart, color: 'emerald', image: '/assets/service-ops.png' },
  { icon: Banknote, color: 'amber', image: '/assets/agent-platform.png' },
]

export default function AIAgentsPage() {
  const { m, isRtl } = useLanguage()
  const c = m.pages.agents
  const arrowClass = `h-4 w-4 ${isRtl ? 'rotate-180' : ''}`

  const whatsappBenefits = useMemo(
    () =>
      c.whatsapp.benefits.map((text, i) => ({ icon: whatsappBenefitIcons[i], text })),
    [c],
  )

  const platformCards = useMemo(
    () => c.platform.cards.map((card, i) => ({ ...platformCardMeta[i], ...card })),
    [c],
  )

  return (
    <>
      <Seo title={c.seoTitle} description={c.seoDesc} />

      {/* Hero */}
      <section className="relative overflow-hidden section-y">
        <div className="absolute inset-0">
          <img
            src="/assets/section-ai-agents.png"
            alt={c.hero.title}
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
                href="#agents"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {c.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Agent */}
      <section id="agents" className="section-y">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <IconBadge icon={MessageCircle} color="green" />
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold uppercase text-white">
                  {c.whatsapp.ready}
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.whatsapp.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.whatsapp.description}
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/assets/agent-whatsapp.png"
                alt={c.whatsapp.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {c.whatsapp.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="rounded-2xl border border-brand-secondary bg-white p-6 shadow-sm"
              >
                <h3 className="mb-3 text-lg font-bold text-brand-primary">{cap.title}</h3>
                <ul className="space-y-2.5">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-brand-primary/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-brand-secondary bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[220px] bg-brand-secondary lg:min-h-full">
                <img
                  src="/assets/section-whatsapp-overload.png"
                  alt={c.whatsapp.howImageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="mb-6 text-xl font-bold text-brand-primary">{c.whatsapp.howTitle}</h3>
                <ol className="space-y-4">
                  {c.whatsapp.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-brand-primary/80">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whatsappBenefits.map((b) => (
              <div
                key={b.text}
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
              >
                <b.icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <p className="text-sm text-brand-primary/90">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Extraction Agent */}
      <section className="section-y bg-brand-secondary/40">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 overflow-hidden rounded-3xl lg:order-1">
              <img
                src="/assets/agent-documents.png"
                alt={c.extraction.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <IconBadge icon={FileSearch} color="violet" />
                <span className="rounded-full bg-violet-500 px-3 py-1 text-xs font-bold uppercase text-white">
                  {c.extraction.ready}
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.extraction.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.extraction.description}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {c.extraction.fields.map((ef) => (
              <article
                key={ef.doc}
                className="rounded-2xl border border-brand-secondary bg-white p-6 shadow-sm"
              >
                <h3 className="mb-3 text-lg font-bold text-brand-primary">
                  {interpolate(c.extraction.fromPrefix, { doc: ef.doc })}
                </h3>
                <ul className="space-y-2.5">
                  {ef.fields.map((f) => (
                    <li
                      key={f}
                      className="flex gap-2.5 text-sm leading-relaxed text-brand-primary/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-brand-secondary bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 md:p-8">
                <h3 className="mb-6 text-xl font-bold text-brand-primary">{c.extraction.howTitle}</h3>
                <ol className="space-y-4">
                  {c.extraction.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500 text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-brand-primary/80">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="relative min-h-[220px] bg-brand-secondary lg:min-h-full">
                <img
                  src="/assets/section-documents-chaos.png"
                  alt={c.extraction.howImageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {c.extraction.benefits.map((b) => (
              <div
                key={b}
                className="flex items-center gap-2 rounded-xl border border-violet-100 bg-white px-4 py-3 text-sm text-brand-primary/80"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-500" />
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copilot → Agents progression */}
      <section className="section-y">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.progression.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.progression.description}
              </p>
              <Link
                to="/copilot-training"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition hover:text-brand-blue"
              >
                {c.progression.reviewLink}
                <ArrowRight className={arrowClass} />
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/assets/copilot-agents-transition.png"
                alt={c.progression.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.progression.items.map((t) => (
              <article
                key={t.says}
                className="flex flex-col rounded-2xl border border-brand-secondary bg-white p-5 shadow-sm"
              >
                <p className="mb-4 flex-1 text-sm italic text-brand-primary/75">
                  &ldquo;{t.says}&rdquo;
                </p>
                <div className="space-y-2 border-t border-brand-secondary pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <ArrowRight className={`h-4 w-4 text-brand-accent ${isRtl ? 'rotate-180' : ''}`} />
                    <span className="font-semibold text-brand-primary">
                      {c.progression.deployPrefix} {t.deploy}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-emerald-600">
                    <span className={`inline-block ${isRtl ? 'rotate-180' : ''}`}>→</span> {t.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section className="section-y bg-brand-secondary/40">
        <div className="section-shell">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 overflow-hidden rounded-3xl lg:order-1">
              <img
                src="/assets/agent-platform.png"
                alt={c.platform.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                {c.platform.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-muted">
                {c.platform.description}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {platformCards.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-2xl border border-brand-secondary bg-white shadow-sm"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <IconBadge icon={card.icon} color={card.color} />
                  <h3 className="mb-2 text-lg font-bold text-brand-primary">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-brand-primary/80">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href={MAIN_SITE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
            >
              {c.platform.exploreCta}
              <ArrowRight className={arrowClass} />
            </a>
          </div>
        </div>
      </section>

      <CTASection
        heading={c.ctaHeading}
        subtext={c.ctaSub}
        defaultService="AI Agents"
      />
    </>
  )
}
