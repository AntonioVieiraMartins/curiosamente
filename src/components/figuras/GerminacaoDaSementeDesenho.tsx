import { cor } from './pecas'

// Quatro quadros da germinação: a raiz sai primeiro, depois o caule e as folhas
export default function GerminacaoDaSementeDesenho() {
  const xs = [50, 150, 250, 350]
  return (
    <svg viewBox="0 0 400 190" className="h-auto w-full" role="img" aria-label="Quatro quadros da germinação sob a terra. Primeiro a semente inteira. Depois sai a raiz para baixo. Depois o caule sobe. Por fim aparece uma plântula com folhas.">
      <rect x={4} y={90} width={392} height={70} fill={cor.amarelo} fillOpacity={0.22} />
      <line x1={4} y1={90} x2={396} y2={90} stroke={cor.amarelo} strokeWidth={2} />
      {xs.map((x) => <ellipse key={x} cx={x} cy={112} rx={14} ry={9} fill={cor.superficie} stroke={cor.coral} strokeWidth={2.5} />)}
      <path d="M150 121 q4 14 -2 28" fill="none" stroke={cor.suave} strokeWidth={3} strokeLinecap="round" />
      <path d="M250 121 q4 16 -2 34 M250 103 q-2 -16 4 -30" fill="none" stroke={cor.verde} strokeWidth={3} strokeLinecap="round" />
      <path d="M350 121 q4 16 -2 34 M350 103 V40" fill="none" stroke={cor.verde} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M350 56 q-30 -8 -36 -28 q26 0 36 28z M350 46 q28 -6 34 -26 q-24 0 -34 26z" fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      {['Semente', 'Raiz sai', 'Caule sobe', 'Plântula'].map((t, i) => <text key={t} x={xs[i]} y={180} fontSize={12} textAnchor="middle" fill={cor.texto}>{t}</text>)}
    </svg>
  )
}
