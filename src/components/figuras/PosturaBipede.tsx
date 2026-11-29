import { cor } from './pecas'

// Esqueleto esquemático de um chimpanzé (andando apoiado nos nós dos dedos) e de um humano em pé.
// Destaca as mudanças do andar em duas pernas: forame magno, coluna, pelve, joelhos e pé.
export default function PosturaBipede() {
  const osso = { fill: 'none', stroke: cor.texto, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 360 250" className="h-auto w-full" role="img" aria-label="Esquemas do esqueleto de um chimpanzé e de um humano. No chimpanzé, que anda inclinado apoiado nas mãos, a coluna se liga atrás do crânio, a coluna forma um C, a pelve é longa e o dedão do pé fica separado, como um polegar. No humano, em pé, a coluna se liga embaixo do crânio, a coluna tem curvas em S, a pelve é curta e larga, os joelhos ficam para dentro, sob o corpo, e o pé tem um arco, com o dedão alinhado.">
      {/* chimpanzé */}
      <ellipse cx={46} cy={70} rx={20} ry={16} fill={cor.superficie} stroke={cor.texto} strokeWidth={2} />
      <path d="M 30 74 q -8 4 -6 12 h 14" {...osso} strokeWidth={2} />
      <path d="M 62 78 Q 100 58 132 98" {...osso} />
      <circle cx={62} cy={78} r={5} fill={cor.coral} />
      <path d="M 122 88 l 22 16 l -6 6 l -22 -14 z" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <path d="M 134 104 L 120 146 L 134 186 h 14" {...osso} />
      <path d="M 148 186 l -10 -6" {...osso} strokeWidth={2} stroke={cor.coral} />
      <path d="M 78 76 L 72 128 L 74 186 h 8" {...osso} />
      <text x={40} y={40} fontSize={12} fill={cor.coral}>forame atrás</text>
      <text x={84} y={54} fontSize={12} fill={cor.texto}>coluna em C</text>
      <text x={124} y={82} fontSize={12} fill={cor.azul}>pelve longa</text>
      <text x={104} y={204} fontSize={12} fill={cor.coral}>dedão separado</text>
      <text x={80} y={236} fontSize={13} textAnchor="middle" fill={cor.texto}>chimpanzé</text>

      <line x1={186} y1={20} x2={186} y2={236} stroke={cor.suave} strokeWidth={1} strokeDasharray="3 4" />

      {/* humano */}
      <circle cx={236} cy={34} r={17} fill={cor.superficie} stroke={cor.texto} strokeWidth={2} />
      <path d="M 236 51 q -7 16 0 32 q 7 16 0 32" {...osso} />
      <circle cx={236} cy={51} r={5} fill={cor.coral} />
      <path d="M 218 116 q 18 20 36 0 v -6 h -36 z" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <path d="M 226 124 L 233 172 L 232 214" {...osso} />
      <path d="M 246 124 L 239 172 L 240 214" {...osso} />
      <path d="M 222 214 q 10 -8 20 0" {...osso} strokeWidth={2} stroke={cor.coral} />
      <path d="M 220 62 L 214 104 L 212 128" {...osso} />
      <path d="M 252 62 L 258 104 L 260 128" {...osso} />
      <text x={264} y={50} fontSize={12} fill={cor.coral}>forame embaixo</text>
      <text x={264} y={88} fontSize={12} fill={cor.texto}>coluna em S</text>
      <text x={264} y={120} fontSize={12} fill={cor.azul}>pelve larga</text>
      <text x={264} y={172} fontSize={12} fill={cor.texto}>joelhos juntos</text>
      <text x={264} y={214} fontSize={12} fill={cor.coral}>pé com arco</text>
      <text x={236} y={236} fontSize={13} textAnchor="middle" fill={cor.texto}>humano</text>
    </svg>
  )
}
