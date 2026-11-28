import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Lei de Boyle (temperatura constante): P × V = constante. Começa com 60 mL a 1 atm.
const PV = 60

export default function SeringaDeBoyle() {
  const [v, setV] = useState(60)
  const p = PV / v
  const largura = (v / 60) * 200
  const pontos = Array.from({ length: 12 }, (_, k) => ({ x: 40 + ((k * 37) % 100) / 100 * largura, y: 22 + ((k * 53) % 100) / 100 * 36 }))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A seringa tampada: aperte e sinta a pressão</p>
      <svg viewBox="0 0 300 80" className="mt-3 h-auto w-full" role="img" aria-label={`Seringa com ${v} mililitros de ar`}>
        <rect x={34} y={14} width={240} height={52} rx={6} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <rect x={22} y={34} width={12} height={12} fill="var(--color-texto)" />
        <rect x={38 + largura} y={16} width={8} height={48} fill="var(--color-azul)" />
        <rect x={46 + largura} y={36} width={260 - largura} height={8} fill="var(--color-azul)" />
        {pontos.map((pt, k) => <circle key={k} cx={pt.x} cy={pt.y} r={2.5} fill="var(--color-coral)" />)}
      </svg>
      <label className="block text-sm font-semibold">
        Volume de ar: {v} mL
        <input type="range" min={10} max={60} step={5} value={v} onChange={(e) => setV(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-azul)]" />
      </label>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Volume</p><p className="font-serif text-xl">{v} mL</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Pressão</p><p className="font-serif text-xl">{p.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} atm</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">P × V</p><p className="font-serif text-xl">{(p * v).toFixed(0)}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        As mesmas moléculas de ar, num espaço {v < 60 ? `${(60 / v).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes menor` : 'original'}. Elas batem nas paredes com mais frequência, e a pressão {v < 60 ? 'sobe na mesma proporção' : 'é a do ar, 1 atm'}. Repare que P × V fica sempre igual: é a lei de Boyle (com a temperatura constante).
      </p>
    </div>
  )
}
