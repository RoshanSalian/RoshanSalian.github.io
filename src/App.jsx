import Nav from './components/Nav'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { education, experience } from './content'

const App = () => (
  <>
    <Nav />
    <main className="mx-auto max-w-3xl px-5">
      <Hero />
      <Skills />
      <Timeline title="Experience" items={experience} />
      <Timeline title="Education" items={education} />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
