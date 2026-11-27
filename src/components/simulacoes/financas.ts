// Contas de dinheiro usadas nas simulações de Matemática financeira e Amortização
export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const pct = (v: number, casas = 1) => `${(v * 100).toLocaleString('pt-BR', { maximumFractionDigits: casas })}%`

// Parcela fixa do sistema Price: P = V · i ÷ (1 − (1 + i)^−n)
export function parcelaPrice(valor: number, i: number, n: number) {
  if (i === 0) return valor / n
  return (valor * i) / (1 - Math.pow(1 + i, -n))
}

export type Linha = { mes: number; parcela: number; juros: number; amort: number; saldo: number }

// Tabela do sistema Price (parcela constante)
export function tabelaPrice(valor: number, i: number, n: number): Linha[] {
  const p = parcelaPrice(valor, i, n)
  let saldo = valor
  const linhas: Linha[] = []
  for (let mes = 1; mes <= n; mes++) {
    const juros = saldo * i
    const amort = p - juros
    saldo -= amort
    linhas.push({ mes, parcela: p, juros, amort, saldo: Math.max(saldo, 0) })
  }
  return linhas
}

// Tabela do sistema SAC (amortização constante)
export function tabelaSac(valor: number, i: number, n: number): Linha[] {
  const amort = valor / n
  let saldo = valor
  const linhas: Linha[] = []
  for (let mes = 1; mes <= n; mes++) {
    const juros = saldo * i
    saldo -= amort
    linhas.push({ mes, parcela: amort + juros, juros, amort, saldo: Math.max(saldo, 0) })
  }
  return linhas
}

// Taxa mensal escondida num parcelamento: acha i tal que parcelaPrice(avista, i, n) = parcela (bisseção)
export function taxaImplicita(avista: number, parcela: number, n: number) {
  if (parcela * n <= avista) return 0
  let lo = 0
  let hi = 1
  for (let k = 0; k < 80; k++) {
    const meio = (lo + hi) / 2
    if (parcelaPrice(avista, meio, n) < parcela) lo = meio
    else hi = meio
  }
  return (lo + hi) / 2
}

// Passo "redondo" (1, 2 ou 5 vezes uma potência de 10) para marcar um eixo que vai até `max`
export function passoBonito(max: number) {
  const bruto = Math.max(max, 1) / 4
  const mag = Math.pow(10, Math.floor(Math.log10(bruto)))
  for (const m of [1, 2, 5, 10]) if (m * mag >= bruto) return m * mag
  return mag * 10
}

// Taxa por período equivalente: (1 + i)^k − 1 (k períodos juntos)
export const acumula = (i: number, k: number) => Math.pow(1 + i, k) - 1
