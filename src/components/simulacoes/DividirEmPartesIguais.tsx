import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Uma barra de chocolate cortada em partes iguais: tocar num pedaço pinta ou despinta.
// Mostra a fração e como ela se lê (um terço, dois quintos...).
const NUMEROS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez']
const PEDACOS = ['', '', 'meio', 'terço', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo']

function leituraDaFracao(cima: number, baixo: number) {
  const nome = PEDACOS[baixo] ?? `${baixo} avos`
  return `${NUMEROS[cima] ?? cima} ${cima === 1 ? nome : `${nome}s`}`
}

export default function DividirEmPartesIguais() {
  const [partes, setPartes] = useState(4)
  const [pintadas, setPintadas] = useState<boolean[]>([true, false, false, false])
  const n = pintadas.filter(Boolean).length

  function mudarPartes(p: number) {
    setPartes(p)
    setPintadas(Array.from({ length: p }, (_, k) => k === 0))
  }
  function tocar(k: number) {
    setPintadas((v) => v.map((x, i) => (i === k ? !x : x)))
  }

  const largura = 300
  const w = largura / partes
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Corte a barra e pinte os pedaços</p>
      <div className="mt-3">
        <Deslizante rotulo="Em quantas partes iguais" valor={partes} min={2} max={10} aoMudar={mudarPartes} />
      </div>
      <svg viewBox={`0 0 ${largura + 8} 88`} className="mt-3 h-auto w-full" role="img" aria-label={`Barra cortada em ${partes} partes iguais, com ${n} pintadas`}>
        {pintadas.map((p, k) => (
          <rect
            key={k}
            x={4 + k * w}
            y={4}
            width={w}
            height={80}
            fill={p ? 'var(--color-coral)' : 'var(--color-superficie)'}
            stroke="var(--color-texto)"
            strokeWidth={2}
            onClick={() => tocar(k)}
            className="cursor-pointer"
          />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pedaços">
        {pintadas.map((p, k) => (
          <button key={k} type="button" onClick={() => tocar(k)} aria-pressed={p} className={`min-h-11 min-w-11 rounded-full border text-sm font-semibold ${p ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{k + 1}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Fração pintada</p><p className="font-serif text-2xl">{n}/{partes}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Lê-se</p><p className="font-serif text-xl">{leituraDaFracao(n, partes)}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O número de baixo ({partes}) diz em quantas partes iguais a barra foi cortada. O de cima ({n}) diz quantas você pegou.{' '}
        {n === 0 ? 'Sem nenhum pedaço, a fração é zero.' : n === partes ? 'Pintou todos: isso é a barra inteira.' : n * 2 === partes ? 'Repare: é exatamente a metade da barra.' : n * 2 > partes ? 'É mais que a metade da barra.' : 'É menos que a metade da barra.'}
      </p>
    </div>
  )
}
