import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Probabilidade condicional: de 10.000 pessoas, quantas com teste positivo realmente têm a doença?
export default function TesteDeDoenca() {
  const [prev, setPrev] = useState(1) // % de doentes
  const [sens, setSens] = useState(95) // % de doentes que dão positivo
  const [falso, setFalso] = useState(5) // % de saudáveis que dão positivo
  const N = 10000
  const doentes = Math.round((N * prev) / 100)
  const saudaveis = N - doentes
  const vp = Math.round((doentes * sens) / 100)
  const fp = Math.round((saudaveis * falso) / 100)
  const pos = vp + fp
  const chance = pos > 0 ? (vp / pos) * 100 : 0
  const larg = (v: number) => `${Math.max((v / N) * 100, v > 0 ? 0.8 : 0)}%`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Teste positivo: tenho a doença?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Doentes na população (%)" valor={prev} min={1} max={50} aoMudar={setPrev} />
        <Deslizante rotulo="Acerta nos doentes (%)" valor={sens} min={50} max={100} aoMudar={setSens} />
        <Deslizante rotulo="Alarme falso nos saudáveis (%)" valor={falso} min={0} max={30} aoMudar={setFalso} />
      </div>
      <div className="mt-3 rounded-2xl bg-fundo p-3 text-sm">
        <p className="font-semibold">Entre os positivos ({pos.toLocaleString('pt-BR')} de {N.toLocaleString('pt-BR')} pessoas):</p>
        <div className="mt-2 flex h-6 w-full overflow-hidden rounded-full bg-borda" role="img" aria-label={`${vp} positivos verdadeiros e ${fp} falsos positivos`}>
          <div style={{ width: pos > 0 ? `${(vp / pos) * 100}%` : 0, background: 'var(--color-azul)' }} />
          <div style={{ width: pos > 0 ? `${(fp / pos) * 100}%` : 0, background: 'var(--color-coral)' }} />
        </div>
        <p className="mt-1 text-suave">Azul: doentes de verdade ({vp.toLocaleString('pt-BR')}). Coral: alarmes falsos ({fp.toLocaleString('pt-BR')}). <span style={{ display: 'none' }}>{larg(vp)}</span></p>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Dado que o teste deu positivo, a chance de estar doente é <strong>{chance.toFixed(1).replace('.', ',')}%</strong> (= {vp} ÷ {pos}). Quanto mais rara a doença, mais os alarmes falsos dominam.
      </p>
    </div>
  )
}
