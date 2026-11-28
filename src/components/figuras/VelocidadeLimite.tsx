import { cor, Seta } from './pecas'

// Queda com ar: o peso fica igual, a força do ar cresce com a velocidade até igualar o peso
export default function VelocidadeLimite() {
  const quadros = [
    { x: 58, ar: 0, titulo: '1. Começo', sub: 'só o peso', fim: 'acelera' },
    { x: 173, ar: 25, titulo: '2. Mais rápido', sub: 'o ar empurra mais', fim: 'acelera menos' },
    { x: 288, ar: 50, titulo: '3. Velocidade limite', sub: 'forças iguais', fim: 'não acelera mais' },
  ]
  return (
    <svg viewBox="0 0 350 200" className="h-auto w-full" role="img" aria-label="Três quadros de um objeto caindo. No primeiro, só o peso age e ele acelera. No segundo, a força do ar para cima já existe, mas é menor que o peso. No terceiro, a força do ar é igual ao peso e a velocidade para de aumentar: é a velocidade limite.">
      {quadros.map((q) => (
        <g key={q.x}>
          <text x={q.x} y={16} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{q.titulo}</text>
          <text x={q.x} y={31} fontSize={12} textAnchor="middle" fill={cor.suave}>{q.sub}</text>
          {q.ar > 0 && (
            <>
              <Seta x1={q.x} y1={96} x2={q.x} y2={96 - q.ar} c={cor.azul} largura={3} />
              <text x={q.x + 8} y={96 - q.ar / 2 + 4} fontSize={12} fill={cor.azul}>ar</text>
            </>
          )}
          <circle cx={q.x} cy={110} r={14} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
          <Seta x1={q.x} y1={124} x2={q.x} y2={174} c={cor.coral} largura={3} />
          <text x={q.x + 8} y={152} fontSize={12} fill={cor.coral}>peso</text>
          <text x={q.x} y={194} fontSize={12} textAnchor="middle" fill={cor.texto}>{q.fim}</text>
        </g>
      ))}
    </svg>
  )
}
