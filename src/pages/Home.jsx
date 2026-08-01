import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs'
import About from '@/components/About/About'
import Testimonials from '@/components/Testimonials/Testimonials'
import FAQ from '@/components/FAQ/FAQ'
import CTA from '@/components/CTA/CTA'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'
import FloatingWhatsapp from '@/components/FloatingWhatsapp/FloatingWhatsapp'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  )
}
