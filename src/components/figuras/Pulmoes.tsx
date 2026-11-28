import { cor, Rotulo } from './pecas'

// Vias respiratórias: traqueia, brônquios, pulmões e diafragma (esquema)
export default function Pulmoes() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Esquema das vias respiratórias: a traqueia desce e se divide em dois brônquios, um para cada pulmão. Dentro de cada pulmão os brônquios se ramificam em tubinhos finos. Embaixo fica o diafragma, um músculo em forma de cúpula.">
      <path d="M200 20 V80" stroke={cor.suave} strokeWidth={14} strokeLinecap="round" />
      <path d="M62 150 q0 -80 80 -90 q40 20 44 100 q0 60 -60 70 q-64 -8 -64 -80z" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <path d="M338 150 q0 -80 -80 -90 q-40 20 -44 100 q0 60 60 70 q64 -8 64 -80z" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <path d="M200 80 L150 110 M200 80 L250 110" stroke={cor.suave} strokeWidth={9} strokeLinecap="round" />
      <path d="M150 110 L110 130 M150 110 L130 160 M150 110 L150 190 M250 110 L290 130 M250 110 L270 160 M250 110 L250 190" stroke={cor.suave} strokeWidth={3} strokeLinecap="round" />
      <path d="M50 236 q150 -40 300 0" fill="none" stroke={cor.coral} strokeWidth={7} strokeLinecap="round" />
      <Rotulo x={226} y={36} texto="Traqueia" ancora="start" ate={[224, 32, 208, 32]} />
      <Rotulo x={228} y={92} texto="Brônquios" ancora="start" ate={[226, 94, 238, 100]} />
      <Rotulo x={300} y={190} texto="Pulmão" ancora="start" />
      <Rotulo x={30} y={190} texto="Bronquíolos" ancora="start" ate={[100, 176, 128, 150]} />
      <Rotulo x={200} y={262} texto="Diafragma" ate={[200, 252, 200, 224]} />
    </svg>
  )
}
