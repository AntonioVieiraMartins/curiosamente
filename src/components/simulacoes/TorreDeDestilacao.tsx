import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Destilação fracionada do petróleo: faixas aproximadas de temperatura e de tamanho das moléculas (número de carbonos).
const FRACOES = [
  { nome: 'Gases (GLP)', t: 'abaixo de 40 °C', c: '1 a 4 C', uso: 'gás de cozinha, matéria-prima de plásticos' },
  { nome: 'Gasolina e nafta', t: '40 a 200 °C', c: '5 a 12 C', uso: 'combustível de carros, indústria química' },
  { nome: 'Querosene', t: '180 a 270 °C', c: '10 a 16 C', uso: 'combustível de aviões a jato' },
  { nome: 'Diesel', t: '250 a 350 °C', c: '14 a 20 C', uso: 'caminhões, ônibus, geradores' },
  { nome: 'Óleos lubrificantes', t: '350 a 400 °C', c: '20 a 40 C', uso: 'óleo de motor, graxas, parafina' },
  { nome: 'Resíduo (asfalto)', t: 'não evapora', c: 'mais de 40 C', uso: 'asfalto de ruas, impermeabilizantes' },
]

export default function TorreDeDestilacao() {
  const [i, setI] = useState(1)
  const f = FRACOES[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A torre de destilação do petróleo</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-[120px_1fr]">
        <svg viewBox="0 0 100 200" className="mx-auto h-56 w-auto" role="img" aria-label={`Andar da torre: ${f.nome}`}>
          <rect x={25} y={5} width={50} height={190} rx={10} fill="var(--color-fundo)" stroke="var(--color-borda)" strokeWidth={2} />
          {FRACOES.map((x, k) => (
            <rect key={x.nome} x={27} y={8 + k * 31} width={46} height={28} rx={4} fill={k === i ? 'var(--color-azul)' : `color-mix(in srgb, var(--color-coral) ${10 + k * 14}%, white)`} />
          ))}
          <text x={50} y={4} fontSize={8} textAnchor="middle" fill="var(--color-suave)">mais frio</text>
          <text x={50} y={199} fontSize={8} textAnchor="middle" fill="var(--color-suave)">mais quente</text>
        </svg>
        <div className="flex flex-col gap-2" role="group" aria-label="Fração do petróleo">
          {FRACOES.map((x, k) => (
            <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-left text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{f.nome}</strong>: sai na faixa de <strong>{f.t}</strong>, com moléculas de {f.c}. Uso: {f.uso}. O petróleo aquecido vira vapor e sobe pela torre; cada fração condensa no andar onde a temperatura fica abaixo do seu ponto de ebulição. As moléculas pequenas sobem mais. Faixas aproximadas.
      </p>
    </div>
  )
}
