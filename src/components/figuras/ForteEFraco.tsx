import { cor } from './pecas'

// Mesma concentração: o ácido forte (HCl) está quase todo ionizado; o fraco (ácido acético), quase todo inteiro.
function Copo({ x, titulo, ionizadas }: { x: number; titulo: string; ionizadas: number }) {
  const pontos = Array.from({ length: 12 }, (_, k) => ({ px: x + 40 + (k % 3) * 40, py: 64 + Math.floor(k / 3) * 26 }))
  return (
    <g>
      <path d={`M${x + 10} 40 v120 a10 10 0 0 0 10 10 h120 a10 10 0 0 0 10 -10 v-120`} fill={cor.azulClaro} fillOpacity={0.5} stroke={cor.texto} strokeWidth={2} />
      {pontos.map((p, k) =>
        k < ionizadas ? (
          <g key={k}>
            <circle cx={p.px - 9} cy={p.py} r={8} fill={cor.coral} />
            <text x={p.px - 9} y={p.py + 4} fontSize={12} textAnchor="middle" fill={cor.superficie}>+</text>
            <circle cx={p.px + 10} cy={p.py} r={8} fill={cor.azul} />
            <text x={p.px + 10} y={p.py + 4} fontSize={12} textAnchor="middle" fill={cor.superficie}>−</text>
          </g>
        ) : (
          <g key={k}>
            <circle cx={p.px - 5} cy={p.py} r={8} fill={cor.coral} fillOpacity={0.5} />
            <circle cx={p.px + 6} cy={p.py} r={8} fill={cor.azul} fillOpacity={0.5} />
          </g>
        ),
      )}
      <text x={x + 80} y={24} fontSize={12} textAnchor="middle" fill={cor.texto}>{titulo}</text>
      <text x={x + 80} y={190} fontSize={12} textAnchor="middle" fill={cor.suave}>{ionizadas} de 12 ionizadas</text>
    </g>
  )
}

export default function ForteEFraco() {
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label="Dois copos com a mesma quantidade de ácido. No copo do ácido forte, ácido clorídrico, as 12 moléculas desenhadas estão separadas em íons H mais e Cl menos. No copo do ácido fraco, ácido acético, só 1 das 12 moléculas está separada em íons; as outras 11 continuam inteiras, com as duas bolinhas juntas.">
      <Copo x={0} titulo="ácido forte (HCl)" ionizadas={12} />
      <Copo x={175} titulo="ácido fraco (ácido acético)" ionizadas={1} />
    </svg>
  )
}
