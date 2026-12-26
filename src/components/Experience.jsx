import { experience } from '../content'
import Section from './Section'
import Todo from './Todo'

const Experience = () => (
  <Section title="Experience">
    <ol className="space-y-10 border-l border-slate-200">
      {experience.map(({ company, role, dates, points, todo }) => (
        <li key={company} className="relative pl-6">
          <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-blue-700" />
          <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-semibold text-slate-900">{company}</h3>
            <p className="text-sm text-slate-600">{dates}</p>
          </div>
          <p className="text-slate-700">{role}</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-4 leading-relaxed text-slate-700 marker:text-slate-400">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
            {todo && (
              <li>
                <Todo>{todo}</Todo>
              </li>
            )}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
)

export default Experience
