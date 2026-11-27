import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Senhas: com repetição, n^k; sem repetição, n!/(n-k)!
const ALFABETOS = [
  { nome: 'Só dígitos (10)', n: 10 },
  { nome: 'Letras minúsculas (26)', n: 26 },
  { nome: 'Letras e dígitos (62)', n: 62 },
  { nome: 'Todos os símbolos (94)', n: 94 },
]

export default function SenhaComRegras() {
  const [i, setI] = useState(0)
  const [k, setK] = useState(4)
  const [repete, setRepete] = useState(true)
  const n = ALFABETOS[i].n
  let total = 1
  for (let j = 0; j < k; j++) total *= repete ? n : Math.max(n - j, 0)
  // supõe 1 bilhão de tentativas por segundo, só para dar escala
  const seg = total / 1e9
  const tempo = seg < 1 ? 'menos de 1 segundo' : seg < 3600 ? `${Math.round(seg / 60) || 1} min` : seg < 86400 * 365 ? `${Math.round(seg / 86400)} dias` : `${(seg / (86400 * 365)).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} anos`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantas senhas existem?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {ALFABETOS.map((a, idx) => (
          <button key={a.nome} type="button" onClick={() => setI(idx)} aria-pressed={idx === i} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${idx === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{a.nome}</button>
        ))}
      </div>
      <div className="mt-3"><Deslizante rotulo="Tamanho da senha" valor={k} min={1} max={14} aoMudar={setK} /></div>
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={repete} onChange={(e) => setRepete(e.target.checked)} className="h-5 w-5 accent-[var(--color-azul)]" /> Pode repetir símbolo
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {repete ? <>{n}<sup>{k}</sup></> : <>{n} × {n - 1} × … ({k} fatores)</>} = <strong>{total.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</strong> senhas.<br />
        Um programa que teste 1 bilhão por segundo levaria, no pior caso: <strong>{total === 0 ? 'senha impossível sem repetir' : tempo}</strong>.
      </p>
    </div>
  )
}
