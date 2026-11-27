import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Método da adição: x + y = S e x − y = D. Somando as equações, o y some e sobra 2x = S + D.
const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')
export default function SomaDasEquacoes() {
  const [s, setS] = useState(20)
  const [d, setD] = useState(6)
  const x = (s + d) / 2
  const y = (s - d) / 2
  const k = 280 / Math.max(s, 1)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Somando as equações</p>
      <svg viewBox="0 0 320 90" className="mt-3 w-full" role="img" aria-label="Barra de tamanho S dividida em x e y; x passa y por D">
        <rect x={20} y={10} width={Math.max(0, x * k)} height={26} rx={4} fill="var(--color-azul)" opacity="0.7" />
        <rect x={20 + Math.max(0, x * k)} y={10} width={Math.max(0, y * k)} height={26} rx={4} fill="var(--color-coral)" opacity="0.7" />
        <text x={24} y={28} fontSize="12" fill="var(--color-texto)">x = {fmt(x)}</text>
        <text x={24 + Math.max(0, x * k)} y={28} fontSize="12" fill="var(--color-texto)">y = {fmt(y)}</text>
        <text x={20} y={62} fontSize="12" fill="var(--color-suave)">x + y = {s}  (barra inteira)</text>
        <text x={20} y={80} fontSize="12" fill="var(--color-suave)">x − y = {d}  (quanto o azul passa do coral)</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Soma x + y" valor={s} min={4} max={30} passo={1} aoMudar={setS} />
        <Deslizante rotulo="Diferença x − y" valor={d} min={0} max={20} passo={1} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Somando: (x + y) + (x − y) = {s} + {d}, ou seja, 2x = {s + d} e <strong>x = {fmt(x)}</strong>. O y desapareceu na soma. Depois, y = {s} − {fmt(x)} = <strong>{fmt(y)}</strong>.
      </p>
    </div>
  )
}
