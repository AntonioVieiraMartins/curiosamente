import { cor } from './pecas'

// Sete níveis da classificação, com o leão como exemplo
export default function NiveisDeClassificacaoDesenho() {
  const linhas = [
    ['Reino', 'Animalia'], ['Filo', 'Chordata'], ['Classe', 'Mammalia'], ['Ordem', 'Carnivora'],
    ['Família', 'Felidae'], ['Gênero', 'Panthera'], ['Espécie', 'Panthera leo'],
  ]
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Funil com sete níveis, do mais amplo ao mais específico: reino, filo, classe, ordem, família, gênero e espécie, com o leão como exemplo, do reino Animalia à espécie Panthera leo.">
      {linhas.map(([nivel, ex], i) => {
        const w = 190 - i * 18
        const y = 6 + i * 34
        return (
          <g key={nivel}>
            <rect x={100 - w / 2} y={y} width={w} height={30} rx={8} fill={i === 6 ? cor.verdeClaro : cor.superficie} stroke={i === 6 ? cor.verde : cor.azul} strokeWidth={2.4} />
            <text x={100} y={y + 20} fontSize={13} textAnchor="middle" fill={cor.texto}>{nivel}</text>
            <text x={218} y={y + 20} fontSize={13} fontStyle={i >= 5 ? 'italic' : 'normal'} fill={cor.texto}>{ex}</text>
          </g>
        )
      })}
      <text x={218} y={246} fontSize={12} fill={cor.suave}>Exemplo: o leão</text>
    </svg>
  )
}
