import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'reproducao-e-puberdade',
  titulo: 'Reprodução, puberdade e saúde',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'As mudanças do corpo e os cuidados que elas pedem.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['hormonios', 'divisao-celular'],
  conexoes: ['hormonios', 'divisao-celular', 'heredogramas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Puberty, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Puberty' },
    { titulo: 'Menstrual cycle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Menstrual_cycle' },
    { titulo: 'Fertilisation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fertilisation' },
    { titulo: 'Prenatal development, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Prenatal_development' },
    { titulo: 'Twin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Twin' },
    { titulo: 'Oscar Hertwig, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Oscar_Hertwig' },
    { titulo: 'In vitro fertilisation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/In_vitro_fertilisation' },
    { titulo: 'Combined oral contraceptive pill, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Combined_oral_contraceptive_pill' },
    { titulo: 'Sexually transmitted infection, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sexually_transmitted_infection' },
    { titulo: 'HPV vaccine, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/HPV_vaccine' },
    { titulo: 'Infecções Sexualmente Transmissíveis, Ministério da Saúde', url: 'https://www.gov.br/aids/pt-br/assuntos/ist' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
