const words = ['Wonder', 'Touch', 'Discover', 'Light', 'Petal', 'Moss', 'Mineral', 'Slow', 'Hand-cast', 'Botanical', 'Quiet', 'Curious', 'Heuristic', 'Material', 'Prototype', 'Resin']

export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...words, ...words]
  return (
    <div className="py-12 border-y border-ink/10 overflow-hidden bg-shell">
      <div className={`flex gap-12 whitespace-nowrap w-max ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-12 text-[clamp(1.5rem,3.5vw,3rem)] font-bold tracking-tightish">
            <span className={i % 3 === 1 ? 'text-bloom italic font-light' : 'text-ink'}>{w}</span>
            <span className="text-moss">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
