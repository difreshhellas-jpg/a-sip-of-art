import { GoldEyeIcon } from '../icons/GoldEyeIcon'
import { NewsletterForm } from './NewsletterForm'
import { ScrollReveal } from '../ui/ScrollReveal'
import { useLang } from '../../i18n/LanguageContext'
import agedCanvas from '../../assets/shared/texture-aged-canvas.jpg'
import './Footer.css'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/asipofartoriginal' },
  { label: 'Facebook', href: 'https://www.facebook.com/61591899484074' },
]

export function Footer() {
  const { t } = useLang()
  return (
    <footer id="contact" className="footer">
      <img className="footer__texture" src={agedCanvas} alt="" aria-hidden="true" />
      <div className="footer__plaque">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark" aria-hidden="true">
              <GoldEyeIcon glow />
            </span>
            <div>
              <p className="footer__name">A Sip of Art</p>
              <p className="footer__motto">{t('footer.motto')}</p>
            </div>
          </div>

          <NewsletterForm />
        </div>

        <div className="footer__cols">
          <ScrollReveal className="footer__col">
            <h2 className="footer__col-title">{t('footer.col.visit')}</h2>
            <address className="footer__address">
              I. Ioannou 55<br />
              Xylokastro, Korinthia 20400<br />
              <a href="mailto:thedaliscoffee@gmail.com">thedaliscoffee@gmail.com</a><br />
              <a href="tel:+306940586161">+30 694 058 6161</a>
            </address>
          </ScrollReveal>

          <ScrollReveal as="nav" className="footer__col" delay={0.1} aria-label="Social links">
            <h2 className="footer__col-title">{t('footer.col.follow')}</h2>
            <ul className="footer__social">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal className="footer__col" delay={0.2}>
            <h2 className="footer__col-title">{t('footer.col.wings')}</h2>
            <ul className="footer__rooms">
              <li><a href="#dali">{t('footer.wings.dali')}</a></li>
              <li><a href="#teacasso">{t('footer.wings.teacasso')}</a></li>
              <li><a href="#michaelangelo">{t('footer.wings.michaelangelo')}</a></li>
            </ul>
          </ScrollReveal>
        </div>

        <ScrollReveal as="p" className="footer__copyright">
          © {new Date().getFullYear()} A Sip of Art. {t('footer.copyright.suffix')}
        </ScrollReveal>
      </div>
    </footer>
  )
}
