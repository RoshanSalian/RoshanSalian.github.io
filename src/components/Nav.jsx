const links = ['Skills', 'Experience', 'Projects', 'Contact']

const Nav = () => (
  <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
    <nav aria-label="Sections" className="mx-auto flex max-w-3xl gap-5 px-5 sm:gap-7">
      {links.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase()}`}
          className="py-3.5 text-sm text-slate-600 hover:text-blue-700"
        >
          {link}
        </a>
      ))}
    </nav>
  </header>
)

export default Nav
