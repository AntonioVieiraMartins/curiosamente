import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Termoplástico (cadeias soltas) amolece e pode ser remoldado; termorrígido (cadeias ligadas em rede) não amolece e se decompõe.
export default function AquecerOPlastico() {
  const [temp, setTemp] = useState(25)
  const [tipo, setTipo] = useState<'termo' | 'rigido'>('termo')
  const mole = tipo === 'termo' && temp >= 120
  const queima = tipo === 'rigido' && temp >= 300
  const curvatura = mole ? Math.min(30, (temp - 120) / 4) : 0
  const cor = queima ? 'var(--color-texto)' : tipo === 'termo' ? 'var(--color-azul)' : 'var(--color-amarelo-escuro)'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Esquente o plástico</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={tipo === 'termo'} onClick={() => setTipo('termo')} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${tipo === 'termo' ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Garrafa PET (termoplástico)</button>
        <button type="button" aria-pressed={tipo === 'rigido'} onClick={() => setTipo('rigido')} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${tipo === 'rigido' ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Cabo de panela (termorrígido)</button>
      </div>
      <svg viewBox="0 0 200 90" className="mx-auto mt-3 h-auto w-full max-w-[280px]" role="img" aria-label={mole ? 'Plástico amolecido e curvado' : queima ? 'Plástico escurecido' : 'Plástico rígido'}>
        <path d={`M30 50 Q100 ${50 + curvatura * 2} 170 50`} fill="none" stroke={cor} strokeWidth={14} strokeLinecap="round" />
        <g opacity={tipo === 'termo' ? 1 : 0.9}>
          {tipo === 'termo'
            ? [0, 1, 2].map((k) => <path key={k} d={`M40 ${74 + k * 5} q 15 -4 30 0 t 30 0 t 30 0 t 30 0`} fill="none" stroke="var(--color-suave)" strokeWidth={1} />)
            : [0, 1, 2].map((k) => <path key={k} d={`M40 ${74 + k * 5} h 120`} fill="none" stroke="var(--color-suave)" strokeWidth={1} />)}
          {tipo === 'rigido' && [50, 80, 110, 140].map((x) => <line key={x} x1={x} y1={74} x2={x} y2={84} stroke="var(--color-suave)" strokeWidth={1} />)}
        </g>
      </svg>
      <Deslizante rotulo="Temperatura (°C)" valor={temp} min={25} max={350} passo={25} aoMudar={setTemp} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {tipo === 'termo'
          ? mole ? 'Amoleceu! As cadeias soltas deslizam umas sobre as outras. Dá para remoldar, e por isso termoplásticos são fáceis de reciclar: derrete e faz outro objeto.' : 'Ainda rígido. Continue esquentando: as cadeias estão soltas, só presas por atrações fracas.'
          : queima ? 'Não amoleceu: escureceu e começou a se decompor. As cadeias estão amarradas umas às outras numa rede (ligações cruzadas) e não conseguem deslizar.' : 'Firme. As cadeias formam uma rede amarrada; por isso esse plástico aguenta o calor do fogão.'}{' '}
        Temperaturas aproximadas.
      </p>
    </div>
  )
}
