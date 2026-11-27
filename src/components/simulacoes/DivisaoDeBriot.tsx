import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Dispositivo de Briot-Ruffini: divide p(x) = x³ − 6x² + 11x − 6 por (x − r). O resto é p(r) (teorema do resto).
const P = [1, -6, 11, -6]

export default function DivisaoDeBriot() {
  const [r, setR] = useState(1)
  const linha: number[] = [P[0]]
  for (let i = 1; i < P.length; i++) linha.push(P[i] + r * linha[i - 1])
  const resto = linha[linha.length - 1]
  const quoc = linha.slice(0, -1)
  const pr = P.reduce((s, v) => s * r + v, 0)
  const sg = (v: number) => (v < 0 ? `− ${-v}` : `+ ${v}`)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dividir x³ − 6x² + 11x − 6 por (x − r)</p>
      <div className="mt-3"><Deslizante rotulo="r" valor={r} min={-3} max={5} aoMudar={setR} /></div>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-fundo p-3">
        <table className="mx-auto border-separate border-spacing-x-3 border-spacing-y-1 text-center font-mono text-sm">
          <tbody>
            <tr><td className="border-r-2 border-texto pr-3 text-suave">{r}</td>{P.map((v, i) => <td key={i}>{v}</td>)}</tr>
            <tr><td className="border-r-2 border-texto pr-3" />{P.map((_, i) => <td key={i} className="text-suave">{i === 0 ? '' : `×${r} ↗`}</td>)}</tr>
            <tr><td className="border-r-2 border-texto pr-3 text-suave">resultado</td>{linha.map((v, i) => <td key={i} className={i === linha.length - 1 ? 'font-bold text-coral' : 'font-bold text-azul-texto'}>{v}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Quociente: <strong>{quoc[0]}x² {sg(quoc[1])}x {sg(quoc[2])}</strong>. Resto: <strong>{resto}</strong>.
        Conferindo pelo teorema do resto: p({r}) = {pr}.{' '}
        {resto === 0 ? <>Resto 0: <strong>{r} é raiz</strong> e (x − {r}) é fator de p(x).</> : <>Resto diferente de 0: {r} não é raiz. (As raízes são 1, 2 e 3.)</>}
      </p>
    </div>
  )
}
