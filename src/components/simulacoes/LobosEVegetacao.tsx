import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo de brinquedo: números inventados para mostrar a ideia de cascata trófica
export default function LobosEVegetacao() {
  const [lobos, setLobos] = useState(0)
  const alces = Math.max(150, 1000 - lobos * 80)
  const vegetacao = Math.min(95, Math.max(10, 100 - alces / 11))
  const aves = Math.round(vegetacao * 0.6)
  const barra = (rot: string, v: number, max: number, c: string) => (
    <div>
      <p className="text-[13px] text-suave">{rot}: <strong className="text-texto">{Math.round(v)}</strong></p>
      <div className="h-5 rounded-full bg-fundo" role="img" aria-label={`${rot}: ${Math.round(v)}`}>
        <div className="h-full rounded-full" style={{ width: `${(v / max) * 100}%`, background: c }} />
      </div>
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cascata trófica: lobos, alces e plantas (modelo de brinquedo)</p>
      <div className="mt-3 space-y-2">
        {barra('Alces', alces, 1000, 'var(--color-amarelo)')}
        {barra('Vegetação nas margens do rio (%)', vegetacao, 100, 'var(--color-verde)')}
        {barra('Aves que nidificam nas plantas', aves, 100, 'var(--color-azul)')}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Alcateias de lobos" valor={lobos} min={0} max={10} passo={1} aoMudar={setLobos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {lobos === 0 ? 'Sem lobos, os alces comem as mudas de árvores e a margem do rio fica pelada.' : lobos < 6 ? 'Com alguns lobos, os alces diminuem e a vegetação começa a voltar.' : 'Com muitos lobos, a vegetação se recupera e traz de volta aves e outros bichos.'} O efeito atravessa vários níveis da cadeia.
      </p>
    </div>
  )
}
