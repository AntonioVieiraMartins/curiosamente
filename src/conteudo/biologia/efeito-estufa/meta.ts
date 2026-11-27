import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'efeito-estufa',
  titulo: 'Efeito estufa e clima',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Sem efeito estufa a Terra seria um deserto gelado. E com demais?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['ciclos-da-natureza'],
  conexoes: ['impactos-ambientais', 'biomas-do-brasil', 'gases'],
  videoUrl: null,
  fontes: [
    { titulo: 'Greenhouse effect, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Greenhouse_effect' },
    { titulo: 'Global warming, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Global_warming' },
    { titulo: 'Greenhouse gas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Greenhouse_gas' },
    { titulo: 'Global warming potential, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Global_warming_potential' },
    { titulo: 'Svante Arrhenius, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Svante_Arrhenius' },
    { titulo: 'Eunice Newton Foote, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Eunice_Newton_Foote' },
    { titulo: 'John Tyndall, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/John_Tyndall' },
    { titulo: 'Paris Agreement, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Paris_Agreement' },
    { titulo: 'IPCC Sixth Assessment Report, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/IPCC_Sixth_Assessment_Report' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
