import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'balanceamento',
  titulo: 'Balanceamento de equações',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Átomos não somem: a lição de Lavoisier.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['reacoes-quimicas'],
  conexoes: ['equacoes-1-grau', 'sistemas-de-equacoes', 'estequiometria'],
  videoUrl: null,
  fontes: [
    { titulo: 'Chemical equation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chemical_equation' },
    { titulo: 'Conservation of mass, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Conservation_of_mass' },
    { titulo: 'John Dalton, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/John_Dalton' },
    { titulo: 'Jöns Jacob Berzelius, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/J%C3%B6ns_Jacob_Berzelius' },
    { titulo: 'Jeremias Benjamin Richter, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jeremias_Benjamin_Richter' },
    { titulo: 'Stoichiometry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Stoichiometry' },
    { titulo: 'Haber process, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Haber_process' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
