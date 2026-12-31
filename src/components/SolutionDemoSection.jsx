import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Robot,
  BellRinging,
  Headset,
  Checks,
  ArrowCounterClockwise,
  CalendarBlank,
  MapPin,
  Ticket,
  ShieldCheck,
  CheckCircle,
  ArrowSquareOut,
  X,
} from '@phosphor-icons/react'
import logoUrl from '../assets/syncora-logo.png'
import { SOLUTION_PILLARS } from '../data/syncoraData'
import { FadeInUp, EASE_SMOOTH } from './MotionPrimitives'

const PILLAR_ICONS = {
  support: Robot,
  proactive: BellRinging,
  handover: Headset,
}

const RESCHEDULE_SLOTS = [
  { id: '16.00', label: 'Hari ini, 16.00 WIB', note: 'Slot awal (rekomendasi)' },
  { id: '18.30', label: 'Hari ini, 18.30 WIB', note: 'Kunjungan sore' },
  { id: '09.00', label: 'Besok, 09.00 WIB', note: 'Slot pagi tersedia' },
]

const PACKAGES = [
  { name: 'Value 30 Mbps', price: 'Rp259.000/bln', badge: 'Populer' },
  { name: 'Fast 50 Mbps', price: 'Rp309.000/bln', badge: 'WFH Ready' },
  { name: 'Nova 100 Mbps', price: 'Rp399.000/bln', badge: 'Gaming' },
]

function MessageMeta({ time, me = false }) {
  return (
    <span className="inline-flex items-center gap-1 float-right ml-2 mt-1.5 text-[10px] text-[#667781] leading-none">
      <span className="tabular-nums">{time}</span>
      {me && <Checks size={13} weight="bold" className="text-[#53BDEB]" aria-hidden="true" />}
    </span>
  )
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2 h-2 rounded-full bg-[#8696A0]"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 0.75,
              repeat: Infinity,
              delay: i * 0.14,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  )
}

function PhoneSimulator({ activeTab, setActiveTab }) {
  const prefersReduced = useReducedMotion()
  const scrollRef = useRef(null)
  const shouldScrollRef = useRef(false)

  // Tab 1: Penanganan Gangguan interactive state
  const [ticketCreated, setTicketCreated] = useState(true)
  const [creatingTicket, setCreatingTicket] = useState(false)
  const [rescheduleOpen, setRescheduleOpen] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState('16.00')

  // Tab 2: Pendaftaran Baru interactive state
  const [locationSent, setLocationSent] = useState(true)
  const [checkingCoverage, setCheckingCoverage] = useState(false)
  const [signupSheetOpen, setSignupSheetOpen] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState('Fast 50 Mbps')

  const timerRef = useRef(null)
  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    if (!shouldScrollRef.current || !scrollRef.current) return
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [ticketCreated, creatingTicket, selectedSlot, locationSent, checkingCoverage])

  const handleCreateTicket = () => {
    if (ticketCreated || creatingTicket) return
    shouldScrollRef.current = true
    setCreatingTicket(true)
    timerRef.current = setTimeout(() => {
      setCreatingTicket(false)
      setTicketCreated(true)
    }, 650)
  }

  const handleSendLocation = () => {
    if (locationSent || checkingCoverage) return
    shouldScrollRef.current = true
    setLocationSent(true)
    setCheckingCoverage(true)
    timerRef.current = setTimeout(() => {
      setCheckingCoverage(false)
    }, 700)
  }

  const handleReset = () => {
    clearTimeout(timerRef.current)
    shouldScrollRef.current = false
    setCreatingTicket(false)
    setRescheduleOpen(false)
    setSignupSheetOpen(false)
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0 })
    if (activeTab === 'gangguan') {
      setTicketCreated(false)
      setSelectedSlot('16.00')
    } else {
      setLocationSent(false)
      setCheckingCoverage(false)
    }
  }

  const activeSlotObj = RESCHEDULE_SLOTS.find((s) => s.id === selectedSlot) || RESCHEDULE_SLOTS[0]

  const metaState =
    activeTab === 'gangguan'
      ? {
          flowName: 'Diagnosis & Ticketing Flow',
          capabilities: [
            { name: 'Knowledge & Instructions', active: true },
            { name: 'Ticketing Connector (DEMO-T02)', active: ticketCreated },
            { name: 'WhatsApp Flows (Ubah Jadwal)', active: rescheduleOpen || selectedSlot !== '16.00' },
            { name: 'Agent Event API (ETA Alert)', active: ticketCreated },
          ],
          statusText: rescheduleOpen
            ? 'Menunggu pelanggan memilih slot baru via WhatsApp Flow.'
            : ticketCreated
              ? `Tiket DEMO-T02 aktif · Teknisi dijadwalkan ${activeSlotObj.label}.`
              : 'Menunggu konfirmasi pelanggan untuk membuat tiket otomatis.',
        }
      : {
          flowName: 'Coverage Check & Onboarding Flow',
          capabilities: [
            { name: 'Location Pin Parser', active: locationSent },
            { name: 'Coverage Check Connector', active: locationSent && !checkingCoverage },
            { name: 'Interactive CTA Message', active: locationSent && !checkingCoverage },
            { name: 'Official Signup Handoff', active: signupSheetOpen },
          ],
          statusText: signupSheetOpen
            ? `Paket ${selectedPkg} dipilih — siap diarahkan ke halaman resmi MyRepublic.`
            : locationSent
              ? 'Alamat terverifikasi terjangkau jaringan fiber MyRepublic.'
              : 'Menunggu pelanggan membagikan alamat atau pin lokasi.',
        }

  return (
    <div id="demo" className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left: Context & Live MBA Inspector */}
      <FadeInUp className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/12 border border-[#25D366]/30 text-xs font-semibold text-[#0F6A34]">
            <span className="w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
            Simulasi Interaktif WhatsApp
          </span>
          <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#140D21] leading-tight">
            Coba Langsung Alur Percakapan SYNCORA
          </h3>
          <p className="mt-3 text-[15px] text-[#4A425B] leading-relaxed">
            Pilih skenario di bawah, lalu klik tombol interaktif di dalam layar ponsel—mulai dari{' '}
            <strong>Buat tiket</strong>, <strong>Ubah jadwal</strong>, hingga{' '}
            <strong>Daftar Sekarang</strong>.
          </p>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Skenario simulasi WhatsApp"
          className="inline-flex w-full sm:w-auto p-1.5 rounded-xl bg-[#EFEBF7] border border-[#E2DAF0]"
        >
          {[
            { id: 'gangguan', label: 'Penanganan Gangguan' },
            { id: 'daftar', label: 'Pendaftaran Baru' },
          ].map((tab) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id)
                  setRescheduleOpen(false)
                  setSignupSheetOpen(false)
                }}
                className={`relative flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selected ? 'text-white' : 'text-[#4A425B] hover:text-[#140D21]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="demo-tab-indicator"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-lg bg-[#6D28D9] shadow-sm -z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Synchronized Behind-the-Scenes MBA State Panel */}
        <div className="rounded-2xl bg-[#170A2B] text-white p-6 border border-[#2F1A52] shadow-[0_18px_45px_-22px_rgba(30,10,60,0.45)]">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD]">
                Di Balik Layar • MBA State
              </p>
              <p className="mt-1 font-display font-bold text-base text-white">
                {metaState.flowName}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              Ulangi
            </button>
          </div>

          <ul className="mt-4 space-y-2.5">
            {metaState.capabilities.map((cap) => (
              <li key={cap.name} className="flex items-center justify-between gap-3 text-sm">
                <span className={cap.active ? 'text-white font-medium' : 'text-white/50'}>
                  {cap.name}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    cap.active
                      ? 'bg-[#25D366]/20 text-[#86EFAC]'
                      : 'bg-white/[0.06] text-white/45'
                  }`}
                >
                  {cap.active ? 'Aktif' : 'Siaga'}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 pt-4 border-t border-white/10 text-xs leading-relaxed text-[#DDD6FE]">
            <ShieldCheck size={15} weight="fill" className="inline mr-1.5 text-[#25D366]" aria-hidden="true" />
            {metaState.statusText}
          </div>
        </div>
      </FadeInUp>

      {/* Right: Interactive WhatsApp Phone Mockup */}
      <FadeInUp delay={0.12} className="lg:col-span-7 flex justify-center">
        <div className="w-full max-w-[390px] rounded-[42px] bg-[#140D21] p-3 shadow-[0_32px_90px_-24px_rgba(30,10,60,0.45)] ring-1 ring-white/15">
          {/* Inner Screen */}
          <div className="relative rounded-[32px] overflow-hidden bg-[#EFEAE2] flex flex-col h-[690px]">
            {/* Phone Notch */}
            <div className="bg-[#075E54] pt-2 pb-1 flex justify-center">
              <div className="w-24 h-4 rounded-full bg-[#043933]/80" aria-hidden="true" />
            </div>

            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-3 shadow-sm shrink-0">
              <div className="w-10 h-10 rounded-full bg-[#6D28D9] ring-2 ring-white/25 flex items-center justify-center shrink-0">
                <img src={logoUrl} alt="" className="w-6 h-6 object-contain" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-[15px] truncate">
                    MyRepublic · SYNCORA
                  </span>
                  <CheckCircle size={15} weight="fill" className="text-[#25D366] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[11px] text-[#D1FAE5]">Akun Bisnis Resmi • online</p>
              </div>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              role="tabpanel"
              id={`panel-${activeTab}`}
              aria-labelledby={`tab-${activeTab}`}
              className="flex-1 wa-wallpaper px-3.5 py-4 overflow-y-auto space-y-3"
            >
              <div className="flex justify-center">
                <span className="px-3 py-1 rounded-lg bg-white/90 text-[11px] font-medium text-[#54656F] shadow-sm">
                  Hari ini
                </span>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'gangguan' ? (
                  <motion.div
                    key="gangguan-flow"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 12 }}
                    transition={{ duration: prefersReduced ? 0 : 0.25 }}
                    className="space-y-3"
                  >
                    {/* User Message 1 */}
                    <div className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3.5 py-2 text-[13.5px] leading-snug text-[#111B21] shadow-sm">
                        Lanjutan: masih lemot
                        <MessageMeta time="13.20" me />
                      </div>
                    </div>

                    {/* User Message 2 */}
                    <div className="flex justify-end">
                      <div className="max-w-[70%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3.5 py-2 text-[13.5px] leading-snug text-[#111B21] shadow-sm">
                        Belum
                        <MessageMeta time="13.21" me />
                      </div>
                    </div>

                    {/* Bot Diagnosis Summary + [Buat tiket] */}
                    <div className="flex justify-start">
                      <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white overflow-hidden shadow-sm">
                        <div className="px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111B21]">
                          Setelah dinyalakan ulang masih lemot, jadi perlu dicek teknisi. Sudah saya
                          catat:
                          <ul className="mt-1.5 mb-1 pl-4 list-disc text-[12.5px] text-[#3B4A54] space-y-0.5">
                            <li>Gangguan area: tidak ada</li>
                            <li>Modem: tersambung</li>
                            <li>Sudah dinyalakan ulang</li>
                          </ul>
                          Mau saya buatkan tiket?
                          <MessageMeta time="13.21" />
                        </div>
                        <button
                          type="button"
                          onClick={handleCreateTicket}
                          className="w-full py-2.5 border-t border-[#E9EDEF] text-[13.5px] font-semibold text-[#008069] hover:bg-[#F5F6F6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Ticket size={16} weight="bold" aria-hidden="true" />
                          {ticketCreated ? 'Tiket dibuat' : 'Buat tiket'}
                        </button>
                      </div>
                    </div>

                    {creatingTicket && <TypingIndicator />}

                    {/* Bot Ticket Confirmation + [Ubah jadwal] */}
                    {ticketCreated && !creatingTicket && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReduced ? 0 : 0.3 }}
                        className="flex justify-start"
                      >
                        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white overflow-hidden shadow-sm">
                          <div className="px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111B21]">
                            Tiket <strong className="font-semibold">DEMO-T02</strong> sudah dibuat.
                            Perkiraan teknisi datang jam{' '}
                            <strong className="font-semibold">{selectedSlot}</strong>. Kalau ganti
                            waktu, kabari paling lambat jam 13.40 ya, Kak.
                            {selectedSlot !== '16.00' && (
                              <span className="mt-2 block px-2.5 py-1 rounded-md bg-[#E7F8ED] text-[11.5px] font-medium text-[#075E54]">
                                Jadwal diperbarui ke {activeSlotObj.label}
                              </span>
                            )}
                            <MessageMeta time="13.22" />
                          </div>
                          <button
                            type="button"
                            onClick={() => setRescheduleOpen(true)}
                            className="w-full py-2.5 border-t border-[#E9EDEF] text-[13.5px] font-semibold text-[#008069] hover:bg-[#F5F6F6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <CalendarBlank size={16} weight="bold" aria-hidden="true" />
                            Ubah jadwal
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="daftar-flow"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
                    transition={{ duration: prefersReduced ? 0 : 0.25 }}
                    className="space-y-3"
                  >
                    {/* User: mau pasang wifi */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3.5 py-2 text-[13.5px] leading-snug text-[#111B21] shadow-sm">
                        mau pasang wifi
                        <MessageMeta time="10.08" me />
                      </div>
                    </div>

                    {/* Bot prompt location */}
                    <div className="flex justify-start">
                      <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white overflow-hidden shadow-sm">
                        <div className="px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111B21]">
                          Bisa, Kak. Kirim alamat atau titik lokasi ya.
                          <MessageMeta time="10.08" />
                        </div>
                        {!locationSent && (
                          <button
                            type="button"
                            onClick={handleSendLocation}
                            className="w-full py-2.5 border-t border-[#E9EDEF] text-[13.5px] font-semibold text-[#008069] hover:bg-[#F5F6F6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <MapPin size={16} weight="fill" aria-hidden="true" />
                            Kirim lokasi contoh
                          </button>
                        )}
                      </div>
                    </div>

                    {/* User location pin card */}
                    {locationSent && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-end"
                      >
                        <div className="w-[78%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] overflow-hidden shadow-sm">
                          <div className="h-24 bg-[#CBE4CE] relative flex items-center justify-center overflow-hidden">
                            {/* Simple geometric map lines */}
                            <div
                              className="absolute inset-0 opacity-40"
                              style={{
                                backgroundImage:
                                  'linear-gradient(25deg, transparent 42%, #ffffff 42%, #ffffff 47%, transparent 47%), linear-gradient(-35deg, transparent 58%, #ffffff 58%, #ffffff 62%, transparent 62%)',
                              }}
                              aria-hidden="true"
                            />
                            <div className="relative flex flex-col items-center">
                              <span className="w-8 h-8 rounded-full bg-[#FF3B2F] text-white flex items-center justify-center shadow-md">
                                <MapPin size={18} weight="fill" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                          <div className="px-3 py-2 text-[12.5px] text-[#111B21]">
                            <strong className="font-semibold">[lokasi dikirim]</strong>
                            <p className="text-[11px] text-[#54656F]">
                              Kemanggisan, Jakarta Barat
                            </p>
                            <MessageMeta time="10.09" me />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {checkingCoverage && <TypingIndicator />}

                    {/* Bot coverage confirmed + [Daftar Sekarang] */}
                    {locationSent && !checkingCoverage && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white overflow-hidden shadow-sm">
                          <div className="px-3.5 py-2.5 text-[13px] leading-relaxed text-[#111B21]">
                            Alamat itu terjangkau, Kak! Lanjut daftar di halaman resmi MyRepublic
                            ya, sekalian pilih paketnya.
                            <MessageMeta time="10.09" />
                          </div>
                          <button
                            type="button"
                            onClick={() => setSignupSheetOpen(true)}
                            className="w-full py-2.5 border-t border-[#E9EDEF] text-[13.5px] font-semibold text-[#008069] hover:bg-[#F5F6F6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
                            Daftar Sekarang
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Simulated Composer */}
            <div className="bg-[#F0F2F5] px-3 py-2.5 flex items-center gap-2 border-t border-black/5 shrink-0">
              <div className="flex-1 rounded-full bg-white px-4 py-2 text-[12.5px] text-[#8696A0]">
                Ketik pesan…
              </div>
              <span
                className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Checks size={17} weight="bold" />
              </span>
            </div>

            {/* Interactive In-Phone WhatsApp Flow Sheet: Reschedule */}
            <AnimatePresence>
              {rescheduleOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                  transition={{ duration: prefersReduced ? 0 : 0.28, ease: EASE_SMOOTH }}
                  className="absolute inset-x-0 bottom-0 z-20 rounded-t-3xl bg-white shadow-[0_-16px_40px_rgba(0,0,0,0.25)] p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#008069]">
                        WhatsApp Flow
                      </p>
                      <h4 className="font-display font-bold text-base text-[#111B21]">
                        Ubah Jadwal Teknisi
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRescheduleOpen(false)}
                      aria-label="Tutup pilihan jadwal"
                      className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#54656F] cursor-pointer"
                    >
                      <X size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {RESCHEDULE_SLOTS.map((slot) => {
                      const chosen = selectedSlot === slot.id
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => {
                            setSelectedSlot(slot.id)
                            setRescheduleOpen(false)
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                            chosen
                              ? 'border-[#25D366] bg-[#E7F8ED]'
                              : 'border-[#E9EDEF] hover:bg-[#F5F6F6]'
                          }`}
                        >
                          <div className="font-semibold text-sm text-[#111B21]">{slot.label}</div>
                          <div className="text-xs text-[#667781]">{slot.note}</div>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive In-Phone Sheet: Daftar Sekarang */}
            <AnimatePresence>
              {signupSheetOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                  transition={{ duration: prefersReduced ? 0 : 0.28, ease: EASE_SMOOTH }}
                  className="absolute inset-x-0 bottom-0 z-20 rounded-t-3xl bg-white shadow-[0_-16px_40px_rgba(0,0,0,0.25)] p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        Halaman Resmi MyRepublic
                      </p>
                      <h4 className="font-display font-bold text-base text-[#111B21]">
                        Pilih Paket Fiber
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSignupSheetOpen(false)}
                      aria-label="Tutup pilihan paket"
                      className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#54656F] cursor-pointer"
                    >
                      <X size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {PACKAGES.map((pkg) => {
                      const active = selectedPkg === pkg.name
                      return (
                        <button
                          key={pkg.name}
                          type="button"
                          onClick={() => setSelectedPkg(pkg.name)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                            active
                              ? 'border-[#6D28D9] bg-[#F5F3FF]'
                              : 'border-[#E9EDEF] hover:bg-[#F5F6F6]'
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-sm text-[#111B21]">{pkg.name}</div>
                            <div className="text-xs text-[#667781] tabular-nums">{pkg.price}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDE9FE] text-[#6D28D9]">
                            {pkg.badge}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSignupSheetOpen(false)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    Lanjutkan Simulasi ({selectedPkg})
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </FadeInUp>
    </div>
  )
}

export default function SolutionDemoSection() {
  const [activeTab, setActiveTab] = useState('gangguan')

  return (
    <section
      id="solution"
      className="relative bg-white text-[#140D21] py-20 sm:py-24 lg:py-28 border-y border-[#E7E3F1]"
    >
      <div className="absolute inset-0 grid-backdrop-light opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <FadeInUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Solusi &amp; 3 Pilar Utama
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] text-[#140D21]">
            Satu Percakapan, Dari Gangguan Hingga Pemulihan
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A425B]">
            Didukung <strong>Meta Business Agent (MBA)</strong> dan{' '}
            <strong>Human-in-the-Loop</strong>.
          </p>
        </FadeInUp>

        {/* 3 Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id]
            return (
              <FadeInUp key={pillar.id} delay={idx * 0.1}>
                <article className="h-full rounded-2xl bg-[#F8F7FB] border border-[#E7E3F1] p-7 flex flex-col justify-between transition-all hover:bg-white hover:border-[#C4B5FD] hover:shadow-[0_18px_42px_-22px_rgba(109,40,217,0.28)]">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-12 h-12 rounded-xl bg-[#1E0A3C] text-white flex items-center justify-center">
                        <Icon size={24} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-extrabold text-[#6D28D9]/70 tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#140D21]">
                      {pillar.title}
                    </h3>
                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                        User Experience
                      </p>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#383049]">
                        {pillar.ux}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E7E3F1]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F6A34]">
                      Meta Capability
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A425B] font-medium">
                      {pillar.meta}
                    </p>
                  </div>
                </article>
              </FadeInUp>
            )
          })}
        </div>

        {/* Interactive WhatsApp Mockup */}
        <PhoneSimulator activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </section>
  )
}
