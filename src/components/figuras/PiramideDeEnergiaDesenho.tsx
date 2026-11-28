import { cor } from './pecas'

// Pirâmide de energia com a regra dos 10% (valores de exemplo)
export default function PiramideDeEnergiaDesenho() {
  const niveis = [
    { nome: 'Consumidor 3º', v: '10', w: 50, c: cor.coral },
    { nome: 'Consumidor 2º', v: '100', w: 100, c: cor.amarelo },
    { nome: 'Consumidor 1º', v: '1 000', w: 160, c: cor.azul },
    { nome: 'Produtores', v: '10 000', w: 220, c: cor.verde },
  ]
  return (
    <svg viewBox="0 0 400 210" className="h-auto w-full" role="img" aria-label="Pirâmide de energia com quatro andares. Embaixo os produtores, com 10 000 unidades de energia. A cada andar para cima sobra só um décimo: 1 000, 100 e 10.">
      {niveis.map((n, i) => {
        const y = 12 + i * 40
        return (
          <g key={n.nome}>
            <rect x={150 - n.w / 2} y={y} width={n.w} height={36} rx={6} fill={cor.superficie} stroke={n.c} strokeWidth={3} />
            <text x={150} y={y + 23} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>{n.v}</text>
            <text x={276} y={y + 23} fontSize={12} fill={cor.texto}>{n.nome}</text>
          </g>
        )
      })}
      <text x={200} y={196} fontSize={12} textAnchor="middle" fill={cor.suave}>Exemplo: só cerca de 10% passa para o andar de cima</text>
    </svg>
  )
}
