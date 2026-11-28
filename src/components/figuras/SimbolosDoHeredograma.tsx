import { cor } from './pecas'

// Como se lê um heredograma: símbolos e um exemplo pequeno
export default function SimbolosDoHeredograma() {
  const traco = { stroke: cor.texto, strokeWidth: 2 }
  return (
    <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Heredograma pequeno: um casal formado por um homem (quadrado) e uma mulher (círculo) ligados por uma linha, e três filhos abaixo, dos quais o primeiro está pintado, indicando que tem a característica. À direita, a legenda dos símbolos.">
      <rect x={30} y={30} width={30} height={30} fill={cor.superficie} {...traco} />
      <circle cx={140} cy={45} r={15} fill={cor.superficie} {...traco} />
      <line x1={60} y1={45} x2={125} y2={45} {...traco} />
      <line x1={92} y1={45} x2={92} y2={110} {...traco} />
      <line x1={45} y1={110} x2={150} y2={110} {...traco} />
      {[45, 100, 150].map((x) => <line key={x} x1={x} y1={110} x2={x} y2={130} {...traco} />)}
      <rect x={30} y={130} width={30} height={30} fill={cor.texto} {...traco} />
      <circle cx={100} cy={145} r={15} fill={cor.superficie} {...traco} />
      <rect x={135} y={130} width={30} height={30} fill={cor.superficie} {...traco} />
      <text x={92} y={190} fontSize={12} textAnchor="middle" fill={cor.suave}>Filhos</text>
      <rect x={225} y={26} width={22} height={22} fill={cor.superficie} {...traco} />
      <text x={258} y={43} fontSize={12} fill={cor.texto}>Homem</text>
      <circle cx={236} cy={72} r={11} fill={cor.superficie} {...traco} />
      <text x={258} y={77} fontSize={12} fill={cor.texto}>Mulher</text>
      <rect x={225} y={96} width={22} height={22} fill={cor.texto} {...traco} />
      <text x={258} y={112} fontSize={12} fill={cor.texto}>Tem a característica</text>
      <line x1={225} y1={142} x2={247} y2={142} {...traco} />
      <text x={258} y={146} fontSize={12} fill={cor.texto}>Casal</text>
      <line x1={236} y1={160} x2={236} y2={182} {...traco} />
      <text x={258} y={176} fontSize={12} fill={cor.texto}>Filhos</text>
    </svg>
  )
}
