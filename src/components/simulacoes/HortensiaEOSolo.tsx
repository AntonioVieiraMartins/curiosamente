import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Hortênsias: em solo ácido, o alumínio do solo fica disponível e as flores ficam azuis; em solo básico, ficam rosadas.
// Faixas aproximadas.
export default function HortensiaEOSolo() {
  const [ph, setPh] = useState(5.5)
  const t = Math.min(1, Math.max(0, (ph - 5) / 2)) // 0 = azul (pH 5), 1 = rosa (pH 7)
  const cor = `color-mix(in srgb, var(--color-coral) ${Math.round(t * 100)}%, var(--color-azul))`
  const texto = ph < 5.8 ? 'azuis' : ph < 6.5 ? 'roxas, entre o azul e o rosa' : 'rosadas'
  const petalas = Array.from({ length: 12 }, (_, k) => {
    const ang = (k / 12) * Math.PI * 2
    return { x: 80 + Math.cos(ang) * 26 + (k % 3) * 2, y: 52 + Math.sin(ang) * 22 }
  })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A hortênsia que mostra o pH do solo</p>
      <svg viewBox="0 0 160 120" className="mx-auto mt-3 h-auto w-full max-w-[240px]" role="img" aria-label={`Hortênsia com flores ${texto}`}>
        <line x1={80} y1={70} x2={80} y2={110} stroke="var(--color-verde)" strokeWidth={4} />
        <ellipse cx={62} cy={92} rx={14} ry={6} fill="var(--color-verde)" />
        <ellipse cx={98} cy={88} rx={14} ry={6} fill="var(--color-verde)" />
        {petalas.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={11} fill={cor} opacity={0.85} />)}
        <circle cx={80} cy={52} r={12} fill={cor} />
      </svg>
      <Deslizante rotulo="pH do solo" valor={ph} min={4.5} max={7.5} passo={0.5} aoMudar={setPh} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com o solo em pH {ph.toLocaleString('pt-BR')}, as flores ficam <strong>{texto}</strong>.{' '}
        {ph < 6 ? 'No solo ácido, o alumínio se dissolve, a planta o absorve, e ele se liga ao pigmento da flor, deixando-a azul.' : 'Em solo menos ácido, o alumínio fica preso no solo, e o pigmento fica rosado.'}{' '}
        Jardineiros jogam calcário para deixar o solo básico (flores rosa) e sulfato de alumínio para acidificar (flores azuis). Faixas aproximadas.
      </p>
    </div>
  )
}
