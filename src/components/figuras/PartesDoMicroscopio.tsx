import { cor, Rotulo } from './pecas'

// Microscópio óptico simples, de lado
export default function PartesDoMicroscopio() {
  const traco = { fill: cor.superficie, stroke: cor.texto, strokeWidth: 2.5 }
  return (
    <svg viewBox="0 0 400 290" className="h-auto w-full" role="img" aria-label="Microscópio de luz visto de lado: ocular no alto do tubo, revólver com a lente objetiva embaixo do tubo, platina onde fica a lâmina, fonte de luz embaixo, parafuso de foco no braço e base larga.">
      <rect x={120} y={256} width={170} height={20} rx={8} {...traco} />
      <rect x={252} y={60} width={22} height={198} rx={6} {...traco} />
      <rect x={172} y={42} width={102} height={22} rx={6} {...traco} />
      <rect x={176} y={14} width={20} height={28} rx={4} {...traco} />
      <rect x={176} y={64} width={20} height={80} {...traco} />
      <rect x={170} y={144} width={32} height={10} rx={3} {...traco} />
      <rect x={178} y={154} width={16} height={26} rx={3} {...traco} />
      <rect x={140} y={204} width={100} height={10} rx={3} {...traco} />
      <rect x={170} y={232} width={32} height={14} rx={3} fill={cor.amarelo} stroke={cor.texto} strokeWidth={2} />
      <circle cx={263} cy={172} r={11} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <Rotulo x={158} y={32} texto="Ocular" ancora="end" ate={[160, 28, 176, 28]} />
      <Rotulo x={158} y={106} texto="Tubo" ancora="end" ate={[160, 102, 176, 102]} />
      <Rotulo x={158} y={156} texto="Revólver" ancora="end" ate={[160, 152, 170, 150]} />
      <Rotulo x={158} y={186} texto="Objetiva" ancora="end" ate={[160, 182, 178, 172]} />
      <Rotulo x={128} y={214} texto="Platina" ancora="end" ate={[130, 210, 140, 210]} />
      <Rotulo x={158} y={244} texto="Luz" ancora="end" ate={[160, 240, 170, 240]} />
      <Rotulo x={296} y={60} texto="Braço" ancora="start" ate={[294, 56, 276, 80]} />
      <Rotulo x={296} y={176} texto="Foco" ancora="start" ate={[294, 172, 276, 172]} />
      <Rotulo x={304} y={268} texto="Base" ancora="start" ate={[302, 264, 290, 266]} />
    </svg>
  )
}
