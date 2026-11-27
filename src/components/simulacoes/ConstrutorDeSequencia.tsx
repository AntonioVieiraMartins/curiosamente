import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Monta uma sequência que soma (aritmética) ou multiplica (geométrica) e mostra as barras crescendo
export default function ConstrutorDeSequencia() {
  const [modo, setModo] = useState<'soma' | 'vezes'>('soma')
  const [inicio, setInicio] = useState(3)
  const [passo, setPasso] = useState(4)
  const [razao, setRazao] = useState(2)
  const termos: number[] = []
  for (let i = 0; i < 8; i++) {
    termos.push(modo === 'soma' ? inicio + i * passo : inicio * Math.pow(razao, i))
  }
  const maior = Math.max(...termos.map(Math.abs), 1)
  const n = 20
  const vinte = modo === 'soma' ? inicio + (n - 1) * passo : inicio * Math.pow(razao, n - 1)
  const botao = (ativo: boolean) =>
    `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Construtor de sequências</p>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(modo === 'soma')} onClick={() => setModo('soma')}>Soma sempre o mesmo</button>
        <button type="button" className={botao(modo === 'vezes')} onClick={() => setModo('vezes')}>Multiplica sempre</button>
      </div>
      <svg viewBox="0 0 320 130" className="mt-3 w-full" role="img" aria-label="Barras com os oito primeiros termos da sequência">
        {termos.map((t, i) => {
          const h = Math.max(2, (Math.abs(t) / maior) * 90)
          return (
            <g key={i}>
              <rect x={10 + i * 38} y={105 - h} width={30} height={h} rx={4} fill={modo === 'soma' ? 'var(--color-azul)' : 'var(--color-coral)'} opacity="0.7" />
              <text x={25 + i * 38} y={122} textAnchor="middle" fontSize="10" fill="var(--color-suave)">{i + 1}º</text>
            </g>
          )
        })}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Primeiro termo" valor={inicio} min={1} max={10} passo={1} aoMudar={setInicio} />
        {modo === 'soma' ? (
          <Deslizante rotulo="Quanto soma a cada passo" valor={passo} min={-3} max={10} passo={1} aoMudar={setPasso} />
        ) : (
          <Deslizante rotulo="Multiplica por" valor={razao} min={1} max={4} passo={1} aoMudar={setRazao} />
        )}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Termos: {termos.join(', ')}…<br />
        {modo === 'soma'
          ? <>Regra: aₙ = {inicio} + (n − 1) · {passo}. O 20º termo é <strong>{vinte}</strong>.</>
          : <>Regra: aₙ = {inicio} · {razao}^(n − 1). O 20º termo é <strong>{vinte.toLocaleString('pt-BR')}</strong>.</>}
      </p>
    </div>
  )
}
