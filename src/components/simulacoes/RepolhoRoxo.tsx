import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cores aproximadas do indicador de repolho roxo conforme o pH (as cores reais variam um pouco).
const AMOSTRAS = [
  { nome: 'Suco de limão', ph: 2 },
  { nome: 'Vinagre', ph: 3 },
  { nome: 'Refrigerante', ph: 3 },
  { nome: 'Água pura', ph: 7 },
  { nome: 'Leite', ph: 6.5 },
  { nome: 'Bicarbonato na água', ph: 8.5 },
  { nome: 'Sabão em pó na água', ph: 10 },
  { nome: 'Leite de magnésia', ph: 10.5 },
  { nome: 'Água sanitária', ph: 12 },
]
function cor(ph: number) {
  if (ph < 3) return { nome: 'vermelho', css: 'color-mix(in srgb, var(--color-coral) 85%, black)' }
  if (ph < 5) return { nome: 'rosa', css: 'color-mix(in srgb, var(--color-coral) 55%, white)' }
  if (ph < 7.5) return { nome: 'roxo', css: 'color-mix(in srgb, var(--color-azul) 45%, var(--color-coral))' }
  if (ph < 9) return { nome: 'azul', css: 'var(--color-azul)' }
  if (ph < 11) return { nome: 'verde', css: 'var(--color-verde)' }
  return { nome: 'amarelo', css: 'var(--color-amarelo-escuro)' }
}

export default function RepolhoRoxo() {
  const [i, setI] = useState<number | null>(null)
  const a = i === null ? null : AMOSTRAS[i]
  const c = a ? cor(a.ph) : { nome: 'roxo', css: 'color-mix(in srgb, var(--color-azul) 45%, var(--color-coral))' }
  const tipo = a ? (a.ph < 6.8 ? 'ácida' : a.ph > 7.2 ? 'básica' : 'neutra') : ''
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O indicador de repolho roxo</p>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 60 80" className="h-28 w-auto shrink-0" role="img" aria-label={`Copo com cor ${c.nome}`}>
          <path d="M8 6 L52 6 L46 76 L14 76 Z" fill="var(--color-fundo)" stroke="var(--color-borda)" strokeWidth={2} />
          <path d="M11 30 L49 30 L46 76 L14 76 Z" fill={c.css} className="transition-all duration-700" />
        </svg>
        <p className="text-sm">Pingue algumas gotas de suco de repolho roxo em cada amostra. A cor revela se ela é ácida, neutra ou básica.</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Amostra">
        {AMOSTRAS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a ? <>{a.nome}: a cor ficou <strong>{c.nome}</strong>. A amostra é <strong>{tipo}</strong> (pH perto de {a.ph.toLocaleString('pt-BR')}). Escala do repolho: vermelho e rosa = ácido, roxo = neutro, azul e verde = básico, amarelo = muito básico.</> : 'Escolha uma amostra. Antes de tocar, tente adivinhar: ácida ou básica?'}
      </p>
    </div>
  )
}
