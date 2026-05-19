'use client'
import Image from 'next/image'
import { Reveal } from './Reveal'

const beats = [
  {
    n: '01',
    h: 'A material the children had not met.',
    p: 'Initial conversations with the school surfaced a real concern: resin was unfamiliar. Submitting the food-safe data sheet — and a full account of the curing process — moved the discussion from caution to curiosity.',
  },
  {
    n: '02',
    h: 'Safeguarding before any testing.',
    p: "Enhanced DBS, a data protection agreement, individual parental consent forms for photography. Multiple revisions to the consent language. This was the project's substrate, not its preface.",
  },
  {
    n: '03',
    h: 'A two-week observation window.',
    p: "Educators observed without directing. Free-play sessions across two weeks. Field notes and verbatim child quotes — the methodology required staying out of the children's way.",
  },
]

export function CollaborationSection() {
  return (
    <section id="collaboration" className="py-24 lg:py-[140px]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 05</span>
              <span className="eyebrow text-ink/65">Collaboration</span>
            </div>
            <h2 className="display-lg">A school, a slow conversation, a turning point.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">
              The project was developed with the EYFS team at <strong>Husbands Bosworth CE Primary School</strong>. The school's strongest contribution was not approval — it was redirection. The decision to focus on cubes came from them.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-16">
          <Reveal className="col-span-12 lg:col-span-7">
            <div className="plate" style={{ aspectRatio: '4 / 3' }}>
              <Image src="/children-playing.png" alt="Two children at a light table investigating resin cubes during a free-play session" fill className="object-cover" />
              <span className="absolute bottom-[18px] left-[18px] text-[10px] tracking-[0.2em] uppercase bg-paper/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-ink font-medium">Plate II · Free-play session · EYFS</span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 lg:col-start-9 self-center">
            <div className="space-y-5">
              <div className="eyebrow text-ink/65">From the studio notes</div>
              <p className="font-light italic text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.55] border-l-2 border-moss pl-6">
                Their initial preference was for wood — the children's familiar play material. What felt at first like a narrowing was a clarification. The cube is endlessly versatile and universally legible. It became the canvas for the whole series.
              </p>
              <div className="text-[12px] tracking-[0.18em] uppercase text-ink/50 font-medium">— Studio reflection, March 2026</div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-24">
          {beats.map((b, i) => (
            <Reveal key={b.n} delay={i * 0.08} className="col-span-12 lg:col-span-4">
              <div className="space-y-3">
                <div className="num-label">{b.n}</div>
                <h4 className="font-bold text-[1.5rem] tracking-[-0.025em] leading-tight">{b.h}</h4>
                <p className="text-ink/75 font-light leading-[1.7]">{b.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
