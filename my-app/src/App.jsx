import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './assets/css/style.css'
import './assets/css/main.css'

import QuickCta from './components/quickCta/quickCta'
import Nav from './components/nav/nav'
import Home from './page/home/home'
import About from './page/about/about'
import Services from './page/services/services'
import Infrastructure from './page/infrastructure/infrastructure'
import Partners from './page/partners/partners'
import Footer from './components/footer/footer'
import Contact from './page/contact/contact'
import ScrollToTop from './components/scrollToTop'

function App() {

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <QuickCta />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
