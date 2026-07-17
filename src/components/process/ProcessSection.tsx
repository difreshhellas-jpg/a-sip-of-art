import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { StageIcon } from './StageIcon'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import './ProcessSection.css'

const stageIds = ['ingredients', 'roasting', 'brewing', 'packaging', 'artwork', 'masterpiece'] as const

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const section = sectionRef.current
    const line = lineRef.current
    if (!section || !line) return
    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      const length = line.getTotalLength()
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: reduced ? 0 : length })

      if (!reduced) {
        gsap.to(line, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 70%', end: 'bottom 80%', scrub: 1 },
        })
      }

      const items = gsap.utils.toArray<HTMLElement>('.process__stage', section)
      items.forEach((item) => {
        if (reduced) {
          gsap.set(item, { autoAlpha: 1, x: 0 })
          return
        }
        gsap.set(item, { autoAlpha: 0, x: -30 })
        ScrollTrigger.create({
          trigger: item,
          start: 'top 82%',
          once: true,
          onEnter: () => gsap.to(item, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power2.out' }),
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="process">
      <div className="process__intro">
        <p className="process__eyebrow">{t('process.eyebrow')}</p>
        <h2 className="process__title">{t('process.title')}</h2>
      </div>

      <div className="process__timeline">
        <svg className="process__rail" viewBox="0 0 20 1000" preserveAspectRatio="none" aria-hidden="true">
          <path
            ref={lineRef}
            d="M 10 0 L 10 1000"
            fill="none"
            stroke="var(--museum-gold-leaf)"
            strokeWidth="2"
          />
        </svg>

        <ol className="process__stages">
          {stageIds.map((id, i) => (
            <li key={id} className="process__stage">
              <span className="process__node" aria-hidden="true">
                <StageIcon stage={id} />
              </span>
              <div className="process__stage-body">
                <span className="process__step">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="process__stage-label">{t(`process.${id}.label` as DictKey)}</h3>
                <p className="process__stage-note">{t(`process.${id}.note` as DictKey)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
