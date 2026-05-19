'use client'
import Image from 'next/image'
import { Reveal } from './Reveal'

const findings = [
  {
    n: '01',
    h: 'New vocabulary, emerged unprompted.',
    p: 'Children used words for colour, weight, transparency, and texture they would not have encountered through the cubes alone — surfaced by the objects rather than introduced by educators.',
    accent: 'bg-moss',
  },
  {
    n: '02',
    h: 'Sustained interest across the session.',
    p: 'Engagement did not collapse after the first encounter. Children returned to specific cubes across multiple sessions, suggesting genuine material curiosity rather than novelty effect.',
    accent: 'bg-amber',
  },
  {
    n: '03',
    h: 'Social investigation on the light table.',
    p: 'Cubes were repeatedly arranged, sorted, and compared in groups — children co-narrating their inspection. The cube format supported shared looking in a way single objects had not.',
    accent: 'bg-bloom',
  },
]

export function TestingSection() {
  return (
    <section id="testing" className="py-24 lg:py-[140px]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 06</span>
              <span className="eyebrow text-ink/65">Testing &amp; Findings</span>
            </div>
            <h2 className="display-lg">What the children showed us.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">
              The most useful finding was that the cubes did the work themselves. Educators stayed out of the way. The clarity of the resin — and the visible salt crystal, the moss, the petal — generated <strong>immediate and sustained interest</strong> and a vocabulary the children would not otherwise have used unprompted.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-16">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="plate" style={{ aspectRatio: '4 / 5' }}>
              <Image src="/child-hands.jpg" alt="A child outdoors inspecting a moss cube with a magnifying glass" fill className="object-cover" />
              <span className="absolute bottom-[18px] left-[18px] text-[10px] tracking-[0.2em] uppercase bg-paper/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-ink font-medium">Plate III · Outdoor inspection, unprompted</span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-center">
            <div className="space-y-8">
              <div className="eyebrow text-ink/65">Method · summary</div>
              <p className="text-[17px] leading-[1.75] text-ink/80 font-light">
                Two weeks. EYFS free-play sessions. Children aged three to five. Educators observed without directing or prompting, consistent with heuristic play methodology. Documentation consisted of field notes and verbatim child quotes, captured spontaneously rather than solicited.
              </p>
              <p className="text-[17px] leading-[1.75] text-ink/80 font-light">
                The visual properties of the cubes — clarity, internal inclusions, the way light passed through salt and moss — generated interest <em>without</em> adult framing. The hypothesis was that material literacy can be cultivated through well-designed objects encountered slowly. The two-week window supported it.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {findings.map((f, i) => (
            <Reveal key={f.n} delay={i * 0.1}>
              <div className="p-7 bg-bone rounded-md border border-ink/10 flex flex-col gap-3.5 h-full">
                <div className={`h-9 w-9 rounded-md ${f.accent} text-paper flex items-center justify-center font-bold text-sm`}>{f.n}</div>
                <h5 className="font-semibold text-[1.1rem] tracking-[-0.015em]">{f.h}</h5>
                <p className="text-[14.5px] text-ink/75 font-light leading-[1.65]">{f.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
