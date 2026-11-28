import { cor, Seta } from './pecas'

// Polia fixa (só muda a direção: F = P) e polia móvel (dois trechos de fio seguram a carga: F = P ÷ 2)
export default function PoliaFixaEMovel() {
  const teto = (x1: number, x2: number) => (
    <g>
      <line x1={x1} y1={20} x2={x2} y2={20} stroke={cor.texto} strokeWidth={3} />
      {Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => (
        <line key={k} x1={x1 + 6 + k * 12} y1={20} x2={x1 + k * 12} y2={12} stroke={cor.suave} strokeWidth={1.2} />
      ))}
    </g>
  )
  return (
    <svg viewBox="0 0 400 262" className="h-auto w-full" role="img" aria-label="Dois desenhos. À esquerda, uma polia fixa presa ao teto: o fio passa por cima dela, de um lado segura a carga P e do outro é puxado para baixo com força F igual a P. À direita, uma polia móvel: a carga P pende da polia, um lado do fio está preso ao teto e o outro é puxado para cima com força F igual à metade de P, porque dois trechos de fio dividem o peso.">
      {teto(40, 160)}
      <line x1={100} y1={20} x2={100} y2={60} stroke={cor.texto} strokeWidth={2} />
      <circle cx={100} cy={60} r={20} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <circle cx={100} cy={60} r={3} fill={cor.azul} />
      <line x1={80} y1={60} x2={80} y2={170} stroke={cor.suave} strokeWidth={2} />
      <line x1={120} y1={60} x2={120} y2={124} stroke={cor.suave} strokeWidth={2} />
      <Seta x1={120} y1={122} x2={120} y2={170} c={cor.coral} largura={3} />
      <text x={130} y={156} fontSize={13} fill={cor.coral}>F</text>
      <rect x={58} y={170} width={44} height={40} rx={4} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <text x={80} y={195} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>P</text>
      <text x={100} y={236} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.texto}>Polia fixa: F = P</text>
      <text x={100} y={254} fontSize={12} textAnchor="middle" fill={cor.suave}>só muda a direção</text>

      {teto(240, 290)}
      <line x1={270} y1={20} x2={270} y2={140} stroke={cor.suave} strokeWidth={2} />
      <line x1={310} y1={140} x2={310} y2={86} stroke={cor.suave} strokeWidth={2} />
      <Seta x1={310} y1={88} x2={310} y2={40} c={cor.coral} largura={3} />
      <text x={320} y={60} fontSize={13} fill={cor.coral}>F</text>
      <circle cx={290} cy={140} r={20} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <circle cx={290} cy={140} r={3} fill={cor.azul} />
      <line x1={290} y1={140} x2={290} y2={172} stroke={cor.texto} strokeWidth={2} />
      <rect x={268} y={172} width={44} height={40} rx={4} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <text x={290} y={197} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>P</text>
      <text x={290} y={236} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.texto}>Polia móvel: F = P ÷ 2</text>
      <text x={290} y={254} fontSize={12} textAnchor="middle" fill={cor.suave}>dois fios dividem o peso</text>
    </svg>
  )
}
