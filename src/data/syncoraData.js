export const NAV_LINKS = [
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'personas', label: 'Personas' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'impact', label: 'Impact' },
  { id: 'roadmap', label: 'Roadmap' },
]

export const HERO_METRICS = [
  {
    value: '81,3%',
    label: 'Responden pernah mengalami gangguan (APJII 2026)',
  },
  {
    value: '24/7',
    label: 'Dukungan diagnosis awal otomatis',
  },
  {
    value: '53.000',
    label: 'Target pelanggan fase regional',
  },
]

export const PROBLEM_STATS = [
  {
    value: '28,8%',
    description: 'Mengalami gangguan beberapa kali sebulan atau lebih sering.',
  },
  {
    value: '48,5%',
    description: 'Hanya menunggu koneksi pulih sendiri karena bingung harus melapor ke mana.',
  },
  {
    value: '20,6%',
    description: 'Menilai respons perbaikan terlalu lama.',
  },
]

export const FOUR_M_FRAMEWORK = [
  {
    id: 'method',
    tag: 'Method',
    title: 'Proses Manual',
    description:
      'Proses penanganan masih manual, minim komunikasi dan konsultasi proaktif.',
  },
  {
    id: 'machine',
    tag: 'Machine',
    title: 'Kanal Terfragmentasi',
    description:
      'Kanal komunikasi terfragmentasi, belum terhubung dengan pembaruan otomatis.',
  },
  {
    id: 'material',
    tag: 'Material',
    title: 'Informasi Tidak Transparan',
    description:
      'Penyebab gangguan tidak transparan, tidak ada estimasi waktu pemulihan.',
  },
  {
    id: 'man',
    tag: 'Man',
    title: 'Kapasitas Terbatas',
    description:
      'Kapasitas staf terbatas dibandingkan lonjakan antrean tiket saat gangguan massal.',
  },
]

export const WHATSAPP_OPPORTUNITY = [
  {
    stat: '9 dari 10',
    detail: 'Orang Indonesia aktif menggunakan WhatsApp setiap bulan',
    source: 'We Are Social, 2025',
  },
  {
    stat: '89%',
    detail: 'Konsumen mengirim pesan ke bisnis setiap minggu',
    source: 'Kantar/Meta, 2026',
  },
  {
    stat: '+50–55%',
    detail: 'Potensi kenaikan CSAT/NPS dengan rich messaging',
    source: 'BCG & Meta, 2026',
  },
]

export const MARKET_FUNNEL = [
  { stage: 'TAM', value: '19.240.000', raw: 19240000, pct: 100, note: 'Total pasar potensial' },
  { stage: 'SAM', value: '1.850.787', raw: 1850787, pct: 64, note: 'Segmen dapat dijangkau' },
  { stage: 'Pain Point Segment', value: '533.000', raw: 533000, pct: 40, note: 'Terdampak ketidakpastian' },
  { stage: 'SOM', value: '53.000', raw: 53000, pct: 22, note: 'Target fase regional' },
]

export const SOLUTION_PILLARS = [
  {
    id: 'support',
    number: '01',
    title: 'Intelligent Support',
    ux: 'Diagnosis awal 24/7 sesuai akun, paket, dan riwayat pelanggan.',
    meta: 'Knowledge, Instructions, Connectors, Pesan Interaktif, WhatsApp Flows.',
  },
  {
    id: 'proactive',
    number: '02',
    title: 'Proactive Incident Communication',
    ux: 'Kabar gangguan area, jadwal teknisi, dan keterlambatan dikirim tanpa pelanggan harus bertanya.',
    meta: 'Agent Event API & Template Message di Cloud API.',
  },
  {
    id: 'handover',
    number: '03',
    title: 'Seamless Human Handover',
    ux: 'Petugas langsung melanjutkan kasus dengan konteks penuh—pelanggan tidak perlu mengulang cerita.',
    meta: 'Handoff otomatis, standby webhook, Thread Control.',
  },
]

export const PERSONAS = [
  {
    id: 'vier',
    initials: 'VR',
    name: 'Vier',
    meta: '21, Mahasiswa',
    quote: '“Katanya di jalan, tapi 3 jam baru sampai.”',
    painPoints: 'Tiket tidak di-follow up, status tidak jelas, teknisi telat.',
    solution:
      'Estimasi akurat, notifikasi keterlambatan proaktif, opsi reschedule via WhatsApp Flow.',
  },
  {
    id: 'thimothius',
    initials: 'TM',
    name: 'Thimothius',
    meta: '25, Majelis Gereja Kom. Multimedia',
    quote: '“Saya harus lapor lewat platform yang mana?”',
    painPoints: 'Banyak kanal lapor, nomor tiket berbeda, bingung hubungi siapa.',
    solution: 'Satu kanal resmi, satu nomor tiket, seluruh riwayat tersimpan rapi.',
  },
]

export const JOURNEY_STAGES = [
  {
    id: 'gangguan',
    label: 'Gangguan',
    priority: true,
    before: 'Pelanggan hanya melihat lampu modem merah tanpa tahu penyebabnya.',
    after: 'NOC mendeteksi insiden area & SYNCORA menyiapkan pesan proaktif via Event API.',
  },
  {
    id: 'lapor',
    label: 'Lapor',
    priority: false,
    before: 'Bingung memilih kanal antara aplikasi, web, telepon, atau media sosial.',
    after: 'Satu pintu resmi di WhatsApp dengan diagnosis awal 24/7 sesuai data akun.',
  },
  {
    id: 'jadwal',
    label: 'Jadwal',
    priority: false,
    before: 'Jadwal kunjungan teknisi ditetapkan satu arah dan sulit diubah.',
    after: 'Tiket dibuat otomatis lengkap dengan estimasi waktu & tombol Ubah Jadwal.',
  },
  {
    id: 'menunggu',
    label: 'Menunggu',
    priority: true,
    before: 'Ketidakpastian tinggi—teknisi terlambat tanpa pembaruan status.',
    after: 'Pembaruan ETA real-time dan notifikasi keterlambatan proaktif sebelum ditanya.',
  },
  {
    id: 'eskalasi',
    label: 'Eskalasi',
    priority: true,
    before: 'Pelanggan mengulang kronologi dari awal setiap pindah ke agen manusia.',
    after: 'Handover mulus membawa ringkasan diagnosis penuh melalui Thread Control.',
  },
  {
    id: 'pulih',
    label: 'Pulih',
    priority: false,
    before: 'Kasus ditutup tanpa konfirmasi atau evaluasi kepuasan pelanggan.',
    after: 'Konfirmasi pemulihan koneksi & survei CSAT singkat langsung di percakapan.',
  },
]

export const ARCHITECTURE_NODES = [
  {
    id: 'customer',
    label: 'Customer',
    sublabel: 'WhatsApp User',
    role: 'Pelanggan mengakses satu thread WhatsApp resmi tanpa mengunduh aplikasi tambahan.',
    protocol: 'WhatsApp Mobile / Web',
  },
  {
    id: 'wa-api',
    label: 'WhatsApp Business Platform API',
    sublabel: 'Cloud API & Flows',
    role: 'Gerbang resmi pesan interaktif, Template Message proaktif, dan WhatsApp Flows.',
    protocol: 'Webhook & Template Cloud API',
  },
  {
    id: 'mba',
    label: 'Meta Business Agent (MBA)',
    sublabel: '+ Guardrails',
    role: 'Memahami konteks percakapan, menjalankan diagnosis awal, dan menjaga kepatuhan SOP.',
    protocol: 'Knowledge · Instructions · Thread Control',
  },
  {
    id: 'orchestrator',
    label: 'Service Orchestrator',
    sublabel: 'Connectors Hub',
    role: 'Menjembatani MBA dengan sistem operasional internal serta memicu event proaktif.',
    protocol: 'REST / Agent Event API',
  },
  {
    id: 'backend',
    label: 'Enterprise Backend Systems',
    sublabel: '4 Core Integrations',
    items: ['CRM', 'Ticketing & Service Status', 'Field Service / Technician', 'NOC Monitoring'],
    role: 'Menyinkronkan profil akun, tiket DEMO-Txx, jadwal teknisi, serta alarm gangguan area NOC.',
    protocol: 'Bi-directional Sync',
  },
]

export const READINESS_GROUPS = [
  {
    id: 'ready',
    status: 'Relatif Siap',
    tone: 'emerald',
    items: ['Integrasi WhatsApp', 'AI NLU', 'Klasifikasi Keluhan', 'Eskalasi ke Staf'],
  },
  {
    id: 'integrate',
    status: 'Memerlukan Integrasi',
    tone: 'amber',
    items: ['Coverage Check', 'CRM & Profil', 'Billing', 'Order & Instalasi'],
  },
  {
    id: 'validate',
    status: 'Wajib Divalidasi',
    tone: 'rose',
    items: ['Keamanan', 'Privasi & Regulasi Data'],
  },
]

export const IMPACT_KPIS = [
  {
    id: 'productivity',
    prefix: '+',
    target: 15,
    decimals: 0,
    suffix: '%',
    display: '+15%',
    title: 'Produktivitas Agen',
    description: 'Agen lebih fokus menangani kasus kompleks',
  },
  {
    id: 'visits',
    prefix: '-',
    target: 85,
    decimals: 0,
    suffix: '%',
    display: '-85%',
    title: 'Kunjungan Teknisi',
    description: 'Penurunan kunjungan tidak perlu via remote diagnostics',
  },
  {
    id: 'resolution',
    prefix: '+',
    target: 38.7,
    decimals: 1,
    suffix: '%',
    display: '+38,7%',
    title: 'Kecepatan Resolusi',
    description: 'Performa penyelesaian masalah melalui AI Copilot',
  },
  {
    id: 'punctuality',
    isComparison: true,
    primary: 92,
    secondary: 73,
    display: '92% vs 73%',
    title: 'Persepsi Ketepatan Waktu',
    description: 'Pelanggan dengan notifikasi proaktif vs tanpa notifikasi',
  },
]

export const EVALUATION_WEIGHTS = [
  { label: 'Penyelesaian Kasus', weight: '35%', width: 35, color: '#6D28D9' },
  { label: 'Akurasi', weight: '25%', width: 25, color: '#8B5CF6' },
  { label: 'Biaya per Kasus', weight: '20%–29%', width: 20, color: '#A78BFA' },
  { label: 'Kepuasan / CSAT', weight: '20%', width: 20, color: '#25D366' },
]

export const DECISION_MATRIX = [
  { range: '75–100', label: 'Perluas', tone: 'emerald', desc: 'Lanjut ekspansi wilayah & fitur' },
  { range: '50–74', label: 'Evaluasi', tone: 'amber', desc: 'Optimasi alur & pengetahuan KB' },
  { range: '<50', label: 'Cari Alternatif', tone: 'rose', desc: 'Tinjau ulang pendekatan teknis' },
]

export const ROADMAP_PHASES = [
  {
    phase: 'Fase 0',
    title: 'Internal Pilot',
    timeline: 'Minggu 1–6',
    summary: 'Development, QA, UAT, integrasi CRM/ticketing, penyiapan KB.',
    criteria: [
      '0 critical bug',
      'Akurasi KB 100%',
      'First response <1 menit',
      'Handover ringkasan >=95%',
    ],
  },
  {
    phase: 'Fase 1',
    title: 'Phased Regional Deployment',
    timeline: 'Minggu 7–20',
    summary: 'Peluncuran bertahap di 1–2 wilayah terpilih hingga 53.000 pelanggan.',
    criteria: [
      'Repeat contact rate turun >=20%',
      'Verified resolution rate >=80%',
    ],
  },
  {
    phase: 'Fase 2',
    title: 'Full-Scale Rollout',
    timeline: 'Bulan 6–12',
    summary: 'Rollout nasional, deteksi insiden otomatis, dan engagement loop lengkap.',
    criteria: [
      'Skala nasional lintas wilayah',
      'Deteksi insiden area real-time',
    ],
  },
]
