import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Dízima periódica virando fração: multiplicar por potência de 10 e subtrair
const casos = [
  { nome: '0,333…', passos: ['x = 0,333…', '10x = 3,333…', 'Subtraia: 10x − x = 3,333… − 0,333…', '9x = 3, então x = 3/9 = 1/3'] },
  { nome: '0,2727…', passos: ['x = 0,2727…', '100x = 27,2727…', 'Subtraia: 100x − x = 27', '99x = 27, então x = 27/99 = 3/11'] },
  { nome: '0,999…', passos: ['x = 0,999…', '10x = 9,999…', 'Subtraia: 10x − x = 9', '9x = 9, então x = 1. Sim: 0,999… é igual a 1!'] },
  { nome: '0,1666…', passos: ['x = 0,1666…', '10x = 1,666… e 100x = 16,666…', 'Subtraia: 100x − 10x = 15', '90x = 15, então x = 15/90 = 1/6'] },
]

export default function GeratrizDaDizima() {
  const [i, setI] = useState(0)
  const [p, setP] = useState(1)
  const c = casos[i]
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dízima virando fração</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {casos.map((x, k) => <button key={x.nome} type="button" className={botao(k === i)} onClick={() => { setI(k); setP(1) }}>{x.nome}</button>)}
      </div>
      <ol className="mt-3 space-y-2 text-[15px]">
        {c.passos.slice(0, p).map((t, k) => <li key={k} className="rounded-2xl border border-borda p-3"><strong>Passo {k + 1}.</strong> {t}</li>)}
      </ol>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(false)} disabled={p === 1} onClick={() => setP(p - 1)}>Voltar</button>
        <button type="button" className={botao(true)} disabled={p === c.passos.length} onClick={() => setP(p + 1)}>Próximo passo</button>
      </div>
    </div>
  )
}
