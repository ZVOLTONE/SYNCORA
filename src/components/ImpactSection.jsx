import { motion, useReducedMotion } from 'framer-motion'
import { IMPACT_KPIS, EVALUATION_WEIGHTS, DECISION_MATRIX } from '../data/syncoraData'
import { CountUpNumber, FadeInUp, EASE_SMOOTH } from './MotionPrimitives'

const MATRIX_TONES = {
  emerald: 'bg-[#E7F8ED] border-[#BBF7D0] text-[#166534]',
  amber: 'bg-amber-50 border-amber-200 text-amber-800',
  rose: 'bg-rose-50 border-rose-200 text-rose-800',
}

export default function ImpactSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="impact" className="bg-white text-[#140D21] py-20 sm:py-24 lg:py-28 border-b border-[#E7E3F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Business Impact &amp; KPIs
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#140D21]">
            Dampak Nyata Bagi Bisnis &amp; Operasional
          </h2>
        </FadeInUp>

        {/* 4 Animated Counter Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_KPIS.map((kpi, idx) => (
            <FadeInUp key={kpi.id} delay={idx * 0.08}>
              <article className="h-full rounded-2xl bg-[#F8F7FB] border border-[#E7E3F1] p-6 sm:p-7 flex flex-col justify-between transition-all hover:bg-white hover:border-[#C4B5FD] hover:shadow-[0_18px_40px_-22px_rgba(109,40,217,0.24)]">
                <div>
                  <div className="font-display text-3xl sm:text-[36px] font-extrabold tracking-tight text-[#1E0A3C] leading-none">
                    {kpi.isComparison ? (
                      <span className="tabular-nums">
                        <CountUpNumber target={kpi.primary} suffix="%" />{' '}
                        <span className="text-lg font-bold text-[#665C7A]">vs</span>{' '}
                        <span className="text-[#665C7A]">
                          <CountUpNumber target={kpi.secondary} suffix="%" />
                        </span>
                      </span>
                    ) : (
                      <CountUpNumber
                        prefix={kpi.prefix}
                        target={kpi.target}
                        decimals={kpi.decimals}
                        suffix={kpi.suffix}
                      />
                    )}
                  </div>

                  {kpi.isComparison && (
                    <div className="mt-4 space-y-2" aria-hidden="true">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0F6A34]">
                        <span className="w-16 shrink-0">Proaktif</span>
                        <div className="flex-1 h-2 rounded-full bg-[#E7E3F1] overflow-hidden">
                          <motion.div
                            initial={prefersReduced ? { width: '92%' } : { width: 0 }}
                            whileInView={{ width: '92%' }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: prefersReduced ? 0 : 0.9, ease: EASE_SMOOTH }}
                            className="h-full rounded-full bg-[#25D366]"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#665C7A]">
                        <span className="w-16 shrink-0">Reaktif</span>
                        <div className="flex-1 h-2 rounded-full bg-[#E7E3F1] overflow-hidden">
                          <motion.div
                            initial={prefersReduced ? { width: '73%' } : { width: 0 }}
                            whileInView={{ width: '73%' }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: prefersReduced ? 0 : 0.9, delay: 0.1, ease: EASE_SMOOTH }}
                            className="h-full rounded-full bg-[#A197B5]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <h3 className="mt-5 font-display text-lg font-bold text-[#140D21]">
                    {kpi.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#4A425B] leading-relaxed">{kpi.description}</p>
              </article>
            </FadeInUp>
          ))}
        </div>

        {/* Weighted Evaluation Framework Summary */}
        <FadeInUp delay={0.12} className="mt-14">
          <div className="rounded-3xl bg-[#F8F7FB] border border-[#E7E3F1] p-7 sm:p-9 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Stacked Weight Bar */}
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#6D28D9]">
                  Weighted Evaluation Framework
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#140D21]">
                  Kerangka Pengukuran Keberhasilan Pilot
                </h3>

                <div
                  className="mt-6 h-5 rounded-full overflow-hidden flex bg-[#E7E3F1]"
                  role="img"
                  aria-label="Komposisi bobot evaluasi: Penyelesaian Kasus 35%, Akurasi 25%, Biaya per Kasus 20–29%, Kepuasan CSAT 20%"
                >
                  {EVALUATION_WEIGHTS.map((w, idx) => (
                    <motion.div
                      key={w.label}
                      initial={prefersReduced ? { width: `${w.width}%` } : { width: 0 }}
                      whileInView={{ width: `${w.width}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.7,
                        delay: prefersReduced ? 0 : idx * 0.08,
                        ease: EASE_SMOOTH,
                      }}
                      style={{ backgroundColor: w.color }}
                      className="h-full first:rounded-l-full last:rounded-r-full"
                    />
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {EVALUATION_WEIGHTS.map((w) => (
                    <div key={w.label} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{ backgroundColor: w.color }}
                          aria-hidden="true"
                        />
                        <span className="font-display font-extrabold text-base text-[#140D21] tabular-nums">
                          {w.weight}
                        </span>
                      </div>
                      <span className="text-xs text-[#4A425B] leading-snug">{w.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decision Matrix */}
              <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#E2DAF0]">
                <h4 className="font-display text-lg font-bold text-[#140D21]">Decision Matrix</h4>
                <p className="mt-1 text-xs text-[#4A425B]">
                  Ambang skor komposit untuk menentukan langkah ekspansi pasca-pilot.
                </p>

                <div className="mt-5 space-y-3">
                  {DECISION_MATRIX.map((row) => (
                    <div
                      key={row.range}
                      className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-4 ${MATRIX_TONES[row.tone]}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display font-extrabold text-sm tabular-nums min-w-[60px]">
                          {row.range}
                        </span>
                        <span className="font-bold text-sm">{row.label}</span>
                      </div>
                      <span className="text-xs opacity-90 text-right hidden sm:inline">
                        {row.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
