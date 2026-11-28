import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'gases',
  titulo: 'Os gases',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que o balão murcha quando esfria?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['estados-da-materia', 'mol'],
  conexoes: ['funcoes', 'respiracao', 'estequiometria'],
  videoUrl: null,
  fontes: [
    { titulo: 'Gas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gas' },
    { titulo: 'Kinetic theory of gases, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kinetic_theory_of_gases' },
    { titulo: 'Boyle\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Boyle%27s_law' },
    { titulo: 'Charles\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Charles%27s_law' },
    { titulo: 'Gay-Lussac\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gay-Lussac%27s_law' },
    { titulo: 'Ideal gas law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ideal_gas_law' },
    { titulo: 'Dalton\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dalton%27s_law' },
    { titulo: 'Graham\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Graham%27s_law' },
    { titulo: 'Jacques Charles, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jacques_Charles' },
    { titulo: 'Atmosphere of Earth, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Atmosphere_of_Earth' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
