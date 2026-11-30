import type { Area } from '../../conteudo/indice'

// As 5 áreas num pentágono. Cada linha entre duas áreas mostra quantas pontes elas têm;
// tocar numa área ou numa linha escolhe o filtro da lista.
export type Filtro = { a: Area; b?: Area } | null

export const corDaArea: Record<Area, string> = {
  matematica: 'var(--color-medio)',
  computacao: 'var(--color-computacao)',
  biologia: 'var(--color-biologia)',
  quimica: 'var(--color-quimica)',
  fisica: 'var(--color-fisica)',
}

const NOS: { id: Area; nome: string; x: number; y: number }[] = [
  { id: 'matematica', nome: 'Matemática', x: 170, y: 34 },
  { id: 'fisica', nome: 'Física', x: 278, y: 110 },
  { id: 'quimica', nome: 'Química', x: 250, y: 226 },
  { id: 'biologia', nome: 'Biologia', x: 90, y: 226 },
  { id: 'computacao', nome: 'Computação', x: 62, y: 110 },
]

const ativar = (fazer: () => void) => (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fazer() }
}

export default function DiagramaDasAreas({ contagem, filtro, escolher }: {
  contagem: (a: Area, b: Area) => number
  filtro: Filtro
  escolher: (f: Filtro) => void
}) {
  const pares = NOS.flatMap((p, i) => NOS.slice(i + 1).map((q) => [p, q] as const))
  const parEscolhido = (p: Area, q: Area) => filtro?.b !== undefined && [filtro.a, filtro.b].includes(p) && [filtro.a, filtro.b].includes(q)
  const tocaArea = (p: Area, q: Area) => filtro !== null && filtro.b === undefined && (filtro.a === p || filtro.a === q)

  return (
    <svg viewBox="0 0 340 262" className="mx-auto h-auto w-full max-w-[520px]" role="group" aria-label="Diagrama das cinco matérias ligadas entre si. Escolha uma matéria ou uma linha para ver as pontes.">
      {pares.map(([p, q]) => {
        const n = contagem(p.id, q.id)
        const destaque = parEscolhido(p.id, q.id) || tocaArea(p.id, q.id)
        const apagada = filtro !== null && !destaque
        const mx = (p.x + q.x) / 2
        const my = (p.y + q.y) / 2
        const rotulo = `${p.nome} e ${q.nome}: ${n} ${n === 1 ? 'ponte' : 'pontes'}`
        return (
          <g
            key={p.id + q.id}
            role="button"
            tabIndex={0}
            aria-label={rotulo}
            aria-pressed={parEscolhido(p.id, q.id)}
            onClick={() => escolher(parEscolhido(p.id, q.id) ? null : { a: p.id, b: q.id })}
            onKeyDown={ativar(() => escolher(parEscolhido(p.id, q.id) ? null : { a: p.id, b: q.id }))}
            className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-azul"
            opacity={apagada ? 0.25 : 1}
          >
            {/* linha grossa e invisível: área de toque maior que o traço */}
            <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="transparent" strokeWidth={18} />
            <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={destaque ? 'var(--color-texto)' : 'var(--color-suave)'} strokeOpacity={destaque ? 1 : 0.3} strokeWidth={1.5 + n * 0.6} strokeLinecap="round" />
            <circle cx={mx} cy={my} r={11} fill="var(--color-superficie)" stroke={destaque ? 'var(--color-texto)' : 'var(--color-borda)'} strokeWidth={1.5} />
            <text x={mx} y={my + 4} fontSize={12} fontWeight={600} textAnchor="middle" fill="var(--color-texto)">{n}</text>
          </g>
        )
      })}
      {NOS.map((no) => {
        const escolhido = filtro?.a === no.id && filtro.b === undefined
        const largura = no.nome.length * 8.2 + 22
        return (
          <g
            key={no.id}
            role="button"
            tabIndex={0}
            aria-label={`${no.nome}: ver todas as pontes`}
            aria-pressed={escolhido}
            onClick={() => escolher(escolhido ? null : { a: no.id })}
            onKeyDown={ativar(() => escolher(escolhido ? null : { a: no.id }))}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-azul [&:focus-visible>rect]:stroke-[3]"
          >
            <rect x={no.x - largura / 2} y={no.y - 15} width={largura} height={30} rx={15} fill={escolhido ? corDaArea[no.id] : 'var(--color-superficie)'} stroke={corDaArea[no.id]} strokeWidth={2} />
            <text x={no.x} y={no.y + 5} fontSize={13} fontWeight={600} textAnchor="middle" fill={escolhido ? 'white' : 'var(--color-texto)'}>{no.nome}</text>
          </g>
        )
      })}
    </svg>
  )
}
