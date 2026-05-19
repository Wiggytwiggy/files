'use client'
import { Reveal } from './Reveal'

const aims = [
  {
    n: 'Aim 01',
    h: 'Develop prototype play tools.',
    p: "Design objects for early childhood settings that encourage open-ended, child-led play — not toys with a predetermined function, but objects that invite investigation on the child's terms.",
    tone: 'from-mist to-bone',
  },
  {
    n: 'Aim 02',
    h: 'Investigate material literacy.',
    p: 'Test whether well-designed objects containing visible natural materials can extend the vocabulary children use — for colour, weight, transparency, and texture — through encounter alone.',
    tone: 'from-bloom to-bone',
  },
  {
    n: 'Aim 03',
    h: 'Test in a real EYFS context.',
    p: "Develop and refine the prototypes in sustained collaboration with an EYFS team, with observation conducted on the children's own terms during free-play sessions.",
    tone: 'from-sky to-bone',
  },
]

export function AimsSection() {
  return (
    <section id="aims" className="py-24 lg:py-[140px]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 01</span>
              <span className="eyebrow text-ink/65">The Aims</span>
            </div>
            <h2 className="display-lg">A research investigation, not a product.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-7 lg:col-start-6">
            <p className="lede">
              The primary aim of this project was to develop <strong>prototype play tools that encourage play through exploration in early childhood.</strong> The prototypes are experimental research instruments, intended to test hypotheses about material literacy, sensory engagement, and open-ended object design for children aged three to five.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-6 lg:gap-y-12 mt-16">
          {aims.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.1} className="col-span-12 lg:col-span-4">
              <div className={`p-8 lg:p-9 rounded-md bg-gradient-to-br ${a.tone} border border-ink/10 h-full flex flex-col gap-4 transition-shadow duration-500 hover:shadow-[0_18px_50px_-20px_rgba(28,27,25,0.25)]`}>
                <div className="num-label">{a.n}</div>
                <h3 className="font-semibold text-[1.4rem] tracking-[-0.02em] leading-tight">{a.h}</h3>
                <p className="text-ink/75 font-light leading-[1.65] text-[15px]">{a.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
