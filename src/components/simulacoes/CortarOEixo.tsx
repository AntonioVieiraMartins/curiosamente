import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Gráfico de barras com eixo cortado: 52 contra 55 parece um abismo
export default function CortarOEixo() {
  const [corte, setCorte] = useState(false)
  const base = corte ? 50 : 0
  const alt = (v: number) => ((v - base) / (60 - base)) * 110
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  const razao = (55 - base) / (52 - base)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Eixo que engana</p>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(!corte)} onClick={() => setCorte(false)}>Eixo começa em 0</button>
        <button type="button" className={botao(corte)} onClick={() => setCorte(true)}>Eixo começa em 50</button>
      </div>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Barras de 52 e 55 com eixo começando em ${base}`}>
        <line x1={30} y1={130} x2={280} y2={130} stroke="var(--color-suave)" />
        <rect x={70} y={130 - alt(52)} width={60} height={alt(52)} fill="var(--color-azul)" />
        <rect x={170} y={130 - alt(55)} width={60} height={alt(55)} fill="var(--color-coral)" />
        <text x={100} y={146} textAnchor="middle" fontSize="11" fill="var(--color-suave)">Produto A: 52</text>
        <text x={200} y={146} textAnchor="middle" fontSize="11" fill="var(--color-suave)">Produto B: 55</text>
        <text x={26} y={134} textAnchor="end" fontSize="10" fill="var(--color-suave)">{base}</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Na tela, a barra B parece <strong>{razao.toFixed(1).replace('.', ',')} vez{razao >= 2 ? 'es' : ''}</strong> a barra A. Na verdade, 55 ÷ 52 ≈ 1,06: só <strong>6% maior</strong>.
        {corte ? ' Cortar o eixo exagera a diferença.' : ' Com o eixo em 0, a diferença aparece do tamanho certo.'}
      </p>
    </div>
  )
}
