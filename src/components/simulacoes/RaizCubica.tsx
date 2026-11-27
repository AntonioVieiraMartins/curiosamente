import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Raiz cúbica: o lado de um cubo cujo volume é V
export default function RaizCubica() {
  const [lado, setLado] = useState(3)
  const [indice, setIndice] = useState(3)
  const volume = lado ** 3
  const potencia = lado ** indice
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cubo e raiz cúbica</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Lado do cubo" valor={lado} min={1} max={10} passo={1} aoMudar={setLado} />
        <Deslizante rotulo="Índice da raiz (2 = quadrada, 3 = cúbica...)" valor={indice} min={2} max={6} passo={1} aoMudar={setIndice} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1" aria-hidden="true">
        {Array.from({ length: lado }, (_, k) => (
          <div key={k} className="grid gap-px rounded-md bg-borda p-px" style={{ gridTemplateColumns: `repeat(${lado}, 1fr)`, width: `${Math.max(44, 180 / lado)}px` }}>
            {Array.from({ length: lado * lado }, (_, j) => <div key={j} className="aspect-square bg-verde/60" />)}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Um cubo de lado {lado} tem volume {lado}³ = <strong>{volume.toLocaleString('pt-BR')}</strong>, e, ao contrário, a raiz cúbica de {volume.toLocaleString('pt-BR')} é {lado}. Em geral, a raiz de índice {indice} de {potencia.toLocaleString('pt-BR')} é {lado}, porque {lado} elevado a {indice} dá {potencia.toLocaleString('pt-BR')}. Cada camada acima tem {lado}² = {lado * lado} cubinhos, e há {lado} camadas.
      </p>
    </div>
  )
}
