import { Users, Target, Eye, Award } from 'lucide-react';

export default function AboutPage() {
  const team = [
    { name: "Celio Benhami Junior", ra: "246625", role: "Liderança" },
    { name: "Pedro dos Santos Conceição", ra: "195514", role: "Estratégia" },
    { name: "Roberto Kendy Hassobe", ra: "224141", role: "Desenvolvimento" },
    { name: "Tammy Kojima", ra: "213792", role: "Design" },
    { name: "Yoon Soon Jung", ra: "213087", role: "Pesquisa" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative h-96 bg-gradient-to-r from-primary to-orange-500">
        <div className="absolute inset-0 flex items-center justify-center text-white text-center">
          <div>
            <h1 className="text-5xl font-bold mb-4">Nossa História</h1>
            <p className="text-xl opacity-90">Transformando a forma como você descobre restaurantes</p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Tudo começou com uma frustração...</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Imagine estar em uma cidade nova, com fome, tentando escolher onde jantar. Você abre o Google Maps,
              depois o Instagram, depois o site do restaurante... e ainda assim não tem certeza se vale a pena.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Foi exatamente essa experiência frustrante que nos motivou a criar o Menu Food. Queríamos uma
              solução simples: um único lugar com <strong>cardápios completos, preços transparentes e fotos reais</strong>.
            </p>
          </div>
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="font-semibold text-xl mb-6 text-center">Dados da Nossa Pesquisa</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">80%</div>
                <p className="text-gray-600">dos usuários já desistiram de ir a um restaurante por falta de informações</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">65%</div>
                <p className="text-gray-600">estão insatisfeitos com as ferramentas atuais de busca</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">35</div>
                <p className="text-gray-600">pessoas validaram nossa solução</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Nossa Jornada</h2>
        <p className="text-gray-600 text-center mb-16">
          Do problema à solução: a evolução do Menu Food
        </p>
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {/* Item 1 */}
              <div className="relative flex items-center md:justify-start">
                <div className="flex items-start gap-6 md:gap-8 md:w-1/2">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 shadow-lg">
                    01
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md flex-1 md:mr-12">
                    <h3 className="font-semibold text-lg mb-2">Identificação do Problema</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Pesquisa revelou que 80% dos usuários já desistiram de ir a um restaurante por falta de informações
                    </p>
                    <span className="text-xs text-primary font-medium">Agosto 2024</span>
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative flex items-center md:justify-end">
                <div className="flex items-start gap-6 md:gap-8 md:w-1/2 md:flex-row-reverse md:text-right">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 shadow-lg">
                    02
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md flex-1 md:ml-12">
                    <h3 className="font-semibold text-lg mb-2">Lean Canvas & Validação</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Modelagem do negócio e validação com 35 respostas e 3 entrevistas em profundidade
                    </p>
                    <span className="text-xs text-primary font-medium">Setembro 2024</span>
                  </div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative flex items-center md:justify-start">
                <div className="flex items-start gap-6 md:gap-8 md:w-1/2">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 shadow-lg">
                    03
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md flex-1 md:mr-12">
                    <h3 className="font-semibold text-lg mb-2">Design & Prototipação</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Criação da identidade visual e protótipos de alta fidelidade focados em UX
                    </p>
                    <span className="text-xs text-primary font-medium">Outubro 2024</span>
                  </div>
                </div>
              </div>

              {/* Item 4 */}
              <div className="relative flex items-center md:justify-end">
                <div className="flex items-start gap-6 md:gap-8 md:w-1/2 md:flex-row-reverse md:text-right">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 shadow-lg">
                    04
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md flex-1 md:ml-12">
                    <h3 className="font-semibold text-lg mb-2">Desenvolvimento do MVP</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Construção da plataforma com Next.js focando em cardápios e preços transparentes
                    </p>
                    <span className="text-xs text-primary font-medium">Novembro 2024</span>
                  </div>
                </div>
              </div>

              {/* Item 5 */}
              <div className="relative flex items-center md:justify-start">
                <div className="flex items-start gap-6 md:gap-8 md:w-1/2">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-primary to-orange-500 rounded-full flex items-center justify-center text-white font-bold z-10 shadow-lg">
                    ✓
                  </div>
                  <div className="bg-gradient-to-r from-primary/5 to-orange-500/5 p-6 rounded-lg border-2 border-primary/20 flex-1 md:mr-12">
                    <h3 className="font-semibold text-lg mb-2">Lançamento & Futuro</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Apresentação do projeto e coleta de feedback para próximas iterações
                    </p>
                    <span className="text-xs text-primary font-medium">Dezembro 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Conheça Nossa Equipe</h2>
          <p className="text-gray-600 text-center mb-12">
            Cinco mentes inovadoras unidas por um propósito
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {team.map((member) => (
              <div key={member.ra} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{member.name.split(' ')[0][0]}</span>
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600 mb-1">RA: {member.ra}</p>
                <p className="text-sm text-primary font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Project */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary/5 to-orange-500/5 rounded-lg p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <h2 className="text-3xl font-bold">Projeto Acadêmico</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="font-semibold text-gray-800 mb-2">Disciplina:</p>
              <p className="text-gray-700">SI800AB/TT910A – Empreendedorismo e Inovação</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-2">Instituição:</p>
              <p className="text-gray-700">UNICAMP - Universidade Estadual de Campinas</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-2">Período:</p>
              <p className="text-gray-700">2º Semestre de 2024</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-semibold mb-2">Lean Canvas</h3>
              <p className="text-sm text-gray-600">Modelagem ágil de negócio e validação de hipóteses</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-semibold mb-2">Pesquisa de Usuário</h3>
              <p className="text-sm text-gray-600">35 respostas + 3 entrevistas em profundidade</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold mb-2">MVP Focado</h3>
              <p className="text-sm text-gray-600">Desenvolvimento iterativo baseado em feedback real</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Nossa Missão</h3>
              <p className="text-gray-600">
                Democratizar o acesso a informações gastronômicas completas, tornando a descoberta de
                restaurantes uma experiência prazerosa e confiável.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Nossa Visão</h3>
              <p className="text-gray-600">
                Ser a plataforma definitiva de descoberta gastronômica no Brasil, onde cada refeição
                começa com uma escolha informada.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Nossos Valores</h3>
              <p className="text-gray-600">
                Transparência total nas informações, experiência do usuário em primeiro lugar,
                inovação constante e confiabilidade dos dados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary to-orange-500 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Quer Saber Mais?</h2>
          <p className="text-xl mb-8 opacity-90">
            Adoraríamos ouvir sua opinião sobre o Menu Food
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Enviar Feedback
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
              Testar o App
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
