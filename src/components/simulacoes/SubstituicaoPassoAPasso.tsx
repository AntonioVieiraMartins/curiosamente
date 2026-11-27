import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Método da substituição, revelando um passo de cada vez
const sistemas = [
  {
    nome: 'x + y = 10 e x − y = 2',
    passos: [
      'Isole x na primeira equação: x = 10 − y.',
      'Substitua na segunda: (10 − y) − y = 2.',
      'Arrume: 10 − 2y = 2, então −2y = −8 e y = 4.',
      'Volte: x = 10 − 4 = 6. Solução: x = 6 e y = 4.',
      'Confira: 6 + 4 = 10 e 6 − 4 = 2. Certo!',
    ],
  },
  {
    nome: 'y = 2x e x + y = 12',
    passos: [
      'A primeira equação já diz quem é y: y = 2x.',
      'Substitua na segunda: x + 2x = 12.',
      'Então 3x = 12 e x = 4.',
      'Volte: y = 2 · 4 = 8. Solução: x = 4 e y = 8.',
      'Confira: 4 + 8 = 12 e 8 é o dobro de 4. Certo!',
    ],
  },
  {
    nome: 'x + 2y = 11 e y = x − 2',
    passos: [
      'A segunda equação já diz quem é y: y = x − 2.',
      'Substitua na primeira: x + 2(x − 2) = 11.',
      'Distribua: x + 2x − 4 = 11, então 3x = 15 e x = 5.',
      'Volte: y = 5 − 2 = 3. Solução: x = 5 e y = 3.',
      'Confira: 5 + 2 · 3 = 11 e 3 = 5 − 2. Certo!',
    ],
  },
]

export default function SubstituicaoPassoAPasso() {
  const [i, setI] = useState(0)
  const [passo, setPasso] = useState(1)
  const s = sistemas[i]
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Substituição passo a passo</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {sistemas.map((_, k) => (
          <button key={k} type="button" className={botao(k === i)} onClick={() => { setI(k); setPasso(1) }}>Sistema {k + 1}</button>
        ))}
      </div>
      <p className="mt-3 rounded-2xl bg-fundo p-4 font-semibold">{s.nome}</p>
      <ol className="mt-3 space-y-2 text-[15px]">
        {s.passos.slice(0, passo).map((p, k) => (
          <li key={k} className="rounded-2xl border border-borda p-3"><strong>Passo {k + 1}.</strong> {p}</li>
        ))}
      </ol>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(false)} onClick={() => setPasso(Math.max(1, passo - 1))} disabled={passo === 1}>Voltar</button>
        <button type="button" className={botao(true)} onClick={() => setPasso(Math.min(s.passos.length, passo + 1))} disabled={passo === s.passos.length}>Próximo passo</button>
      </div>
    </div>
  )
}
