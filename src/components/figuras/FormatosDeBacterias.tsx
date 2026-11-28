import { cor } from './pecas'

// Os três formatos clássicos de bactéria: cocos, bacilos e espirilos
export default function FormatosDeBacterias() {
  const cocos = [[38, 38], [56, 36], [47, 53], [65, 52], [29, 55]]
  const nomes = [['Cocos', 'redondas', 50], ['Bacilos', 'bastões', 150], ['Espirilos', 'espirais', 250]] as const
  return (
    <svg viewBox="0 0 300 110" className="h-auto w-full" role="img" aria-label="Três formatos de bactéria: cocos, que são bolinhas; bacilos, que são bastões; e espirilos, que são espirais.">
      {cocos.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={9} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />)}
      <rect x={122} y={26} width={40} height={14} rx={7} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <rect x={136} y={48} width={40} height={14} rx={7} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <path d="M215 45 q 9 -14 18 0 t 18 0 t 18 0 t 18 0" fill="none" stroke={cor.verde} strokeWidth={8} strokeLinecap="round" />
      <path d="M215 45 q 9 -14 18 0 t 18 0 t 18 0 t 18 0" fill="none" stroke={cor.verdeClaro} strokeWidth={4} strokeLinecap="round" />
      {nomes.map(([n, d, x]) => (
        <g key={n}>
          <text x={x} y={88} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{n}</text>
          <text x={x} y={104} fontSize={12} textAnchor="middle" fill={cor.suave}>{d}</text>
        </g>
      ))}
    </svg>
  )
}
