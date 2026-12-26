import { FiBriefcase, FiMapPin } from 'react-icons/fi'
import { profile } from '../content'
import SocialLinks from './SocialLinks'

const button = 'inline-flex min-h-11 items-center justify-center rounded-md px-5 font-medium'

const details = [
  { label: 'Location', value: profile.location, Icon: FiMapPin },
  { label: 'Currently working', value: profile.company, Icon: FiBriefcase },
]

const Hero = () => (
  <section className="pt-12 sm:pt-20">
    <div className="flex items-center gap-4">
      <img src="/avatar.jpg" alt="" width="72" height="72" className="rounded-xl border border-slate-200" />
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-slate-600">{profile.role}</p>
      </div>
    </div>

    <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-12">
      {details.map(({ label, value, Icon }) => (
        <div key={label}>
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</dt>
          <dd className="mt-1.5 flex items-center gap-2 text-slate-900">
            <Icon aria-hidden="true" className="shrink-0 text-slate-500" />
            {value}
          </dd>
        </div>
      ))}
    </dl>

    <p className="mt-7 text-lg leading-relaxed text-slate-700">{profile.bio}</p>

    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <a href={profile.resume} download className={`${button} bg-blue-700 text-white hover:bg-blue-800`}>
        Download resume
      </a>
      <a
        href={profile.github}
        className={`${button} border border-slate-300 text-slate-900 hover:border-blue-700 hover:text-blue-700`}
      >
        View GitHub
      </a>
    </div>
    <div className="mt-5">
      <SocialLinks />
    </div>
  </section>
)

export default Hero
