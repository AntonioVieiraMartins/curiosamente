import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Os seis biomas brasileiros. Porcentagens do território (IBGE, arredondadas).
const biomas = [
  { nome: 'Amazônia', area: 49, clima: 'quente e muito úmido, chuva o ano todo', veg: 'floresta densa e alta', bichos: 'boto-cor-de-rosa, onça-pintada, ariranha', cor: 'var(--color-verde)' },
  { nome: 'Cerrado', area: 24, clima: 'quente, com chuva no verão e seca no inverno', veg: 'savana: árvores tortas e muito capim, raízes profundas', bichos: 'lobo-guará, tamanduá-bandeira, seriema', cor: 'var(--color-amarelo)' },
  { nome: 'Mata Atlântica', area: 13, clima: 'úmido, do trópico ao subtrópico', veg: 'floresta que vai do litoral às serras, com araucárias no sul', bichos: 'mico-leão-dourado, muriqui, onça-parda', cor: 'var(--color-azul)' },
  { nome: 'Caatinga', area: 10, clima: 'semiárido: pouca chuva e muito sol', veg: 'arbustos e árvores que perdem as folhas na seca; cactos', bichos: 'tatu-bola, ararinha-azul, asa-branca', cor: 'var(--color-coral)' },
  { nome: 'Pampa', area: 2, clima: 'subtropical, com geadas no inverno', veg: 'campos de gramíneas, com poucas árvores', bichos: 'veado-campeiro, tuco-tuco, quero-quero', cor: 'var(--color-suave)' },
  { nome: 'Pantanal', area: 2, clima: 'quente, com cheias e secas bem marcadas', veg: 'mosaico de campos, matas e áreas que alagam', bichos: 'jacaré, tuiuiú, capivara, onça-pintada', cor: 'var(--color-borda)' },
]

export default function MapaDosBiomas() {
  const [i, setI] = useState(0)
  const b = biomas[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Os seis biomas, em fatias do território</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label="Fatias do território por bioma">
        {biomas.map((x, k) => <div key={x.nome} style={{ width: `${x.area}%`, background: x.cor, minWidth: '6px', outline: k === i ? '2px solid var(--color-texto)' : 'none' }} />)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {biomas.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-texto bg-fundo' : 'border-borda bg-superficie'}`}>
            {x.nome} ({x.area}%)
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <p><strong>{b.nome}</strong>: cerca de {b.area}% do território do Brasil.</p>
        <p className="mt-2">Clima: {b.clima}.</p>
        <p className="mt-1">Vegetação: {b.veg}.</p>
        <p className="mt-1">Bichos: {b.bichos}.</p>
      </div>
    </div>
  )
}
