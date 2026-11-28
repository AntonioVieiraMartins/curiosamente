import { cor } from './pecas'

// O mesmo triângulo retângulo visto de cada ângulo agudo: os catetos trocam de nome, a hipotenusa não
function Triangulo({ dx, doAngulo }: { dx: number; doAngulo: 'A' | 'C' }) {
  const A = [dx + 30, 120], B = [dx + 115, 120], C = [dx + 115, 45]
  const deA = doAngulo === 'A'
  const corBaixo = deA ? cor.azul : cor.verde
  const corLado = deA ? cor.verde : cor.azul
  return (
    <g>
      <text x={dx + 80} y={18} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Olhando de {deA ? 'α' : 'β'}</text>
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={cor.amarelo} strokeWidth={3} />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={corBaixo} strokeWidth={3} />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={corLado} strokeWidth={3} />
      <path d={`M${B[0] - 10} ${B[1]} V${B[1] - 10} H${B[0]}`} fill="none" stroke={cor.texto} strokeWidth={1.5} />
      {deA
        ? <path d={`M${A[0] + 16} ${A[1]} A16 16 0 0 0 ${A[0] + 12} ${A[1] - 10.6}`} fill="none" stroke={cor.texto} strokeWidth={2} />
        : <path d={`M${C[0]} ${C[1] + 16} A16 16 0 0 1 ${C[0] - 12} ${C[1] + 10.6}`} fill="none" stroke={cor.texto} strokeWidth={2} />}
      {deA
        ? <text x={A[0] + 20} y={A[1] - 4} fontSize={13} fill={cor.texto}>α</text>
        : <text x={C[0] - 6} y={C[1] + 32} fontSize={13} textAnchor="end" fill={cor.texto}>β</text>}
      <text x={dx + 66} y={74} fontSize={12} textAnchor="end" fill={cor.amarelo}>hipotenusa</text>
      <text x={dx + 72} y={138} fontSize={12} textAnchor="middle" fill={corBaixo}>cateto {deA ? 'adjacente' : 'oposto'}</text>
      <text x={dx + 120} y={80} fontSize={12} fill={corLado}>cateto</text>
      <text x={dx + 120} y={95} fontSize={12} fill={corLado}>{deA ? 'oposto' : 'adjacente'}</text>
    </g>
  )
}

export default function NomesDosLados() {
  return (
    <svg viewBox="0 0 340 146" className="h-auto w-full" role="img" aria-label="O mesmo triângulo retângulo desenhado duas vezes. Olhando do ângulo alfa, embaixo à esquerda, o lado de baixo é o cateto adjacente e o lado em pé é o cateto oposto. Olhando do ângulo beta, em cima, os dois catetos trocam de nome. A hipotenusa, oposta ao ângulo reto, é a mesma nos dois.">
      <Triangulo dx={0} doAngulo="A" />
      <Triangulo dx={165} doAngulo="C" />
    </svg>
  )
}
