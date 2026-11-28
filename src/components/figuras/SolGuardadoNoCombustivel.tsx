import { Caixa, cor, Seta } from './pecas'

// De onde vem a energia dos combustíveis fósseis: luz do Sol guardada por plantas e algas há milhões de anos
export default function SolGuardadoNoCombustivel() {
  const etapas = [
    { linhas: ['Luz do Sol'], borda: cor.amarelo },
    { linhas: ['Plantas e algas guardam a', 'energia (fotossíntese)'], borda: cor.verde },
    { linhas: ['Milhões de anos', 'enterradas, sob pressão'], borda: cor.suave },
    { linhas: ['Carvão, petróleo e gás'], borda: cor.texto },
    { linhas: ['Queima: a energia', 'guardada sai como calor'], borda: cor.coral },
  ]
  return (
    <svg viewBox="0 0 280 272" className="h-auto w-full" role="img" aria-label="Cinco caixas em sequência: a luz do Sol; plantas e algas guardam essa energia pela fotossíntese; ficam milhões de anos enterradas, sob pressão; viram carvão, petróleo e gás; e, na queima, a energia guardada sai como calor.">
      {etapas.map((e, i) => (
        <g key={e.linhas[0]}>
          <Caixa x={25} y={6 + i * 54} w={230} h={38} linhas={e.linhas} borda={e.borda} />
          {i < etapas.length - 1 && <Seta x1={140} y1={44 + i * 54} x2={140} y2={60 + i * 54} c={cor.suave} />}
        </g>
      ))}
    </svg>
  )
}
