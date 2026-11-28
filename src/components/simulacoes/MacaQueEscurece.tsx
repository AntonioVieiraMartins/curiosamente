import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Escurecimento enzimático: a enzima polifenoloxidase usa o oxigênio do ar. Velocidades relativas ilustrativas.
const TRATAMENTOS = [
  { nome: 'Nada (no ar)', vel: 1, por: 'A enzima trabalha à vontade com o oxigênio do ar.' },
  { nome: 'Suco de limão', vel: 0.15, por: 'O ácido baixa o pH e a vitamina C reage com o oxigênio antes: a enzima quase para.' },
  { nome: 'Mergulhada na água', vel: 0.3, por: 'A água atrapalha a chegada do oxigênio.' },
  { nome: 'Na geladeira', vel: 0.4, por: 'O frio deixa a enzima mais lenta.' },
  { nome: 'Fervida por 1 minuto', vel: 0.05, por: 'O calor desnaturou a enzima (por isso maçã cozida não escurece assim).' },
]

export default function MacaQueEscurece() {
  const [i, setI] = useState(0)
  const [min, setMin] = useState(30)
  const tr = TRATAMENTOS[i]
  const escuro = Math.min(1, (min / 60) * tr.vel)
  const cor = `color-mix(in srgb, var(--color-amarelo-escuro) ${Math.round(escuro * 80)}%, var(--color-amarelo))`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A maçã cortada que escurece</p>
      <svg viewBox="0 0 160 110" className="mx-auto mt-3 h-auto w-full max-w-[220px]" role="img" aria-label={`Maçã ${Math.round(escuro * 100)}% escurecida`}>
        <path d="M80 15 C 30 10, 15 60, 40 90 C 55 108, 70 100, 80 96 C 90 100, 105 108, 120 90 C 145 60, 130 10, 80 15 Z" fill="var(--color-coral)" />
        <path d="M80 22 C 40 18, 28 60, 48 84 C 60 98, 72 92, 80 89 C 88 92, 100 98, 112 84 C 132 60, 120 18, 80 22 Z" fill={cor} className="transition-all duration-500" />
        <ellipse cx={72} cy={55} rx={3} ry={6} fill="var(--color-texto)" />
        <ellipse cx={88} cy={55} rx={3} ry={6} fill="var(--color-texto)" />
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Tratamento">
        {TRATAMENTOS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <Deslizante rotulo="Minutos depois de cortar" valor={min} min={0} max={120} passo={10} aoMudar={setMin} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Escurecimento: <strong>{Math.round(escuro * 100)}%</strong>. {tr.por} Ao cortar a maçã, as células se rompem e a enzima encontra substâncias da fruta (os polifenóis) e o oxigênio, formando pigmentos marrons. Valores ilustrativos.
      </p>
    </div>
  )
}
