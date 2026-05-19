'use client'
import { Reveal } from './Reveal'

const features = [
  {
    n: '01',
    h: 'Age-appropriate, calibrated to three-to-five.',
    p: 'Every dimension, weight, and edge geometry has been resolved for the hands and motor capacities of children aged three to five. Scale is consistent across the series so that the cube reads as a familiar form before its contents become legible.',
    badge: 'EYFS · ages 3–5',
  },
  {
    n: '02',
    h: 'Constructed from safe materials, certified to EN 71.',
    p: 'Hand-cast in food-safe resin meeting EN 71 toy safety standards. Free of BPA and phthalates. Fully cured and polished to eliminate any contact with uncured material, with all inclusions fully encapsulated and immovable.',
    badge: 'EN 71 · BPA-free',
  },
  {
    n: '03',
    h: 'Designed to foster exploration, creativity, and social interaction.',
    p: 'Open-ended by design. The cubes invite stacking, sorting, comparison, and shared inspection on the light table — supporting the kind of self-directed play that lets young children co-construct meaning with one another.',
    badge: 'Heuristic play',
  },
  {
    n: '04',
    h: 'Created as experimental research tools — not commercial products.',
    p: 'The series exists to test hypotheses. Each prototype is a question made object. Findings from EYFS observation feed back into the design — what works is retained, what does not is revised or removed. There is no catalogue, no price list.',
    badge: 'Research prototype',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-[140px]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 03</span>
              <span className="eyebrow text-ink/65">Prototype Features</span>
            </div>
            <h2 className="display-lg">What each prototype is, and is not.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">
              The Play Tool Kit prototypes share four defining qualities — and one explicit position. They are <strong>research instruments</strong>, not commercial offerings. The distinction matters: it preserves the freedom to test, revise, and reject ideas without commercial pressure.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          {features.map((f, i) => (
            <Reveal key={f.n} delay={i * 0.06}>
              <div className={`flex gap-6 py-7 border-t border-ink/20 ${i === features.length - 1 ? 'border-b' : ''}`}>
                <div className="num-label min-w-[50px] pt-1.5">{f.n}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[1.5rem] tracking-[-0.025em] mb-2.5 leading-tight">{f.h}</h4>
                  <p className="text-ink/75 font-light leading-[1.7] max-w-[680px]">{f.p}</p>
                  <span className="inline-block mt-3.5 text-[10px] tracking-[0.18em] uppercase py-1 px-2.5 rounded-full bg-mist text-moss font-medium">{f.badge}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
