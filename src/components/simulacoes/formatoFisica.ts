// Número com vírgula, como se escreve no Brasil
export const br = (n: number, casas = 1) => n.toFixed(casas).replace('.', ',')
