import { Caixa, cor, Seta } from './pecas'

// A energia muda de forma numa usina hidrelétrica até virar luz; o total não muda
export default function EnergiaNaUsina() {
  const etapas = [
    { linhas: ['Água no alto da represa', 'energia potencial'], borda: cor.azul },
    { linhas: ['Água descendo', 'energia cinética'], borda: cor.azul },
    { linhas: ['Turbina e gerador', 'energia elétrica'], borda: cor.amarelo },
    { linhas: ['Lâmpada acesa', 'luz e calor'], borda: cor.coral },
  ]
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full" role="img" aria-label="Quatro caixas em sequência: a água no alto tem energia potencial, que vira energia cinética quando ela desce, depois energia elétrica na turbina e no gerador, e por fim luz e calor na lâmpada. Ao lado, uma chave indica que a energia total não muda.">
      {etapas.map((e, i) => (
        <g key={e.linhas[0]}>
          <Caixa x={20} y={10 + i * 58} w={210} h={40} linhas={e.linhas} borda={e.borda} />
          {i < etapas.length - 1 && <Seta x1={125} y1={50 + i * 58} x2={125} y2={68 + i * 58} c={cor.suave} />}
        </g>
      ))}
      <path d="M242 12 h8 v214 h-8" fill="none" stroke={cor.suave} strokeWidth={1.5} />
      <text transform="translate(272 120) rotate(-90)" fontSize={13} textAnchor="middle" fill={cor.texto}>a energia total não muda</text>
    </svg>
  )
}
