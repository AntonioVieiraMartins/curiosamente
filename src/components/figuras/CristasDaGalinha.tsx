import { cor } from './pecas'

// As quatro cristas das galinhas (Bateson e Punnett): dois genes, R e E, e quatro formas.
// Desenho esquemático: cabeça de perfil, olhando para a direita, e a crista em cima.
export type TipoDeCrista = 'noz' | 'rosa' | 'ervilha' | 'simples'

export function DesenhoDaCrista({ tipo, x, y }: { tipo: TipoDeCrista; x: number; y: number }) {
  const crista = {
    // várias pontas numa lâmina só
    simples: <polygon points="-20,-18 -16,-36 -10,-22 -4,-40 2,-22 8,-38 13,-21 18,-32 20,-16" fill={cor.coral} />,
    // larga e baixa, cheia de carocinhos, com uma ponta para trás
    rosa: <path d="M -18 -18 Q -26 -22 -36 -30 Q -24 -26 -18 -28 Q -12 -34 -6 -28 Q 0 -34 6 -28 Q 12 -34 16 -26 Q 20 -22 18 -16 Z" fill={cor.coral} />,
    // três fileiras baixas
    ervilha: (
      <g fill={cor.coral}>
        <rect x={-14} y={-24} width={28} height={6} rx={3} />
        <rect x={-12} y={-29} width={24} height={6} rx={3} />
        <rect x={-10} y={-34} width={20} height={6} rx={3} />
      </g>
    ),
    // bolota arredondada, como uma noz
    noz: (
      <g>
        <ellipse cx={0} cy={-24} rx={16} ry={10} fill={cor.coral} />
        <path d="M -9 -26 q 3 -4 6 0 M 2 -27 q 3 -4 6 0 M -4 -20 q 3 -4 6 0" fill="none" stroke={cor.superficie} strokeWidth={1.5} />
      </g>
    ),
  }[tipo]
  return (
    <g transform={`translate(${x} ${y})`}>
      {crista}
      <circle cx={0} cy={0} r={20} fill={cor.superficie} stroke={cor.texto} strokeWidth={1.5} />
      <polygon points="18,-4 32,2 18,8" fill={cor.amarelo} />
      <circle cx={8} cy={-4} r={2.5} fill={cor.texto} />
      <path d="M 14 10 q 4 12 -2 16 q -6 -4 -4 -14 z" fill={cor.coral} />
    </g>
  )
}

const CRISTAS: { tipo: TipoDeCrista; nome: string; gen: string }[] = [
  { tipo: 'noz', nome: 'noz', gen: 'R_E_' },
  { tipo: 'rosa', nome: 'rosa', gen: 'R_ee' },
  { tipo: 'ervilha', nome: 'ervilha', gen: 'rrE_' },
  { tipo: 'simples', nome: 'simples', gen: 'rree' },
]

export default function CristasDaGalinha() {
  return (
    <svg viewBox="0 0 340 130" className="h-auto w-full" role="img" aria-label="As quatro cristas das galinhas. Noz, uma bolota arredondada, genótipo R traço E traço. Rosa, larga e baixa com uma ponta para trás, R traço e e. Ervilha, três fileiras baixas, r r E traço. Simples, uma lâmina com várias pontas, r r e e.">
      {CRISTAS.map((c, k) => {
        const x = 46 + k * 82
        return (
          <g key={c.tipo}>
            <DesenhoDaCrista tipo={c.tipo} x={x} y={66} />
            <text x={x} y={112} fontSize={13} textAnchor="middle" fill={cor.texto}>{c.nome}</text>
            <text x={x} y={126} fontSize={12} textAnchor="middle" fill={cor.suave}>{c.gen}</text>
          </g>
        )
      })}
    </svg>
  )
}
