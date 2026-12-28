import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { AIOpsMLOps } from './components/AIOpsMLOps'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Certifications } from './components/Certifications'
import { Learning } from './components/Learning'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#080B12]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <AIOpsMLOps />
        <Projects />
        <Experience />
        <Certifications />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
