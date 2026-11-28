import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// sen(a + b) não é sen a + sen b: compara o palpite "somar" com a fórmula da soma de arcos
export default function SenoDaSoma() {
  const [a, setA] = useState(30)
  const [b, setB] = useState(45)
  const r = (g: number) => (g * Math.PI) / 180
  const sa = Math.sin(r(a)), ca = Math.cos(r(a)), sb = Math.sin(r(b)), cb = Math.cos(r(b))
  const real = Math.sin(r(a + b))
  const ingenuo = sa + sb
  const formula = sa * cb + ca * sb
  const barra = (v: number) => `${Math.min(100, Math.abs(v) * 50)}%`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Seno da soma: somar os senos funciona?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Ângulo a (graus)" valor={a} min={0} max={180} passo={5} aoMudar={setA} />
        <Deslizante rotulo="Ângulo b (graus)" valor={b} min={0} max={180} passo={5} aoMudar={setB} />
      </div>
      <div className="mt-4 space-y-3 text-sm">
        {[
          { rot: `sen(${a}° + ${b}°) = sen ${a + b}°`, v: real, cor: 'bg-azul' },
          { rot: 'Palpite: sen a + sen b', v: ingenuo, cor: 'bg-coral' },
          { rot: 'Fórmula: sen a · cos b + cos a · sen b', v: formula, cor: 'bg-verde' },
        ].map((l) => (
          <div key={l.rot}>
            <div className="flex justify-between gap-2"><span>{l.rot}</span><strong>{br(l.v, 3)}</strong></div>
            <div className="mt-1 h-3 rounded-full bg-fundo"><div className={`h-3 rounded-full ${l.cor} ${l.v < 0 ? 'opacity-50' : ''}`} style={{ width: barra(l.v) }} /></div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {Math.abs(ingenuo - real) < 0.001
          ? 'Aqui o palpite coincidiu, mas só porque um dos ângulos é 0° (ou caiu num caso especial). Mude os valores.'
          : <>O palpite errou por <strong>{br(Math.abs(ingenuo - real), 3)}</strong>. A fórmula da soma acerta sempre: as barras azul e verde têm o mesmo tamanho. {ingenuo > 1 ? 'O palpite até passou de 1, e nenhum seno passa de 1.' : ''}</>}
      </p>
    </div>
  )
}
