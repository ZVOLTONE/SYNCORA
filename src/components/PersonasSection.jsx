import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Quotes, WarningCircle, CheckCircle, ArrowRight } from '@phosphor-icons/react'
import { PERSONAS, JOURNEY_STAGES } from '../data/syncoraData'
import { FadeInUp } from './MotionPrimitives'

export default function PersonasSection() {
  const [selectedStageId, setSelectedStageId] = useState('gangguan')
  const prefersReduced = useReducedMotion()

  const activeStage =
    JOURNEY_STAGES.find((s) => s.id === selectedStageId) || JOURNEY_STAGES[0]

  return (
    <section id="personas" className="bg-[#F8F7FB] text-[#140D21] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Target Personas &amp; Journey Blueprint
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#140D21]">
            Dirancang Untuk Pengalaman Pelanggan Nyata
          </h2>
        </FadeInUp>

        {/* 2 Persona Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PERSONAS.map((person, idx) => (
            <FadeInUp key={person.id} delay={idx * 0.1}>
              <article className="h-full rounded-3xl bg-white border border-[#E7E3F1] p-7 sm:p-8 shadow-[0_12px_36px_-22px_rgba(30,10,60,0.2)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-extrabold text-lg text-white shrink-0 ${
                        idx === 0
                          ? 'bg-gradient-to-br from-[#6D28D9] to-[#4C1D95]'
                          : 'bg-gradient-to-br from-[#1E0A3C] to-[#5B21B6]'
                      }`}
                    >
                      {person.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#140D21]">
                        {person.name}
                      </h3>
                      <p className="text-sm font-medium text-[#4A425B]">{person.meta}</p>
                    </div>
                  </div>

                  <blockquote className="mt-6 rounded-2xl bg-[#F8F7FB] border border-[#E7E3F1] p-5 min-h-[108px] flex flex-col justify-center">
                    <Quotes
                      size={22}
                      weight="fill"
                      className="text-[#6D28D9]/35 mb-1.5"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-bold text-[#1E0A3C] leading-snug">
                      {person.quote}
                    </p>
                  </blockquote>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E7E3F1]">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                      <WarningCircle size={15} weight="fill" aria-hidden="true" />
                      Pain Points
                    </div>
                    <p className="text-sm text-[#4A425B] leading-relaxed">{person.painPoints}</p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F6A34]">
                      <CheckCircle size={15} weight="fill" aria-hidden="true" />
                      SYNCORA Solution
                    </div>
                    <p className="text-sm text-[#140D21] font-medium leading-relaxed">
                      {person.solution}
                    </p>
                  </div>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>

        {/* 6-Stage Customer Journey Highlight */}
        <FadeInUp delay={0.12} className="mt-14">
          <div className="rounded-3xl bg-white border border-[#E7E3F1] p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_-22px_rgba(30,10,60,0.18)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#140D21]">
                  6-Stage Customer Journey Blueprint
                </h3>
                <p className="mt-1 text-sm text-[#4A425B]">
                  Klik tiap tahap untuk membandingkan kondisi sebelumnya dan intervensi SYNCORA.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#991B1B] self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-[#FF3B2F]" aria-hidden="true" />
                High-Priority Intervention Stages
              </span>
            </div>

            {/* Stage Selector Strip */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isSelected = stage.id === selectedStageId
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`relative rounded-xl px-3.5 py-4 text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E0A3C] text-white border-[#1E0A3C] shadow-md'
                        : stage.priority
                          ? 'bg-[#FEF2F2]/70 border-[#FCA5A5] text-[#140D21] hover:border-[#FF3B2F]'
                          : 'bg-[#F8F7FB] border-[#E7E3F1] text-[#140D21] hover:border-[#C4B5FD]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold tabular-nums ${
                          isSelected ? 'text-[#C4B5FD]' : 'text-[#6D28D9]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      {stage.priority && (
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                            isSelected
                              ? 'bg-[#FF3B2F] text-white'
                              : 'bg-[#FF3B2F]/15 text-[#B91C1C]'
                          }`}
                        >
                          Prioritas
                        </span>
                      )}
                    </div>
                    <div className="mt-2 font-display font-bold text-sm sm:text-base flex items-center justify-between">
                      <span>{stage.label}</span>
                      {idx < JOURNEY_STAGES.length - 1 && (
                        <ArrowRight
                          size={14}
                          weight="bold"
                          className={`hidden lg:inline opacity-40 ${
                            isSelected ? 'text-white' : 'text-[#4A425B]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Active Stage Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReduced ? 0 : 0.22 }}
                className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="rounded-2xl bg-[#F8F7FB] border border-[#E7E3F1] p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#665C7A]">
                    Sebelum SYNCORA • {activeStage.label}
                  </span>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#383049] leading-relaxed">
                    {activeStage.before}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                    Intervensi SYNCORA • {activeStage.label}
                  </span>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#1E0A3C] font-medium leading-relaxed">
                    {activeStage.after}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
