import { cor } from './pecas'

// But-2-eno: no cis, os dois CH₃ ficam do mesmo lado da ligação dupla; no trans, em lados opostos.
function Isomero({ x, cis, nome, lado }: { x: number; cis: boolean; nome: string; lado: string }) {
  const c1 = x + 58
  const c2 = x + 108
  const y = 86
  const cima = y - 40
  const baixo = y + 40
  return (
    <g>
      <line x1={c1} y1={y - 3} x2={c2} y2={y - 3} stroke={cor.texto} strokeWidth={2} />
      <line x1={c1} y1={y + 3} x2={c2} y2={y + 3} stroke={cor.texto} strokeWidth={2} />
      <circle cx={c1} cy={y} r={11} fill={cor.coral} />
      <circle cx={c2} cy={y} r={11} fill={cor.coral} />
      <text x={c1} y={y + 4} fontSize={12} textAnchor="middle" fill={cor.superficie}>C</text>
      <text x={c2} y={y + 4} fontSize={12} textAnchor="middle" fill={cor.superficie}>C</text>

      <line x1={c1 - 8} y1={y - 8} x2={c1 - 28} y2={cima + 6} stroke={cor.texto} strokeWidth={2} />
      <line x1={c1 - 8} y1={y + 8} x2={c1 - 28} y2={baixo - 6} stroke={cor.texto} strokeWidth={2} />
      <line x1={c2 + 8} y1={y - 8} x2={c2 + 28} y2={cima + 6} stroke={cor.texto} strokeWidth={2} />
      <line x1={c2 + 8} y1={y + 8} x2={c2 + 28} y2={baixo - 6} stroke={cor.texto} strokeWidth={2} />

      <text x={c1 - 36} y={cima} fontSize={13} textAnchor="middle" fill={cor.azul}>CH₃</text>
      <text x={c1 - 34} y={baixo + 8} fontSize={13} textAnchor="middle" fill={cor.texto}>H</text>
      <text x={c2 + 36} y={cis ? cima : baixo + 8} fontSize={13} textAnchor="middle" fill={cor.azul}>CH₃</text>
      <text x={c2 + 34} y={cis ? baixo + 8 : cima} fontSize={13} textAnchor="middle" fill={cor.texto}>H</text>

      <text x={x + 83} y={160} fontSize={12} textAnchor="middle" fill={cor.texto}>{nome}</text>
      <text x={x + 83} y={176} fontSize={12} textAnchor="middle" fill={cor.suave}>{lado}</text>
    </g>
  )
}

export default function CisETrans() {
  return (
    <svg viewBox="0 0 340 186" className="h-auto w-full" role="img" aria-label="Duas moléculas de but-2-eno, cada uma com dois carbonos unidos por ligação dupla. À esquerda, o cis-but-2-eno: os dois grupos CH3 ficam do mesmo lado, em cima. À direita, o trans-but-2-eno: um CH3 fica em cima à esquerda e o outro embaixo à direita, em lados opostos.">
      <Isomero x={0} cis nome="cis-but-2-eno" lado="CH₃ do mesmo lado" />
      <line x1={170} y1={20} x2={170} y2={150} stroke={cor.suave} strokeWidth={1} />
      <Isomero x={170} cis={false} nome="trans-but-2-eno" lado="CH₃ em lados opostos" />
    </svg>
  )
}
