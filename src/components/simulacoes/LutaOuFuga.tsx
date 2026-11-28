import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Efeitos típicos da adrenalina (valores aproximados de repouso e de susto, só para comparar)
const EFEITOS = [
  { nome: 'Batimentos por minuto', calmo: 70, susto: 130, porque: 'mais sangue para os músculos' },
  { nome: 'Respirações por minuto', calmo: 14, susto: 30, porque: 'mais oxigênio' },
  { nome: 'Glicose no sangue (mg/dL)', calmo: 90, susto: 140, porque: 'o fígado solta glicose: combustível rápido' },
  { nome: 'Diâmetro da pupila (mm)', calmo: 3, susto: 7, porque: 'entra mais luz, você vê melhor' },
]

export default function LutaOuFuga() {
  const [susto, setSusto] = useState(false)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Adrenalina: o corpo pronto para lutar ou fugir</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!susto} onClick={() => setSusto(false)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${!susto ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Sentado no sofá</button>
        <button type="button" aria-pressed={susto} onClick={() => setSusto(true)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${susto ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>Um cachorro bravo aparece!</button>
      </div>
      <ul className="mt-3 space-y-2">
        {EFEITOS.map((e) => {
          const v = susto ? e.susto : e.calmo
          return (
            <li key={e.nome}>
              <p className="text-sm font-semibold">{e.nome}: {v}</p>
              <div className="h-3 overflow-hidden rounded-full bg-fundo"><div className="h-full transition-all duration-500" style={{ width: `${(v / e.susto) * 100}%`, background: susto ? 'var(--color-coral)' : 'var(--color-azul)' }} /></div>
              {susto && <p className="text-sm text-suave">{e.porque}</p>}
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {susto
          ? 'Em segundos, as glândulas suprarrenais soltam adrenalina no sangue. Ela chega a todo o corpo ao mesmo tempo: coração acelera, respiração aumenta, glicose sobe e a digestão quase para. Valores aproximados.'
          : 'Em repouso, os níveis ficam baixos. Toque no outro botão e veja o que a adrenalina muda.'}
      </p>
    </div>
  )
}
