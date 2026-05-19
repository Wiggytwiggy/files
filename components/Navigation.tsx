'use client'
import { useEffect, useState } from 'react'

const links = [
  { n: '01', label: 'Aims', href: '#aims' },
  { n: '02', label: 'Foundations', href: '#foundations' },
  { n: '03', label: 'Features', href: '#features' },
  { n: '04', label: 'Series', href: '#series' },
  { n: '05', label: 'Collaboration', href: '#collaboration' },
  { n: '06', label: 'Status', href: '#status' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [clock, setClock] = useState('--:-- GMT')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const h = String(d.getUTCHours()).padStart(2, '0')
      const m = String(d.getUTCMinutes()).padStart(2, '0')
      setClock(`${h}:${m} GMT`)
    }
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-paper/85 backdrop-blur-md border-b border-ink/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-[60px] lg:h-[80px] gap-6">
          <a href="#top" className="group flex items-center gap-3">
            <span className="inline-block h-3 w-3 border border-ink rotate-45 transition-colors duration-300 group-hover:bg-ink" />
            <span className="font-bold tracking-tightish text-base">
              Curiosity Cubes <span className="font-normal text-ink/55 text-[0.85em] ml-1">· The Project</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map(l => (
              <a key={l.href} href={l.href} className="group relative flex items-baseline gap-2 text-[14px] font-medium text-ink/80 hover:text-ink transition-colors">
                <span className="text-[10px] text-moss font-normal">{l.n}</span>
                {l.label}
                <span className="absolute left-0 -bottom-1 h-px w-0 bg-ink transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="text-[11px] tracking-[0.22em] uppercase text-ink/50">{clock}</div>
        </div>
      </div>
    </header>
  )
}
