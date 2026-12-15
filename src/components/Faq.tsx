export function Faq({ items }: { items: { question: string; answer: string; id?: string | null }[] }) {
  if (!items?.length) return null
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.id || i}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
