import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { profile } from './content'

const App = () => (
  <>
    <Nav />
    <main className="mx-auto max-w-2xl px-5">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <footer className="mx-auto mt-16 max-w-2xl px-5">
      <p className="border-t border-slate-200 py-8 text-sm text-slate-600">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  </>
)

export default App
