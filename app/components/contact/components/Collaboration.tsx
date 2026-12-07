interface Props {
  title: string
  items: { title: string; description: string }[]
}

export default function Collaboration({ title, items }: Props) {
  return (
    <section aria-labelledby="collaboration-title" className="js-reveal">
      <h2 id="collaboration-title" className="eyebrow">
        {title}
      </h2>
      <ol className="mt-6 space-y-6">
        {items.map((item, index) => (
          <li key={item.title} className="grid grid-cols-[2rem_1fr] gap-2">
            <span aria-hidden="true" className="pt-1 font-mono text-xs text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-1 leading-relaxed text-ink-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
