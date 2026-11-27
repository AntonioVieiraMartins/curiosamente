import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo simples: a fração de amido quebrada cai pela metade a cada "meia-vida" fixa (valores ilustrativos, não medidos)
export default function AmilaseNaBoca() {
  const [seg, setSeg] = useState(0)
  const quebrado = 1 - Math.pow(0.5, seg / 20)
  const pct = Math.round(quebrado * 100)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mastigar o pão: o gosto muda</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`${pct}% do amido virou açúcar`}>
        <div style={{ width: `${100 - pct}%`, background: 'var(--color-borda)' }} />
        <div style={{ width: `${pct}%`, background: 'var(--color-amarelo)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">Cinza: amido ainda inteiro. Amarelo: já virou açúcares simples.</p>
      <div className="mt-3">
        <Deslizante rotulo="Segundos mastigando" valor={seg} min={0} max={60} passo={5} aoMudar={setSeg} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Depois de {seg} s, cerca de <strong>{pct}%</strong> do amido virou açúcar. {seg < 10 ? 'Quase não dá para sentir o doce.' : seg < 30 ? 'O pão já começa a ficar docinho.' : 'Agora o doce é bem perceptível: a amilase da saliva trabalhou.'} O modelo é ilustrativo: na vida real a amilase para de agir quando chega ao ácido do estômago.
      </p>
    </div>
  )
}
