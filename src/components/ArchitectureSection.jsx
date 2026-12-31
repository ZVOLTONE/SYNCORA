import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  User,
  WhatsappLogo,
  Cpu,
  Plugs,
  Database,
  Headset,
  ArrowsLeftRight,
  ShieldWarning,
  CheckCircle,
  ClockCountdown,
} from '@phosphor-icons/react'
import { ARCHITECTURE_NODES, READINESS_GROUPS } from '../data/syncoraData'
import { FadeInUp } from './MotionPrimitives'

const NODE_ICONS = {
  customer: User,
  'wa-api': WhatsappLogo,
  mba: Cpu,
  orchestrator: Plugs,
  backend: Database,
}

const TONE_STYLES = {
  emerald: {
    badge: 'bg-[#25D366]/15 text-[#86EFAC] border-[#25D366]/30',
    pill: 'bg-white/[0.06] text-white/90 border-white/10',
    icon: CheckCircle,
  },
  amber: {
    badge: 'bg-amber-400/15 text-amber-200 border-amber-400/30',
    pill: 'bg-white/[0.06] text-white/90 border-white/10',
    icon: ClockCountdown,
  },
  rose: {
    badge: 'bg-[#FF3B2F]/20 text-[#FECACA] border-[#FF3B2F]/35',
    pill: 'bg-white/[0.06] text-white/90 border-white/10',
    icon: ShieldWarning,
  },
}

export default function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState('mba')
  const prefersReduced = useReducedMotion()

  const humanNode = {
    id: 'human',
    label: 'Human Agent Support',
    sublabel: 'Handover & Thread Control',
    role: 'Menerima eskalasi mulus lengkap dengan ringkasan percakapan & diagnosis awal tanpa pelanggan mengulang cerita.',
    protocol: 'Standby Webhook · Thread Control',
  }

  const activeNode =
    selectedId === 'human'
      ? humanNode
      : ARCHITECTURE_NODES.find((n) => n.id === selectedId) || ARCHITECTURE_NODES[2]

  return (
    <section
      id="architecture"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E051B] via-[#17092E] to-[#1E0A3C] text-white py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0 grid-backdrop-dark pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
            Technical Feasibility &amp; Ecosystem Architecture
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-white">
            Arsitektur Terintegrasi &amp; Siap Eksekusi
          </h2>
          <p className="mt-4 text-base text-white/75">
            Klik setiap node pada diagram untuk meninjau peran dan protokol integrasinya.
          </p>
        </FadeInUp>

        {/* Horizontal Node Graph */}
        <FadeInUp delay={0.1} className="mt-12">
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-8 backdrop-blur-sm">
            <div className="flex flex-col xl:flex-row xl:items-stretch gap-3 xl:gap-2">
              {ARCHITECTURE_NODES.map((node, idx) => {
                const Icon = NODE_ICONS[node.id]
                const active = selectedId === node.id
                return (
                  <div key={node.id} className="flex flex-col xl:flex-row items-stretch flex-1 min-w-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedId(node.id)}
                      className={`flex-1 rounded-2xl p-4 sm:p-5 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        active
                          ? 'bg-[#6D28D9]/35 border-[#A78BFA] shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_12px_32px_-12px_rgba(109,40,217,0.75)]'
                          : 'bg-[#12071F]/80 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${
                            node.id === 'wa-api'
                              ? 'bg-[#25D366]/20 text-[#86EFAC]'
                              : active
                                ? 'bg-[#6D28D9] text-white'
                                : 'bg-white/10 text-[#DDD6FE]'
                          }`}
                        >
                          <Icon size={21} weight="duotone" aria-hidden="true" />
                        </div>
                        <div className="font-display font-bold text-sm sm:text-[15px] leading-snug text-white">
                          {node.label}
                        </div>
                        <div className="mt-1 text-xs text-white/60">{node.sublabel}</div>
                      </div>

                      {node.items && (
                        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                          {node.items.map((sub) => (
                            <span
                              key={sub}
                              className="px-2 py-0.5 rounded bg-white/[0.08] text-[10.5px] font-medium text-white/85"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>

                    {idx < ARCHITECTURE_NODES.length - 1 && (
                      <div
                        className="flex items-center justify-center py-1.5 xl:py-0 xl:px-1 text-[#A78BFA] shrink-0"
                        aria-hidden="true"
                      >
                        <motion.span
                          animate={prefersReduced ? {} : { opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            delay: idx * 0.25,
                            ease: 'easeInOut',
                          }}
                        >
                          <ArrowsLeftRight
                            size={18}
                            weight="bold"
                            className="rotate-90 xl:rotate-0"
                          />
                        </motion.span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Human Agent Support Handover Branch */}
            <div className="mt-4 pt-4 border-t border-dashed border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#C4B5FD]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                Eskalasi langsung dari Meta Business Agent (MBA) via Standby Webhook &amp; Thread Control
              </div>
              <button
                type="button"
                aria-pressed={selectedId === 'human'}
                onClick={() => setSelectedId('human')}
                className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all cursor-pointer shrink-0 ${
                  selectedId === 'human'
                    ? 'bg-[#6D28D9]/40 border-[#A78BFA]'
                    : 'bg-[#12071F]/80 border-white/15 hover:border-white/35'
                }`}
              >
                <span className="w-9 h-9 rounded-lg bg-[#25D366]/20 text-[#86EFAC] flex items-center justify-center">
                  <Headset size={20} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    Human Agent Support
                  </div>
                  <div className="text-[11px] text-white/60">Human-in-the-Loop Handover</div>
                </div>
              </button>
            </div>

            {/* Inspector Bar */}
            <div className="mt-5 rounded-2xl bg-[#0E051B]/90 border border-white/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  Inspector Node • {activeNode.label}
                </p>
                <p className="mt-1.5 text-sm text-white/85 leading-relaxed max-w-3xl">
                  {activeNode.role}
                </p>
              </div>
              <span className="inline-flex self-start md:self-center px-3 py-1.5 rounded-lg bg-white/[0.08] border border-white/10 text-xs font-medium text-[#DDD6FE] whitespace-nowrap">
                {activeNode.protocol}
              </span>
            </div>
          </div>
        </FadeInUp>

        {/* Readiness Pills */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {READINESS_GROUPS.map((group, idx) => {
            const tone = TONE_STYLES[group.tone]
            const ToneIcon = tone.icon
            return (
              <FadeInUp key={group.id} delay={idx * 0.09}>
                <div className="h-full rounded-2xl bg-white/[0.04] border border-white/10 p-6">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${tone.badge}`}
                  >
                    <ToneIcon size={15} weight="fill" aria-hidden="true" />
                    {group.status}
                  </span>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium border ${tone.pill}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeInUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
