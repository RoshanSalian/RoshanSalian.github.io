import { profile } from '../content'
import SocialLinks from './SocialLinks'

const Footer = () => (
  <footer className="mx-auto mt-16 max-w-2xl px-5">
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-slate-200 py-6 text-sm text-slate-600">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <SocialLinks />
    </div>
  </footer>
)

export default Footer
