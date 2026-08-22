import { teacassoProducts } from '../../content'
import { useLang } from '../../i18n/LanguageContext'
import { ScrollReveal } from '../ui/ScrollReveal'
import peach from '../../assets/teacasso/product-peach.jpg'
import lemon from '../../assets/teacasso/product-lemon.jpg'
import mint from '../../assets/teacasso/product-mint.jpg'
import wildberries from '../../assets/teacasso/product-wildberries.jpg'
import './TeacassoSummerSection.css'

const photos: Record<string, string> = { peach, lemon, mint, wildberries }

const glow: Record<string, string> = {
  peach: 'summer-card--peach',
  lemon: 'summer-card--lemon',
  mint: 'summer-card--mint',
  wildberries: 'summer-card--wildberries',
}

const coldTeas = teacassoProducts.filter((p) => p.temp === 'cold')

/**
 * The one deliberately bright, sunlit beat inside Teacasso's otherwise dark brutalist
 * room — the four cold pours (Peach, Lemon, Mint, Wildberries), staged with a warm golden-hour glow
 * instead of the museum's usual spotlight-in-the-dark language.
 */
export function TeacassoSummerSection() {
  const { t, pd } = useLang()

  return (
    <section className="teacasso-summer" aria-labelledby="teacasso-summer-title">
      <div className="teacasso-summer__glow" aria-hidden="true" />
      <div className="teacasso-summer__sparkle" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 47) % 100}%`, top: `${(i * 29) % 100}%` }} />
        ))}
      </div>

      <div className="teacasso-summer__intro">
        <ScrollReveal as="p" className="teacasso-summer__eyebrow">
          {t('teacasso.summer.eyebrow')}
        </ScrollReveal>
        <ScrollReveal as="h2" id="teacasso-summer-title" className="teacasso-summer__title" delay={0.08}>
          {t('teacasso.summer.title')}
        </ScrollReveal>
        <ScrollReveal as="p" className="teacasso-summer__lead" delay={0.16}>
          {t('teacasso.summer.lead')}
        </ScrollReveal>
      </div>

      <div className="teacasso-summer__grid">
        {coldTeas.map((tea, i) => (
          <ScrollReveal
            key={tea.id}
            as="article"
            className={`summer-card ${glow[tea.id] ?? ''}`}
            delay={i * 0.1}
          >
            <div className="summer-card__media">
              <img src={photos[tea.id]} alt={`${tea.name} iced tea`} loading="lazy" />
            </div>
            <h3 className="summer-card__name">{tea.name}</h3>
            <p className="summer-card__desc">{pd(tea.id, tea.description)}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
