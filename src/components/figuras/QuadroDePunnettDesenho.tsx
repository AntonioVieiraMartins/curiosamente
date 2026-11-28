import { cor } from './pecas'

// Cruzamento Aa x Aa: quadro de Punnett
export default function QuadroDePunnettDesenho() {
  const g = ['A', 'a']
  const cel = (i: number, j: number) => g[i] + g[j] === 'aA' ? 'Aa' : g[i] + g[j]
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" role="img" aria-label="Quadro de Punnett do cruzamento Aa por Aa. Quatro casas: AA, Aa, Aa e aa. Três delas têm o gene dominante A e uma tem só o recessivo a.">
      <text x={250} y={22} fontSize={12} textAnchor="middle" fill={cor.suave}>Gametas de um dos pais</text>
      <text x={10} y={120} fontSize={12} fill={cor.suave}>Gametas</text>
      <text x={10} y={136} fontSize={12} fill={cor.suave}>do outro</text>
      {g.map((l, j) => <text key={l + j} x={210 + j * 80} y={52} fontSize={16} fontWeight={700} textAnchor="middle" fill={cor.texto}>{l}</text>)}
      {g.map((l, i) => <text key={l + i} x={150} y={104 + i * 70} fontSize={16} fontWeight={700} textAnchor="middle" fill={cor.texto}>{l}</text>)}
      {[0, 1].map((i) => [0, 1].map((j) => {
        const t = cel(i, j)
        const rec = t === 'aa'
        return (
          <g key={`${i}${j}`}>
            <rect x={170 + j * 80} y={64 + i * 70} width={80} height={64} rx={10} fill={rec ? cor.superficie : cor.azulClaro} stroke={rec ? cor.coral : cor.azul} strokeWidth={2.5} />
            <text x={210 + j * 80} y={102 + i * 70} fontSize={18} fontWeight={700} textAnchor="middle" fill={cor.texto}>{t}</text>
          </g>
        )
      }))}
      <text x={200} y={216} fontSize={12} textAnchor="middle" fill={cor.texto}>Azul: tem o gene dominante A. Contorno coral: só a a.</text>
    </svg>
  )
}
