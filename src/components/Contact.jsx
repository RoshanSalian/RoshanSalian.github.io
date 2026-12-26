import { contacts } from '../content'
import Section from './Section'

const Contact = () => (
  <Section title="Contact">
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
      {contacts.map(({ label, value, href }) => (
        <li key={label}>
          <a href={href} className="group block px-5 py-3.5 sm:flex sm:gap-6">
            <span className="block text-sm text-slate-600 sm:w-20 sm:text-base">{label}</span>
            <span className="block break-words font-medium text-blue-700 underline-offset-4 group-hover:underline">
              {value}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
)

export default Contact
