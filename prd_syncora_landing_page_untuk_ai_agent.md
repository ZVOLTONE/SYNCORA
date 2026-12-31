# Product Requirements Document (PRD): SYNCORA Landing Page

## 1. Meta Information & Agent Instructions
- **Project Name:** SYNCORA (*Synchronized Customer Operations & Response Assistant*)
- **Context:** Business Proposal & Martech Hackathon 2026 showcase by **TheOutliers** (BINUS University) for **MyRepublic**.
- **Goal for AI Agent:** Build a high-converting, interactive, single-page scrolling product introduction landing page that highlights SYNCORA's value proposition, features, technical feasibility, and business impact.
- **Recommended Stack:** Framer / React + Tailwind CSS + Framer Motion (if coding) or direct section-by-section layout in Framer Canvas.
- **Design Tone:** Modern SaaS, Enterprise Telecom, Trustworthy, Proactive, Dark/Light contrast with vibrant purple accents (`#6D28D9`, `#1E0A3C`) and WhatsApp Green (`#25D366`) exclusively for chat mockups.
- **Typography:** `Plus Jakarta Sans` (Headings, tight tracking `-0.02em`) and `Inter` (Body, line-height `1.6`).

---

## 2. Core Narrative & Value Proposition
- **Tagline:** "Gangguan Bisa Dimaklumi. Ketidakpastian Tidak."
- **Shift:** From Reactive Support → Proactive Assurance.
- **Core Hook:** Satu percakapan di WhatsApp, dari lampu modem merah hingga internet pulih. **Tanpa download aplikasi baru.**
- **Technology:** Powered by **Meta Business Agent (MBA)**, **WhatsApp Business Platform API**, **WhatsApp Flows**, and **Human-in-the-Loop** handover.

---

## 3. Page Architecture & Exact Copywriting Specifications

### Section 0: Sticky Navigation Bar
- **Left:** Logo text `SYNCORA` + subtle badge `x MyRepublic`.
- **Center Links:** `Problem`, `Solution`, `Personas`, `Architecture`, `Impact`, `Roadmap`.
- **Right CTA:** Primary button `Lihat Demo` (scrolls smoothly to Section 3 Interactive Mockup).

---

### Section 1: Hero Section
- **Layout:** Centered or 2-column split (Left: Copy & CTAs, Right: Floating WhatsApp Chat Preview Card).
- **Eyebrow Badge:** `MARTECH HACKATHON 2026 • BY THEOUTLIERS`
- **H1 Headline:** `Gangguan Bisa Dimaklumi. Ketidakpastian Tidak.`
- **Subheadline:** `SYNCORA menghadirkan satu percakapan terpadu di WhatsApp—mulai dari diagnosis awal 24/7, update status proaktif, hingga eskalasi mulus ke agen manusia. Tanpa download aplikasi baru.`
- **CTAs:**
  - Primary: `Jelajahi Solusi` (scroll to `#solution`)
  - Secondary: `Coba Simulasi Chat` (scroll to `#demo`)
- **Key Metric Strip (3 Columns below CTAs):**
  1. `81,3%` — Responden pernah mengalami gangguan (APJII 2026)
  2. `24/7` — Dukungan diagnosis awal otomatis
  3. `53.000` — Target pelanggan fase regional

---

### Section 2: Problem Statement & Market Opportunity (`#problem`)
- **Section Heading:** `Masalahnya Bukan Hanya Koneksi Putus, Tapi Kurangnya Kepastian.`
- **Data Callout Cards (3 Columns):**
  - `28,8%` — Mengalami gangguan beberapa kali sebulan atau lebih sering.
  - `48,5%` — Hanya menunggu koneksi pulih sendiri karena bingung harus melapor ke mana.
  - `20,6%` — Menilai respons perbaikan terlalu lama.
- **Root Cause Analysis (2x2 Grid - 4M Framework):**
  - **Method:** Proses penanganan masih manual, minim komunikasi dan konsultasi proaktif.
  - **Machine:** Kanal komunikasi terfragmentasi, belum terhubung dengan pembaruan otomatis.
  - **Material:** Penyebab gangguan tidak transparan, tidak ada estimasi waktu pemulihan.
  - **Man:** Kapasitas staf terbatas dibandingkan lonjakan antrean tiket saat gangguan massal.
- **Market Opportunity Banner (Why WhatsApp?):**
  - `9 dari 10` orang Indonesia aktif menggunakan WhatsApp setiap bulan (*We Are Social, 2025*).
  - `89%` konsumen mengirim pesan ke bisnis setiap minggu (*Kantar/Meta, 2026*).
  - `+50–55%` potensi kenaikan CSAT/NPS dengan rich messaging (*BCG & Meta, 2026*).
  - **Market Funnel Numbers:** TAM `19.240.000` → SAM `1.850.787` → Pain Point Segment `533.000` → SOM `53.000`.

---

### Section 3: Solution — 3 Core Pillars & Interactive Demo (`#solution`, `#demo`)
- **Section Heading:** `Satu Percakapan, Dari Gangguan Hingga Pemulihan`
- **Subheading:** `Didukung Meta Business Agent (MBA) dan Human-in-the-Loop.`
- **3 Feature Cards:**
  1. **Intelligent Support**
     - *User Experience:* Diagnosis awal 24/7 sesuai akun, paket, dan riwayat pelanggan.
     - *Meta Capability:* Knowledge, Instructions, Connectors, Pesan Interaktif, WhatsApp Flows.
  2. **Proactive Incident Communication**
     - *User Experience:* Kabar gangguan area, jadwal teknisi, dan keterlambatan dikirim tanpa pelanggan harus bertanya.
     - *Meta Capability:* Agent Event API & Template Message di Cloud API.
  3. **Seamless Human Handover**
     - *User Experience:* Petugas langsung melanjutkan kasus dengan konteks penuh—pelanggan tidak perlu mengulang cerita.
     - *Meta Capability:* Handoff otomatis, standby webhook, Thread Control.

- **Interactive WhatsApp Mockup Component (`#demo`):**
  - *Agent Instruction:* Build an interactive tabbed phone mockup with two selectable tabs:
    - **Tab 1: `Penanganan Gangguan`**
      - User: `Lanjutan: masih lemot` → `Belum`
      - Bot: `Setelah dinyalakan ulang masih lemot, jadi perlu dicek teknisi. Sudah saya catat: Gangguan area: tidak ada, Modem: tersambung, Sudah dinyalakan ulang. Mau saya buatkan tiket?`
      - Action Button in Chat: `[Buat tiket]`
      - Bot: `Tiket DEMO-T02 sudah dibuat. Perkiraan teknisi datang jam 16.00. Kalau ganti waktu, kabari paling lambat jam 13.40 ya, Kak.` + `[Ubah jadwal]`
    - **Tab 2: `Pendaftaran Baru`**
      - User: `mau pasang wifi`
      - Bot: `Bisa, Kak. Kirim alamat atau titik lokasi ya.`
      - User: `[lokasi dikirim]`
      - Bot: `Alamat itu terjangkau, Kak! Lanjut daftar di halaman resmi MyRepublic ya, sekalian pilih paketnya.` + `[Daftar Sekarang]`

---

### Section 4: Target Personas & Journey Blueprint (`#personas`)
- **Section Heading:** `Dirancang Untuk Pengalaman Pelanggan Nyata`
- **2 Persona Cards:**
  1. **Vier (21, Mahasiswa)**
     - *Quote:* `"Katanya di jalan, tapi 3 jam baru sampai."`
     - *Pain Points:* Tiket tidak di-follow up, status tidak jelas, teknisi telat.
     - *SYNCORA Solution:* Estimasi akurat, notifikasi keterlambatan proaktif, opsi reschedule via WhatsApp Flow.
  2. **Thimothius (25, Majelis Gereja Kom. Multimedia)**
     - *Quote:* `"Saya harus lapor lewat platform yang mana?"`
     - *Pain Points:* Banyak kanal lapor, nomor tiket berbeda, bingung hubungi siapa.
     - *SYNCORA Solution:* Satu kanal resmi, satu nomor tiket, seluruh riwayat tersimpan rapi.
- **6-Stage Customer Journey Highlight:** `Gangguan` → `Lapor` → `Jadwal` → `Menunggu` → `Eskalasi` → `Pulih` (Highlight **Gangguan**, **Menunggu**, dan **Eskalasi** sebagai *High-Priority Intervention Stages*).

---

### Section 5: Technical Feasibility & Ecosystem Architecture (`#architecture`)
- **Section Heading:** `Arsitektur Terintegrasi & Siap Eksekusi`
- **Visual Flow Diagram (Horizontal Node Graph):**
  `Customer` ↔ `WhatsApp Business Platform API` ↔ `Meta Business Agent (MBA) + Guardrails` ↔ `Service Orchestrator` ↔ `[CRM | Ticketing & Service Status | Field Service / Technician | NOC Monitoring]` + `Human Agent Support`.
- **Readiness Pills:**
  - *Relatif Siap:* Integrasi WhatsApp, AI NLU, Klasifikasi Keluhan, Eskalasi ke Staf.
  - *Memerlukan Integrasi:* Coverage Check, CRM & Profil, Billing, Order & Instalasi.
  - *Wajib Divalidasi:* Keamanan, Privasi & Regulasi Data.

---

### Section 6: Business Impact & KPIs (`#impact`)
- **Section Heading:** `Dampak Nyata Bagi Bisnis & Operasional`
- **4 Animated Counter Cards:**
  - `+15%` — **Produktivitas Agen** (Agen lebih fokus menangani kasus kompleks)
  - `-85%` — **Kunjungan Teknisi** (Penurunan kunjungan tidak perlu via remote diagnostics)
  - `+38,7%` — **Kecepatan Resolusi** (Performa penyelesaian masalah melalui AI Copilot)
  - `92% vs 73%` — **Persepsi Ketepatan Waktu** (Pelanggan dengan notifikasi proaktif vs tanpa notifikasi)
- **Weighted Evaluation Framework Summary:**
  - Penyelesaian Kasus (`35%`) • Akurasi (`25%`) • Biaya per Kasus (`20%`–`29%`) • Kepuasan / CSAT (`20%`).
  - Decision Matrix: `75–100` (Perluas), `50–74` (Evaluasi), `<50` (Cari Alternatif).

---

### Section 7: Phased GTM Roadmap (`#roadmap`)
- **3-Column Timeline:**
  - **Fase 0 — Internal Pilot (Minggu 1–6):** Development, QA, UAT, integrasi CRM/ticketing, penyiapan KB. *Exit criteria:* 0 critical bug, akurasi KB 100%, first response `<1 menit`, handover ringkasan `>=95%`.
  - **Fase 1 — Phased Regional Deployment (Minggu 7–20):** Peluncuran bertahap di 1–2 wilayah terpilih hingga `53.000` pelanggan. *Exit criteria:* Repeat contact rate turun `>=20%`, verified resolution rate `>=80%`.
  - **Fase 2 — Full-Scale Rollout (Bulan 6–12):** Rollout nasional, deteksi insiden otomatis, dan engagement loop lengkap.

---

### Section 8: Footer & CTA
- **Headline:** `Siap Mengubah Pengalaman Pelanggan MyRepublic?`
- **Primary CTA:** `Lihat Prototipe & BPMN`
- **Credits:** `Prepared by TheOutliers — BINUS University for MARTECH HACKATHON 2026`.
- **Supporting Note:** *Data referensi berdasarkan APJII 2026, We Are Social 2025, BCG & Meta 2026, Freshworks 2024, dan Calix/IHR Télécom.*

---

## 4. Non-Functional & Animation Requirements for AI Agent
1. **Responsiveness:** Must adapt cleanly across Desktop (`1200px+`), Tablet (`810px`), and Mobile (`390px`).
2. **Micro-interactions:**
   - Scroll-triggered `fade-in-up` animations (`duration: 0.5s`, staggered `0.1s` for card grids).
   - Smooth tab transition (`AnimatePresence` / Framer Smart Animate) on the WhatsApp Chat Simulator.
   - Number count-up animation for all KPI stats when entering viewport.
3. **Accessibility:** High contrast text ratio (`>= 4.5:1`), semantic HTML tags (`<header>`, `<main>`, `<section>`, `<footer>`), and clear button hover/focus states.