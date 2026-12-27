const Section = ({ title, id = title.toLowerCase(), children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-14 sm:pt-16">
    <h2 id={`${id}-title`} className="mb-4 font-mono text-sm uppercase tracking-widest text-[#6b6b6b]">
      {title}
    </h2>
    {children}
  </section>
)

export default Section
