import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Footer, Header, Intro, ProgressRail, SkipLink, WhatsAppFloat } from '../components/Chrome'
import { ProductDialog } from '../components/ProductDialog'
import { Catalogue } from '../chapters/Catalogue'
import { Cooperative } from '../chapters/Cooperative'
import { Hero } from '../chapters/Hero'
import { Journey } from '../chapters/Journey'
import { Categories, Contact, Farms, Herd, Services } from '../chapters/Later'
import { ProductStory } from '../chapters/ProductStory'
import { useLang } from '../context/providers'
import { scrollToId } from '../lib/scroll'

export function Home() {
  const [openId, setOpenId] = useState<string | null>(null)
  const location = useLocation()
  const { lang } = useLang()

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id) return
    const timer = window.setTimeout(() => scrollToId(id), 500)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.pathname, lang])

  return (
    <>
      <SkipLink />
      <Intro />
      <Header />
      <ProgressRail />
      <main id="main">
        <Hero />
        <Cooperative />
        <Journey />
        <div id="products">
          <ProductStory onOpen={setOpenId} />
          <Catalogue onOpen={setOpenId} />
        </div>
        <Categories />
        <Herd />
        <Services />
        <Farms />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ProductDialog id={openId} onClose={() => setOpenId(null)} />
    </>
  )
}
