import { CheckCircle, CalendarCheck } from '@phosphor-icons/react'
import { ROADMAP_PHASES } from '../data/syncoraData'
import { FadeInUp } from './MotionPrimitives'

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="bg-[#F8F7FB] text-[#140D21] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Phased GTM Roadmap
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#140D21]">
            Eksekusi Terukur Dari Pilot Hingga Skala Nasional
          </h2>
        </FadeInUp>

        {/* Timeline Connector */}
        <div className="relative mt-12">
          <div
            className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#25D366]/60"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROADMAP_PHASES.map((item, idx) => (
              <FadeInUp key={item.phase} delay={idx * 0.1}>
                <article
                  className={`h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition-all ${
                    idx === 1
                      ? 'bg-[#1E0A3C] text-white border-[#3B1E6D] shadow-[0_24px_60px_-24px_rgba(30,10,60,0.55)]'
                      : 'bg-white text-[#140D21] border-[#E7E3F1] shadow-[0_12px_36px_-22px_rgba(30,10,60,0.16)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          idx === 1
                            ? 'bg-[#6D28D9] text-white'
                            : 'bg-[#EDE9FE] text-[#6D28D9]'
                        }`}
                      >
                        {item.phase}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums ${
                          idx === 1 ? 'text-[#DDD6FE]' : 'text-[#4A425B]'
                        }`}
                      >
                        <CalendarCheck size={15} weight="bold" aria-hidden="true" />
                        {item.timeline}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-[15px] leading-relaxed ${
                        idx === 1 ? 'text-white/80' : 'text-[#4A425B]'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-7 pt-5 border-t ${
                      idx === 1 ? 'border-white/15' : 'border-[#E7E3F1]'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase tracking-wider mb-3 ${
                        idx === 1 ? 'text-[#C4B5FD]' : 'text-[#6D28D9]'
                      }`}
                    >
                      {idx === 2 ? 'Target Utama' : 'Exit Criteria'}
                    </p>
                    <ul className="space-y-2">
                      {item.criteria.map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle
                            size={17}
                            weight="fill"
                            className={`mt-0.5 shrink-0 ${
                              idx === 1 ? 'text-[#25D366]' : 'text-[#6D28D9]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={idx === 1 ? 'text-white/90' : 'text-[#2B233B]'}>
                            {c}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
