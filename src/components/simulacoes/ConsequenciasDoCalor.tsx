import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Alguns efeitos do aquecimento, com a ligação causa → efeito
const efeitos = [
  { nome: 'Nível do mar', causa: 'A água esquenta e se expande, e o gelo da terra (geleiras e calotas) derrete e escorre para o mar.', efeito: 'O mar subiu cerca de 20 cm desde 1900 e continua subindo. Cidades costeiras e ilhas baixas são as mais expostas.' },
  { nome: 'Ondas de calor', causa: 'Com a média mais alta, os dias muito quentes ficam mais frequentes e mais intensos.', efeito: 'Mais risco à saúde, às lavouras e ao consumo de energia e de água.' },
  { nome: 'Chuvas extremas e secas', causa: 'Ar mais quente guarda mais vapor de água e muda a circulação da atmosfera.', efeito: 'Chuvas concentradas e inundações em alguns lugares, secas mais longas em outros, como as secas recordes da Amazônia em 2023 e 2024.' },
  { nome: 'Gelo do planeta', causa: 'O calor derrete o gelo do mar e das montanhas, que refletia a luz do Sol.', efeito: 'Sem o gelo brilhante, mais luz é absorvida, e o aquecimento aumenta (realimentação).' },
  { nome: 'Oceanos', causa: 'Os mares absorvem calor e uma parte do CO₂ do ar, que forma um ácido fraco na água.', efeito: 'Corais branqueiam e conchas ficam mais difíceis de formar (acidificação).' },
]

export default function ConsequenciasDoCalor() {
  const [i, setI] = useState(0)
  const e = efeitos[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Causa e efeito do aquecimento</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {efeitos.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-coral bg-coral/20' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <p><strong>Por quê:</strong> {e.causa}</p>
        <p className="mt-2"><strong>Resultado:</strong> {e.efeito}</p>
      </div>
    </div>
  )
}
