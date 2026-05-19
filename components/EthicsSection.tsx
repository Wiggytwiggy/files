'use client'
import { Reveal } from './Reveal'

const safeguard = [
  { h: 'Enhanced DBS check.',          p: 'Issued before any contact with children.' },
  { h: 'Data protection agreement.',   p: 'Governs the use of any observation data captured during sessions.' },
  { h: 'Individual parental consent.', p: 'Per-child consent forms for photography and video, reviewed by the school safeguarding lead.' },
  { h: 'EN 71 compliance.',             p: 'Food-safe resin meeting toy safety standards, free of BPA and phthalates, fully cured before handling.' },
]

const sourcing = [
  { h: 'FSC-certified cork.',           p: 'Harvested under sustainable forestry standards.' },
  { h: 'Glycerin-preserved moss.',      p: 'A conservation process that requires no live harvest.' },
  { h: 'Travertine offcuts.',           p: 'Sourced from architectural suppliers to avoid additional quarrying.' },
  { h: 'Himalayan halite & mixed wood.', p: 'Small-volume inputs, transparent provenance, no claim to total sustainability.' },
]

const badges = ['EN 71', 'BPA-free', 'FSC cork', 'DBS verified']

export function EthicsSection() {
  return (
    <section id="ethics" className="py-24 lg:py-[140px] bg-bone">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 07</span>
              <span className="eyebrow text-ink/65">Ethics &amp; Materials</span>
            </div>
            <h2 className="display-lg">Care is the substrate.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">
              Designing for young children requires the highest level of institutional care — safeguarding, material safety, and responsible sourcing are not addenda. They are the conditions under which the project was permitted to exist at all.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-16">
          <Reveal className="col-span-12 lg:col-span-5">
            <h4 className="font-semibold text-[1.4rem] tracking-[-0.02em] mb-5">
              <span className="inline-block w-3.5 h-3.5 rounded-sm bg-moss align-middle mr-2.5" />
              Safeguarding
            </h4>
            <ul className="space-y-[18px] list-none">
              {safeguard.map(item => (
                <li key={item.h} className="pl-6 relative font-light text-ink/75 leading-[1.65] text-[15px]">
                  <span className="absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full bg-moss" />
                  <strong className="block text-ink font-medium mb-0.5">{item.h}</strong>
                  {item.p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-5 lg:col-start-7">
            <h4 className="font-semibold text-[1.4rem] tracking-[-0.02em] mb-5">
              <span className="inline-block w-3.5 h-3.5 rounded-sm bg-amber align-middle mr-2.5" />
              Material sourcing
            </h4>
            <ul className="space-y-[18px] list-none">
              {sourcing.map(item => (
                <li key={item.h} className="pl-6 relative font-light text-ink/75 leading-[1.65] text-[15px]">
                  <span className="absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full bg-amber" />
                  <strong className="block text-ink font-medium mb-0.5">{item.h}</strong>
                  {item.p}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5 mt-8">
              {badges.map(b => (
                <span key={b} className="inline-flex items-center gap-2 py-2 px-3.5 rounded-full bg-mist border border-ink/10 text-[11px] tracking-[0.15em] uppercase font-medium text-moss">
                  <span className="h-1.5 w-1.5 rounded-full bg-moss" />
                  {b}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
