import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'volume',
  titulo: 'Volume',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Quantos litros cabem nessa caixa d’água?',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['areas-e-perimetros'],
  conexoes: ['geometria-espacial', 'areas-e-perimetros', 'circunferencia-e-pi'],
  videoUrl: null,
  fontes: [
    { titulo: 'Volume, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Volume' },
    { titulo: 'Cavalieri\'s principle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cavalieri%27s_principle' },
    { titulo: 'On the Sphere and Cylinder, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/On_the_Sphere_and_Cylinder' },
    { titulo: 'Moscow Mathematical Papyrus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Moscow_Mathematical_Papyrus' },
    { titulo: 'Litre, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Litre' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
