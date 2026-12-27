import { tech } from '../content'
import Section from './Section'
import Tooltip from './Tooltip'

const Skills = () => (
  <Section title="Tech stack" id="skills">
    <ul className="grid w-fit grid-cols-5 gap-x-5 gap-y-4 sm:flex">
      {tech.map(({ name, logo }) => (
        <li key={name} className="group relative flex justify-center pb-1">
          <img src={`/tech/${logo}`} alt={name} width="36" height="36" className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none" />
          <Tooltip>{name}</Tooltip>
        </li>
      ))}
    </ul>
  </Section>
)

export default Skills
