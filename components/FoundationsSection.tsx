'use client'
import { Reveal } from './Reveal'

const sources = [
  {
    l: 'A',
    h: 'Existing research into play theory.',
    p: 'Heuristic play methodology as articulated by Goldschmied and Jackson; the open-ended object as analysed by Bruce. The literature establishes the conditions under which children encounter materials most fully — uninstructed, in their own time, with permission to handle.',
    cite: 'Goldschmied & Jackson, 2004 · Bruce, 2011',
  },
  {
    l: 'B',
    h: 'Feedback from previous project developments.',
    p: "Iterative learning carried across earlier studio work — what physical form survives a child's hand, what scale suits a small grip, how surfaces hold up to wet play and repeated handling, and where decoration distracts from material itself.",
    cite: 'Studio archive, prior projects',
  },
  {
    l: 'C',
    h: 'Comparative analysis of play frameworks.',
    p: 'Cross-reading of established frameworks — including the Raising the Nation Play Commission report — to position the prototypes against current policy thinking on play provision in early years settings.',
    cite: 'Lindley & Centre for Young Lives, 2025',
  },
]

export function FoundationsSection() {
  return (
    <section id="foundations" className="py-24 lg:py-[140px] bg-bone">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 02</span>
              <span className="eyebrow text-ink/65">Foundations</span>
            </div>
            <h2 className="display-lg">The prototypes draw on three sources.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">Each prototype is the product of triangulated reasoning — published play theory, the lessons of earlier developmental projects in the studio, and a comparative reading of established play frameworks.</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-ink/20">
          {sources.map((s, i) => (
            <div
              key={s.l}
              className={`py-9 md:py-10 md:pr-7 md:pl-0 ${
                i < sources.length - 1 ? 'border-b md:border-b-0 md:border-r border-ink/20' : ''
              }`}
            >
              <div className="num-label mb-[18px]">{s.l}</div>
              <h4 className="font-semibold text-[1.35rem] tracking-[-0.02em] leading-tight mb-3.5">{s.h}</h4>
              <p className="text-ink/75 font-light text-[15px] leading-[1.7]">{s.p}</p>
              <span className="block mt-3 italic font-light text-ink/50 text-[13.5px]">{s.cite}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
