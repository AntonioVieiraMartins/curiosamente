import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Nível relativo da água ao longo do ano, de forma simplificada (0 a 100). O ritmo real varia por região e por ano.
const nivel = [60, 75, 90, 100, 95, 80, 55, 35, 20, 15, 25, 40]
const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

function fase(m: number) {
  const atual = nivel[m], antes = nivel[(m + 11) % 12]
  if (atual >= 90) return { nome: 'cheia', texto: 'A água cobre grandes áreas. Peixes entram nas matas alagadas para comer e se reproduzir, e aves se alimentam nas margens.' }
  if (atual <= 25) return { nome: 'seca', texto: 'Os campos ficam expostos. Os bichos se concentram perto das lagoas que sobram, e o fogo pode aparecer.' }
  return atual > antes ? { nome: 'enchente', texto: 'A água sobe e espalha nutrientes pela planície.' } : { nome: 'vazante', texto: 'A água baixa, deixando peixes presos em lagoas e pasto fresco para os bichos.' }
}

export default function PulsoDoPantanal() {
  const [m, setM] = useState(3)
  const f = fase(m)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O pulso de água do Pantanal (simplificado)</p>
      <div className="mt-3 flex h-32 items-end gap-1" role="img" aria-label={`Nível da água em ${meses[m]}: ${nivel[m]} de 100`}>
        {nivel.map((v, k) => (
          <div key={k} className="flex-1 rounded-t-md" style={{ height: `${v}%`, background: k === m ? 'var(--color-azul)' : 'var(--color-borda)' }} />
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo={`Mês: ${meses[m]}`} valor={m + 1} min={1} max={12} passo={1} aoMudar={(v) => setM(v - 1)} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{meses[m]}: {f.nome}.</strong> {f.texto}
      </p>
    </div>
  )
}
