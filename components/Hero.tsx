'use client'
import { motion } from 'framer-motion'

const rise = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

const fade = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({ opacity: 1, transition: { duration: 0.9, delay, ease: 'easeOut' } }),
}

const lines: { text: string; tone: 'ink' | 'moss' | 'italic' }[] = [
  { text: 'Make materials', tone: 'ink' },
  { text: 'visible.',       tone: 'ink' },
  { text: 'Make play',      tone: 'moss' },
  { text: 'beautiful.',     tone: 'moss' },
  { text: 'Make curiosity', tone: 'italic' },
  { text: 'irresistible.',  tone: 'italic' },
]

const toneClass: Record<'ink'|'moss'|'italic', string> = {
  ink:    'text-ink',
  moss:   'text-moss',
  italic: 'text-ink/85 italic font-light',
}

export function Hero() {
  return (
    <section id="top" className="relative min-h-svh pt-[120px] lg:pt-[140px] pb-16 overflow-hidden">
      {/* halos */}
      <div className="absolute -top-[120px] -left-[120px] w-[60vw] h-[60vw] rounded-full pointer-events-none" style={{ background: 'rgba(229,200,195,0.4)', filter: 'blur(120px)' }} />
      <div className="absolute top-[33%] -right-[160px] w-[55vw] h-[55vw] rounded-full pointer-events-none" style={{ background: 'rgba(189,208,214,0.5)', filter: 'blur(120px)' }} />
      <div className="absolute bottom-0 left-[25%] w-[45vw] h-[45vw] rounded-full pointer-events-none" style={{ background: 'rgba(184,195,166,0.4)', filter: 'blur(120px)' }} />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* TOP META */}
        <div className="flex items-start justify-between mb-16 lg:mb-24 gap-6">
          <div>
            <div className="eyebrow flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-moss animate-pulseSoft" />
              Creation Lab 2026
            </div>
            <div className="eyebrow mt-1.5 text-ink/50">Research Prototype · 2026</div>
          </div>
          <div className="hidden md:flex flex-col items-end text-right gap-1">
            <div className="eyebrow">Husbands Bosworth CE Primary</div>
            <div className="eyebrow text-ink/50">EYFS · Ages 3–5</div>
          </div>
        </div>

        {/* TAGLINE */}
        <h1 className="display-xl">
          {lines.map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={`block ${toneClass[l.tone]}`}
                variants={rise}
                custom={i}
                initial="hidden"
                animate="visible"
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* SUBSCRIPT ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 mt-12 lg:mt-20">
          <motion.p
            className="max-w-[560px] text-[17px] lg:text-[19px] leading-[1.7] text-ink/80 font-light"
            variants={fade}
            custom={1.0}
            initial="hidden"
            animate="visible"
          >
            <strong className="text-ink font-medium">The Curiosity Cubes Project</strong> is a research investigation into <strong className="text-ink font-medium">prototype play tools</strong> for early childhood settings. Eighty-millimetre cubes of food-safe resin encapsulate natural materials, botanicals, minerals, and other specimens.
          </motion.p>

          <motion.div
            className="grid grid-cols-2 gap-6 self-end"
            variants={fade}
            custom={1.15}
            initial="hidden"
            animate="visible"
          >
            {[
              ['Status', 'Research prototype', 'Not a commercial product'],
              ['Compliance', 'EN 71', 'Toy safety standards'],
              ['Tested at', 'Husbands Bosworth', 'EYFS · ages 3–5'],
              ['Methodology', 'Heuristic play', 'Goldschmied & Jackson'],
            ].map(([k, v, s]) => (
              <div key={k} className="pt-4 border-t border-ink/20">
                <div className="text-[10px] tracking-[0.22em] uppercase text-ink/50 mb-2">{k}</div>
                <div className="text-sm font-medium leading-tight">
                  {v}
                  <small className="block font-light text-ink/65 text-[12.5px] mt-0.5">{s}</small>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* VIDEO */}
        <motion.div
          className="relative mt-[72px] lg:mt-24 rounded-md overflow-hidden bg-chalk aspect-video"
          variants={fade}
          custom={1.3}
          initial="hidden"
          animate="visible"
        >
          <video src="/curiosity-cube.mp4" autoPlay muted loop playsInline className="w-full h-full object-cover" />
          <div className="absolute top-0 left-0 p-[18px_22px] text-[10px] tracking-[0.2em] uppercase text-paper" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
            A.001 · Cube specimen rotation
          </div>
          <div className="absolute top-0 right-0 p-[18px_22px] text-[10px] tracking-[0.2em] uppercase text-paper" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
            F.026 · 24fps
          </div>
          <div className="absolute bottom-0 left-0 p-[18px_22px] flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-paper" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-bloom animate-pulseSoft" />
            Looping
          </div>
          <div className="absolute bottom-0 right-0 p-[18px_22px] text-[10px] tracking-[0.2em] uppercase text-paper" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
            Creation Lab · 2026
          </div>
        </motion.div>
      </div>
    </section>
  )
}
