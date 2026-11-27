import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Busca binária: a cada palpite no meio, descarta-se metade das possibilidades. Para 1 a 100, no máximo 7 palpites.
export default function BuscaBinariaJogo() {
  const [segredo, setSegredo] = useState(37)
  const [palpites, setPalpites] = useState<{ chute: number; res: 'menor' | 'maior' | 'acertou' }[]>([])
  const [lo, hi] = palpites.reduce<[number, number]>(([a, b], p) => (p.res === 'maior' ? [p.chute + 1, b] : p.res === 'menor' ? [a, p.chute - 1] : [a, b]), [1, 100])
  const acabou = palpites.some((p) => p.res === 'acertou')
  const chute = Math.floor((lo + hi) / 2)

  const palpitar = () => {
    const res = chute === segredo ? 'acertou' : chute < segredo ? 'maior' : 'menor'
    setPalpites((l) => [...l, { chute, res }])
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Adivinhar um número de 1 a 100</p>
      <div className="mt-3"><Deslizante rotulo="Número secreto" valor={segredo} min={1} max={100} aoMudar={(v) => { setSegredo(v); setPalpites([]) }} /></div>
      <div className="mt-3 h-6 w-full rounded-full bg-borda" aria-label={`Faixa possível: de ${lo} a ${hi}`}>
        <div className="relative h-6 rounded-full bg-azul" style={{ marginLeft: `${((lo - 1) / 100) * 100}%`, width: `${((hi - lo + 1) / 100) * 100}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={palpitar} disabled={acabou} className={botaoPrimario}>Palpitar no meio ({chute})</button>
        <button type="button" onClick={() => setPalpites([])} className={botaoSecundario}>Recomeçar</button>
      </div>
      <ol className="mt-3 list-decimal space-y-0.5 rounded-2xl bg-fundo p-4 pl-8 text-sm">
        {palpites.length === 0 ? <li className="list-none">Nenhum palpite ainda.</li> : palpites.map((p, i) => <li key={i}>{p.chute}: {p.res === 'acertou' ? 'acertou!' : p.res === 'maior' ? 'o segredo é maior' : 'o segredo é menor'}</li>)}
      </ol>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {acabou ? <>Achou em <strong>{palpites.length} palpites</strong>. Procurando um por um (1, 2, 3...) seriam {segredo}. A busca binária corta o que falta ao meio a cada palpite: 100 → 50 → 25 → 12 → 6 → 3 → 1, no máximo 7 palpites. Com 1 milhão de itens, só 20.</> : <>Ainda restam <strong>{hi - lo + 1}</strong> números possíveis (de {lo} a {hi}).</>}
      </p>
    </div>
  )
}
