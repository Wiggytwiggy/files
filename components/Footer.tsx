'use client'

const meta = [
  { k: 'Project',          v: ['Creation Lab 2026', 'Research prototype', 'Heuristic Play Tool Series'] },
  { k: 'Collaborators',    v: ['Husbands Bosworth CE Primary', 'EYFS team · ages 3–5', 'Partner nursery'] },
  { k: 'Compliance',       v: ['EN 71 · BPA-free', 'Food-safe resin', 'Enhanced DBS · consent forms'] },
  { k: 'Frameworks cited', v: ['Goldschmied & Jackson, 2004', 'Bruce, 2011', 'Lindley & CYL, 2025'] },
]

export function Footer() {
  return (
    <footer className="pt-[120px] pb-12 bg-shell border-t border-ink/10">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="font-bold text-[clamp(3.5rem,15vw,16rem)] tracking-[-0.06em] leading-[0.85] text-ink">
          Curiosity<br />Cubes<span className="text-moss">.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-24 pt-9 border-t border-ink/20">
          {meta.map(m => (
            <div key={m.k}>
              <div className="text-[10px] tracking-[0.22em] uppercase text-ink/50 mb-2.5">{m.k}</div>
              <div className="text-[13.5px] leading-[1.55] text-ink/75 font-light">
                <strong className="block text-ink font-medium">{m.v[0]}</strong>
                {m.v.slice(1).map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < m.v.length - 2 && <br />}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-ink/10 flex flex-wrap justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-ink/50">
          <div>© 2026 · Creation Lab · Research Prototype</div>
          <div>Set in Poppins · Hand-cast in studio · UK</div>
        </div>
      </div>
    </footer>
  )
}
