import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ChatCircleDots, Sparkle } from '@phosphor-icons/react'
import HeroTeaser from './HeroTeaser'
import { HERO_METRICS } from '../data/syncoraData'
import { EASE_SMOOTH } from './MotionPrimitives'

export default function HeroSection() {
  const prefersReduced = useReducedMotion()

  const enter = (delay = 0) => ({
    initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReduced ? 0 : 0.55,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_SMOOTH,
    },
  })

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E051B] via-[#17082F] to-[#1E0A3C] text-white"
    >
      {/* Controlled ambient accents */}
      <div className="absolute inset-0 grid-backdrop-dark pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#6D28D9]/25 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-12 -right-32 w-[480px] h-[480px] rounded-full bg-[#9F1F17]/20 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <motion.div {...enter(0)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DDD6FE]">
                <Sparkle size={14} weight="fill" className="text-[#A78BFA]" aria-hidden="true" />
                MARTECH HACKATHON 2026 • BY THEOUTLIERS
              </span>
            </motion.div>

            <motion.h1
              {...enter(0.08)}
              className="mt-6 text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-extrabold leading-[1.1] tracking-[-0.025em] text-white"
            >
              Gangguan Bisa Dimaklumi.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] via-[#DDD6FE] to-white">
                Ketidakpastian Tidak.
              </span>
            </motion.h1>

            <motion.p
              {...enter(0.16)}
              className="mt-5 text-base sm:text-[17px] leading-[1.65] text-white/75 max-w-xl"
            >
              SYNCORA menghadirkan satu percakapan terpadu di WhatsApp—mulai dari diagnosis awal
              24/7, update status proaktif, hingga eskalasi mulus ke agen manusia.{' '}
              <strong className="font-semibold text-white">Tanpa download aplikasi baru.</strong>
            </motion.p>

            <motion.div
              {...enter(0.24)}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <a
                href="#solution"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold text-sm sm:text-base transition-colors shadow-[0_12px_32px_-10px_rgba(109,40,217,0.9)]"
              >
                Jelajahi Solusi
                <ArrowDownRight size={18} weight="bold" aria-hidden="true" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <ChatCircleDots size={18} weight="bold" className="text-[#25D366]" aria-hidden="true" />
                Coba Simulasi Chat
              </a>
            </motion.div>
          </div>

          {/* Right SyncoraTeaser Cinema Player */}
          <motion.div {...enter(0.18)} className="lg:col-span-7">
            <HeroTeaser audioSrc="/syncora_audio.mp3" />
          </motion.div>
        </div>

        {/* Key Metric Strip (3 Columns below CTAs) */}
        <motion.div
          {...enter(0.2)}
          className="mt-12 sm:mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          {HERO_METRICS.map((item) => (
            <div
              key={item.value}
              className="flex flex-col gap-1 sm:border-r sm:last:border-r-0 border-white/10 sm:pr-6"
            >
              <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
                {item.value}
              </span>
              <span className="text-sm text-white/70 leading-snug">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
