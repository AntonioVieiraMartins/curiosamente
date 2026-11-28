import { useState } from 'react'
import { cartao } from '../ui/estilos'

// O caminho do sangue e do filtrado num néfron, em quatro paradas (simplificado).
// Os números são por dia, para os dois rins juntos, e são aproximados.
const PARADAS = [
  { nome: 'Glomérulo (filtração)', texto: 'O sangue chega com pressão a um novelo de capilares. Água, sais, glicose e ureia passam para a cápsula. Células do sangue e proteínas grandes ficam no sangue.', agua: 180, glicose: 180, ureia: 50, sal: 1500, proteina: 0 },
  { nome: 'Túbulo proximal (reabsorção)', texto: 'Quase toda a glicose e a maior parte da água e do sal voltam para o sangue. Nada de útil deve se perder.', agua: 60, glicose: 0, ureia: 30, sal: 500, proteina: 0 },
  { nome: 'Alça de Henle', texto: 'A alça cria uma região bem salgada em volta, que ajuda a puxar mais água para fora do túbulo depois.', agua: 20, glicose: 0, ureia: 30, sal: 150, proteina: 0 },
  { nome: 'Túbulo distal e ducto coletor (ajuste fino)', texto: 'Aqui agem os hormônios: o ADH decide quanta água volta, e a aldosterona, quanto sal. Sobra a urina, que segue para a bexiga.', agua: 1.5, glicose: 0, ureia: 25, sal: 10, proteina: 0 },
]
const ROTULOS: [keyof (typeof PARADAS)[number], string, string][] = [
  ['agua', 'Água', 'L'],
  ['glicose', 'Glicose', 'g'],
  ['ureia', 'Ureia', 'g'],
  ['sal', 'Sal', 'g'],
  ['proteina', 'Proteína', 'g'],
]

export default function NefronPassoAPasso() {
  const [k, setK] = useState(0)
  const p = PARADAS[k]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O que ainda está no tubo do néfron (por dia)</p>
      <ol className="mt-3 flex flex-wrap gap-2" aria-label="Paradas do néfron">
        {PARADAS.map((x, i) => (
          <li key={x.nome}>
            <button type="button" aria-pressed={i === k} onClick={() => setK(i)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${i === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{i + 1}. {x.nome.split(' (')[0]}</button>
          </li>
        ))}
      </ol>
      <ul className="mt-3 space-y-2">
        {ROTULOS.map(([chave, nome, un]) => {
          const v = p[chave] as number
          const ini = PARADAS[0][chave] as number
          return (
            <li key={chave}>
              <p className="text-sm font-semibold">{nome}: {v.toLocaleString('pt-BR')} {un}{ini > 0 && k > 0 ? ` (${Math.round((v / ini) * 100)}% do que foi filtrado)` : ''}</p>
              <div className="h-3 overflow-hidden rounded-full bg-fundo"><div className="h-full transition-all duration-500" style={{ width: `${ini > 0 ? Math.max(1, (v / ini) * 100) : 0}%`, background: chave === 'ureia' ? 'var(--color-coral)' : 'var(--color-azul)' }} /></div>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{p.nome}.</strong> {p.texto} Repare na ureia: ela é o lixo que precisa sair, e quase metade dela fica na urina. Valores aproximados.
      </p>
      <button type="button" onClick={() => setK((k + 1) % PARADAS.length)} className="mt-3 min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">{k === PARADAS.length - 1 ? 'Voltar ao começo' : 'Próxima parada'}</button>
    </div>
  )
}
