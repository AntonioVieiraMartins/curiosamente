import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Eutrofização ilustrativa: nutrientes (fósforo e nitrogênio de esgoto e adubo) → algas → algas morrem →
// bactérias decompõem consumindo oxigênio → peixes morrem.
export default function Eutrofizacao() {
  const [nutrientes, setNutrientes] = useState(20)
  const algas = Math.min(100, nutrientes * 1.2)
  const oxigenio = Math.max(0, 100 - Math.max(0, algas - 30) * 1.4)
  const peixes = oxigenio > 60 ? 'muitos' : oxigenio > 30 ? 'poucos, sofrendo' : 'nenhum: morreram'
  const verde = Math.round(10 + algas * 0.6)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Adubo demais no lago</p>
      <svg viewBox="0 0 300 100" className="mt-3 h-auto w-full" role="img" aria-label={`Lago com ${Math.round(algas)}% de algas e ${Math.round(oxigenio)}% de oxigênio`}>
        <rect x={0} y={20} width={300} height={80} rx={8} fill={`color-mix(in srgb, var(--color-verde) ${verde}%, var(--color-azul-claro))`} />
        <rect x={0} y={20} width={300} height={Math.max(2, algas * 0.12)} fill="var(--color-verde)" opacity={0.8} />
        {oxigenio > 30 && Array.from({ length: oxigenio > 60 ? 5 : 2 }, (_, k) => (
          <path key={k} d={`M${40 + k * 50} ${60 + (k % 2) * 15} q 10 -8 20 0 q -10 8 -20 0 l -6 -5 v 10 z`} fill="var(--color-amarelo-escuro)" />
        ))}
        {oxigenio <= 30 && [0, 1, 2].map((k) => <path key={k} d={`M${60 + k * 70} ${26} q 10 4 20 0 q -10 -4 -20 0`} fill="var(--color-suave)" />)}
      </svg>
      <Deslizante rotulo="Nutrientes que chegam ao lago (esgoto e adubo)" valor={nutrientes} min={0} max={80} passo={10} aoMudar={setNutrientes} />
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Algas</p><p className="font-serif text-xl">{Math.round(algas)}%</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Oxigênio na água</p><p className="font-serif text-xl">{Math.round(oxigenio)}%</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Peixes</p><p className="font-serif text-lg">{peixes}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Fósforo e nitrogênio são adubo para as algas. Com muito nutriente, elas cobrem a superfície e bloqueiam a luz. Quando morrem, as bactérias que as decompõem <strong>gastam o oxigênio</strong> da água, e os peixes sufocam. É a eutrofização. Modelo ilustrativo.
      </p>
    </div>
  )
}
