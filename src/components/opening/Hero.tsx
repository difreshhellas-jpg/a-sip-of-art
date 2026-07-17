import { siteMeta } from '../../content'
import type { WorldId } from '../../content'
import { WorldFrame } from './WorldFrame'
import { TextReveal } from '../ui/text-reveal'
import { useLang } from '../../i18n/LanguageContext'

interface HeroProps {
  titleTrigger: boolean
  onHoverWorld?: (world: WorldId | null) => void
}

export function Hero({ titleTrigger, onHoverWorld }: HeroProps) {
  const { t } = useLang()
  return (
    <div className="opening__hero" data-el="hero">
      {/* Decorative kinetic display title — the document's real <h1> is in App (always
          present for assistive tech), so this reveal is hidden from AT to avoid a dupe. */}
      <div className="opening__title" aria-hidden="true">
        <TextReveal
          as="div"
          className="opening__title-text"
          per="char"
          preset="fade-in-blur"
          delay={0.45}
          speedReveal={1.1}
          trigger={titleTrigger}
        >
          {siteMeta.title}
        </TextReveal>
      </div>
      <p
        className="opening__subtitle"
        data-el="subtitle"
        style={{ opacity: titleTrigger ? 1 : 0, transform: titleTrigger ? 'none' : 'translateY(16px)' }}
      >
        {t('hero.subtitle')}
      </p>
      <div className="opening__frames" data-el="frames">
        <WorldFrame world="dali" revealed={titleTrigger} revealIndex={0} onHover={onHoverWorld} />
        <WorldFrame world="teacasso" revealed={titleTrigger} revealIndex={1} onHover={onHoverWorld} />
        <WorldFrame world="michaelangelo" revealed={titleTrigger} revealIndex={2} onHover={onHoverWorld} />
      </div>
    </div>
  )
}
