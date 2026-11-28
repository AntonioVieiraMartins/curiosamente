import { cor, Seta } from './pecas'

// O que entra e o que sai da folha na fotossíntese
export default function ProcessoFotossintese() {
  const raios = Array.from({ length: 8 }, (_, k) => (k * Math.PI) / 4)
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Uma folha no centro. Entram a luz do sol, o gás carbônico e a água. Saem o oxigênio e a glicose.">
      {raios.map((a) => (
        <line key={a} x1={60 + Math.cos(a) * 26} y1={50 + Math.sin(a) * 26} x2={60 + Math.cos(a) * 36} y2={50 + Math.sin(a) * 36} stroke={cor.amarelo} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <circle cx={60} cy={50} r={20} fill={cor.amarelo} />
      <path d="M130 125 q70 -85 150 -22 q-62 95 -150 22z" fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={3} />
      <path d="M134 123 q70 -20 142 -18" fill="none" stroke={cor.verde} strokeWidth={2} />
      <text x={60} y={94} fontSize={12} textAnchor="middle" fill={cor.texto}>Luz do sol</text>
      <Seta x1={82} y1={66} x2={150} y2={104} c={cor.amarelo} />
      <text x={345} y={44} fontSize={12} textAnchor="middle" fill={cor.texto}>Gás carbônico</text>
      <Seta x1={338} y1={52} x2={282} y2={92} c={cor.suave} />
      <text x={70} y={206} fontSize={12} textAnchor="middle" fill={cor.texto}>Água</text>
      <Seta x1={90} y1={196} x2={168} y2={140} c={cor.azul} />
      <text x={352} y={170} fontSize={12} textAnchor="middle" fill={cor.texto}>Oxigênio</text>
      <Seta x1={268} y1={124} x2={322} y2={156} c={cor.coral} />
      <text x={240} y={232} fontSize={12} textAnchor="middle" fill={cor.texto}>Glicose</text>
      <Seta x1={206} y1={142} x2={236} y2={216} c={cor.verde} />
    </svg>
  )
}
