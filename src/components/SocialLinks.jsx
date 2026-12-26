import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { contacts } from '../content'

const icons = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, X: FaXTwitter, Email: FiMail }

const SocialLinks = () => (
  <ul className="-ml-3 flex">
    {contacts.map(({ label, href }) => {
      const Icon = icons[label]
      return (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="group relative flex h-11 w-11 items-center justify-center text-slate-600 hover:text-blue-700"
          >
            <Icon aria-hidden="true" size={20} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full -mt-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {label}
            </span>
          </a>
        </li>
      )
    })}
  </ul>
)

export default SocialLinks
