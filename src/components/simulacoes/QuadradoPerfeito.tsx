import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Raiz quadrada: o lado de um quadrado cuja área é n
export default function QuadradoPerfeito() {
  const [area, setArea] = useState(25)
  const lado = Math.sqrt(area)
  const inteiro = Number.isInteger(lado)
  const base = Math.floor(lado)
  const celula = 220 / Math.max(12, Math.ceil(lado))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Qual o lado de um quadrado de área {area}?</p>
      <svg viewBox="0 0 240 240" className="mx-auto mt-3 w-full max-w-[260px]" role="img" aria-label={`Quadrado de área ${area} e lado ${lado.toFixed(2)}`}>
        {Array.from({ length: base * base }, (_, k) => (
          <rect key={k} x={10 + (k % base) * celula} y={10 + Math.floor(k / base) * celula} width={celula - 1} height={celula - 1} fill="var(--color-verde)" opacity="0.7" />
        ))}
        {!inteiro && <rect x={10} y={10} width={lado * celula} height={lado * celula} fill="none" stroke="var(--color-coral)" strokeWidth="2" strokeDasharray="4 3" />}
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Área (quadradinhos)" valor={area} min={1} max={144} passo={1} aoMudar={setArea} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {inteiro
          ? <>√{area} = <strong>{lado}</strong>, porque {lado} · {lado} = {area}. É um <strong>quadrado perfeito</strong>: o lado é inteiro.</>
          : <>√{area} ≈ <strong>{lado.toLocaleString('pt-BR', { maximumFractionDigits: 3 })}</strong>. Não é um quadrado perfeito: o lado está entre {base} e {base + 1}, porque {base}² = {base * base} e {base + 1}² = {(base + 1) ** 2}.</>}
      </p>
    </div>
  )
}
