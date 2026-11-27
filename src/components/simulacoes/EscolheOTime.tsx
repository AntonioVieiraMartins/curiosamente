import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Combinações: a ordem não importa. C(n,p) = n! / (p! (n-p)!)
function comb(n: number, p: number) {
  let r = 1
  for (let i = 1; i <= p; i++) r = (r * (n - p + i)) / i
  return Math.round(r)
}

export default function EscolheOTime() {
  const [n, setN] = useState(6)
  const [p, setP] = useState(3)
  const [sel, setSel] = useState<number[]>([])
  const pp = Math.min(p, n)
  const nomes = ['Ana', 'Beto', 'Carla', 'Davi', 'Eva', 'Filipe', 'Gabi', 'Hugo']
  const alternar = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : s.length < pp ? [...s, i] : s))
  const arranjos = Array.from({ length: pp }, (_, k) => n - k).reduce((a, b) => a * b, 1)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Escolha o time (a ordem não importa)</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Pessoas (n)" valor={n} min={3} max={8} aoMudar={(v) => { setN(v); setSel([]) }} />
        <Deslizante rotulo="Vagas (p)" valor={p} min={1} max={6} aoMudar={(v) => { setP(v); setSel([]) }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {nomes.slice(0, n).map((nome, i) => (
          <button key={nome} type="button" onClick={() => alternar(i)} aria-pressed={sel.includes(i)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${sel.includes(i) ? 'border-verde bg-verde text-white' : 'border-borda bg-superficie'}`}>{nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Escolhidos: {sel.length > 0 ? sel.map((i) => nomes[i]).join(', ') : 'nenhum ainda'}.<br />
        Com ordem importando (fila): {arranjos.toLocaleString('pt-BR')} jeitos. Sem ordem (time): {arranjos.toLocaleString('pt-BR')} ÷ {pp}! = <strong>{comb(n, pp).toLocaleString('pt-BR')} times</strong>.
      </p>
    </div>
  )
}
