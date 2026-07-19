import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { MAIN_SITE } from '../data/site'
import { useLanguage } from '../i18n'

function scrollToForm() {
  document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' })
}

function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      dir="ltr"
      className="relative inline-grid grid-cols-2 rounded-full bg-white p-1 shadow-[0_4px_14px_rgba(8,25,56,0.12)] ring-1 ring-black/5"
      role="group"
      aria-label={t('nav.langSwitch')}
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-1 start-1 w-[calc(50%-4px)] rounded-full bg-brand-blue shadow-sm transition-transform duration-300 ease-out ${
          lang === 'ar' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
        }`}
      />
      <button
        type="button"
        className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300 sm:px-3.5 sm:text-sm ${
          lang === 'en' ? 'text-white' : 'text-brand-navy/75 hover:text-brand-navy'
        }`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        English
      </button>
      <button
        type="button"
        className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300 sm:px-3.5 sm:text-sm ${
          lang === 'ar' ? 'text-white' : 'text-brand-navy/75 hover:text-brand-navy'
        }`}
        aria-pressed={lang === 'ar'}
        onClick={() => setLang('ar')}
      >
        العربية
      </button>
    </div>
  )
}

export default function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navLinks = useMemo(
    () => [
      { label: t('nav.overview'), to: '/' },
      { label: t('nav.copilot'), to: '/copilot-training' },
      { label: t('nav.agents'), to: '/ai-agents' },
      { label: t('nav.platform'), href: MAIN_SITE, external: true },
    ],
    [t],
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-brand-secondary bg-white/95 shadow-md shadow-brand-primary/5 backdrop-blur-lg'
          : 'border-brand-secondary/70 bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-3 md:h-[4.5rem] md:gap-4">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <img
            src="/assets/logo.webp"
            alt={t('nav.logoAlt')}
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex">
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-brand-text/70 transition hover:text-brand-accent"
              >
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? 'text-brand-accent'
                      : 'text-brand-text/70 hover:text-brand-accent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={scrollToForm}
            className="rounded-full bg-brand-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-accent/20 transition hover:bg-brand-blue"
          >
            {t('nav.cta')}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-brand-primary"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-brand-secondary bg-white px-6 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg px-3 py-3 text-sm font-medium text-brand-text hover:bg-brand-secondary/50"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-sm font-medium ${
                      isActive
                        ? 'bg-brand-accent/10 text-brand-accent'
                        : 'text-brand-text hover:bg-brand-secondary/50'
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ),
            )}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                scrollToForm()
              }}
              className="mt-3 w-full rounded-full bg-brand-accent px-5 py-3 text-sm font-semibold text-white"
            >
              {t('nav.cta')}
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
