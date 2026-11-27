import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'

// Dois sons puros somados: frequências parecidas geram batimentos (o volume "pulsa")
export default function DoisSonsSomados() {
  const [f1, setF1] = useState(8)
  const [f2, setF2] = useState(9)
  const dif = Math.abs(f1 - f2)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Duas ondas de som somadas</p>
      <Grafico
        aria="Duas ondas de seno e a soma delas"
        xmin={0}
        xmax={2}
        ymin={-2}
        ymax={2}
        passoX={0.5}
        passoY={1}
        curvas={[
          { f: (x) => Math.sin(2 * Math.PI * f1 * x), cor: 'var(--color-azul)', largura: 1.2 },
          { f: (x) => Math.sin(2 * Math.PI * f2 * x), cor: 'var(--color-verde)', largura: 1.2 },
          { f: (x) => Math.sin(2 * Math.PI * f1 * x) + Math.sin(2 * Math.PI * f2 * x), cor: 'var(--color-coral)', largura: 2.5 },
        ]}
      />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Som 1 (azul): ciclos por unidade" valor={f1} min={1} max={12} aoMudar={setF1} />
        <Deslizante rotulo="Som 2 (verde): ciclos por unidade" valor={f2} min={1} max={12} aoMudar={setF2} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {dif === 0
          ? 'Mesma frequência e mesma fase: as ondas se reforçam e a soma (vermelha) tem o dobro da altura.'
          : `Diferença de ${dif} ciclo${dif > 1 ? 's' : ''} por unidade: a soma pulsa, com ${dif} batimento${dif > 1 ? 's' : ''} por unidade (o volume sobe e desce).`}
      </p>
    </div>
  )
}
