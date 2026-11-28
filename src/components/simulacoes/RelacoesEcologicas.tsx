import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Relações ecológicas: quem ganha (+), quem perde (−) e quem não é afetado (0) em cada par
type Rel = { par: string; a: string; b: string; tipo: string; sinais: [string, string]; explica: string }
const RELACOES: Rel[] = [
  { par: 'Abelha e flor', a: 'abelha', b: 'flor', tipo: 'Mutualismo', sinais: ['+', '+'], explica: 'A abelha leva néctar; a flor é polinizada. Os dois ganham.' },
  { par: 'Líquen (fungo e alga)', a: 'fungo', b: 'alga', tipo: 'Mutualismo obrigatório', sinais: ['+', '+'], explica: 'A alga faz fotossíntese, o fungo dá abrigo e umidade. Separados, quase não sobrevivem.' },
  { par: 'Rêmora e tubarão', a: 'rêmora', b: 'tubarão', tipo: 'Comensalismo', sinais: ['+', '0'], explica: 'A rêmora come os restos do tubarão; o tubarão não ganha nem perde.' },
  { par: 'Orquídea e árvore', a: 'orquídea', b: 'árvore', tipo: 'Epifitismo (inquilinismo)', sinais: ['+', '0'], explica: 'A orquídea usa o tronco como apoio para pegar luz, sem tirar seiva da árvore.' },
  { par: 'Carrapato e cachorro', a: 'carrapato', b: 'cachorro', tipo: 'Parasitismo', sinais: ['+', '−'], explica: 'O carrapato se alimenta do sangue; o cachorro perde e pode adoecer.' },
  { par: 'Onça e capivara', a: 'onça', b: 'capivara', tipo: 'Predação', sinais: ['+', '−'], explica: 'A onça mata e come a capivara.' },
  { par: 'Leão e hiena (a mesma presa)', a: 'leão', b: 'hiena', tipo: 'Competição interespecífica', sinais: ['−', '−'], explica: 'Disputam o mesmo alimento: cada um atrapalha o outro.' },
  { par: 'Formigas de um formigueiro', a: 'operária', b: 'rainha', tipo: 'Sociedade (intraespecífica)', sinais: ['+', '+'], explica: 'Indivíduos da mesma espécie dividem tarefas e vivem juntos.' },
]

export default function RelacoesEcologicas() {
  const [i, setI] = useState(0)
  const [ver, setVer] = useState(false)
  const r = RELACOES[i]
  const cor = (s: string) => (s === '+' ? 'bg-verde text-white' : s === '−' ? 'bg-coral text-white' : 'bg-fundo text-texto')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem ganha e quem perde? Escolha um par e tente adivinhar</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Par de seres vivos">
        {RELACOES.map((x, k) => (
          <button key={x.par} type="button" aria-pressed={k === i} onClick={() => { setI(k); setVer(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.par}</button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        {[r.a, r.b].map((nome, k) => (
          <div key={nome} className="rounded-2xl bg-fundo p-3">
            <p className="text-sm font-semibold capitalize">{nome}</p>
            <p className={`mx-auto mt-2 flex h-12 w-12 items-center justify-center rounded-full text-2xl font-bold ${ver ? cor(r.sinais[k]) : 'bg-superficie text-suave'}`}>{ver ? r.sinais[k] : '?'}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setVer(true)} className="mt-3 min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Revelar</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {ver ? <><strong>{r.tipo}</strong>: {r.explica} (+ ganha, − perde, 0 não é afetado.)</> : 'Pense: cada um dos dois ganha (+), perde (−) ou não é afetado (0)? Depois toque em Revelar.'}
      </p>
    </div>
  )
}
