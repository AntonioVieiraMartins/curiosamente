import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Placas: cada posição tem seu número de símbolos possíveis
const modelos = [
  { nome: 'Placa antiga (LLL-NNNN)', slots: [26, 26, 26, 10, 10, 10, 10] },
  { nome: 'Placa Mercosul (LLL N L NN)', slots: [26, 26, 26, 10, 26, 10, 10] },
]

export default function PlacasMercosul() {
  const [m, setM] = useState(1)
  const s = modelos[m].slots
  const total = s.reduce((x, y) => x * y, 1)
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Placas de carro</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {modelos.map((x, i) => <button key={x.nome} type="button" className={botao(i === m)} onClick={() => setM(i)}>{x.nome}</button>)}
      </div>
      <div className="mt-3 flex justify-center gap-1" role="img" aria-label="Quantidade de opções em cada posição da placa">
        {s.map((n, i) => (
          <div key={i} className={`flex h-14 w-9 items-center justify-center rounded-lg border-2 text-[15px] font-bold sm:h-16 sm:w-12 ${n === 26 ? 'border-azul text-azul' : 'border-coral text-coral'}`}>{n}</div>
        ))}
      </div>
      <p className="mt-1 text-center text-sm text-suave">Azul: letras (26). Laranja: dígitos (10).</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {s.join(' × ')} = <strong>{total.toLocaleString('pt-BR')}</strong> placas possíveis.
      </p>
    </div>
  )
}
