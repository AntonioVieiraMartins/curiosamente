import { cor } from './pecas'

// Diagrama de fases da água, fora de escala. A linha de fusão se inclina para a esquerda (coisa rara, da água).
// A linha de 1 atm cruza a fusão em 0 °C e a vaporização em 100 °C (ponto calculado sobre a curva desenhada).
export default function DiagramaDeFases() {
  return (
    <svg viewBox="0 0 340 222" className="h-auto w-full" role="img" aria-label="Diagrama de fases da água, fora de escala: pressão no eixo vertical, temperatura no horizontal. Três curvas separam as regiões de sólido, à esquerda, líquido, em cima, e gás, embaixo à direita. As três curvas se encontram no ponto triplo. A curva entre líquido e gás termina no ponto crítico. Uma linha tracejada em 1 atmosfera cruza a fronteira sólido-líquido em 0 grau e a fronteira líquido-gás em 100 graus.">
      <line x1={40} y1={195} x2={325} y2={195} stroke={cor.texto} strokeWidth={1.5} />
      <line x1={40} y1={195} x2={40} y2={14} stroke={cor.texto} strokeWidth={1.5} />
      <text x={44} y={14} fontSize={12} fill={cor.suave}>pressão</text>
      <text x={325} y={214} fontSize={12} textAnchor="end" fill={cor.suave}>temperatura</text>
      <line x1={40} y1={120} x2={320} y2={120} stroke={cor.suave} strokeWidth={1} strokeDasharray="4 4" />
      <text x={36} y={124} fontSize={12} textAnchor="end" fill={cor.texto}>1 atm</text>
      <line x1={117} y1={120} x2={117} y2={195} stroke={cor.suave} strokeWidth={1} strokeDasharray="2 3" />
      <line x1={207} y1={120} x2={207} y2={195} stroke={cor.suave} strokeWidth={1} strokeDasharray="2 3" />
      <text x={112} y={210} fontSize={12} textAnchor="middle" fill={cor.texto}>0 °C</text>
      <text x={200} y={210} fontSize={12} textAnchor="middle" fill={cor.texto}>100 °C</text>
      <path d="M45 190 Q90 182 120 150" fill="none" stroke={cor.azul} strokeWidth={2.5} />
      <line x1={120} y1={150} x2={108} y2={25} stroke={cor.verde} strokeWidth={2.5} />
      <path d="M120 150 Q220 130 285 60" fill="none" stroke={cor.coral} strokeWidth={2.5} />
      <circle cx={120} cy={150} r={4.5} fill={cor.texto} />
      <circle cx={285} cy={60} r={4.5} fill={cor.texto} />
      <text x={128} y={168} fontSize={12} fill={cor.texto}>ponto triplo</text>
      <text x={285} y={48} fontSize={12} textAnchor="middle" fill={cor.texto}>ponto crítico</text>
      <text x={72} y={90} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.azul}>sólido</text>
      <text x={170} y={78} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.verde}>líquido</text>
      <text x={262} y={172} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.coral}>gás</text>
    </svg>
  )
}
