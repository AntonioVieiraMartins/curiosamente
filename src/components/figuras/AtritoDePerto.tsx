import { cor } from './pecas'

// Duas superfícies "lisas" vistas muito ampliadas: as saliências de uma entram nas reentrâncias da outra
export default function AtritoDePerto() {
  const xs = Array.from({ length: 29 }, (_, i) => 20 + i * 10)
  const fundoDoBloco = xs.map((x, i) => `${x},${i % 2 === 0 ? 84 : 94}`).reverse().join(' L')
  const topoDoChao = xs.map((x, i) => `${x},${i % 2 === 0 ? 88 : 98}`).reverse().join(' L')
  return (
    <svg viewBox="0 0 320 165" className="h-auto w-full" role="img" aria-label="Um bloco sobre o chão, visto muito ampliado. A parte de baixo do bloco e a de cima do chão são cheias de pontinhas que se encaixam umas nas outras.">
      <text x={160} y={18} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Visto bem de perto (ampliado)</text>
      <path d={`M20 30 H300 L${fundoDoBloco} Z`} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M20 140 H300 L${topoDoChao} Z`} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} strokeLinejoin="round" />
      <text x={160} y={62} fontSize={13} textAnchor="middle" fill={cor.texto}>bloco</text>
      <text x={160} y={126} fontSize={13} textAnchor="middle" fill={cor.texto}>chão</text>
      <text x={160} y={158} fontSize={12} textAnchor="middle" fill={cor.suave}>as pontinhas se encaixam e seguram o deslize</text>
    </svg>
  )
}
