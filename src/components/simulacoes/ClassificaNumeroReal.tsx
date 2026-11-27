import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Em quais conjuntos cada número mora: naturais, inteiros, racionais, irracionais
const numeros = [
  { t: '7', nat: true, int: true, rac: true, nota: 'É natural, e todo natural é inteiro e racional.' },
  { t: '0', nat: true, int: true, rac: true, nota: 'O zero entra nos naturais (na convenção usada aqui).' },
  { t: '−3', nat: false, int: true, rac: true, nota: 'Negativo inteiro: não é natural.' },
  { t: '1/2', nat: false, int: false, rac: true, nota: 'É uma razão de inteiros: 0,5.' },
  { t: '0,75', nat: false, int: false, rac: true, nota: 'Decimal finito: 3/4.' },
  { t: '0,333…', nat: false, int: false, rac: true, nota: 'Dízima periódica: é 1/3.' },
  { t: '√9', nat: true, int: true, rac: true, nota: '√9 = 3, que é natural.' },
  { t: '√2', nat: false, int: false, rac: false, nota: 'Irracional: decimal infinito sem repetição (1,41421356…).' },
  { t: 'π', nat: false, int: false, rac: false, nota: 'Irracional: 3,14159265…' },
  { t: '−√5', nat: false, int: false, rac: false, nota: 'Irracional: raiz não exata, com sinal negativo.' },
  { t: '1,010010001…', nat: false, int: false, rac: false, nota: 'Irracional: os zeros aumentam sempre, sem período.' },
]

export default function ClassificaNumeroReal() {
  const [i, setI] = useState(7)
  const n = numeros[i]
  const conj = [
    { nome: 'Naturais', ok: n.nat },
    { nome: 'Inteiros', ok: n.int },
    { nome: 'Racionais', ok: n.rac },
    { nome: 'Irracionais', ok: !n.rac },
  ]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Onde mora cada número?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {numeros.map((x, k) => (
          <button key={x.t} type="button" className={`min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${k === i ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`} onClick={() => setI(k)}>{x.t}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-live="polite">
        {conj.map((c) => (
          <div key={c.nome} className={`rounded-2xl border-2 p-3 text-center text-[15px] font-semibold ${c.ok ? 'border-verde text-verde' : 'border-borda text-suave'}`}>
            {c.nome}
            <div className="text-sm font-normal">{c.ok ? 'sim' : 'não'}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]"><strong>{n.t}</strong>: {n.nota}</p>
    </div>
  )
}
