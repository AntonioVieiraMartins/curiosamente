import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Senhas com repetição: n símbolos possíveis, c posições = n^c
const alfabetos = [
  { nome: 'Só dígitos (10)', n: 10 },
  { nome: 'Letras minúsculas (26)', n: 26 },
  { nome: 'Letras e dígitos (36)', n: 36 },
  { nome: 'Maiúsculas, minúsculas e dígitos (62)', n: 62 },
]

function tempo(seg: number) {
  if (seg < 1) return 'menos de 1 segundo'
  if (seg < 60) return `${Math.round(seg)} segundos`
  if (seg < 3600) return `${Math.round(seg / 60)} minutos`
  if (seg < 86400) return `${Math.round(seg / 3600)} horas`
  if (seg < 31557600) return `${Math.round(seg / 86400)} dias`
  const anos = seg / 31557600
  return anos > 1e6 ? 'mais de 1 milhão de anos' : `${Math.round(anos).toLocaleString('pt-BR')} anos`
}

export default function SenhasPossiveis() {
  const [k, setK] = useState(0)
  const [c, setC] = useState(4)
  const n = alfabetos[k].n
  const total = n ** c
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantas senhas existem?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {alfabetos.map((x, i) => <button key={x.nome} type="button" className={botao(i === k)} onClick={() => setK(i)}>{x.nome}</button>)}
      </div>
      <Deslizante rotulo="Tamanho da senha" valor={c} min={1} max={12} passo={1} aoMudar={setC} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {Array.from({ length: c }, () => n).join(' × ')} = {n}<sup>{c}</sup> = <strong>{total.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</strong> senhas.
        <br />
        Testando 1 bilhão por segundo, o computador levaria no máximo: <strong>{tempo(total / 1e9)}</strong>.
      </p>
    </div>
  )
}
