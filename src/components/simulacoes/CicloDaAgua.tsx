import { useState } from 'react'
import { cartao } from '../ui/estilos'

// As etapas do ciclo da água, em ordem. Toque numa para ver o que acontece.
const etapas = [
  { nome: 'Evaporação', texto: 'O calor do Sol transforma água líquida do mar, dos rios e do solo em vapor, que sobe. Os oceanos são a maior fonte.' },
  { nome: 'Transpiração', texto: 'As plantas puxam água do solo pelas raízes e soltam vapor pelas folhas. Floresta grande significa muito vapor no ar.' },
  { nome: 'Condensação', texto: 'No alto, o ar esfria e o vapor vira gotinhas, que formam as nuvens.' },
  { nome: 'Precipitação', texto: 'As gotas ficam pesadas e caem como chuva, granizo ou neve.' },
  { nome: 'Escoamento', texto: 'Parte da água escorre pela superfície, forma rios e volta para o mar.' },
  { nome: 'Infiltração', texto: 'Parte entra no solo e abastece os lençóis de água subterrânea, que alimentam nascentes e poços.' },
]

export default function CicloDaAgua() {
  const [i, setI] = useState(0)
  const [vistas, setVistas] = useState<number[]>([0])
  const ir = (k: number) => { setI(k); setVistas((v) => (v.includes(k) ? v : [...v, k])) }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O caminho de uma gota</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {etapas.map((e, k) => (
          <button key={e.nome} type="button" onClick={() => ir(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-azul bg-azul/20' : vistas.includes(k) ? 'border-borda bg-verde/15' : 'border-borda bg-superficie'}`}>
            {k + 1}. {e.nome}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{etapas[i].nome}.</strong> {etapas[i].texto}
      </p>
      <p className="mt-2 text-sm text-suave">Etapas vistas: {vistas.length} de {etapas.length}. {vistas.length === etapas.length ? 'Pronto: o ciclo não tem começo nem fim. A água só muda de lugar e de forma.' : ''}</p>
    </div>
  )
}
