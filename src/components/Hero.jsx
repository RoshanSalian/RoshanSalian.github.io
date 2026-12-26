import { profile } from '../content'
import Todo from './Todo'

const button = 'inline-flex min-h-11 items-center justify-center rounded-md px-5 font-medium'

const Hero = () => (
  <section className="pt-12 sm:pt-20">
    <div className="flex items-center gap-4">
      <img src="/avatar.png" alt="" width="72" height="72" className="rounded-xl" />
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-slate-700">{profile.role}</p>
        <p className="text-sm text-slate-600">{profile.location}</p>
      </div>
    </div>

    <p className="mt-6 text-lg leading-relaxed text-slate-700">{profile.bio}</p>

    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      {profile.resume ? (
        <a href={profile.resume} download className={`${button} bg-blue-700 text-white hover:bg-blue-800`}>
          Download resume
        </a>
      ) : (
        <button type="button" disabled className={`${button} cursor-not-allowed bg-blue-700 text-white opacity-60`}>
          Download resume
        </button>
      )}
      <a
        href={profile.github}
        className={`${button} border border-slate-300 text-slate-900 hover:border-blue-700 hover:text-blue-700`}
      >
        View GitHub
      </a>
    </div>
    {!profile.resume && (
      <p className="mt-3">
        <Todo>add resume PDF</Todo>
      </p>
    )}
  </section>
)

export default Hero
