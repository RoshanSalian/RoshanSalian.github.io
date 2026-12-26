import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => (
  <>
    <Nav />
    <main className="mx-auto max-w-2xl px-5">
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
