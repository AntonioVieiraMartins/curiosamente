import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Tintura de iodo fica azul-escura (quase preta) com amido; com o resto, continua castanho-amarelada.
const AMOSTRAS = [
  { nome: 'Batata crua', amido: true, nota: 'A batata guarda energia como amido.' },
  { nome: 'Farinha de trigo', amido: true, nota: 'Quase toda a farinha é amido.' },
  { nome: 'Açúcar de mesa', amido: false, nota: 'Sacarose é açúcar pequeno, não é amido.' },
  { nome: 'Clara de ovo', amido: false, nota: 'É quase só proteína e água.' },
  { nome: 'Óleo de cozinha', amido: false, nota: 'É lipídio.' },
  { nome: 'Pão', amido: true, nota: 'Feito de farinha: tem amido.' },
  { nome: 'Papel sulfite', amido: true, nota: 'Muitos papéis recebem amido na fabricação. Papel é celulose, mas o iodo não muda de cor com a celulose.' },
]

export default function TesteDoIodo() {
  const [i, setI] = useState<number | null>(null)
  const a = i === null ? null : AMOSTRAS[i]
  const cor = a?.amido ? 'color-mix(in srgb, var(--color-azul) 70%, black)' : 'color-mix(in srgb, var(--color-amarelo-escuro) 70%, white)'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pingue iodo: tem amido?</p>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 80 60" className="h-20 w-auto shrink-0" role="img" aria-label={a ? `Mancha ${a.amido ? 'azul-escura' : 'castanha'}` : 'Prato vazio'}>
          <ellipse cx={40} cy={30} rx={36} ry={22} fill="var(--color-fundo)" stroke="var(--color-borda)" />
          {a && <ellipse cx={40} cy={30} rx={16} ry={10} fill={cor} className="transition-all duration-700" />}
        </svg>
        <p className="text-sm">O iodo é castanho. Em contato com o <strong>amido</strong>, ele se encaixa dentro das espirais da molécula e a mancha fica azul-escura, quase preta.</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Amostra">
        {AMOSTRAS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a ? <><strong>{a.amido ? 'Ficou azul-escuro: tem amido.' : 'Continuou castanho: sem amido.'}</strong> {a.nota}</> : 'Escolha um alimento e pense antes: vai ficar escuro?'}
      </p>
    </div>
  )
}
