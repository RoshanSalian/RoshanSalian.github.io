import { FiArrowUpRight } from 'react-icons/fi'
import { contacts, profile } from '../content'
import Section from './Section'

const card = 'rounded-lg border border-slate-200'
const field =
  'mt-1 block w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 focus:border-blue-700'

// The site has no server, so the form opens the visitor's email app with the message filled in.
const openEmail = (event) => {
  event.preventDefault()
  const { name, message } = Object.fromEntries(new FormData(event.target))
  const subject = encodeURIComponent(`Portfolio message from ${name}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(message)}`
}

const Contact = () => (
  <Section title="Contact">
    <div className="grid gap-4 sm:grid-cols-2">
      <div className={`${card} flex flex-col`}>
        <h3 className="px-5 pb-3 pt-5 font-semibold text-slate-900">Get in touch</h3>
        <ul className="flex grow flex-col">
          {contacts.map(({ label, value, href }) => (
            <li key={label} className="grow border-t border-slate-200">
              <a href={href} className="group flex h-full items-center justify-between gap-3 px-5 py-3">
                <span className="min-w-0">
                  <span className="block text-sm text-slate-600">{label}</span>
                  <span className="block break-words font-medium text-slate-900 group-hover:text-blue-700">
                    {value}
                  </span>
                </span>
                <FiArrowUpRight aria-hidden="true" className="shrink-0 text-slate-500 group-hover:text-blue-700" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={openEmail} className={`${card} flex flex-col gap-4 p-5`}>
        <h3 className="font-semibold text-slate-900">Send a message</h3>
        <label className="text-sm text-slate-700">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex grow flex-col text-sm text-slate-700">
          Message
          <textarea name="message" required rows={4} className={`${field} grow resize-none`} />
        </label>
        <button
          type="submit"
          className="min-h-11 rounded-md border border-slate-300 font-medium text-slate-900 hover:border-blue-700 hover:text-blue-700"
        >
          Write email
        </button>
        <p className="text-sm text-slate-600">Opens your email app with this message.</p>
      </form>
    </div>
  </Section>
)

export default Contact
