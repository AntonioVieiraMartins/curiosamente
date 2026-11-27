import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo de brinquedo: quanto mais esgoto sem tratar, mais nutrientes, mais algas e menos oxigênio para os peixes
export default function LagoComEsgoto() {
  const [tratado, setTratado] = useState(50)
  const nutrientes = 100 - tratado
  const algas = Math.min(100, nutrientes * 1.1)
  const oxigenio = Math.max(5, 100 - algas * 0.9)
  const peixes = Math.max(0, Math.min(100, (oxigenio - 20) * 1.25))
  const barra = (rot: string, v: number, c: string) => (
    <div>
      <p className="text-[13px] text-suave">{rot}: <strong className="text-texto">{Math.round(v)}</strong></p>
      <div className="h-5 rounded-full bg-fundo" role="img" aria-label={`${rot}: ${Math.round(v)}`}><div className="h-full rounded-full" style={{ width: `${v}%`, background: c }} /></div>
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lago e esgoto (modelo de brinquedo, escala 0 a 100)</p>
      <div className="mt-3 space-y-2">
        {barra('Nutrientes vindos do esgoto', nutrientes, 'var(--color-amarelo)')}
        {barra('Algas', algas, 'var(--color-verde)')}
        {barra('Oxigênio na água', oxigenio, 'var(--color-azul)')}
        {barra('Peixes', peixes, 'var(--color-coral)')}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Esgoto tratado (%)" valor={tratado} min={0} max={100} passo={10} aoMudar={setTratado} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {tratado >= 80 ? 'Com a maior parte do esgoto tratada, a água fica limpa e há oxigênio para os peixes.' : tratado >= 40 ? 'Com esgoto pela metade, as algas crescem e o oxigênio começa a cair.' : 'Com pouco esgoto tratado, as algas explodem, e, quando morrem, gastam o oxigênio. Os peixes morrem (eutrofização).'}
      </p>
    </div>
  )
}
