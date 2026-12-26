import { projects } from '../content'
import Section from './Section'

const Projects = () => (
  <Section title="Projects">
    <ul className="space-y-4">
      {projects.map(({ name, summary, tech, source }) => (
        <li key={name} className="rounded-lg border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-900">{name}</h3>
          <p className="mt-1.5 leading-relaxed text-slate-700">{summary}</p>
          <p className="mt-3 text-sm text-slate-600">{tech.join(', ')}</p>
          {source && (
            <a
              href={source}
              aria-label={`View source for ${name}`}
              className="mt-1 inline-flex min-h-11 items-center font-medium text-blue-700 underline-offset-4 hover:underline"
            >
              View source
            </a>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

export default Projects
