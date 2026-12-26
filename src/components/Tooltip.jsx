// The parent needs the `group relative` classes.
const Tooltip = ({ children }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute top-full z-10 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-xs text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
  >
    {children}
  </span>
)

export default Tooltip
