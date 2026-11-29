import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Carbono com quatro ligantes. Se os quatro forem diferentes, o carbono é quiral (assimétrico):
// a molécula e a imagem dela no espelho não se sobrepõem (são enantiômeros).
const LIGANTES = ['H', 'CH₃', 'C₂H₅', 'OH', 'COOH', 'NH₂', 'Cl']
const EXEMPLOS: { nome: string; l: number[] }[] = [
  { nome: 'Ácido lático (carbono 2)', l: [0, 1, 3, 4] },
  { nome: 'Alanina, um aminoácido', l: [0, 1, 5, 4] },
  { nome: 'Butan-2-ol (carbono 2)', l: [0, 1, 2, 3] },
  { nome: 'Etanol (carbono 1)', l: [0, 0, 1, 3] },
  { nome: 'Propan-2-ol (carbono 2)', l: [0, 1, 1, 3] },
]

// Posições dos quatro ligantes no desenho: em cima, embaixo à esquerda, cunha (para a frente) e tracejado (para trás)
const POS = [
  { x: 0, y: -52 },
  { x: -48, y: 30 },
  { x: 46, y: 26 },
  { x: 8, y: 54 },
]

function Molecula({ cx, l, espelho }: { cx: number; l: number[]; espelho: boolean }) {
  const s = espelho ? -1 : 1
  return (
    <g>
      {POS.map((p, k) => {
        const x = cx + s * p.x
        const y = 80 + p.y
        const tracejado = k === 3
        const cunha = k === 2
        return (
          <g key={k}>
            {cunha ? (
              <polygon points={`${cx},${80} ${x - 4},${y - 6} ${x + 4},${y + 6}`} fill="var(--color-texto)" />
            ) : (
              <line x1={cx} y1={80} x2={x} y2={y} stroke="var(--color-texto)" strokeWidth={2} strokeDasharray={tracejado ? '3 3' : undefined} />
            )}
            <circle cx={x} cy={y} r={19} fill="var(--color-superficie)" stroke="var(--color-azul)" strokeWidth={1.5} />
            <text x={x} y={y + 4} fontSize={12} textAnchor="middle" fill="var(--color-texto)">{LIGANTES[l[k]]}</text>
          </g>
        )
      })}
      <circle cx={cx} cy={80} r={11} fill="var(--color-coral)" />
      <text x={cx} y={84} fontSize={12} textAnchor="middle" fill="white">C</text>
    </g>
  )
}

export default function CarbonoQuiral() {
  const [l, setL] = useState([0, 1, 3, 4])
  const distintos = new Set(l).size
  const quiral = distintos === 4

  function trocar(k: number) {
    setL((v) => v.map((x, i) => (i === k ? (x + 1) % LIGANTES.length : x)))
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O carbono e sua imagem no espelho</p>
      <svg viewBox="0 0 340 168" className="mt-3 h-auto w-full" role="img" aria-label={`Um carbono com os ligantes ${l.map((k) => LIGANTES[k]).join(', ')} e, à direita, sua imagem num espelho`}>
        <Molecula cx={90} l={l} espelho={false} />
        <line x1={170} y1={8} x2={170} y2={148} stroke="var(--color-suave)" strokeWidth={2} strokeDasharray="6 4" />
        <text x={170} y={164} fontSize={12} textAnchor="middle" fill="var(--color-suave)">espelho</text>
        <Molecula cx={250} l={l} espelho />
      </svg>
      <p className="mt-2 text-sm font-semibold">Toque num ligante para trocá-lo:</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Ligantes">
        {l.map((x, k) => (
          <button key={k} type="button" onClick={() => trocar(k)} className="min-h-11 min-w-14 rounded-full border border-azul bg-superficie px-3 text-sm font-semibold">{LIGANTES[x]}</button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold">Ou escolha um exemplo:</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Exemplos">
        {EXEMPLOS.map((e) => (
          <button key={e.nome} type="button" onClick={() => setL(e.l)} className="min-h-11 rounded-full border border-borda bg-superficie px-3 text-sm">{e.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className={`mt-3 rounded-2xl p-4 text-[15px] ${quiral ? 'bg-coral/10' : 'bg-fundo'}`}>
        {quiral
          ? <><strong>Carbono quiral.</strong> Os quatro ligantes são diferentes. A molécula e a imagem no espelho são como a mão direita e a esquerda: por mais que você gire, não se encaixam. São dois enantiômeros, que desviam a luz polarizada para lados opostos.</>
          : <><strong>Não é quiral.</strong> Há ligantes repetidos no carbono. Gire a imagem do espelho e ela se encaixa direitinho na original: é a mesma molécula.</>}
      </p>
    </div>
  )
}
