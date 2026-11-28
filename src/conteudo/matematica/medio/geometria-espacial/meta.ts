import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'geometria-espacial',
  titulo: 'Geometria espacial',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Por que as latas são cilindros?',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['volume', 'areas-e-perimetros', 'circunferencia-e-pi'],
  conexoes: ['volume', 'semelhanca', 'funcao-quadratica'],
  videoUrl: null,
  fontes: [
    { titulo: 'Frustum (tronco de pirâmide e de cone), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Frustum' },
    { titulo: 'Space diagonal (diagonal de um bloco), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Space_diagonal' },
    { titulo: 'Platonic solid, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Platonic_solid' },
    { titulo: 'Euler characteristic, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euler_characteristic' },
    { titulo: 'Polyhedron, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polyhedron' },
    { titulo: 'On the Sphere and Cylinder (Arquimedes), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/On_the_Sphere_and_Cylinder' },
    { titulo: "Cavalieri's principle, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Cavalieri%27s_principle' },
    { titulo: 'Great Pyramid of Giza, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza' },
    { titulo: 'Geometria espacial, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Geometria_espacial' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
