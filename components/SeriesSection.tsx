'use client'
import Image from 'next/image'
import { Reveal } from './Reveal'

const specimens = [
  { n: '01', name: 'Hydrangea',  latin: 'Hydrangea macrophylla', material: 'Pressed petal, paper-thin layered', prop: 'Bloom · Pale' },
  { n: '02', name: 'Moss',       latin: 'Hypnum cupressiforme',  material: 'Glycerin-preserved sheet moss',    prop: 'Foliage · Soft' },
  { n: '03', name: 'Salt',       latin: 'Halite, Himalayan',     material: 'Crystal, hand-broken',             prop: 'Mineral · Warm' },
  { n: '04', name: 'Travertine', latin: 'CaCO₃ offcut',          material: 'Architectural offcut, banded section', prop: 'Stone · Veined' },
  { n: '05', name: 'Cork',       latin: 'Quercus suber',         material: 'FSC-certified, milled and inlaid', prop: 'Bark · Tactile' },
  { n: '06', name: 'Heartwood',  latin: 'Mixed temperate species', material: 'End-grain cross-section, sealed', prop: 'Timber · Rings' },
]

const meta = [
  { k: 'Edition',    v: 'Studio prototype',     s: '2026 series' },
  { k: 'Production', v: 'Hand-cast in-studio',  s: 'Single-pour, single-cube' },
  { k: 'Finish',     v: 'Polished, food-safe',  s: 'Fully cured, no surface chemistry' },
  { k: 'Sourcing',   v: 'Responsible inputs',   s: 'FSC cork · glycerin moss · offcut stone' },
]

export function SeriesSection() {
  return (
    <section id="series" className="py-24 lg:py-[140px] bg-bone">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="num-label">— 04</span>
              <span className="eyebrow text-ink/65">The Series</span>
            </div>
            <h2 className="display-lg">Six specimens, one cube.</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="lede">
              The school's eventual suggestion — to focus the project specifically on cubes — was the most decisive design input the project received. The cube is universally legible, infinitely stackable, and the right canvas for a coherent palette of materials.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-[72px]">
          <Reveal className="col-span-12 lg:col-span-7">
            <div className="plate" style={{ aspectRatio: '5 / 4' }}>
              <Image src="/resin-blocks.png" alt="Three resin cube prototypes containing pressed botanicals and moss" fill className="object-cover" />
              <span className="absolute bottom-[18px] left-[18px] text-[10px] tracking-[0.2em] uppercase bg-paper/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-ink font-medium">Plate I · Botanical &amp; moss inclusions</span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 lg:col-start-9 self-center">
            <div className="space-y-5">
              <div className="eyebrow text-ink/65">Form factor</div>
              <h3 className="display-md">80 mm cube.</h3>
              <p className="text-ink/75 font-light leading-[1.65]">A single shared geometry across the series. Difference lives entirely in the material held inside.</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="border-t border-ink/20">
            {specimens.map((sp, i) => (
              <div
                key={sp.n}
                className={`grid grid-cols-[48px_1fr] md:grid-cols-[48px_1.3fr_1fr_1fr] gap-5 md:gap-8 py-[22px] border-b border-ink/15 items-baseline transition-[padding] duration-400 hover:pl-2 ${
                  i === specimens.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className="num-label text-[12px]">{sp.n}</span>
                <div>
                  <div className="font-semibold text-[1.15rem] tracking-[-0.015em]">{sp.name}</div>
                  <div className="italic font-light text-ink/65 text-[12.5px] mt-0.5">{sp.latin}</div>
                </div>
                <span className="text-[13.5px] text-ink/70 font-light hidden md:block">{sp.material}</span>
                <span className="text-[11px] tracking-[0.16em] uppercase text-ink/50 hidden md:block">{sp.prop}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {meta.map(m => (
            <div key={m.k} className="p-5 bg-paper rounded-md border border-ink/10">
              <div className="text-[10px] tracking-[0.22em] uppercase text-ink/50 mb-2.5">{m.k}</div>
              <div className="font-semibold text-[1.1rem] tracking-[-0.015em] leading-tight">{m.v}</div>
              <div className="text-[12px] text-ink/65 font-light mt-1">{m.s}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
