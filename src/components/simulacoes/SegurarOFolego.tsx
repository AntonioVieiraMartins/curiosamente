import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Valores ilustrativos: o gás carbônico do sangue sobe uns 6 mmHg por minuto numa pausa, e o oxigênio cai devagar
export default function SegurarOFolego() {
  const [s, setS] = useState(0)
  const co2 = 40 + 0.1 * s
  const o2 = 100 - 0.25 * s
  const vontade = Math.min(100, Math.round(((co2 - 40) / 8) * 100))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O que dá vontade de respirar?</p>
      <div className="mt-3 space-y-2">
        <div>
          <p className="text-sm font-semibold">Gás carbônico no sangue: {co2.toFixed(1)} mmHg</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${((co2 - 40) / 8) * 100}%`, background: 'var(--color-coral)' }} /></div>
        </div>
        <div>
          <p className="text-sm font-semibold">Oxigênio no sangue: {o2.toFixed(0)} mmHg</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${o2}%`, background: 'var(--color-azul)' }} /></div>
        </div>
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Segundos sem respirar" valor={s} min={0} max={80} passo={5} aoMudar={setS} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A vontade de respirar está em <strong>{vontade}%</strong>. Repare: o que sobe mais depressa em relação ao normal é o <strong>gás carbônico</strong>, e é ele (e não a falta de oxigênio) o principal aviso do cérebro. Por isso, respirar muito antes de mergulhar é perigoso: apaga o aviso, e o oxigênio pode acabar antes da vontade de respirar. Valores ilustrativos.
      </p>
    </div>
  )
}
