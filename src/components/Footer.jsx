import { Link } from 'react-router-dom'
import { MAIN_SITE, CONTACT_EMAIL, WHATSAPP, WHATSAPP_LINK } from '../data/site'
import { useLanguage } from '../i18n'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-brand-secondary bg-white">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-8 text-sm text-brand-muted md:flex-row">
        <p>{t('footer.rights')}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a
            href={MAIN_SITE}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-brand-accent"
          >
            {t('footer.mainSite')}
          </a>
          <Link to="/copilot-training" className="transition hover:text-brand-accent">
            {t('nav.copilot')}
          </Link>
          <Link to="/ai-agents" className="transition hover:text-brand-accent">
            {t('nav.agents')}
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="transition hover:text-brand-accent"
          >
            {t('footer.contact')}
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-brand-accent"
          >
            {t('footer.whatsapp')} ({WHATSAPP})
          </a>
        </div>
      </div>
    </footer>
  )
}
