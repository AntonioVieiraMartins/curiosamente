import { useEffect, useRef, type ReactNode } from 'react'
import { useCapsula } from './ContextoCapsula'
import { ganharXp } from '../../lib/sincronizacao'

// Caixa com a prova, a fórmula e as variações de um tópico do Conteúdo.
// Fica sempre aberta (pedido do dono). O XP de Aprofundar vem quando a pessoa rola até a primeira caixa,
// para não ganhar só por abrir a etapa.
export default function Aprofundar({ titulo, children }: { titulo: string; children: ReactNode }) {
  const { meta, registrarAprofundar } = useCapsula()
  const caixa = useRef<HTMLElement>(null)
  const jaContou = useRef(false)
  // A função do contexto muda a cada renderização; guardamos a última para o efeito rodar uma vez só
  const registrar = useRef(registrarAprofundar)
  useEffect(() => { registrar.current = registrarAprofundar })

  useEffect(() => {
    const el = caixa.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observador = new IntersectionObserver((entradas) => {
      if (!jaContou.current && entradas.some((e) => e.isIntersecting)) {
        jaContou.current = true
        registrar.current()
        void ganharXp('aprofundar', `${meta.id}:aprofundar`, meta.id)
        observador.disconnect()
      }
    }, { threshold: 0.3 })
    observador.observe(el)
    return () => observador.disconnect()
  }, [meta.id])

  return (
    <section ref={caixa} className="rounded-2xl border-2 border-dashed border-amarelo-escuro/40 bg-amarelo/10">
      <div className="px-4 pt-4 sm:px-5">
        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-amarelo-escuro">Aprofundar</span>
        <span className="block font-semibold leading-snug">{titulo}</span>
      </div>
      <div className="space-y-5 px-4 pb-5 pt-4 sm:px-5">{children}</div>
    </section>
  )
}
