import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Plantas, flores e sementes
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Quais são os quatro grandes grupos de plantas?', verso: 'Briófitas (sem vasos), pteridófitas (vasos, sem semente), gimnospermas (semente nua) e angiospermas (flor e fruto).' },
  { tipo: 'regra', frente: 'O que fazem raiz, caule e folha?', verso: 'Raiz fixa e absorve água e sais; caule sustenta e transporta; folha faz a fotossíntese.' },
  { tipo: 'definição', frente: 'Xilema x floema?', verso: 'Xilema: seiva bruta (água e sais) da raiz para cima. Floema: seiva elaborada (açúcar) para todo lado.' },
  { tipo: 'regra', frente: 'O que puxa a água para cima na árvore?', verso: 'Principalmente a transpiração pelas folhas, que puxa a coluna de água do xilema.' },
  { tipo: 'regra', frente: 'Raiz pivotante x fasciculada?', verso: 'Pivotante: uma raiz principal (feijão, cenoura). Fasciculada: um tufo de raízes iguais (milho, grama).' },
  { tipo: 'definição', frente: 'Monocotiledônea x dicotiledônea?', verso: 'Mono: 1 cotilédone, nervuras paralelas, raiz fasciculada, flor em múltiplos de 3. Di: 2 cotilédones, nervuras em rede, raiz pivotante, flor em 4 ou 5.' },
  { tipo: 'definição', frente: 'Quais as partes da flor?', verso: 'Sépalas, pétalas, estames (antera com pólen) e pistilo (estigma, estilete e ovário com óvulos).' },
  { tipo: 'definição', frente: 'O que é polinização?', verso: 'O transporte do pólen da antera até o estigma, por animais, vento ou água.' },
  { tipo: 'regra', frente: 'De onde vêm o fruto e a semente?', verso: 'O ovário vira fruto e cada óvulo vira semente.' },
  { tipo: 'pegadinha', frente: 'Tomate é fruto?', verso: 'Sim, para a botânica: vem do ovário e tem sementes. Caju e morango são pseudofrutos.' },
  { tipo: 'regra', frente: 'Do que a semente precisa para germinar?', verso: 'Água, oxigênio e temperatura adequada. A maioria não precisa de luz para germinar.' },
  { tipo: 'definição', frente: 'O que é tropismo?', verso: 'Crescer em resposta a um estímulo: luz (fototropismo), gravidade (gravitropismo), toque (tigmotropismo).' },
  { tipo: 'regra', frente: 'Por que o caule se curva para a luz?', verso: 'A auxina se acumula no lado escuro, que cresce mais e empurra o caule para a luz.' },
  { tipo: 'regra', frente: 'O que faz o etileno?', verso: 'É um gás que faz os frutos amadurecerem.' },
  { tipo: 'história', frente: 'O que Darwin descobriu com tampinhas nos brotos?', verso: 'Em 1880, com o filho Francis, que a ponta do broto percebe a luz: com a ponta coberta, ele não se curva.' },
]

export default cartoes
