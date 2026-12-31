import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FlowArrow, X, ChatCircleDots } from '@phosphor-icons/react'
import logoUrl from '../assets/syncora-logo.png'
import { FadeInUp } from './MotionPrimitives'

const BPMN_LANES = [
  {
    lane: 'Pelanggan (WhatsApp)',
    steps: ['Terima notif gangguan / lapor', 'Ikuti diagnosis terpandu', 'Konfirmasi tiket / ubah jadwal'],
  },
  {
    lane: 'SYNCORA (Meta Business Agent)',
    steps: ['Cek status area & profil akun', 'Terbitkan DEMO-T02 via Connector', 'Siapkan ringkasan saat eskalasi'],
  },
  {
    lane: 'Operasional MyRepublic (NOC / Agen / Teknisi)',
    steps: ['Deteksi insiden NOC → Event API', 'Lanjutkan kasus via Thread Control', 'Update ETA & konfirmasi pulih'],
  },
]

export default function FooterSection() {
  const [modalOpen, setModalOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])

  return (
    <>
      <footer className="relative overflow-hidden bg-[#0E051B] text-white">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6D28D9]/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[#6D28D9]/25 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12">
          <FadeInUp className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] ring-1 ring-white/20 mb-6 shadow-[0_14px_40px_-10px_rgba(109,40,217,0.8)]">
              <img src={logoUrl} alt="Logo SYNCORA" className="w-8 h-8 object-contain" />
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
              Siap Mengubah Pengalaman Pelanggan MyRepublic?
            </h2>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold text-base transition-colors shadow-[0_12px_36px_-10px_rgba(109,40,217,0.9)] cursor-pointer w-full sm:w-auto"
              >
                <FlowArrow size={20} weight="bold" aria-hidden="true" />
                Lihat Prototipe &amp; BPMN
              </button>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-semibold text-base transition-colors w-full sm:w-auto"
              >
                <ChatCircleDots size={20} weight="bold" className="text-[#25D366]" aria-hidden="true" />
                Buka Simulasi Chat
              </a>
            </div>
          </FadeInUp>

          {/* Divider + Credits */}
          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <span className="font-display font-extrabold text-base text-white">SYNCORA</span>
              <span className="text-xs text-white/50">
                Synchronized Customer Operations &amp; Response Assistant
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#DDD6FE]">
              Prepared by TheOutliers — BINUS University for MARTECH HACKATHON 2026
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-white/50 leading-relaxed max-w-4xl mx-auto">
            <em>
              Data referensi berdasarkan APJII 2026, We Are Social 2025, BCG &amp; Meta 2026,
              Freshworks 2024, dan Calix/IHR Télécom.
            </em>
          </p>
        </div>
      </footer>

      {/* Interactive BPMN & Prototype Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bpmn-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#0E051B]/80 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: prefersReduced ? 0 : 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-[#170A2B] text-white border border-white/15 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD]">
                    Ringkasan Alur BPMN &amp; Prototipe
                  </span>
                  <h3 id="bpmn-modal-title" className="mt-1 font-display text-2xl font-bold">
                    Orkestrasi Proactive Assurance SYNCORA
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup modal BPMN"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {BPMN_LANES.map((row) => (
                  <div
                    key={row.lane}
                    className="rounded-2xl bg-[#0E051B]/80 border border-white/10 p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#A78BFA] mb-3">
                      {row.lane}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {row.steps.map((step, i) => (
                        <div
                          key={step}
                          className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2.5 text-xs sm:text-[13px] text-white/90 flex items-start gap-2"
                        >
                          <span className="font-display font-bold text-[#25D366] tabular-nums">
                            {i + 1}.
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold text-white cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href="#demo"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-sm font-semibold text-white"
                >
                  Coba Simulasi Langsung
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
