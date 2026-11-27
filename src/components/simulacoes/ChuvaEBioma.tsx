import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Regra de bolso (simplificada): chuva e meses secos sugerem o tipo de vegetação.
// Na vida real, temperatura, solo e relevo também pesam.
function sugestao(chuva: number, secos: number) {
  if (chuva < 1000 && secos >= 6) return { nome: 'Caatinga', texto: 'Pouca chuva e uma seca longa: arbustos e cactos, plantas que perdem as folhas para poupar água.' }
  if (chuva >= 2000 && secos <= 3) return { nome: 'Amazônia', texto: 'Chuva farta e quase sem seca: floresta densa e alta, com muitas camadas.' }
  if (chuva >= 1200 && secos >= 4) return { nome: 'Cerrado', texto: 'Chuva boa, mas com uma estação seca marcada: savana, com raízes profundas e plantas que resistem ao fogo.' }
  if (chuva >= 1200 && secos <= 3) return { nome: 'Mata Atlântica ou Pampa', texto: 'Chuva bem distribuída. Com calor e serras úmidas, floresta (Mata Atlântica). No sul, com frio, campos (Pampa).' }
  return { nome: 'Região de transição', texto: 'As condições ficam entre dois biomas. Os biomas se misturam em faixas de transição.' }
}

export default function ChuvaEBioma() {
  const [chuva, setChuva] = useState(1500)
  const [secos, setSecos] = useState(4)
  const s = sugestao(chuva, secos)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Que bioma combina com esse clima? (regra simplificada)</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Chuva por ano (mm)" valor={chuva} min={300} max={3000} passo={100} aoMudar={setChuva} />
        <Deslizante rotulo="Meses secos por ano" valor={secos} min={0} max={9} passo={1} aoMudar={setSecos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {chuva.toLocaleString('pt-BR')} mm por ano e {secos} {secos === 1 ? 'mês seco' : 'meses secos'}: <strong>{s.nome}</strong>. {s.texto}
      </p>
    </div>
  )
}
