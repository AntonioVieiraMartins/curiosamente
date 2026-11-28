import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Nomenclatura em três pedaços: prefixo (quantos C) + infixo (tipo de ligação) + sufixo (função).
// Exemplos reais quando existem; os outros nomes também são válidos.
const PREFIXOS = ['met', 'et', 'prop', 'but']
const INFIXOS = [{ p: 'an', d: 'só ligações simples' }, { p: 'en', d: 'uma ligação dupla' }]
const SUFIXOS = [
  { s: 'o', funcao: 'hidrocarboneto', grupo: 'só C e H' },
  { s: 'ol', funcao: 'álcool', grupo: '−OH num carbono saturado' },
  { s: 'al', funcao: 'aldeído', grupo: '−CHO na ponta da cadeia' },
  { s: 'ona', funcao: 'cetona', grupo: 'C=O no meio da cadeia' },
  { s: 'oico', funcao: 'ácido carboxílico', grupo: '−COOH na ponta' },
]
const FAMOSOS: Record<string, string> = {
  metano: 'principal gás do gás natural e do biogás',
  etano: 'parte do gás natural',
  propano: 'gás de cozinha',
  butano: 'gás de isqueiro',
  eteno: 'amadurece as frutas e vira o plástico polietileno',
  propeno: 'vira o plástico polipropileno',
  metanol: 'álcool tóxico, combustível de corrida',
  etanol: 'o álcool do carro e das bebidas',
  metanal: 'o formol',
  etanal: 'se forma no corpo ao digerir o álcool',
  propanona: 'a acetona do removedor de esmalte',
  'ácido metanoico': 'o ácido da picada da formiga',
  'ácido etanoico': 'o ácido acético do vinagre',
  'ácido butanoico': 'o cheiro da manteiga rançosa',
}

export default function NomeOrganico() {
  const [p, setP] = useState(1)
  const [inf, setInf] = useState(0)
  const [s, setS] = useState(1)
  const suf = SUFIXOS[s]
  const corpo = `${PREFIXOS[p]}${INFIXOS[inf].p}${suf.s}`
  const nome = suf.funcao === 'ácido carboxílico' ? `ácido ${corpo}` : corpo
  const impossivel = (p === 0 && (inf === 1 || suf.s === 'ona')) || (p === 1 && suf.s === 'ona') || (inf === 1 && suf.s !== 'o' && p < 2) || (p === 2 && inf === 1 && suf.s === 'ona')
  const botoes = <T,>(lista: T[], atual: number, set: (k: number) => void, rot: (x: T) => string, rotulo: string) => (
    <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={rotulo}>
      {lista.map((x, k) => (
        <button key={rot(x)} type="button" aria-pressed={k === atual} onClick={() => set(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === atual ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{rot(x)}</button>
      ))}
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte o nome: prefixo + infixo + sufixo</p>
      <p className="mt-3 text-sm font-semibold">Quantos carbonos</p>
      {botoes(PREFIXOS, p, setP, (x) => `${x}- (${PREFIXOS.indexOf(x) + 1})`, 'Prefixo')}
      <p className="mt-2 text-sm font-semibold">Ligações</p>
      {botoes(INFIXOS, inf, setInf, (x) => `-${x.p}-`, 'Infixo')}
      <p className="mt-2 text-sm font-semibold">Função</p>
      {botoes(SUFIXOS, s, setS, (x) => `-${x.s} (${x.funcao})`, 'Sufixo')}
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center font-serif text-2xl">{impossivel ? '—' : nome}</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {impossivel
          ? 'Essa combinação não existe: com tão poucos carbonos, não cabe uma ligação dupla entre carbonos junto com o grupo, ou não há "meio da cadeia" para a cetona.'
          : <>{PREFIXOS[p]}- = {p + 1} {p === 0 ? 'carbono' : 'carbonos'}; -{INFIXOS[inf].p}- = {INFIXOS[inf].d}; -{suf.s} = {suf.funcao} ({suf.grupo}). {FAMOSOS[nome] ? <strong>Conhecido como: {FAMOSOS[nome]}.</strong> : ''}</>}
      </p>
    </div>
  )
}
