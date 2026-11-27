import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Arquimedes: empuxo = peso do líquido deslocado. Se o bloco é menos denso que o líquido, flutua.
const liquidos = [
  { nome: 'Água doce', rho: 1000 },
  { nome: 'Água do mar', rho: 1025 },
  { nome: 'Óleo', rho: 900 },
  { nome: 'Mercúrio', rho: 13600 },
]

export default function EmpuxoNoBloco() {
  const [rb, setRb] = useState(600)
  const [i, setI] = useState(0)
  const rl = liquidos[i].rho
  const V = 0.001 // m³ (1 litro)
  const g = 9.8
  const peso = rb * V * g
  const flutua = rb < rl
  const fracao = flutua ? rb / rl : 1
  const empuxo = flutua ? peso : rl * V * g
  const lado = 70
  const nivel = 55
  const topo = nivel - lado * (1 - fracao) // bloco com parte fora
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Bloco de 1 litro num líquido</p>
      <svg viewBox="0 0 290 140" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Bloco flutuando ou afundando">
        <rect x={60} y={nivel} width={170} height={80} fill="var(--color-azul)" fillOpacity="0.2" />
        <line x1={60} y1={nivel} x2={230} y2={nivel} stroke="var(--color-azul)" strokeWidth="2" />
        <rect x={110} y={flutua ? topo : 120 - lado + 10} width={70} height={lado} rx={3} fill="var(--color-coral)" fillOpacity="0.7" />
        <text x={145} y={136} fontSize="8" textAnchor="middle" fill="var(--color-suave)">{liquidos[i].nome}</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Densidade do bloco: ${rb} kg/m³`} valor={rb} min={100} max={14000} passo={100} cor="coral" aoMudar={setRb} />
        <label className="block text-sm font-semibold">Líquido
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {liquidos.map((l, k) => (<option key={l.nome} value={k}>{l.nome} ({l.rho} kg/m³)</option>))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Peso do bloco: {br(peso, 1)} N. Empuxo máximo (bloco todo dentro): {br(rl * V * g, 1)} N.{' '}
        {flutua
          ? `Como o bloco é menos denso que o líquido, ele flutua com ${br(fracao * 100, 0)}% do volume dentro: aí o empuxo (${br(empuxo, 1)} N) iguala o peso.`
          : 'O bloco é mais denso que o líquido (ou igual), então o empuxo máximo não segura o peso e ele afunda.'}
      </p>
    </div>
  )
}
