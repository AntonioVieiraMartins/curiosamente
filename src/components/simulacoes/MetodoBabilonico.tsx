import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Método dos babilônios (de Heron): a nova estimativa é a média entre x e n dividido por x
const alvos = [2, 3, 5, 10]

export default function MetodoBabilonico() {
  const [n, setN] = useState(2)
  const [passos, setPassos] = useState(0)
  const valores = [n]
  for (let i = 0; i < passos; i++) { const x = valores[valores.length - 1]; valores.push((x + n / x) / 2) }
  const certo = Math.sqrt(n)
  const mudar = (a: number) => { setN(a); setPassos(0) }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Método dos babilônios: a média que vai chegando</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {alvos.map((a) => (
          <button key={a} type="button" onClick={() => mudar(a)} aria-pressed={a === n}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${a === n ? 'border-azul bg-azul/20' : 'border-borda bg-superficie'}`}>√{a}</button>
        ))}
      </div>
      <ul className="mt-3 space-y-1 text-[15px]">
        {valores.map((v, k) => (
          <li key={k}>{k === 0 ? 'Chute inicial' : `Passo ${k}`}: <strong>{v.toLocaleString('pt-BR', { maximumFractionDigits: 8 })}</strong> <span className="text-suave">(erro {Math.abs(v - certo).toExponential(1).replace('.', ',')})</span></li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => setPassos((p) => Math.min(p + 1, 6))} className="min-h-11 rounded-full bg-texto px-5 text-[14px] font-semibold text-white">Mais um passo</button>
        <button type="button" onClick={() => setPassos(0)} className="min-h-11 rounded-full border border-borda bg-superficie px-5 text-[14px] font-semibold">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A regra: nova estimativa = (x + {n} ÷ x) ÷ 2. Se x está alto, {n} ÷ x está baixo, e a média cai no meio. Em poucos passos, o erro some: o número de casas certas cerca de dobra a cada passo.
      </p>
    </div>
  )
}
