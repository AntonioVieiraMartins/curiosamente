import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Tamanhos e massas aproximados por semana de gestação (contada a partir da última menstruação)
const MARCOS: { sem: number; cm: number; g: number; comparacao: string; fato: string }[] = [
  { sem: 6, cm: 0.5, g: 0, comparacao: 'um grão de feijão', fato: 'O coração começa a bater.' },
  { sem: 8, cm: 1.6, g: 1, comparacao: 'uma framboesa', fato: 'Já há braços, pernas e dedos se formando. Ainda é chamado de embrião.' },
  { sem: 12, cm: 6, g: 14, comparacao: 'um limão', fato: 'Todos os órgãos já estão esboçados: agora é um feto, que só precisa crescer e amadurecer.' },
  { sem: 16, cm: 12, g: 100, comparacao: 'um abacate', fato: 'Ele mexe braços e pernas, mas a mãe ainda quase não sente.' },
  { sem: 20, cm: 25, g: 300, comparacao: 'uma banana grande', fato: 'A mãe começa a sentir os chutes. O ultrassom costuma mostrar o sexo.' },
  { sem: 24, cm: 30, g: 600, comparacao: 'uma espiga de milho', fato: 'Os pulmões começam a fazer a substância que os impede de colar.' },
  { sem: 28, cm: 37, g: 1000, comparacao: 'uma berinjela', fato: 'Abre e fecha os olhos. Nascido agora, precisaria de UTI por semanas.' },
  { sem: 32, cm: 42, g: 1700, comparacao: 'um repolho', fato: 'Ganha gordura embaixo da pele, que vai ajudar a manter o calor.' },
  { sem: 36, cm: 47, g: 2600, comparacao: 'um melão', fato: 'Costuma virar de cabeça para baixo, preparando o parto.' },
  { sem: 40, cm: 50, g: 3400, comparacao: 'uma melancia pequena', fato: 'Gestação completa: pronto para nascer.' },
]

export default function CrescimentoNaGestacao() {
  const [k, setK] = useState(4)
  const m = MARCOS[k]
  const r = 6 + (m.cm / 50) * 52
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O bebê semana a semana</p>
      <svg viewBox="0 0 300 130" className="mt-3 h-auto w-full" role="img" aria-label={`Tamanho na semana ${m.sem}: cerca de ${m.cm} centímetros`}>
        <ellipse cx={150} cy={65} rx={62} ry={60} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <circle cx={150} cy={65} r={r} fill="color-mix(in srgb, var(--color-coral) 25%, white)" stroke="var(--color-coral)" />
      </svg>
      <label className="block text-sm font-semibold">
        Semana de gestação: {m.sem}
        <input type="range" min={0} max={MARCOS.length - 1} value={k} onChange={(e) => setK(Number(e.target.value))} aria-valuetext={`semana ${m.sem}`} className="mt-1 w-full accent-[var(--color-azul)]" />
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Semana {m.sem}: cerca de <strong>{m.cm.toLocaleString('pt-BR')} cm</strong>
        {m.g > 0 ? <> e <strong>{m.g.toLocaleString('pt-BR')} g</strong></> : ''}, o tamanho de {m.comparacao}. {m.fato} Valores médios; cada bebê cresce no seu ritmo.
      </p>
    </div>
  )
}
