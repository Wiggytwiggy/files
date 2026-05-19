'use client'
import { Reveal } from './Reveal'

const phases = [
  {
    h: 'Phase 01 — Refinement of the existing six.',
    p: 'Material adjustments and edge geometry revisions based on field-note findings from the EYFS test sessions.',
  },
  {
    h: 'Phase 02 — Extension of the series.',
    p: 'New specimens responding to the gap analysis — particularly tactile contrast, weight variation, and translucency range.',
  },
  {
    h: 'Phase 03 — Second observation window.',
    p: 'Partner nursery, broader age band within EYFS, refined methodology for capturing emergent vocabulary.',
  },
]

export function StatusSection() {
  return (
    <section id="status" className="py-24 lg:py-[160px] bg-ink text-paper relative overflow-hidden">
      {/* subtle accent halos */}
      <div className="absolute -top-[160px] -right-[120px] w-[50vw] h-[50vw] rounded-full pointer-events-none" style={{ background: 'rgba(107,123,90,0.20)', filter: 'blur(140px)' }} />
      <div className="absolute -bottom-[140px] -left-[120px] w-[42vw] h-[42vw] rounded-full pointer-events-none" style={{ background: 'rgba(201,165,111,0.15)', filter: 'blur(140px)' }} />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 08</span>
              <span className="eyebrow text-paper/60">Project Status</span>
            </div>
            <h2 className="display-lg text-paper">A prototype, not a product.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="font-light text-[clamp(1.2rem,1.8vw,1.6rem)] leading-[1.5] text-paper/85">
              The Curiosity Cubes project is a research investigation. It is not a commercial offering. There is no price list, no catalogue, no inquiry form.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-16 lg:mt-20">
          <Reveal className="col-span-12 lg:col-span-7">
            <div className="space-y-5">
              <div className="eyebrow text-paper/60">Where it goes next</div>
              <p className="font-light text-[clamp(1rem,1.2vw,1.2rem)] leading-[1.65] text-paper/80 max-w-[640px]">
                The next phase is iterative refinement — extending the series in dialogue with the same EYFS partners, broadening observation to a partner nursery, and revisiting the prototypes against the recommendations of the Raising the Nation Play Commission. The project's framing remains research-first.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-5">
            <ul className="space-y-5 list-none">
              {phases.map((p, i) => (
                <li
                  key={i}
                  className="p-5 rounded-md border border-paper/15"
                  style={{ background: 'rgba(245,239,230,0.05)', backdropFilter: 'blur(6px)' }}
                >
                  <strong className="block font-semibold text-[0.95rem] tracking-[-0.01em] mb-1.5 text-paper">{p.h}</strong>
                  <p className="font-light text-sm leading-[1.6] text-paper/70">{p.p}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
