import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Margem de erro aproximada de uma pesquisa (95%) ≈ 1/√n; cada ponto é o resultado de uma pesquisa de n pessoas
const tamanhos = [25, 100, 400, 1600]

export default function MargemDaPesquisa() {
  const [n, setN] = useState(100)
  const [pontos, setPontos] = useState<number[]>([])
  const margem = Math.round((1 / Math.sqrt(n)) * 1000) / 10
  const roda = () => {
    const novos = Array.from({ length: 30 }, () => {
      let votos = 0
      for (let i = 0; i < n; i++) if (Math.random() < 0.5) votos++
      return (votos / n) * 100
    })
    setPontos(novos)
  }
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  const x = (v: number) => 10 + ((v - 20) / 60) * 280
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tamanho da amostra e margem de erro</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tamanhos.map((t) => <button key={t} type="button" className={botao(t === n)} onClick={() => { setN(t); setPontos([]) }}>{t} pessoas</button>)}
      </div>
      <svg viewBox="0 0 300 80" className="mt-3 w-full" role="img" aria-label="Resultados de 30 pesquisas com a mesma amostra, em torno de 50%">
        <line x1={10} y1={60} x2={290} y2={60} stroke="var(--color-suave)" />
        <line x1={x(50)} y1={10} x2={x(50)} y2={65} stroke="var(--color-verde)" strokeWidth={2} />
        <rect x={x(50 - margem)} y={20} width={x(50 + margem) - x(50 - margem)} height={34} fill="var(--color-azul)" opacity={0.15} />
        {pontos.map((p, i) => <circle key={i} cx={x(p)} cy={50 - (i % 5) * 6} r={3.5} fill="var(--color-coral)" opacity={0.8} />)}
        <text x={10} y={76} fontSize="10" fill="var(--color-suave)">20%</text>
        <text x={x(50)} y={76} textAnchor="middle" fontSize="10" fill="var(--color-verde)">50% (verdade)</text>
        <text x={290} y={76} textAnchor="end" fontSize="10" fill="var(--color-suave)">80%</text>
      </svg>
      <button type="button" className={botao(false)} onClick={roda}>Rodar 30 pesquisas</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {n} pessoas, a margem de erro é de cerca de <strong>±{margem.toString().replace('.', ',')} pontos</strong> (1 ÷ √{n}). A faixa azul mostra essa margem; os pontos laranjas são pesquisas simuladas em que metade da população prefere A.
      </p>
    </div>
  )
}
