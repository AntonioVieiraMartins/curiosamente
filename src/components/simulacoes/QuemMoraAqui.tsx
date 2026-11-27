import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cada ser com o bioma onde ele é mais associado (escolhidos para não ter dúvida)
const itens = [
  { nome: 'Boto-cor-de-rosa', bioma: 'Amazônia' },
  { nome: 'Lobo-guará', bioma: 'Cerrado' },
  { nome: 'Mico-leão-dourado', bioma: 'Mata Atlântica' },
  { nome: 'Mandacaru (cacto)', bioma: 'Caatinga' },
  { nome: 'Tuiuiú', bioma: 'Pantanal' },
  { nome: 'Pau-brasil', bioma: 'Mata Atlântica' },
  { nome: 'Tatu-bola', bioma: 'Caatinga' },
  { nome: 'Vitória-régia', bioma: 'Amazônia' },
]
const opcoes = ['Amazônia', 'Cerrado', 'Mata Atlântica', 'Caatinga', 'Pantanal']

export default function QuemMoraAqui() {
  const [i, setI] = useState(0)
  const [r, setR] = useState<string | null>(null)
  const [acertos, setAcertos] = useState(0)
  const item = itens[i]
  const responder = (o: string) => { setR(o); if (o === item.bioma) setAcertos((a) => a + 1) }
  const proximo = () => { setI((i + 1) % itens.length); setR(null) }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem mora onde? ({i + 1}/{itens.length})</p>
      <p className="mt-3 text-lg font-semibold">{item.nome}: de que bioma?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button key={o} type="button" disabled={r !== null} onClick={() => responder(o)}
            className="min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold disabled:opacity-60">{o}</button>
        ))}
      </div>
      {r !== null && (
        <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
          {r === item.bioma ? 'Certo! ' : 'Quase. '}{item.nome} é muito ligado ao bioma <strong>{item.bioma}</strong>. Acertos até agora: {acertos}.
          <button type="button" onClick={proximo} className="ml-2 mt-2 min-h-11 rounded-full bg-texto px-4 text-[14px] font-semibold text-white">Próximo</button>
        </p>
      )}
    </div>
  )
}
