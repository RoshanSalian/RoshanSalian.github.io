import { contacts } from '../content'
import { contactIcons } from './icons'
import Tooltip from './Tooltip'

const SocialLinks = () => (
  <ul className="-ml-3 flex">
    {contacts.map(({ label, href }) => {
      const Icon = contactIcons[label]
      return (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="group relative flex h-11 w-11 items-center justify-center text-slate-600 hover:text-blue-700"
          >
            <Icon aria-hidden="true" size={20} />
            <Tooltip>{label}</Tooltip>
          </a>
        </li>
      )
    })}
  </ul>
)

export default SocialLinks
