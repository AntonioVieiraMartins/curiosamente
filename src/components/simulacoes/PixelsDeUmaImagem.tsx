import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Uma imagem em tons de cinza é uma matriz de números de 0 (preto) a 9 (branco). Clique para mudar um pixel.
const INICIAL = [
  [9, 9, 9, 9, 9, 9],
  [9, 0, 9, 9, 0, 9],
  [9, 9, 9, 9, 9, 9],
  [0, 9, 9, 9, 9, 0],
  [9, 0, 0, 0, 0, 9],
  [9, 9, 9, 9, 9, 9],
]

export default function PixelsDeUmaImagem() {
  const [m, setM] = useState(INICIAL)
  const mudar = (i: number, j: number) => setM((a) => a.map((l, r) => l.map((v, c) => (r === i && c === j ? (v + 3) % 12 > 9 ? 0 : (v + 3) % 12 : v))))
  const tom = (v: number) => `rgb(${v * 28},${v * 28},${v * 28})`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Imagem e matriz: toque num pixel para mudar o tom</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="grid grid-cols-6 gap-0.5 rounded-xl bg-borda p-0.5" role="group" aria-label="Imagem de 6 por 6 pixels">
          {m.map((l, i) => l.map((v, j) => (
            <button key={`${i}-${j}`} type="button" onClick={() => mudar(i, j)} aria-label={`Linha ${i + 1}, coluna ${j + 1}, valor ${v}`} className="aspect-square min-h-8" style={{ background: tom(v) }} />
          )))}
        </div>
        <div className="overflow-x-auto rounded-xl bg-fundo p-3 font-mono text-sm leading-6" aria-label="A mesma imagem, como números">
          {m.map((l, i) => <div key={i} className="whitespace-pre">[ {l.join('  ')} ]</div>)}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Uma matriz <strong>6 × 6</strong> guarda <strong>36 números</strong>, um por pixel (0 = preto, 9 = branco). Uma foto de celular é a mesma ideia, com milhões de linhas e colunas e três matrizes (vermelho, verde e azul).
      </p>
    </div>
  )
}
