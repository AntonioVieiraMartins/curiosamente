import { useState } from 'react'
import { cartao } from '../ui/estilos'

// x² + bx = c: um quadrado x por x, duas tiras de x por b/2 e um quadradinho (b/2)² que completa
const casos = [
  { b: 6, c: 16, x: 2 },
  { b: 6, c: 7, x: 1 },
  { b: 4, c: 21, x: 3 },
  { b: 2, c: 15, x: 3 },
]

export default function CompletandoOQuadrado() {
  const [i, setI] = useState(0)
  const [completo, setCompleto] = useState(false)
  const { b, c, x } = casos[i]
  const m = b / 2
  const u = 150 / (x + m) // pixels por unidade, para caber
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  const o = 20
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Completando o quadrado</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {casos.map((k, j) => (
          <button key={j} type="button" className={botao(j === i)} onClick={() => { setI(j); setCompleto(false) }}>x² + {k.b}x = {k.c}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 190" className="mt-3 w-full" role="img" aria-label="Quadrado de lado x com duas tiras e um quadradinho de canto">
        <rect x={o} y={o} width={x * u} height={x * u} fill="var(--color-azul)" opacity={0.75} />
        <rect x={o + x * u} y={o} width={m * u} height={x * u} fill="var(--color-coral)" opacity={0.75} />
        <rect x={o} y={o + x * u} width={x * u} height={m * u} fill="var(--color-coral)" opacity={0.75} />
        {completo && <rect x={o + x * u} y={o + x * u} width={m * u} height={m * u} fill="var(--color-amarelo)" opacity={0.85} />}
        {!completo && <rect x={o + x * u} y={o + x * u} width={m * u} height={m * u} fill="none" stroke="var(--color-suave)" strokeDasharray="4 3" />}
        <text x={o + (x * u) / 2} y={o + (x * u) / 2 + 4} textAnchor="middle" fontSize="12" fill="var(--color-superficie)">x²</text>
        <text x={o + x * u + (m * u) / 2} y={o + (x * u) / 2 + 4} textAnchor="middle" fontSize="10" fill="var(--color-superficie)">{m}x</text>
        <text x={o + (x * u) / 2} y={o + x * u + (m * u) / 2 + 4} textAnchor="middle" fontSize="10" fill="var(--color-superficie)">{m}x</text>
        {completo && <text x={o + x * u + (m * u) / 2} y={o + x * u + (m * u) / 2 + 4} textAnchor="middle" fontSize="10" fill="var(--color-texto)">{m * m}</text>}
      </svg>
      <button type="button" className={botao(!completo)} onClick={() => setCompleto(!completo)}>{completo ? 'Tirar o quadradinho' : 'Completar o quadrado'}</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {completo
          ? `Área total: ${c} + ${m * m} = ${c + m * m} = (x + ${m})². Então x + ${m} = ${Math.sqrt(c + m * m)} e x = ${x}.`
          : `As peças azul e laranjas somam x² + ${b}x = ${c}. Falta o quadradinho de ${m} × ${m} = ${m * m} para formar um quadrado perfeito.`}
      </p>
    </div>
  )
}
