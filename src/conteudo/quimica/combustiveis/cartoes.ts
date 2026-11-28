import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Combustíveis e energia
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um combustível?', verso: 'Uma substância que libera muita energia ao reagir com o oxigênio. A queima completa forma CO₂ e água.' },
  { tipo: 'regra', frente: 'De onde vem a energia dos combustíveis?', verso: 'Da luz do Sol guardada por fotossíntese: recente (etanol, lenha) ou de milhões de anos (fósseis).' },
  { tipo: 'definição', frente: 'Fósseis x renováveis?', verso: 'Fósseis: petróleo, gás natural, carvão. Renováveis: etanol, biodiesel, biogás, lenha reflorestada, hidrogênio verde.' },
  { tipo: 'regra', frente: 'Como se formou o petróleo?', verso: 'De plânctons e algas soterrados, transformados por calor e pressão em milhões de anos.' },
  { tipo: 'regra', frente: 'Como a refinaria separa o petróleo?', verso: 'Destilação fracionada: no topo, gases (GLP); depois gasolina, querosene, diesel, óleos; embaixo, asfalto.' },
  { tipo: 'conta', frente: 'Poder calorífico aproximado?', verso: 'Hidrogênio 120; gás natural 50; gasolina 44; diesel 43; etanol 27; lenha 15 MJ/kg.' },
  { tipo: 'regra', frente: 'Quando o etanol compensa?', verso: 'Quando custa menos de 70% do preço da gasolina.' },
  { tipo: 'regra', frente: 'Por que o etanol rende menos?', verso: 'A molécula já tem oxigênio ("meio queimada"); libera menos energia por litro.' },
  { tipo: 'definição', frente: 'O que é biodiesel?', verso: 'Combustível feito de óleos vegetais ou gordura animal por transesterificação; sobra glicerina.' },
  { tipo: 'definição', frente: 'O que é biogás?', verso: 'Mistura rica em metano, produzida por bactérias a partir de restos orgânicos sem oxigênio.' },
  { tipo: 'definição', frente: 'O que é hidrogênio verde?', verso: 'Hidrogênio feito pela eletrólise da água com energia renovável. Na queima, forma só água.' },
  { tipo: 'regra', frente: 'Quais poluentes saem da queima?', verso: 'CO e fuligem (incompleta), NOx, SO₂ (do enxofre) e material particulado.' },
  { tipo: 'definição', frente: 'O que é octanagem?', verso: 'A resistência da gasolina a pegar fogo antes da hora no motor (detonação).' },
  { tipo: 'história', frente: 'Quando surgiram o Proálcool e o carro flex?', verso: 'Proálcool em 1975, depois da crise do petróleo; carro flex em 2003.' },
]

export default cartoes
