import { useState } from 'react'
import { Wayfinding } from './components/nav/Wayfinding'
import { LanguageToggle } from './components/nav/LanguageToggle'
import { Opening } from './components/opening/Opening'
import { DaliWorld } from './components/worlds/DaliWorld'
import { TeacassoWorld } from './components/worlds/TeacassoWorld'
import { MichaelangeloWorld } from './components/worlds/MichaelangeloWorld'
import { AboutSection } from './components/about/AboutSection'
import { ProcessSection } from './components/process/ProcessSection'
import { Footer } from './components/footer/Footer'
import { useLenisSetup } from './hooks/useLenisSetup'
import { useLang } from './i18n/LanguageContext'

function App() {
  const [openingDone, setOpeningDone] = useState(false)
  const { t } = useLang()
  useLenisSetup()

  return (
    <>
      <a href="#dali" className="skip-link">
        {t('skip.galleries')}
      </a>
      <h1 className="visually-hidden">
        A Sip of Art — a living museum of coffee, tea, and chocolate
      </h1>
      <LanguageToggle />
      <Wayfinding visible={openingDone} />
      <Opening onComplete={() => setOpeningDone(true)} />
      <main>
        <DaliWorld />
        <TeacassoWorld />
        <MichaelangeloWorld />
        <AboutSection />
        <ProcessSection />
      </main>
      <Footer />
    </>
  )
}

export default App
