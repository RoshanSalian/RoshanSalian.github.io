import { practices, tech } from '../content'
import Section from './Section'

const Skills = () => (
  <Section title="Tech stack" id="skills">
    <ul className="grid grid-cols-4 gap-y-6 sm:grid-cols-8">
      {tech.map(({ name, logo }) => (
        <li key={name} className="flex flex-col items-center gap-2 text-center">
          <img src={`/tech/${logo}`} alt="" width="36" height="36" className="h-9 w-9 object-contain" />
          <span className="text-xs text-slate-600">{name}</span>
        </li>
      ))}
    </ul>
    <p className="mt-8 leading-relaxed text-slate-700">
      <span className="font-medium text-slate-900">Also: </span>
      {practices.join(', ')}
    </p>
  </Section>
)

export default Skills
