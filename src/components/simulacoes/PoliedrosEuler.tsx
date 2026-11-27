import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Fórmula de Euler: em todo poliedro convexo, vértices − arestas + faces = 2
const SOLIDOS = [
  { nome: 'Tetraedro', v: 4, a: 6, f: 4, faces: '4 triângulos' },
  { nome: 'Cubo', v: 8, a: 12, f: 6, faces: '6 quadrados' },
  { nome: 'Octaedro', v: 6, a: 12, f: 8, faces: '8 triângulos' },
  { nome: 'Dodecaedro', v: 20, a: 30, f: 12, faces: '12 pentágonos' },
  { nome: 'Icosaedro', v: 12, a: 30, f: 20, faces: '20 triângulos' },
  { nome: 'Prisma triangular', v: 6, a: 9, f: 5, faces: '2 triângulos e 3 retângulos' },
  { nome: 'Pirâmide quadrada', v: 5, a: 8, f: 5, faces: '1 quadrado e 4 triângulos' },
  { nome: 'Prisma hexagonal', v: 12, a: 18, f: 8, faces: '2 hexágonos e 6 retângulos' },
]

export default function PoliedrosEuler() {
  const [i, setI] = useState(1)
  const s = SOLIDOS[i]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Conte vértices, arestas e faces</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SOLIDOS.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={i === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${i === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>
            {x.nome}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <p className="rounded-2xl bg-fundo p-3 text-[15px]">vértices (V)<br /><strong className="text-2xl text-azul-texto">{s.v}</strong></p>
        <p className="rounded-2xl bg-fundo p-3 text-[15px]">arestas (A)<br /><strong className="text-2xl text-coral">{s.a}</strong></p>
        <p className="rounded-2xl bg-fundo p-3 text-[15px]">faces (F)<br /><strong className="text-2xl text-verde">{s.f}</strong></p>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {s.nome}: {s.faces}. V − A + F = {s.v} − {s.a} + {s.f} = <strong>{s.v - s.a + s.f}</strong>. Troque de sólido: o resultado nunca muda.
      </p>
    </div>
  )
}
