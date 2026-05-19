'use client'
import { Reveal } from './Reveal'

export function QuoteSection() {
  return (
    <div className="py-[120px] lg:py-[180px] bg-gradient-to-b from-shell to-bone border-y border-ink/10">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 lg:col-span-10 lg:col-start-2">
              <div className="font-bold text-[clamp(6rem,16vw,16rem)] leading-[0.7] text-bloom -mb-10 tracking-[-0.08em]">"</div>
              <p className="font-light italic text-[clamp(1.6rem,3.6vw,3.2rem)] leading-[1.18] tracking-[-0.025em] max-w-[1100px]">
                A toy that asks <em className="not-italic font-medium text-moss">nothing</em>, and so asks <em className="not-italic font-medium text-moss">everything</em>.
              </p>
              <div className="mt-9 text-[11px] tracking-[0.22em] uppercase text-ink/50">— Project precept · heuristic play</div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
