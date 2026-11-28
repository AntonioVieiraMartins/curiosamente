import { useState } from 'react'
import { cartao } from '../ui/estilos'
import PlanoFuncao from './PlanoFuncao'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// f(x) = log_b(x − h): a base decide se sobe ou desce; h empurra a assíntota vertical (e o domínio) para o lado
const BASES = [
  { b: 2, nome: '2' },
  { b: 10, nome: '10' },
  { b: 0.5, nome: '1/2' },
]

export default function GraficoDoLogaritmo() {
  const [b, setB] = useState(2)
  const [h, setH] = useState(0)
  const f = (x: number) => (x - h > 0 ? Math.log(x - h) / Math.log(b) : NaN)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O gráfico de f(x) = log na base b de (x − h)</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Base">
        {BASES.map((q) => (
          <button key={q.nome} type="button" aria-pressed={b === q.b} onClick={() => setB(q.b)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${b === q.b ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>base {q.nome}</button>
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Deslocamento h" valor={h} min={-2} max={4} aoMudar={setH} />
      </div>
      <PlanoFuncao
        curvas={[{ f, cor: 'var(--color-azul)' }]}
        xmin={-3} xmax={10} ymin={-4} ymax={4}
        pontos={[
          // a assíntota vertical, desenhada como uma fileira de pontos
          ...[-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((y) => ({ x: h, y, cor: 'var(--color-coral)' })),
          { x: h + 1, y: 0, cor: 'var(--color-azul)', rotulo: `(${br(h + 1, 0)} ; 0)` },
        ]}
        rotuloAlt={`Gráfico do logaritmo de base ${b} deslocado ${h} unidades`}
      />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Domínio: <strong>x &gt; {br(h, 0)}</strong> (o que está dentro do log precisa ser positivo). Assíntota vertical: a reta <strong>x = {br(h, 0)}</strong>. O gráfico corta o eixo x em x = {br(h + 1, 0)}, onde o log vale 0. Com base {b === 0.5 ? '1/2 (menor que 1), a função desce' : `${b} (maior que 1), a função sobe`}.
      </p>
    </div>
  )
}
