import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Hero from "./pages/Hero/Hero"
import About from "./pages/About/About"
import Skills from "./pages/About/Skills"
import Project from "./pages/Project/Project"
import Hackathon from "./pages/Hackathon/Hackathon"
import Achievements from "./pages/Achievements/Achievements"
import Journey from "./pages/Journey/Journey"
import Contact from "./pages/Contact/Contact"
import Footer from "./pages/Footer/Footer"
import ScrollToTop from "./components/ScrollToTop"

// Landing Page Component (Composite)
const Home = () => (
  <>
    <Hero />
    <div id="about">
      <About />
    </div>
    <div id="skills">
      <Skills />
    </div>
    <Project />
    <Hackathon />
    <Achievements />
    <Journey />
    <Contact />
  </>
)

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<><About /><Skills /></>} />
          <Route path="/projects" element={<Project />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/events" element={<Hackathon />} />
          <Route path="/awards" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App