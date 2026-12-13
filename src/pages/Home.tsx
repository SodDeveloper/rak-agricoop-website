import { useEffect } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SearchDialog } from '../components/SearchDialog'
import { name, primaryNav } from '../content/site'
import { LanguageProvider, useLang } from '../lib/i18n'
import { SiteProvider, useSite } from '../lib/router'
import { AboutView } from '../views/AboutView'
import { ContactView } from '../views/ContactView'
import { HomeView } from '../views/HomeView'
import { KnowledgeView } from '../views/KnowledgeView'
import { ProductsView } from '../views/ProductsView'
import { ProjectsView } from '../views/ProjectsView'
import { ServicesView } from '../views/ServicesView'

const homeTitle = {
  en: 'AGRICOOP – RAK Cooperative Agricultural',
  ar: 'أجريكوب – جمعية رأس الخيمة التعاونية الزراعية',
}

function Shell() {
  const { lang, tr } = useLang()
  const { route, tick } = useSite()

  useEffect(() => {
    const item = primaryNav.find((entry) => entry.id === route.view)
    document.title =
      !item || route.view === 'home' ? homeTitle[lang] : `${tr(item.label)} – ${tr(name.short)}`
  }, [lang, route.view, tr])

  useEffect(() => {
    let frames = 0
    let raf = 0
    const go = () => {
      frames += 1
      if (route.focus) {
        const target = document.getElementById(route.focus)
        if (target) {
          target.scrollIntoView({ block: 'start' })
          return
        }
        if (frames < 12) {
          raf = requestAnimationFrame(go)
          return
        }
      }
      window.scrollTo(0, 0)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [route.focus, route.view, tick])

  return (
    <>
      <Header />
      <main id="main">
        {route.view === 'home' ? <HomeView /> : null}
        {route.view === 'products' ? <ProductsView /> : null}
        {route.view === 'services' ? <ServicesView /> : null}
        {route.view === 'projects' ? <ProjectsView /> : null}
        {route.view === 'knowledge' ? <KnowledgeView /> : null}
        {route.view === 'about' ? <AboutView /> : null}
        {route.view === 'contact' ? <ContactView /> : null}
      </main>
      <Footer />
      <SearchDialog />
    </>
  )
}

export function Home() {
  return (
    <LanguageProvider page="home">
      <SiteProvider>
        <Shell />
      </SiteProvider>
    </LanguageProvider>
  )
}
