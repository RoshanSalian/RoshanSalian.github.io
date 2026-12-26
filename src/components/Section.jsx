const Section = ({ title, children }) => {
  const id = title.toLowerCase()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-14 sm:pt-16">
      <h2 id={`${id}-title`} className="mb-6 text-xl font-semibold text-slate-900">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
