import useMotion from './useMotion.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  useMotion()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <Home />
      <Footer />
    </>
  )
}
