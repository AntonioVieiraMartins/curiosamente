import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Tempos típicos aproximados (em horas) de cada trecho; variam muito de pessoa para pessoa e conforme a refeição
const trechos = [
  { nome: 'Boca', horas: 0.01, cor: 'var(--color-amarelo)', texto: 'Os dentes trituram, a saliva umedece e a amilase salivar começa a quebrar o amido do pão em açúcares menores.' },
  { nome: 'Esôfago', horas: 0.003, cor: 'var(--color-coral)', texto: 'Um tubo de uns 25 cm. Ondas de contração, o peristaltismo, empurram o bolo alimentar, até de cabeça para baixo.' },
  { nome: 'Estômago', horas: 3, cor: 'var(--color-azul)', texto: 'O suco gástrico, bem ácido, e a pepsina começam a digerir proteínas. O estômago amassa tudo até virar uma pasta.' },
  { nome: 'Intestino delgado', horas: 4, cor: 'var(--color-verde)', texto: 'A bile, o suco do pâncreas e as enzimas da parede terminam a digestão. Quase todos os nutrientes passam para o sangue aqui.' },
  { nome: 'Intestino grosso', horas: 24, cor: 'var(--color-borda)', texto: 'Absorve água e sais, abriga bilhões de bactérias e forma as fezes.' },
]

export default function ViagemDoPao() {
  const [i, setI] = useState(0)
  const total = trechos.reduce((s, t) => s + t.horas, 0)
  const t = trechos[i]
  const pct = Math.round((t.horas / total) * 100)
  const botao = 'min-h-[44px] rounded-full border border-borda px-3 text-[14px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A viagem de um pedaço de pão</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label="Tempo gasto em cada trecho do tubo digestório">
        {trechos.map((x, k) => (
          <div key={x.nome} style={{ flexGrow: x.horas, minWidth: 6, background: x.cor, outline: k === i ? '3px solid var(--color-texto)' : 'none', outlineOffset: -3 }} />
        ))}
      </div>
      <p className="mt-1 text-sm text-suave">O tamanho de cada faixa é o tempo que o alimento passa ali.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {trechos.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} className={`${botao} ${k === i ? 'bg-fundo text-texto' : ''}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{t.nome}.</strong> {t.texto} Tempo típico: {t.horas < 0.1 ? 'segundos' : `cerca de ${t.horas} h`}, ou {pct < 1 ? 'menos de 1' : pct}% da viagem toda (valores aproximados).
      </p>
    </div>
  )
}
