import { CheckCircle2, Clock, Mail, MessageCircle } from 'lucide-react'
import { CONTACT_EMAIL, WHATSAPP, WHATSAPP_LINK } from '../data/site'
import AssessmentForm from './AssessmentForm'
import FadeInUp from './FadeInUp'
import { useLanguage } from '../i18n'

export default function CTASection({
  heading,
  subtext,
  defaultService = 'Not sure yet',
}) {
  const { t, m } = useLanguage()
  const highlights = [
    { icon: Clock, text: m.cta.highlights[0] },
    { icon: CheckCircle2, text: m.cta.highlights[1] },
    { icon: CheckCircle2, text: m.cta.highlights[2] },
  ]

  return (
    <section
      id="assessment"
      className="relative overflow-hidden section-y bg-brand-primary"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,101,210,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(20,71,230,0.18),_transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse at center, black 20%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 xl:gap-16">
          <FadeInUp className="max-w-xl lg:pt-4">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-accent">
              {t('cta.eyebrow')}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              {heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              {subtext}
            </p>

            <ul className="mt-8 space-y-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-accent/20 text-brand-accent ring-1 ring-brand-accent/30">
                    <Icon className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                  <span className="text-sm font-medium md:text-base">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-accent" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-brand-accent" />
                WhatsApp {WHATSAPP}
              </a>
            </div>
          </FadeInUp>

          <FadeInUp delay={2} className="relative">
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand-accent/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl border border-white/15 bg-white p-6 shadow-2xl shadow-black/30 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold tracking-tight text-brand-primary">
                  {t('cta.formTitle')}
                </h3>
                <p className="mt-1.5 text-sm text-brand-muted">
                  {t('cta.formSub')}
                </p>
              </div>
              <AssessmentForm defaultService={defaultService} />
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}
