import { useState } from 'react'
import { Link } from 'react-router-dom'
import SiglaLinha from '../../components/ui/SiglaLinha'
import { botaoSecundario, cartao } from '../../components/ui/estilos'
import { areas, buscarCapsula, buscarLinha, type Area, type ResumoCapsula } from '../../conteudo/indice'
import { pontes } from '../../conteudo/pontes'
import DiagramaDasAreas, { type Filtro } from './DiagramaDasAreas'

// Só entram as pontes cujas duas cápsulas existem no índice (um id errado não quebra a página)
const validas = pontes.flatMap((p) => {
  const a = buscarCapsula(p.a)
  const b = buscarCapsula(p.b)
  if (!a || !b) {
    if (import.meta.env.DEV) console.warn(`Ponte com cápsula desconhecida: ${p.a} / ${p.b}`)
    return []
  }
  return [{ ...p, capA: a, capB: b }]
})

const nomeDaArea = (id: Area) => areas.find((x) => x.id === id)?.nome ?? id
const liga = (p: (typeof validas)[number], x: Area, y: Area) =>
  (p.capA.area === x && p.capB.area === y) || (p.capA.area === y && p.capB.area === x)

function Ficha({ cap }: { cap: ResumoCapsula }) {
  const linha = buscarLinha(cap)
  return (
    <Link to={`/capsula/${cap.id}`} className="flex min-h-11 min-w-0 items-center gap-2 rounded-full bg-fundo py-1.5 pl-1.5 pr-3.5 text-sm font-semibold hover:bg-ativo">
      {linha && <SiglaLinha linha={linha} tamanho="n" />}
      <span className="min-w-0">{cap.titulo}</span>
      {cap.estado !== 'pronta' && <span className="shrink-0 text-xs font-normal text-suave">em breve</span>}
    </Link>
  )
}

export default function Ligacoes() {
  const [filtro, setFiltro] = useState<Filtro>(null)

  const lista = validas.filter((p) => {
    if (!filtro) return true
    if (filtro.b) return liga(p, filtro.a, filtro.b)
    return p.capA.area === filtro.a || p.capB.area === filtro.a
  })
  const titulo = !filtro
    ? `Todas as ${validas.length} pontes`
    : filtro.b
      ? `${nomeDaArea(filtro.a)} e ${nomeDaArea(filtro.b)}`
      : `Tudo o que liga a ${nomeDaArea(filtro.a)} às outras matérias`

  return (
    <div className="mx-auto max-w-[900px] px-4 pt-2 sm:pt-9 lg:px-10">
      <header>
        <h1 className="font-serif text-[28px] font-medium leading-[1.15] sm:text-[40px]">Ligações entre <em>matérias</em></h1>
        <p className="mt-2 max-w-2xl text-[16px] text-suave">
          A natureza não sabe em que matéria está. O pH é um logaritmo, a genética é probabilidade e o seu celular funciona
          com química. Toque numa matéria ou numa linha para ver as pontes entre elas.
        </p>
      </header>

      <section className={`${cartao} mt-6 p-3 sm:p-6`}>
        <DiagramaDasAreas
          contagem={(x, y) => validas.filter((p) => liga(p, x, y)).length}
          filtro={filtro}
          escolher={setFiltro}
        />
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 aria-live="polite" className="font-serif text-2xl font-medium">{titulo}</h2>
        {filtro && (
          <button type="button" onClick={() => setFiltro(null)} className={`${botaoSecundario} min-h-11 py-0 text-sm`}>Ver todas</button>
        )}
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        {lista.map((p) => (
          <li key={p.a + p.b} className={`${cartao} p-4 sm:p-5`}>
            <div className="flex flex-wrap items-center gap-2">
              <Ficha cap={p.capA} />
              <span aria-hidden="true" className="text-suave">↔</span>
              <Ficha cap={p.capB} />
            </div>
            <p className="mt-3 text-[16px] leading-relaxed">{p.texto}</p>
          </li>
        ))}
      </ul>
      {lista.length === 0 && <p className="mt-4 text-suave">Ainda não há pontes escritas entre essas duas matérias.</p>}
    </div>
  )
}
