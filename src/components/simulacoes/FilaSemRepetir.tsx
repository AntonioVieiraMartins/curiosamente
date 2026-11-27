import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Sem repetição: cada escolha tira uma opção da próxima (fatorial e pódio)
export default function FilaSemRepetir() {
  const [n, setN] = useState(5)
  const [podio, setPodio] = useState(false)
  const vagas = podio ? Math.min(3, n) : n
  const fatores = Array.from({ length: vagas }, (_, i) => n - i)
  const total = fatores.reduce((x, y) => x * y, 1)
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Fila e pódio</p>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(!podio)} onClick={() => setPodio(false)}>Fila inteira</button>
        <button type="button" className={botao(podio)} onClick={() => setPodio(true)}>Só o pódio (1º, 2º, 3º)</button>
      </div>
      <Deslizante rotulo="Número de pessoas" valor={n} min={2} max={10} passo={1} aoMudar={setN} />
      <div className="mt-3 flex flex-wrap justify-center gap-1" role="img" aria-label="Opções em cada lugar da fila">
        {fatores.map((f, i) => (
          <div key={i} className="flex h-12 w-10 flex-col items-center justify-center rounded-lg border-2 border-verde text-[15px] font-bold text-verde">
            {f}
            <span className="text-[10px] font-normal text-suave">{i + 1}º</span>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fatores.join(' × ')} = <strong>{total.toLocaleString('pt-BR')}</strong> {podio ? 'pódios diferentes' : `jeitos de organizar a fila (${n}!)`}.
        Cada lugar escolhido tira uma opção do próximo.
      </p>
    </div>
  )
}
