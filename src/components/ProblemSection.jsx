import { motion, useReducedMotion } from 'framer-motion'
import {
  Wrench,
  PlugsConnected,
  FileDashed,
  UsersThree,
  WhatsappLogo,
} from '@phosphor-icons/react'
import {
  PROBLEM_STATS,
  FOUR_M_FRAMEWORK,
  WHATSAPP_OPPORTUNITY,
  MARKET_FUNNEL,
} from '../data/syncoraData'
import { FadeInUp, EASE_SMOOTH } from './MotionPrimitives'

const FOUR_M_ICONS = {
  method: Wrench,
  machine: PlugsConnected,
  material: FileDashed,
  man: UsersThree,
}

export default function ProblemSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="problem" className="bg-[#F8F7FB] text-[#140D21] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Problem Statement &amp; Market Opportunity
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#140D21]">
            Masalahnya Bukan Hanya Koneksi Putus, Tapi Kurangnya Kepastian.
          </h2>
        </FadeInUp>

        {/* 3 Data Callout Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEM_STATS.map((stat, idx) => (
            <FadeInUp key={stat.value} delay={idx * 0.1}>
              <article className="h-full rounded-2xl bg-white border border-[#E7E3F1] p-7 shadow-[0_10px_30px_-18px_rgba(30,10,60,0.16)] flex flex-col justify-between transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(109,40,217,0.22)]">
                <div>
                  <span className="inline-block w-8 h-1 rounded-full bg-[#FF3B2F] mb-5" aria-hidden="true" />
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#1E0A3C] tabular-nums">
                    {stat.value}
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#4A425B]">
                  {stat.description}
                </p>
              </article>
            </FadeInUp>
          ))}
        </div>

        {/* Root Cause Analysis: 2x2 Grid (4M Framework) */}
        <div className="mt-16 sm:mt-20">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#6D28D9]">
                Root Cause Analysis
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#140D21]">
                Analisis Akar Masalah (4M Framework)
              </h3>
            </div>
            <p className="text-sm text-[#4A425B] max-w-md">
              Empat celah struktural yang memicu pergeseran dari <em>Reactive Support</em> menuju{' '}
              <em>Proactive Assurance</em>.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FOUR_M_FRAMEWORK.map((item, idx) => {
              const Icon = FOUR_M_ICONS[item.id]
              return (
                <FadeInUp key={item.id} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl bg-white border border-[#E7E3F1] p-6 sm:p-7 flex items-start gap-5 transition-colors hover:border-[#C4B5FD]">
                    <div className="w-12 h-12 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Icon size={24} weight="duotone" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#1E0A3C] text-white">
                          {item.tag}
                        </span>
                        <h4 className="font-display text-lg font-bold text-[#140D21]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A425B]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeInUp>
              )
            })}
          </div>
        </div>

        {/* Market Opportunity Banner (Why WhatsApp?) */}
        <FadeInUp delay={0.1} className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-[#1E0A3C] text-white p-7 sm:p-10 lg:p-12 shadow-[0_24px_64px_-24px_rgba(30,10,60,0.45)]">
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#25D366]/15 blur-[90px] pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left: Why WhatsApp metrics */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-xs font-semibold text-[#86EFAC]">
                  <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
                  Mengapa WhatsApp?
                </div>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight">
                  Hadir di Kanal yang Sudah Dipakai Hampir Semua Pelanggan.
                </h3>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {WHATSAPP_OPPORTUNITY.map((item) => (
                    <div
                      key={item.stat}
                      className="rounded-2xl bg-white/[0.06] border border-white/10 p-5"
                    >
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                        {item.stat}
                      </div>
                      <p className="mt-2 text-sm text-white/80 leading-snug">{item.detail}</p>
                      <p className="mt-3 text-[11px] font-medium text-[#C4B5FD]">{item.source}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Market Funnel */}
              <div className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-white/10">
                <h4 className="font-display text-lg font-bold text-white">
                  Market Funnel Numbers
                </h4>
                <p className="mt-1 text-xs text-white/65">
                  Proyeksi skala penetrasi bertahap untuk adopsi nasional hingga regional.
                </p>

                <div className="mt-6 space-y-4">
                  {MARKET_FUNNEL.map((row, idx) => (
                    <div key={row.stage}>
                      <div className="flex items-baseline justify-between gap-2 text-sm mb-1.5">
                        <span className="font-semibold text-white">{row.stage}</span>
                        <span className="font-display font-bold text-[#DDD6FE] tabular-nums">
                          {row.value}
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={prefersReduced ? { width: `${row.pct}%` } : { width: 0 }}
                          whileInView={{ width: `${row.pct}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: prefersReduced ? 0 : 0.7,
                            delay: prefersReduced ? 0 : idx * 0.1,
                            ease: EASE_SMOOTH,
                          }}
                          className="h-full rounded-full"
                          style={{
                            background:
                              idx === 3
                                ? 'linear-gradient(90deg, #25D366, #4ADE80)'
                                : 'linear-gradient(90deg, #6D28D9, #A78BFA)',
                          }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] text-white/55">{row.note}</p>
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
