import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { contacts } from '../content'
import Tooltip from './Tooltip'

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
            <Tooltip>{label}</Tooltip>
          </a>
        </li>
      )
    })}
  </ul>
)

export default SocialLinks
