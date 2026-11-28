import { cor, Rotulo } from './pecas'

// Flor em corte: partes femininas (pistilo) e masculinas (estames), pétalas e sépalas
export default function Flor() {
  return (
    <svg viewBox="0 0 400 280" className="h-auto w-full" role="img" aria-label="Flor em corte: no centro o pistilo, com estigma no alto, estilete e ovário embaixo. Dos lados dois estames, cada um com filete e antera. Em volta, as pétalas, e embaixo as sépalas verdes presas ao caule.">
      <line x1={200} y1={206} x2={200} y2={272} stroke={cor.verde} strokeWidth={6} />
      <ellipse cx={140} cy={130} rx={22} ry={58} transform="rotate(25 140 130)" fill={cor.superficie} stroke={cor.coral} strokeWidth={2.5} />
      <ellipse cx={260} cy={130} rx={22} ry={58} transform="rotate(-25 260 130)" fill={cor.superficie} stroke={cor.coral} strokeWidth={2.5} />
      <ellipse cx={172} cy={198} rx={22} ry={7} transform="rotate(-20 172 198)" fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <ellipse cx={228} cy={198} rx={22} ry={7} transform="rotate(20 228 198)" fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <line x1={192} y1={186} x2={172} y2={112} stroke={cor.suave} strokeWidth={2} />
      <line x1={208} y1={186} x2={228} y2={112} stroke={cor.suave} strokeWidth={2} />
      <circle cx={172} cy={106} r={7} fill={cor.amarelo} />
      <circle cx={228} cy={106} r={7} fill={cor.amarelo} />
      <line x1={200} y1={160} x2={200} y2={94} stroke={cor.verde} strokeWidth={3} />
      <ellipse cx={200} cy={88} rx={9} ry={6} fill={cor.coral} />
      <ellipse cx={200} cy={174} rx={17} ry={20} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <Rotulo x={200} y={18} texto="Estigma" ate={[200, 23, 200, 80]} />
      <Rotulo x={116} y={44} texto="Estilete" ancora="end" ate={[118, 42, 196, 120]} />
      <Rotulo x={318} y={52} texto="Antera" ancora="start" ate={[316, 50, 235, 102]} />
      <Rotulo x={318} y={96} texto="Filete" ancora="start" ate={[316, 94, 224, 140]} />
      <Rotulo x={300} y={150} texto="Pétala" ancora="start" ate={[298, 148, 278, 140]} />
      <Rotulo x={318} y={186} texto="Ovário" ancora="start" ate={[316, 184, 218, 176]} />
      <Rotulo x={318} y={226} texto="Sépala" ancora="start" ate={[316, 222, 240, 202]} />
    </svg>
  )
}
