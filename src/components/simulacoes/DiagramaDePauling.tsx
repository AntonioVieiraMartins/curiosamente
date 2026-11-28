import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Distribuição eletrônica pela ordem do diagrama de Pauling (ordem crescente de energia dos subníveis)
const ORDEM: [string, number][] = [
  ['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6],
  ['5s', 2], ['4d', 10], ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6],
]
const SIMBOLOS = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr']
const altos: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const sobrescrito = (n: number) => [...String(n)].map((c) => altos[c]).join('')

export default function DiagramaDePauling() {
  const [z, setZ] = useState(11)
  let resta = z
  const preenchidos: { sub: string; e: number; cap: number }[] = []
  for (const [sub, cap] of ORDEM) {
    if (resta <= 0) break
    const e = Math.min(cap, resta)
    preenchidos.push({ sub, e, cap })
    resta -= e
  }
  // elétrons por camada (o número antes da letra)
  const camadas: Record<string, number> = {}
  preenchidos.forEach(({ sub, e }) => { camadas[sub[0]] = (camadas[sub[0]] || 0) + e })
  const nomes = ['K', 'L', 'M', 'N', 'O', 'P']
  const maiorCamada = Math.max(...Object.keys(camadas).map(Number))
  const valencia = camadas[String(maiorCamada)]
  const excecao = z === 24 || z === 29

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Distribuição eletrônica pelo diagrama de Pauling</p>
      <div className="mt-3">
        <Deslizante rotulo={`Número atômico Z (${SIMBOLOS[z]})`} valor={z} min={1} max={36} aoMudar={setZ} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Subníveis preenchidos">
        {preenchidos.map(({ sub, e, cap }) => (
          <span key={sub} className={`rounded-xl px-2.5 py-1.5 font-mono text-sm font-semibold ${e === cap ? 'bg-azul text-white' : 'bg-amarelo text-texto'}`}>{sub}{sobrescrito(e)}</span>
        ))}
      </div>
      <p className="mt-3 text-sm">
        Por camada: {Object.keys(camadas).sort().map((n) => `${nomes[Number(n) - 1]} = ${camadas[n]}`).join(' · ')}
      </p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {SIMBOLOS[z]} tem {z} elétrons. Último subnível preenchido: <strong>{preenchidos[preenchidos.length - 1].sub}</strong>. Camada de valência (a mais externa, {nomes[maiorCamada - 1]}): <strong>{valencia} {valencia === 1 ? 'elétron' : 'elétrons'}</strong>. Azul: subnível cheio; amarelo: incompleto.
        {excecao ? ' Atenção: o cromo e o cobre são exceções na vida real; a natureza muda um elétron do 4s para o 3d. O diagrama mostra a regra geral.' : ''}
      </p>
    </div>
  )
}
