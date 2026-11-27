import { useState } from 'react'
import { cartao } from '../ui/estilos'

const nutrientes = [
  { nome: 'Amido (pão, arroz)', passos: ['Boca: amilase salivar quebra o amido em pedaços menores.', 'Estômago: a amilase para, pois o ácido a desativa.', 'Intestino: amilase do pâncreas e enzimas da parede terminam o trabalho.'], final: 'glicose, que vai para o sangue' },
  { nome: 'Proteína (carne, ovo, feijão)', passos: ['Boca: só é triturada, ainda sem enzima.', 'Estômago: ácido e pepsina cortam as proteínas em pedaços.', 'Intestino: tripsina e outras proteases, com enzimas da parede, deixam peças pequenas.'], final: 'aminoácidos, que vão para o sangue' },
  { nome: 'Gordura (óleo, manteiga)', passos: ['Boca: quase nada acontece.', 'Estômago: é misturada e começa a ser separada em gotas.', 'Intestino: a bile quebra as gotas em gotinhas, e a lipase do pâncreas corta as gorduras.'], final: 'ácidos graxos e glicerol, que seguem em grande parte pelo sistema linfático' },
]

export default function QuemDigereOQue() {
  const [i, setI] = useState(0)
  const n = nutrientes[i]
  const botao = 'min-h-[44px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem digere o quê?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {nutrientes.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} className={`${botao} ${k === i ? 'bg-fundo text-texto' : ''}`}>{x.nome}</button>
        ))}
      </div>
      <ol aria-live="polite" className="mt-3 space-y-2 rounded-2xl bg-fundo p-4 text-[15px]">
        {n.passos.map((p) => <li key={p}>{p}</li>)}
        <li><strong>Resultado final:</strong> {n.final}.</li>
      </ol>
    </div>
  )
}
