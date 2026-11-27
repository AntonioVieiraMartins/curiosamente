import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Plano A: R$ 20 fixos + R$ 3 por GB. Plano B: R$ 50 fixos + R$ 1 por GB. Cruzam-se em 15 GB.
const A = (g: number) => 20 + 3 * g
const B = (g: number) => 50 + g
export default function PlanosDeCelular() {
  const [g, setG] = useState(8)
  const x = (v: number) => 30 + (v / 30) * 270
  const y = (v: number) => 170 - (v / 110) * 150
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dois planos de celular</p>
      <svg viewBox="0 0 320 190" className="mt-3 w-full" role="img" aria-label="Retas do custo dos planos A e B conforme os gigabytes usados">
        <line x1={30} y1={170} x2={305} y2={170} stroke="var(--color-suave)" />
        <line x1={30} y1={15} x2={30} y2={170} stroke="var(--color-suave)" />
        <line x1={x(0)} y1={y(A(0))} x2={x(30)} y2={y(A(30))} stroke="var(--color-coral)" strokeWidth={2.5} />
        <line x1={x(0)} y1={y(B(0))} x2={x(30)} y2={y(B(30))} stroke="var(--color-azul)" strokeWidth={2.5} />
        <circle cx={x(15)} cy={y(65)} r={5} fill="none" stroke="var(--color-verde)" strokeWidth={2.5} />
        <line x1={x(g)} y1={15} x2={x(g)} y2={170} stroke="var(--color-texto)" strokeDasharray="4 3" />
        <circle cx={x(g)} cy={y(A(g))} r={4} fill="var(--color-coral)" />
        <circle cx={x(g)} cy={y(B(g))} r={4} fill="var(--color-azul)" />
        <text x={x(30) - 4} y={y(A(30)) + 14} textAnchor="end" fontSize="11" fill="var(--color-coral)">A</text>
        <text x={x(30) - 4} y={y(B(30)) - 6} textAnchor="end" fontSize="11" fill="var(--color-azul)">B</text>
        <text x={x(15) + 8} y={y(65) + 16} fontSize="11" fill="var(--color-verde)">15 GB, R$ 65</text>
      </svg>
      <Deslizante rotulo="Gigabytes por mês" valor={g} min={0} max={30} passo={1} aoMudar={setG} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A (R$ 20 + R$ 3 por GB): <strong>R$ {A(g)}</strong>. B (R$ 50 + R$ 1 por GB): <strong>R$ {B(g)}</strong>.{' '}
        {A(g) < B(g) ? 'Com esse uso, o plano A é mais barato.' : A(g) > B(g) ? 'Com esse uso, o plano B é mais barato.' : 'Empate! Esse é o ponto onde as retas se cruzam.'}
      </p>
    </div>
  )
}
