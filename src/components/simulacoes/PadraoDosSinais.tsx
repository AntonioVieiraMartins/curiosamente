import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// O padrão da tabuada: diminuindo o primeiro fator de 1 em 1, o produto anda sempre o mesmo tanto, e cruza o zero
export default function PadraoDosSinais() {
  const [b, setB] = useState(-2)
  const linhas = [3, 2, 1, 0, -1, -2, -3]
  const limite = 9
  const x = (v: number) => 50 + (v / limite) * 50 // em %

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A tabuada continua depois do zero</p>
      <div className="mt-3">
        <Deslizante rotulo="Segundo fator (b)" valor={b} min={-3} max={3} aoMudar={setB} />
      </div>
      <ul className="mt-3 space-y-1.5">
        {linhas.map((a) => {
          const v = a * b
          return (
            <li key={a} className="grid grid-cols-[7.5rem_1fr] items-center gap-2 text-sm">
              <span className="font-mono">{a < 0 ? `(${a})` : a} × {b < 0 ? `(${b})` : b} = <strong>{v}</strong></span>
              <span className="relative h-5 rounded-full bg-fundo" aria-hidden>
                <span className="absolute top-0 h-5 w-px bg-suave" style={{ left: '50%' }} />
                <span className={`absolute top-0.5 h-4 w-4 -translate-x-1/2 rounded-full ${v > 0 ? 'bg-azul' : v < 0 ? 'bg-coral' : 'bg-suave'}`} style={{ left: `${x(v)}%` }} />
              </span>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {b === 0
          ? 'Com b = 0, tudo dá zero: a bolinha não sai do meio.'
          : <>A cada linha, o primeiro fator diminui 1 e o resultado {b < 0 ? 'sobe' : 'desce'} {Math.abs(b)}. O padrão não para no zero: {b < 0 ? 'por isso negativo vezes negativo dá positivo (bolinhas azuis embaixo).' : 'por isso negativo vezes positivo dá negativo (bolinhas vermelhas embaixo).'}</>}
      </p>
    </div>
  )
}
