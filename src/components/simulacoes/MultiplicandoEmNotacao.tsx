import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// (a × 10^m) · (b × 10^n) = (a · b) × 10^(m + n), e depois ajusta para m ficar entre 1 e 10
export default function MultiplicandoEmNotacao() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const [m, setM] = useState(5)
  const [n, setN] = useState(3)
  const prod = Math.round(a * b * 10) / 10
  const soma = m + n
  const ajuste = prod >= 10 ? 1 : 0
  const final = prod / 10 ** ajuste
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Multiplicando em notação científica</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="a" valor={a} min={1} max={9} passo={1} aoMudar={setA} />
        <Deslizante rotulo="Expoente m" valor={m} min={-6} max={9} passo={1} aoMudar={setM} />
        <Deslizante rotulo="b" valor={b} min={1} max={9} passo={1} aoMudar={setB} />
        <Deslizante rotulo="Expoente n" valor={n} min={-6} max={9} passo={1} aoMudar={setN} />
      </div>
      <ol className="mt-3 space-y-1 text-[15px]">
        <li>1. Multiplique as partes: {a} · {b} = <strong>{prod.toLocaleString('pt-BR')}</strong>.</li>
        <li>2. Some os expoentes: {m} + {n} = <strong>{soma}</strong>.</li>
        <li>3. Junte: {prod.toLocaleString('pt-BR')} × 10^{soma}.</li>
        <li>4. {ajuste ? <>O número antes do 10 passou de 10, então ajuste: {prod.toLocaleString('pt-BR')} = {final.toLocaleString('pt-BR')} × 10, e o expoente sobe para {soma + 1}. Resultado: <strong>{final.toLocaleString('pt-BR')} × 10^{soma + 1}</strong>.</> : <>Já está entre 1 e 10. Resultado: <strong>{prod.toLocaleString('pt-BR')} × 10^{soma}</strong>.</>}</li>
      </ol>
    </div>
  )
}
