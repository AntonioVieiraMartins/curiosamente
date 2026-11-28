import { cor, Caixa, Seta } from './pecas'

// Uma cadeia alimentar: a seta aponta para quem recebe a energia
export default function CadeiaAlimentar() {
  const itens = [
    { nome: 'Capim', n: ['Produtor'] },
    { nome: 'Gafanhoto', n: ['Consumidor', 'primário'] },
    { nome: 'Sapo', n: ['Consumidor', 'secundário'] },
    { nome: 'Cobra', n: ['Consumidor', 'terciário'] },
    { nome: 'Gavião', n: ['Consumidor', 'quaternário'] },
  ]
  return (
    <svg viewBox="0 0 400 150" className="h-auto w-full" role="img" aria-label="Cadeia alimentar em cinco passos: capim, gafanhoto, sapo, cobra e gavião, com setas indo de quem é comido para quem come.">
      {itens.map((it, i) => {
        const x = 4 + i * 80
        return (
          <g key={it.nome}>
            <Caixa x={x} y={60} w={64} h={36} linhas={[it.nome]} borda={i === 0 ? cor.verde : cor.coral} fundo={i === 0 ? cor.verdeClaro : cor.superficie} />
            {it.n.map((t, k) => <text key={t} x={x + 32} y={30 + k * 14} fontSize={12} textAnchor="middle" fill={cor.suave}>{t}</text>)}
            {i < 4 && <Seta x1={x + 65} y1={78} x2={x + 79} y2={78} />}
          </g>
        )
      })}
      <text x={200} y={132} fontSize={12} textAnchor="middle" fill={cor.texto}>A seta mostra para onde a energia vai</text>
    </svg>
  )
}
