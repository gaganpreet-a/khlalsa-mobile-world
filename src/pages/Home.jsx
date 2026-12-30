import Hero from '../components/Hero.jsx'
import Products from '../components/Products.jsx'
import Repairs from '../components/Repairs.jsx'
import WebDesign from '../components/WebDesign.jsx'
import AppManagement from '../components/AppManagement.jsx'
import Process from '../components/Process.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Products />
      <Repairs />
      <WebDesign />
      <AppManagement />
      <Process />
      <Contact />
    </main>
  )
}
