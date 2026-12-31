import { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  ArrowCounterClockwise,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react'
import logoUrl from '../assets/syncora-logo.png'

const DURATION = 15
const POSTER_TIME = 1.35
const SCENE_MARKERS = [
  { t: 0, label: 'Gangguan' },
  { t: 5, label: 'Deteksi' },
  { t: 9, label: 'WhatsApp' },
  { t: 12, label: 'SYNCORA' },
]

/* Preserved 1920x1080 canvas renderer from SyncoraTeaser.jsx */
function createRenderer(c, logo) {
  const x = c.getContext('2d')
  const W = 1920
  const H = 1080
  const RED = '#9F1F17'
  const HOT = '#FF3B2F'
  const INK = '#140404'
  const WHITE = '#FDFDFD'

  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
  const p = (t, a, d) => cl((t - a) / d)
  const eo = (v) => 1 - Math.pow(1 - v, 4)
  const ei = (v) => v * v * v
  const io = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2)
  const back = (v) => 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2)
  const mix = (a, b, v) => a + (b - a) * v

  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const nodes = []
  for (let j = 0; j < 13; j++) {
    for (let i = 0; i < 23; i++) {
      nodes.push({
        x: -60 + i * 94 + (rnd() - 0.5) * 52,
        y: -40 + j * 96 + (rnd() - 0.5) * 52,
        r: rnd(),
      })
    }
  }

  const F = (s, w = 800) => {
    x.font = `${w} ${s}px "Plus Jakarta Sans", sans-serif`
    x.letterSpacing = `${-s * 0.025}px`
  }

  function text(s, X, Y, size, col = WHITE, al = 'center', w = 800) {
    F(size, w)
    x.textAlign = al
    x.textBaseline = 'middle'
    x.fillStyle = col
    x.fillText(s, X, Y)
  }

  function rise(s, X, Y, size, t, start, col = WHITE, al = 'center', out = 99) {
    F(size)
    const ws = s.split(' ')
    const sp = size * 0.26
    const wd = ws.map((w) => x.measureText(w).width)
    const tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1)
    let cx = al === 'center' ? X - tot / 2 : X
    ws.forEach((w, i) => {
      const a = eo(p(t, start + i * 0.07, 0.5))
      const z = ei(p(t, out + i * 0.03, 0.25))
      x.save()
      x.beginPath()
      x.rect(cx - 20, Y - size * 0.68, wd[i] + 40, size * 1.38)
      x.clip()
      text(w, cx, Y + size * 1.4 * (1 - a) - size * 1.4 * z, size, col, 'left')
      x.restore()
      cx += wd[i] + sp
    })
  }

  function rr(X, Y, w, h, r, col) {
    x.beginPath()
    x.roundRect(X, Y, w, h, r)
    x.fillStyle = col
    x.fill()
  }

  function circle(X, Y, r, col, stroke) {
    x.beginPath()
    x.arc(X, Y, Math.max(0, r), 0, 7)
    if (stroke) {
      x.strokeStyle = col
      x.lineWidth = stroke
      x.stroke()
    } else {
      x.fillStyle = col
      x.fill()
    }
  }

  function glow(X, Y, r, col, a = 1) {
    const g = x.createRadialGradient(X, Y, 0, X, Y, r)
    g.addColorStop(0, col)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    x.globalAlpha = a
    x.fillStyle = g
    x.fillRect(X - r, Y - r, 2 * r, 2 * r)
    x.globalAlpha = 1
  }

  const bg = (col) => {
    x.fillStyle = col
    x.fillRect(-200, -200, W + 400, H + 400)
  }

  function s1(t) {
    bg(INK)
    const blink = (t * 4) % 1 < 0.55 ? 1 : 0.2
    const z = 1 + (0.08 * t) / 3
    x.save()
    x.translate(960, 540)
    x.scale(z, z)
    x.translate(-960, -540)
    const up = io(p(t, 0.9, 0.6))
    const y = mix(520, 190, up)
    const a = eo(p(t, 0, 0.4))
    x.globalAlpha = a
    rr(610, y - 70, 700, 140, 70, '#261010')
    for (let i = 0; i < 5; i++) {
      const X = 720 + i * 120
      if (i === 2) {
        glow(X, y, 230, HOT, 0.75 * blink)
        circle(X, y, 22, `rgba(255,59,47,${0.3 + 0.7 * blink})`)
      } else {
        circle(X, y, 13, '#5a3a38')
      }
    }
    x.globalAlpha = 1
    rise('Lampu modem merah.', 960, 450, 132, t, 0.5, WHITE, 'center', 1.7)
    rise('Internet mati.', 960, 610, 132, t, 0.9, '#b98b87', 'center', 1.75)
    const q = [
      ['Lapor ke mana?', 330, 430, -0.07],
      ['Halo? Ada orang?', 1540, 400, 0.06],
      ['Nomor tiket yang mana?', 520, 770, 0.04],
      ['Teknisinya jam berapa?', 1390, 750, -0.05],
      ['Sampai kapan?', 960, 930, 0.02],
      ['Masih mati, Kak', 960, 360, -0.02],
    ]
    q.forEach(([s, X, Y, r], i) => {
      const qa = p(t, 1.85 + i * 0.13, 0.3)
      if (!qa) return
      const suck = ei(p(t, 2.72, 0.28))
      x.save()
      x.translate(mix(X, 960, suck), mix(Y, 540, suck))
      x.rotate(r + suck * (i % 2 ? 2 : -2))
      const k = back(qa) * (1 - suck)
      x.scale(k, k)
      F(58, 700)
      const w = x.measureText(s).width + 90
      rr(-w / 2, -60, w, 120, 42, WHITE)
      text(s, 0, 4, 58, INK, 'center', 700)
      x.restore()
    })
    x.restore()
  }

  function s2(t) {
    bg(RED)
    const d = t - 3
    x.save()
    x.translate(960, 540)
    for (let i = 0; i < 7; i++) {
      const k = (d * 0.55 + i / 7) % 1
      circle(0, 0, k * 1250, `rgba(255,255,255,${0.16 * (1 - k)})`, 3 + 40 * k)
    }
    x.restore()
    const z = 1 + 0.05 * d + ei(p(t, 4.65, 0.35)) * 5
    x.save()
    x.translate(960, 540)
    x.scale(z, z)
    x.translate(-960, -540)
    x.globalAlpha = 1 - p(t, 4.82, 0.18)
    rise('Bagaimana kalau', 960, 405, 120, t, 3.05, '#f4c9c5')
    rise('kami tahu duluan?', 960, 610, 188, t, 3.5)
    x.restore()
    x.globalAlpha = 1
  }

  const HX = 1290
  const HY = 520
  function s3(t) {
    bg(INK)
    const d = t - 5
    const z = mix(1.45, 1.05, eo(p(t, 5, 1.6))) + ei(p(t, 8.55, 0.45)) * 2.5
    x.save()
    x.translate(HX, HY)
    x.scale(z, z)
    x.translate(-HX, -HY)
    const hit = p(t, 6, 0.01)
    const lock = eo(p(t, 6.5, 0.6))
    nodes.forEach((n, i) => {
      const bad = hit && Math.hypot(n.x - HX, n.y - HY) < mix(20, 230, eo(p(t, 6, 1)))
      ;[1, 23].forEach((k) => {
        const m = nodes[i + k]
        if (!m || (k === 1 && i % 23 === 22)) return
        const both = bad && Math.hypot(m.x - HX, m.y - HY) < 230
        x.strokeStyle = both ? 'rgba(255,59,47,.85)' : 'rgba(255,255,255,.11)'
        x.lineWidth = both ? 3 : 1.5
        x.beginPath()
        x.moveTo(n.x, n.y)
        x.lineTo(m.x, m.y)
        x.stroke()
        if (!both && n.r > 0.72) {
          const u = (t * 1.3 + n.r * 9) % 1
          circle(mix(n.x, m.x, u), mix(n.y, m.y, u), 3, 'rgba(255,255,255,.75)')
        }
      })
      if (bad) {
        glow(n.x, n.y, 42, HOT, 0.65)
        circle(n.x, n.y, 8 + 2 * Math.sin(t * 14 + i), HOT)
      } else {
        circle(n.x, n.y, 4 + n.r * 2, 'rgba(255,255,255,.55)')
      }
    })
    const an = d * 4.2
    const g = x.createConicGradient(an - 1.2, HX, HY)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(0.19, 'rgba(255,255,255,.17)')
    g.addColorStop(0.1911, 'rgba(255,255,255,0)')
    circle(HX, HY, 760, g)
    if (hit) {
      for (let i = 0; i < 3; i++) {
        const k = t - 6 - i * 0.28
        if (k > 0 && k < 1.1) {
          circle(HX, HY, k * 600, `rgba(255,59,47,${1 - k / 1.1})`, 6)
        }
      }
    }
    if (lock) {
      const s = mix(520, 265, lock)
      x.strokeStyle = WHITE
      x.lineWidth = 7
      ;[
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].forEach(([a, b]) => {
        x.beginPath()
        x.moveTo(HX + a * s, HY + b * (s - 70))
        x.lineTo(HX + a * s, HY + b * s)
        x.lineTo(HX + a * (s - 70), HY + b * s)
        x.stroke()
      })
    }
    x.restore()
    const g2 = x.createLinearGradient(0, 0, 1150, 0)
    g2.addColorStop(0, 'rgba(20,4,4,.97)')
    g2.addColorStop(0.65, 'rgba(20,4,4,.85)')
    g2.addColorStop(1, 'rgba(20,4,4,0)')
    x.fillStyle = g2
    x.fillRect(0, 0, 1150, H)
    rise('Jaringan', 130, 330, 128, t, 5.2, WHITE, 'left', 8.5)
    rise('yang waspada.', 130, 475, 128, t, 5.35, WHITE, 'left', 8.5)
    const a = back(p(t, 6.6, 0.45))
    if (a) {
      x.save()
      x.translate(130, 690)
      x.scale(a, a)
      x.globalAlpha = 1 - p(t, 8.55, 0.2)
      rr(0, -60, 800, 120, 60, HOT)
      circle(62, 0, 15 + 4 * Math.sin(t * 12), WHITE)
      text('Gangguan area terdeteksi', 106, 3, 52, WHITE, 'left')
      x.restore()
    }
    rise('Sebelum antrean tiket menumpuk.', 130, 830, 46, t, 7.2, '#d7b5b2', 'left', 8.5)
  }

  function bubble(t, at, lines, Y, { me = false, time = '' } = {}) {
    const a = p(t, at, 0.4)
    if (!a) return
    F(33, 600)
    const w = Math.max(...lines.map((l) => x.measureText(l).width)) + 62
    const h = lines.length * 46 + 68
    const X = me ? 242 - w : -450
    x.save()
    x.translate(me ? 242 : -450, Y)
    const k = back(a)
    x.scale(k, k)
    x.translate(me ? -242 : 450, -Y)
    rr(X, Y, w, h, 30, me ? '#d9fdd3' : '#fff')
    lines.forEach((l, i) => text(l, X + 30, Y + 40 + i * 46, 33, '#111b21', 'left', 600))
    text(time, X + w - 24, Y + h - 22, 21, '#667781', 'right', 600)
    x.restore()
  }

  function s4(t) {
    bg('#F6ECEA')
    const d = t - 9
    x.save()
    x.translate(1500, 540)
    x.rotate(-0.5 + d * 0.03)
    x.globalAlpha = 0.07
    x.drawImage(logo, -700, -580, 1400, 1159)
    x.restore()
    x.globalAlpha = 1
    const e = eo(p(t, 9, 0.8))
    const out = ei(p(t, 11.65, 0.35))
    x.save()
    x.translate(1400 - out * 2400, mix(1500, 560, e))
    x.rotate(mix(0.22, -0.035, e) + d * 0.008)
    x.shadowColor = 'rgba(70,5,0,.35)'
    x.shadowBlur = 90
    x.shadowOffsetY = 50
    rr(-500, -500, 1000, 1020, 80, '#1b1212')
    x.shadowColor = 'transparent'
    x.save()
    x.beginPath()
    x.roundRect(-478, -478, 956, 976, 60)
    x.clip()
    x.fillStyle = '#efe7de'
    x.fillRect(-500, -500, 1000, 1100)
    x.fillStyle = '#075e54'
    x.fillRect(-500, -500, 1000, 170)
    circle(-390, -405, 45, RED)
    x.drawImage(logo, -417, -427, 54, 45)
    text('MyRepublic · SYNCORA', -320, -422, 38, WHITE, 'left')
    text('online', -320, -378, 26, '#cfe9e4', 'left', 600)
    const typing = t > 9.45 && t < 9.95
    if (typing) {
      rr(-450, -280, 150, 80, 30, '#fff')
      for (let i = 0; i < 3; i++) {
        circle(-412 + i * 36, -240 - Math.max(0, Math.sin(t * 16 - i)) * 12, 9, '#8696a0')
      }
    }
    x.save()
    x.translate(-450, -300)
    x.scale(1.3, 1.3)
    x.translate(450, 300)
    x.beginPath()
    bubble(
      t,
      9.95,
      ['Halo Kak, ada gangguan di', 'area kamu. Tim kami sudah', 'menangani. Kakak tidak', 'perlu lapor lagi.'],
      -290,
      { time: '19.02' },
    )
    bubble(t, 10.8, ['Serius, belum juga lapor'], -20, { me: true, time: '19.02' })
    bubble(t, 11.3, ['Kami kabari sampai pulih ya.'], 140, { time: '19.03' })
    x.restore()
    x.restore()
    x.restore()
    x.save()
    x.translate(-out * 1600, 0)
    rise('Kabar datang', 130, 390, 96, t, 9.2, INK, 'left')
    rise('sebelum kamu', 130, 520, 96, t, 9.35, INK, 'left')
    rise('bertanya.', 130, 650, 96, t, 9.5, RED, 'left')
    x.globalAlpha = eo(p(t, 10, 0.5))
    text('Ilustrasi percakapan', 134, 980, 28, '#8a6562', 'left', 600)
    x.restore()
    x.globalAlpha = 1
  }

  function half(side, off, cx, cy, w) {
    const s = w / 848
    x.save()
    x.translate(cx + off * 0.79, cy - off * 0.61)
    x.scale(s, s)
    x.translate(-424, -351)
    const mx = 430
    const my = 352
    const dx = 790
    const dy = -610
    const n = side * 1200
    x.beginPath()
    x.moveTo(mx - dx, my - dy)
    x.lineTo(mx + dx, my + dy)
    x.lineTo(mx + dx + 0.61 * n, my + dy + 0.79 * n)
    x.lineTo(mx - dx + 0.61 * n, my - dy + 0.79 * n)
    x.clip()
    x.drawImage(logo, 0, 0)
    x.restore()
  }

  function s5(t) {
    bg(RED)
    glow(960, 420, 1100, '#c9342a', 0.8)
    const j = eo(p(t, 12, 0.6))
    const off = (1 - j) * 1500
    const up = io(p(t, 12.8, 0.55))
    const cy = mix(540, 285, up)
    const w = mix(620, 330, up)
    if (j < 0.995) {
      half(-1, off, 960, cy, w)
      half(1, -off, 960, cy, w)
    } else {
      x.drawImage(logo, 960 - w / 2, cy - (w * 702) / 1696, w, (w * 702) / 848)
    }
    const k = p(t, 12.52, 0.8)
    if (k > 0 && k < 1) {
      circle(960, cy, k * 1300, `rgba(255,255,255,${0.6 * (1 - k)})`, 30 * (1 - k))
    }
    rise('SYNCORA', 960, 580, 180, t, 13.0)
    rise('Deteksi insiden otomatis', 960, 745, 72, t, 13.3)
    const a = back(p(t, 13.7, 0.45))
    if (a) {
      x.save()
      x.translate(960, 888)
      x.scale(a, a)
      rr(-210, -50, 420, 100, 50, WHITE)
      text('Segera hadir', 0, 3, 48, RED)
      x.restore()
    }
    x.globalAlpha = p(t, 13.95, 0.4)
    text('MyRepublic × TheOutliers', 960, 1015, 30, '#f4c9c5', 'center', 600)
    x.globalAlpha = 1
  }

  return (t) => {
    x.setTransform(1, 0, 0, 1, 0, 0)
    let sh = 0
    ;[3, 6, 12.55].forEach((h) => {
      if (t >= h) sh += 22 * Math.exp(-(t - h) * 11)
    })
    x.translate(Math.sin(t * 97) * sh, Math.cos(t * 83) * sh)
    ;(t < 3 ? s1 : t < 5 ? s2 : t < 9 ? s3 : t < 12 ? s4 : s5)(t)
    x.setTransform(1, 0, 0, 1, 0, 0)
    ;[
      [3, 1],
      [5, 0.8],
      [9, 0.9],
      [12.55, 0.65],
    ].forEach(([h, a]) => {
      if (t >= h && t < h + 0.3) {
        x.fillStyle = `rgba(255,255,255,${a * Math.pow(1 - (t - h) / 0.3, 2)})`
        x.fillRect(0, 0, W, H)
      }
    })
    const q = p(t, 11.7, 0.6)
    if (q > 0 && q < 1) {
      const X = mix(-1500, 2700, io(q))
      x.fillStyle = q < 0.5 ? HOT : 'rgba(255,59,47,.9)'
      x.beginPath()
      x.moveTo(X, 0)
      x.lineTo(X + 800, 0)
      x.lineTo(X + 100, H)
      x.lineTo(X - 700, H)
      x.fill()
    }
  }
}

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec))
  return `00:${String(s).padStart(2, '0')}`
}

export default function HeroTeaser({ audioSrc = '/syncora_audio.mp3' }) {
  const canvasRef = useRef(null)
  const audioRef = useRef(null)
  const renderRef = useRef(null)
  const timeRef = useRef(0)
  const mutedRef = useRef(false)

  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)

  const draw = (t) => {
    timeRef.current = t
    renderRef.current?.(t)
    setTime(t)
  }

  useEffect(() => {
    mutedRef.current = muted
    const audio = audioRef.current
    if (audio) audio.muted = muted
  }, [muted])

  useEffect(() => {
    let alive = true
    const init = async () => {
      if (document.fonts) {
        await Promise.all([600, 700, 800].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`))).catch(() => {})
      }
      const logo = new Image()
      logo.src = logoUrl
      await logo.decode().catch(() => {})
      if (!alive || !canvasRef.current) return
      renderRef.current = createRenderer(canvasRef.current, logo)
      // Render striking poster frame initially without marking playback started
      renderRef.current(POSTER_TIME)
      timeRef.current = 0
      setReady(true)
    }
    init()
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const audio = audioRef.current
    if (audio) {
      audio.muted = mutedRef.current
      audio.currentTime = timeRef.current
      audio.play().catch(() => {})
    }
    const start = performance.now() - timeRef.current * 1000
    let frame
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / 1000, 0), DURATION)
      draw(t)
      if (t < DURATION) {
        frame = requestAnimationFrame(tick)
      } else {
        setPlaying(false)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      audio?.pause()
    }
  }, [playing])

  const handleToggle = () => {
    if (!ready) return
    if (!hasStarted) {
      setHasStarted(true)
      draw(0)
      setPlaying(true)
      return
    }
    if (!playing && timeRef.current >= DURATION) {
      draw(0)
    }
    setPlaying((prev) => !prev)
  }

  const handleReplay = () => {
    if (!ready) return
    setHasStarted(true)
    draw(0)
    setPlaying(true)
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }
  }

  const handleSeek = (val) => {
    setHasStarted(true)
    setPlaying(false)
    draw(val)
    if (audioRef.current) {
      audioRef.current.currentTime = val
    }
  }

  const progressPct = Math.min(100, Math.max(0, (time / DURATION) * 100))

  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#FF3B2F]/45 via-[#A78BFA]/35 to-[#6D28D9]/45 shadow-[0_28px_80px_-24px_rgba(109,40,217,0.55),0_12px_40px_-12px_rgba(159,31,23,0.4)]">
      <div className="rounded-[15px] overflow-hidden bg-[#140404]">
        {/* Top subtle cinema bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#12071F]/95 border-b border-white/10 text-[11px] font-medium text-white/75">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF3B2F]" aria-hidden="true" />
            <span className="tracking-wide uppercase text-white/90">SYNCORA Interactive Teaser</span>
          </div>
          <span className="tabular-nums text-white/60">16:9 • 00:15</span>
        </div>

        {/* 16:9 Canvas Stage */}
        <div className="relative aspect-video bg-[#140404]">
          <canvas
            ref={canvasRef}
            width={1920}
            height={1080}
            onClick={ready ? handleToggle : undefined}
            aria-label="Teaser SYNCORA: deteksi insiden otomatis, segera hadir"
            className="w-full h-full block cursor-pointer"
          />

          {/* Initial Play Overlay — keeps poster headline razor-sharp and unobstructed */}
          {ready && !playing && !hasStarted && (
            <button
              type="button"
              onClick={handleToggle}
              aria-label="Putar teaser SYNCORA dengan audio"
              className="group absolute inset-0 flex flex-col items-center justify-end pb-5 sm:pb-7 bg-gradient-to-t from-[#0E051B]/80 via-[#0E051B]/10 to-transparent transition-opacity duration-200 cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-[#0E051B]/88 border border-white/20 text-white shadow-[0_14px_38px_rgba(109,40,217,0.55)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#A78BFA]/70">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#6D28D9] text-white shrink-0">
                  <Play size={18} weight="fill" className="ml-0.5" aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-bold text-white">Putar Teaser</span>
                  <span className="flex items-center gap-1 text-[11px] font-medium text-[#DDD6FE]">
                    <SpeakerHigh size={12} weight="bold" aria-hidden="true" />
                    0:15 • Audio aktif
                  </span>
                </span>
              </span>
            </button>
          )}

          {/* Ended Replay Overlay */}
          {ready && !playing && hasStarted && time >= DURATION && (
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Putar ulang teaser SYNCORA"
              className="group absolute inset-0 flex items-center justify-center bg-[#0E051B]/45 backdrop-blur-[2px] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-[#140D21] font-semibold text-sm shadow-xl transition-transform duration-200 group-hover:scale-105">
                <ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />
                Putar Ulang Teaser
              </span>
            </button>
          )}
        </div>

        {/* Controls Bar */}
        <div className="px-4 py-3 bg-[#12071F] border-t border-white/10 space-y-2.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              disabled={!ready}
              aria-label={playing ? 'Jeda teaser' : 'Putar teaser'}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#6D28D9] text-white hover:bg-[#5B21B6] transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {playing ? (
                <Pause size={16} weight="fill" aria-hidden="true" />
              ) : (
                <Play size={16} weight="fill" className="ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              disabled={!ready}
              aria-label="Ulangi dari awal"
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white/90 hover:bg-white/20 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              <ArrowCounterClockwise size={16} weight="bold" aria-hidden="true" />
            </button>

            <div className="flex-1 flex items-center gap-2.5 min-w-0">
              <span className="text-[11px] font-medium text-white/75 tabular-nums w-10 shrink-0">
                {formatSec(time)}
              </span>
              <input
                type="range"
                min={0}
                max={DURATION}
                step={0.01}
                value={time}
                aria-label="Posisi video teaser"
                onChange={(e) => handleSeek(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #FF3B2F 0%, #6D28D9 ${progressPct}%, rgba(255,255,255,0.18) ${progressPct}%)`,
                }}
                className="teaser-scrubber w-full"
              />
              <span className="text-[11px] font-medium text-white/55 tabular-nums w-10 text-right shrink-0">
                00:15
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Nyalakan audio' : 'Bisukan audio'}
              aria-pressed={muted}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white/90 hover:bg-white/20 transition-colors cursor-pointer shrink-0"
            >
              {muted ? (
                <SpeakerSlash size={16} weight="bold" aria-hidden="true" />
              ) : (
                <SpeakerHigh size={16} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Scene Jump Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {SCENE_MARKERS.map((marker, idx) => {
              const nextT = SCENE_MARKERS[idx + 1]?.t ?? DURATION + 1
              const active = hasStarted && time >= marker.t && time < nextT
              return (
                <button
                  key={marker.label}
                  type="button"
                  onClick={() => handleSeek(marker.t)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#6D28D9] text-white'
                      : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white'
                  }`}
                >
                  {formatSec(marker.t)} {marker.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {audioSrc && <audio ref={audioRef} src={audioSrc} preload="auto" />}
    </div>
  )
}
