import { skills } from '../content'
import Section from './Section'

const Skills = () => (
  <Section title="Skills">
    <dl className="space-y-4">
      {skills.map(({ group, items }) => (
        <div key={group} className="sm:flex sm:gap-6">
          <dt className="font-medium text-slate-900 sm:w-28 sm:shrink-0">{group}</dt>
          <dd className="leading-relaxed text-slate-700">{items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

export default Skills
