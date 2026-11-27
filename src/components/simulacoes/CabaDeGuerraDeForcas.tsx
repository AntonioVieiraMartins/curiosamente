import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Força resultante: duas forças em linha, uma para cada lado, sobre um bloco de 10 kg
export default function CabaDeGuerraDeForcas() {
  const [esq, setEsq] = useState(30)
  const [dir, setDir] = useState(50)
  const m = 10
  const R = dir - esq
  const a = R / m
  const lado = R === 0 ? 'equilíbrio: o bloco não muda de velocidade' : R > 0 ? 'o bloco acelera para a direita' : 'o bloco acelera para a esquerda'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Força resultante</p>
      <svg viewBox="0 0 290 70" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Bloco puxado para os dois lados">
        <rect x={115} y={20} width={60} height={34} rx={5} fill="var(--color-azul)" fillOpacity="0.45" />
        <line x1={115} y1={37} x2={115 - esq * 1.8} y2={37} stroke="var(--color-coral)" strokeWidth="4" />
        <line x1={175} y1={37} x2={175 + dir * 1.8} y2={37} stroke="var(--color-verde)" strokeWidth="4" />
        <text x={8} y={14} fontSize="8" fill="var(--color-suave)">esquerda: {esq} N</text>
        <text x={282} y={14} fontSize="8" textAnchor="end" fill="var(--color-suave)">direita: {dir} N</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Força para a esquerda: ${esq} N`} valor={esq} min={0} max={60} passo={5} cor="coral" aoMudar={setEsq} />
        <Controle rotulo={`Força para a direita: ${dir} N`} valor={dir} min={0} max={60} passo={5} cor="verde" aoMudar={setDir} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Resultante = {dir} − {esq} = <strong>{R} N</strong>. Com 10 kg, a = {R} ÷ 10 = <strong>{br(a, 1)} m/s²</strong>: {lado}.
      </p>
    </div>
  )
}
