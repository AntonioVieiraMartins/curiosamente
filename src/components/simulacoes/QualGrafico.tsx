import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Escolher o gráfico certo para cada pergunta
const tipos = ['Barras', 'Linha', 'Pizza', 'Histograma', 'Dispersão']
const casos = [
  { q: 'Como a temperatura de uma cidade mudou ao longo de 12 meses?', certo: 'Linha', por: 'Dados no tempo pedem linha, que mostra subidas e descidas.' },
  { q: 'Qual foi a venda de cada um dos 5 sabores de sorvete?', certo: 'Barras', por: 'Comparar categorias separadas é trabalho das barras.' },
  { q: 'Quanto do orçamento vai para cada área (moradia, comida, lazer...), somando 100%?', certo: 'Pizza', por: 'Partes de um todo, com poucas fatias, cabem numa pizza.' },
  { q: 'Como as idades de 200 alunos se distribuem em faixas?', certo: 'Histograma', por: 'Dados numéricos agrupados em faixas pedem histograma.' },
  { q: 'Quem estuda mais horas costuma tirar notas maiores?', certo: 'Dispersão', por: 'Relação entre duas variáveis numéricas aparece como nuvem de pontos.' },
]

export default function QualGrafico() {
  const [i, setI] = useState(0)
  const [escolha, setEscolha] = useState('')
  const c = casos[i]
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Qual gráfico usar? ({i + 1} de {casos.length})</p>
      <p className="mt-3 rounded-2xl bg-fundo p-4 font-semibold">{c.q}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tipos.map((t) => <button key={t} type="button" className={botao(t === escolha)} onClick={() => setEscolha(t)}>{t}</button>)}
      </div>
      <p aria-live="polite" className="mt-3 text-[15px]">
        {escolha && (escolha === c.certo ? <strong>Certo! </strong> : <strong>Quase: o melhor aqui é {c.certo}. </strong>)}
        {escolha && c.por}
      </p>
      {escolha && (
        <button type="button" className={`${botao(true)} mt-3`} onClick={() => { setI((i + 1) % casos.length); setEscolha('') }}>Próxima pergunta</button>
      )}
    </div>
  )
}
