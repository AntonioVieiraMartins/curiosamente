import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Faixas aproximadas: água fervendo (100 °C) quase não doura; a reação de Maillard ganha força acima de ~140 °C;
// a caramelização do açúcar começa perto de 160 °C; acima de ~200 °C por muito tempo, queima e amarga.
function etapa(t: number) {
  if (t < 120) return { nome: 'Cozido, sem dourar', cor: 'color-mix(in srgb, var(--color-amarelo) 50%, white)', texto: 'Com água presente, a temperatura não passa de 100 °C, e quase não há reação de Maillard. É por isso que a carne cozida em água fica cinza, e não dourada.' }
  if (t < 160) return { nome: 'Reação de Maillard', cor: 'color-mix(in srgb, var(--color-amarelo-escuro) 70%, white)', texto: 'Açúcares e aminoácidos reagem e formam centenas de substâncias de cheiro e sabor: a casca do pão, o bife dourado, o café torrado.' }
  if (t < 200) return { nome: 'Maillard + caramelização', cor: 'color-mix(in srgb, var(--color-amarelo-escuro) 80%, black)', texto: 'O açúcar sozinho também se decompõe e vira caramelo, com cor âmbar e gosto amargo-doce.' }
  return { nome: 'Queimado', cor: 'var(--color-texto)', texto: 'Passou do ponto: forma-se carvão e substâncias amargas. Alimentos muito tostados devem ser evitados.' }
}

export default function DouradoNoForno() {
  const [t, setT] = useState(100)
  const e = etapa(t)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Do cozido ao dourado</p>
      <svg viewBox="0 0 200 90" className="mx-auto mt-3 h-auto w-full max-w-[280px]" role="img" aria-label={`Pão em estágio: ${e.nome}`}>
        <ellipse cx={100} cy={55} rx={80} ry={30} fill={e.cor} className="transition-all duration-500" />
        <path d="M50 45 q 10 -10 20 0 M90 40 q 10 -10 20 0 M130 45 q 10 -10 20 0" fill="none" stroke="var(--color-fundo)" strokeWidth={3} opacity={0.6} />
      </svg>
      <Deslizante rotulo="Temperatura da superfície (°C)" valor={t} min={80} max={240} passo={20} aoMudar={setT} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{e.nome}.</strong> {e.texto} Faixas aproximadas.
      </p>
    </div>
  )
}
