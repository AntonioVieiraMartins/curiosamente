import { useState } from 'react'
import { cartao, botaoPrimario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Repete 30 pesquisas com n entrevistados; cerca de 95% devem cair dentro da margem de erro (≈ 98 / √n pontos)
export default function MargemDeErroNaPesquisa() {
  const [p, setP] = useState(40) // % real de votos do candidato
  const [n, setN] = useState(1000)
  const [res, setRes] = useState<number[]>([])
  const margem = (1.96 * Math.sqrt((p / 100) * (1 - p / 100) / n)) * 100

  const rodar = () => {
    const lista: number[] = []
    for (let k = 0; k < 30; k++) {
      // soma de n sorteios aproximada pela normal, para não pesar
      const m = n * (p / 100)
      const dp = Math.sqrt(n * (p / 100) * (1 - p / 100))
      const u1 = Math.random() || 1e-9
      const u2 = Math.random()
      const v = m + dp * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
      lista.push((v / n) * 100)
    }
    setRes(lista)
  }
  const dentro = res.filter((r) => Math.abs(r - p) <= margem).length
  const lo = Math.max(p - 12, 0)
  const hi = Math.min(p + 12, 100)
  const x = (v: number) => 20 + ((v - lo) / (hi - lo)) * 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">30 pesquisas sobre o mesmo candidato</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Votos reais do candidato (%)" valor={p} min={10} max={90} aoMudar={(v) => { setP(v); setRes([]) }} />
        <Deslizante rotulo="Entrevistados" valor={n} min={100} max={5000} passo={100} aoMudar={(v) => { setN(v); setRes([]) }} />
      </div>
      <svg viewBox="0 0 300 120" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Resultados das pesquisas em torno do valor real">
        <rect x={x(p - margem)} y={8} width={x(p + margem) - x(p - margem)} height={104} fill="var(--color-azul)" opacity={0.15} />
        <line x1={x(p)} y1={8} x2={x(p)} y2={112} stroke="var(--color-azul)" strokeWidth={1.5} />
        {res.map((r, i) => (
          <circle key={i} cx={Math.min(Math.max(x(r), 20), 280)} cy={14 + i * 3.3} r={2.6} fill={Math.abs(r - p) <= margem ? 'var(--color-verde)' : 'var(--color-coral)'} />
        ))}
      </svg>
      <button type="button" onClick={rodar} className={`${botaoPrimario} mt-3`}>Fazer 30 pesquisas</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Margem de erro (95% de confiança): <strong>± {margem.toFixed(1).replace('.', ',')} pontos</strong>.
        {res.length ? <> Das 30 pesquisas, <strong>{dentro}</strong> ficaram dentro da faixa azul (esperado: uns 28 ou 29). Dobrar a amostra <em>não</em> divide a margem por 2: é preciso quadruplicar.</> : ' Rode as pesquisas para ver os resultados espalhados.'}
      </p>
    </div>
  )
}
