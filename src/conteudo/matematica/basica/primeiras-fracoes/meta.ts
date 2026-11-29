import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'primeiras-fracoes',
  titulo: 'Primeiras frações',
  area: 'matematica',
  trilha: 'basica',
  serie: '3º ao 5º ano',
  resumo: 'Metade, terço e quarto: dividir a pizza em partes iguais.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['divisao', 'multiplicacao'],
  conexoes: ['fracoes', 'numeros-decimais', 'medidas', 'tempo-e-horas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Fraction (história, notação, frações unitárias e equivalentes), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fraction' },
    { titulo: 'Rhind Mathematical Papyrus (o escriba Ahmes e a divisão de pães), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus' },
    { titulo: 'Egyptian fraction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Egyptian_fraction' },
    { titulo: 'Liber Abaci (Fibonacci e a barra da fração na Europa), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Liber_Abaci' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática nos anos iniciais (EF03MA09, EF04MA09, EF05MA03 a EF05MA06)', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
