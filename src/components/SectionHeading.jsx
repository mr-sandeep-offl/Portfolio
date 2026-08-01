const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium uppercase tracking-[0.32em] text-sky-400">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-slate-400">{description}</p> : null}
    </div>
  )
}

export default SectionHeading
