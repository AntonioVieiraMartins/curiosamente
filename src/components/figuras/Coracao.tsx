import { cor, Rotulo, Seta } from './pecas'

// Coração em esquema: quatro cavidades. Azul = pouco oxigênio, coral = muito oxigênio.
export default function Coracao() {
  return (
    <svg viewBox="0 0 440 280" className="h-auto w-full" role="img" aria-label="Coração em esquema com quatro cavidades: dois átrios em cima e dois ventrículos embaixo. O lado direito, em azul, recebe sangue com pouco oxigênio pelas veias cavas e manda para o pulmão. O lado esquerdo, em coral, recebe sangue com oxigênio dos pulmões e manda para o corpo pela aorta.">
      <rect x={135} y={62} width={80} height={60} rx={14} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <rect x={225} y={62} width={80} height={60} rx={14} fill={cor.superficie} stroke={cor.coral} strokeWidth={2.5} />
      <rect x={130} y={128} width={88} height={100} rx={24} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <rect x={222} y={128} width={92} height={100} rx={24} fill={cor.superficie} stroke={cor.coral} strokeWidth={5} />
      <Seta x1={160} y1={30} x2={160} y2={60} c={cor.azul} />
      <Seta x1={275} y1={30} x2={275} y2={60} c={cor.coral} />
      <Seta x1={175} y1={96} x2={175} y2={140} c={cor.azul} />
      <Seta x1={265} y1={96} x2={265} y2={140} c={cor.coral} />
      <Seta x1={160} y1={230} x2={160} y2={252} c={cor.azul} />
      <Seta x1={275} y1={230} x2={275} y2={252} c={cor.coral} />
      <text x={160} y={20} fontSize={12} textAnchor="middle" fill={cor.texto}>Veias cavas</text>
      <text x={275} y={20} fontSize={12} textAnchor="middle" fill={cor.texto}>Veias pulmonares</text>
      <text x={160} y={272} fontSize={12} textAnchor="middle" fill={cor.texto}>Artéria pulmonar</text>
      <text x={275} y={272} fontSize={12} textAnchor="middle" fill={cor.texto}>Aorta</text>
      <Rotulo x={122} y={96} texto="Átrio direito" ancora="end" ate={[124, 92, 135, 92]} />
      <Rotulo x={122} y={184} texto="Ventrículo direito" ancora="end" ate={[124, 180, 130, 180]} />
      <Rotulo x={316} y={96} texto="Átrio esquerdo" ancora="start" ate={[314, 92, 305, 92]} />
      <Rotulo x={324} y={184} texto="Ventrículo esquerdo" ancora="start" ate={[322, 180, 314, 180]} />
    </svg>
  )
}
