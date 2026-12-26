import { tech } from '../content'
import Section from './Section'
import Tooltip from './Tooltip'

const Skills = () => (
  <Section title="Tech stack" id="skills">
    <ul className="flex flex-wrap gap-x-3 gap-y-4 sm:gap-x-5">
      {tech.map(({ name, logo }) => (
        <li key={name} className="group relative flex justify-center pb-1">
          <img src={`/tech/${logo}`} alt={name} width="36" height="36" className="h-9 w-9 object-contain" />
          <Tooltip>{name}</Tooltip>
        </li>
      ))}
    </ul>
  </Section>
)

export default Skills
