import { useState } from 'react'
import { cartao } from '../ui/estilos'

// O nitrogênio do ar só vira alimento depois de passar por bactérias
const passos = [
  { de: 'N₂ no ar (78% do ar)', quem: 'Fixação', texto: 'Bactérias das raízes de leguminosas (feijão, soja) e do solo transformam o N₂ em amônia. Raios e fábricas de adubo também fixam um pouco.' },
  { de: 'Amônia (NH₃) e amônio (NH₄⁺)', quem: 'Nitrificação', texto: 'Outras bactérias do solo transformam o amônio em nitrito e depois em nitrato (NO₃⁻), a forma que as raízes absorvem melhor.' },
  { de: 'Nitrato no solo', quem: 'Absorção', texto: 'As plantas absorvem o nitrato e o usam para fazer proteínas e DNA. Os animais pegam o nitrogênio comendo plantas ou outros animais.' },
  { de: 'Restos e fezes', quem: 'Amonificação', texto: 'Fungos e bactérias decompõem folhas, corpos e excretas e devolvem o nitrogênio ao solo como amônio.' },
  { de: 'Nitrato em excesso', quem: 'Desnitrificação', texto: 'Bactérias de solos encharcados transformam o nitrato de volta em N₂, que volta ao ar. O ciclo se fecha.' },
]

export default function CicloDoNitrogenio() {
  const [i, setI] = useState(0)
  const p = passos[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ciclo do nitrogênio, passo a passo</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {passos.map((x, k) => (
          <button key={x.quem} type="button" onClick={() => setI(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-verde bg-verde/20' : 'border-borda bg-superficie'}`}>
            {k + 1}. {x.quem}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{p.quem}</strong> (começa em: {p.de}). {p.texto}
      </p>
      <button type="button" onClick={() => setI((i + 1) % passos.length)} className="mt-3 min-h-11 rounded-full bg-texto px-5 text-[14px] font-semibold text-white">Próximo passo</button>
    </div>
  )
}
