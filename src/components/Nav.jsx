const links = ['Skills', 'Experience', 'Education', 'Projects', 'Contact']

const Nav = () => (
  <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
    <nav aria-label="Sections" className="mx-auto flex max-w-3xl justify-between gap-2 px-4 min-[360px]:px-5 sm:justify-start sm:gap-7">
      {links.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase()}`}
          className="py-3.5 text-[13px] text-slate-600 sm:text-sm hover:text-blue-700"
        >
          {link}
        </a>
      ))}
    </nav>
  </header>
)

export default Nav
