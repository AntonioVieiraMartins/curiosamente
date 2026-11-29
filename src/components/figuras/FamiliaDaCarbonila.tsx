import { cor } from './pecas'

// Cinco funções que têm a carbonila (C=O). O que muda é o que está preso ao carbono, à direita.
function Painel({ x, y, direita, nome, destaque }: { x: number; y: number; direita: string; nome: string; destaque?: boolean }) {
  const cx = x + 50
  const cy = y + 56
  return (
    <g>
      <rect x={x + 2} y={y + 2} width={108} height={100} rx={10} fill={destaque ? cor.amarelo : cor.superficie} fillOpacity={destaque ? 0.15 : 1} stroke={cor.suave} strokeWidth={1} />
      <text x={cx} y={y + 24} fontSize={14} textAnchor="middle" fill={cor.coral}>O</text>
      <line x1={cx - 3} y1={y + 30} x2={cx - 3} y2={cy - 11} stroke={cor.coral} strokeWidth={1.8} />
      <line x1={cx + 3} y1={y + 30} x2={cx + 3} y2={cy - 11} stroke={cor.coral} strokeWidth={1.8} />
      <text x={cx} y={cy + 5} fontSize={14} textAnchor="middle" fill={cor.coral}>C</text>
      {direita && (
        <>
          <text x={cx - 30} y={cy + 5} fontSize={14} textAnchor="middle" fill={cor.texto}>R</text>
          <line x1={cx - 22} y1={cy} x2={cx - 9} y2={cy} stroke={cor.texto} strokeWidth={1.8} />
          <line x1={cx + 9} y1={cy} x2={cx + 20} y2={cy} stroke={cor.texto} strokeWidth={1.8} />
          <text x={cx + 23} y={cy + 5} fontSize={14} textAnchor="start" fill={cor.azul}>{direita}</text>
        </>
      )}
      <text x={x + 56} y={y + 92} fontSize={12} textAnchor="middle" fill={cor.texto}>{nome}</text>
    </g>
  )
}

export default function FamiliaDaCarbonila() {
  return (
    <svg viewBox="0 0 340 214" className="h-auto w-full" role="img" aria-label="Seis quadros. O primeiro mostra só o grupo carbonila, um carbono com ligação dupla para um oxigênio. Os outros mostram a mesma carbonila presa a uma cadeia R à esquerda e, à direita, a outra coisa: H no aldeído, R linha na cetona, OH no ácido carboxílico, O R linha no éster e NH2 na amida.">
      <Painel x={0} y={0} direita="" nome="carbonila: C=O" destaque />
      <Painel x={114} y={0} direita="H" nome="aldeído" />
      <Painel x={228} y={0} direita="R'" nome="cetona" />
      <Painel x={0} y={108} direita="OH" nome="ácido carboxílico" />
      <Painel x={114} y={108} direita="O–R'" nome="éster" />
      <Painel x={228} y={108} direita="NH₂" nome="amida" />
    </svg>
  )
}
