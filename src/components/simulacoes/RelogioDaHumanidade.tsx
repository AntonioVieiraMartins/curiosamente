import { useState } from 'react'
import { cartao } from '../ui/estilos'

// 7 milhões de anos (desde a separação da linhagem dos chimpanzés) espremidos num dia de 24 horas.
// Hora do evento = 24 h × (1 − idade / 7 milhões). Idades aproximadas.
const TOTAL = 7_000_000
const EVENTOS = [
  { nome: 'Separação das linhagens de humanos e chimpanzés', anos: 7_000_000 },
  { nome: 'Lucy anda em pé na Etiópia', anos: 3_200_000 },
  { nome: 'Primeiras ferramentas de pedra lascada conhecidas', anos: 3_300_000 },
  { nome: 'Homo erectus já está fora da África', anos: 1_800_000 },
  { nome: 'Sinais de fogo controlado', anos: 1_000_000 },
  { nome: 'Surge o Homo sapiens', anos: 300_000 },
  { nome: 'Pinturas em cavernas', anos: 45_000 },
  { nome: 'Humanos já estão nas Américas', anos: 15_000 },
  { nome: 'Começa a agricultura', anos: 11_000 },
  { nome: 'Invenção da escrita', anos: 5_200 },
  { nome: 'Chegada dos portugueses ao Brasil', anos: 525 },
].sort((a, b) => b.anos - a.anos)

function hora(anos: number) {
  const seg = Math.round(86400 * (1 - anos / TOTAL))
  const h = Math.floor(seg / 3600)
  const m = Math.floor((seg % 3600) / 60)
  const s = seg % 60
  return { seg, txt: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` }
}

function faltaEmHoras(seg: number) {
  const totalMin = Math.round(seg / 60)
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  const horas = `${h} ${h === 1 ? 'hora' : 'horas'}`
  const minutos = m === 0 ? '' : ` e ${m} ${m === 1 ? 'minuto' : 'minutos'}`
  return `${h === 1 ? 'Falta' : 'Faltam'} ${horas}${minutos} para a meia-noite.`
}

export default function RelogioDaHumanidade() {
  const [i, setI] = useState(5)
  const ev = EVENTOS[i]
  const { seg, txt } = hora(ev.anos)
  const ang = (seg / 86400) * 360 - 90
  const falta = 86400 - seg
  const anosTxt = ev.anos >= 1_000_000 ? `${(ev.anos / 1_000_000).toLocaleString('pt-BR')} milhões de anos` : `${ev.anos.toLocaleString('pt-BR')} anos`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">7 milhões de anos num dia</p>
      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
        <svg viewBox="0 0 120 120" className="h-36 w-36 shrink-0" role="img" aria-label={`Relógio de 24 horas marcando ${txt}`}>
          <circle cx={60} cy={60} r={54} fill="var(--color-superficie)" stroke="var(--color-texto)" strokeWidth={2} />
          {[0, 6, 12, 18].map((h) => {
            const a = (h / 24) * 2 * Math.PI - Math.PI / 2
            return <text key={h} x={60 + 42 * Math.cos(a)} y={64 + 42 * Math.sin(a)} fontSize={12} textAnchor="middle" fill="var(--color-suave)">{h}h</text>
          })}
          <line x1={60} y1={60} x2={60 + 46 * Math.cos((ang * Math.PI) / 180)} y2={60 + 46 * Math.sin((ang * Math.PI) / 180)} stroke="var(--color-coral)" strokeWidth={3} strokeLinecap="round" />
          <circle cx={60} cy={60} r={4} fill="var(--color-texto)" />
        </svg>
        <div className="flex-1 text-center sm:text-left">
          <p className="font-serif text-3xl">{txt}</p>
          <p className="text-sm text-suave">{ev.nome} · há {anosTxt}</p>
        </div>
      </div>
      <label className="mt-3 block text-sm font-semibold" htmlFor="evento-relogio">Escolha um acontecimento</label>
      <select id="evento-relogio" value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3 text-[15px]">
        {EVENTOS.map((e, k) => <option key={e.nome} value={k}>{e.nome}</option>)}
      </select>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {falta === 0
          ? 'É o começo do dia.'
          : falta < 60
            ? `Faltam só ${falta} segundos para a meia-noite.`
            : falta < 3600
              ? `Faltam ${Math.round(falta / 60)} minutos para a meia-noite.`
              : faltaEmHoras(falta)}
        {' '}Toda a história escrita cabe nos últimos {Math.round(86400 * 5200 / TOTAL)} segundos do dia.
      </p>
    </div>
  )
}
