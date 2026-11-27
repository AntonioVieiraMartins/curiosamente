import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Lei dos grandes números: a frequência de caras se aproxima de 1/2, mas só devagar
export default function LeiDosGrandesNumeros() {
  const [lanc, setLanc] = useState<number[]>([]) // 1 = cara
  const n = lanc.length
  const caras = lanc.reduce((a, b) => a + b, 0)

  const jogar = (k: number) => {
    const novos = Array.from({ length: k }, () => (Math.random() < 0.5 ? 1 : 0))
    setLanc((l) => [...l, ...novos])
  }
  const zerar = () => setLanc([])

  // frequência acumulada em até 200 pontos, para o gráfico não pesar
  const passo = Math.max(1, Math.ceil(n / 200))
  let acum = 0
  const pts: string[] = []
  lanc.forEach((v, i) => {
    acum += v
    if ((i + 1) % passo === 0 || i === n - 1) {
      const x = 30 + (i / Math.max(n - 1, 1)) * 260
      const y = 100 - (acum / (i + 1)) * 90
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
  })

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lançando uma moeda muitas vezes</p>
      <svg viewBox="0 0 300 115" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Frequência de caras ao longo dos lançamentos">
        <line x1={30} y1={55} x2={290} y2={55} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x={4} y={58} fontSize={9} fill="var(--color-coral)">50%</text>
        <text x={4} y={14} fontSize={9} fill="var(--color-suave)">100%</text>
        <text x={10} y={104} fontSize={9} fill="var(--color-suave)">0%</text>
        {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={1.8} />}
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => jogar(1)} className={botaoPrimario}>+1</button>
        <button type="button" onClick={() => jogar(10)} className={botaoPrimario}>+10</button>
        <button type="button" onClick={() => jogar(1000)} className={botaoPrimario}>+1000</button>
        <button type="button" onClick={zerar} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {n === 0 ? 'Jogue a moeda e veja a linha azul se aproximar da linha de 50%.' : <>Lançamentos: <strong>{n}</strong>. Caras: <strong>{caras}</strong> ({((caras / n) * 100).toFixed(1).replace('.', ',')}%). Diferença para a metade: {Math.abs(caras - n / 2).toLocaleString('pt-BR')} caras.</>}
      </p>
    </div>
  )
}
