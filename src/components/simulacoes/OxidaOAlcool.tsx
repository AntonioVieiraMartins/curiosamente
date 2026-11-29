import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Oxidação de álcoois com dicromato (laranja, Cr₂O₇²⁻), que vira Cr³⁺ (verde) quando oxida algo.
// Primário: álcool → aldeído → ácido carboxílico. Secundário: álcool → cetona. Terciário: não oxida.
type Etapa = { formula: string; nome: string; funcao: string }
const ALCOOIS: { tipo: string; etapas: Etapa[]; fim: string }[] = [
  {
    tipo: 'Primário: etanol',
    etapas: [
      { formula: 'CH₃–CH₂–OH', nome: 'etanol', funcao: 'álcool primário' },
      { formula: 'CH₃–CHO', nome: 'etanal', funcao: 'aldeído' },
      { formula: 'CH₃–COOH', nome: 'ácido etanoico', funcao: 'ácido carboxílico' },
    ],
    fim: 'Chegou ao ácido etanoico, o do vinagre. É o que acontece com o vinho deixado aberto: bactérias oxidam o etanol.',
  },
  {
    tipo: 'Secundário: propan-2-ol',
    etapas: [
      { formula: 'CH₃–CH(OH)–CH₃', nome: 'propan-2-ol', funcao: 'álcool secundário' },
      { formula: 'CH₃–CO–CH₃', nome: 'propanona', funcao: 'cetona' },
    ],
    fim: 'Virou propanona (acetona) e parou: o carbono da carbonila não tem mais H para perder sem quebrar a cadeia.',
  },
  {
    tipo: 'Terciário: 2-metilpropan-2-ol',
    etapas: [{ formula: '(CH₃)₃C–OH', nome: '2-metilpropan-2-ol', funcao: 'álcool terciário' }],
    fim: 'Nada acontece: o carbono do OH não tem nenhum H. O dicromato continua laranja.',
  },
]

export default function OxidaOAlcool() {
  const [a, setA] = useState(0)
  const [passo, setPasso] = useState(0)
  const alcool = ALCOOIS[a]
  const ultimo = alcool.etapas.length - 1
  const etapa = alcool.etapas[passo]
  const reagiu = passo > 0

  function escolher(k: number) {
    setA(k)
    setPasso(0)
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Oxide o álcool com dicromato</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Álcool">
        {ALCOOIS.map((x, k) => (
          <button key={x.tipo} type="button" onClick={() => escolher(k)} aria-pressed={a === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${a === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.tipo}</button>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4">
        <svg viewBox="0 0 60 80" className="h-20 w-16 shrink-0" role="img" aria-label={reagiu ? 'Tubo com dicromato verde' : 'Tubo com dicromato laranja'}>
          <path d="M15 4 h30 v60 a15 15 0 0 1 -30 0 z" fill="var(--color-superficie)" stroke="var(--color-texto)" strokeWidth={2} />
          <path d="M17 30 h26 v34 a13 13 0 0 1 -26 0 z" fill={reagiu ? 'var(--color-verde)' : 'var(--color-coral)'} />
        </svg>
        <div className="flex-1 rounded-2xl bg-fundo p-4 text-center">
          <p className="font-serif text-2xl">{etapa.formula}</p>
          <p className="text-sm text-suave">{etapa.nome} · {etapa.funcao}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setPasso((p) => Math.min(ultimo, p + 1))} disabled={passo === ultimo} className="min-h-11 rounded-full bg-coral px-4 text-sm font-semibold text-white disabled:opacity-40">Oxidar</button>
        <button type="button" onClick={() => setPasso(0)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {passo === ultimo
          ? alcool.fim
          : passo === 0
            ? 'O dicromato está laranja. Aperte Oxidar: o oxidante arranca hidrogênios do carbono que segura o OH.'
            : 'O dicromato ficou verde: ele oxidou o álcool e foi reduzido. Ainda dá para oxidar mais uma vez.'}
      </p>
    </div>
  )
}
