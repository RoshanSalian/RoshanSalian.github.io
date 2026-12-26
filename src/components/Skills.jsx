import { tech } from '../content'
import Section from './Section'

const Skills = () => (
  <Section title="Tech stack" id="skills">
    <ul className="flex flex-wrap gap-2">
      {tech.map((name) => (
        <li key={name} className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-700">
          {name}
        </li>
      ))}
    </ul>
  </Section>
)

export default Skills
