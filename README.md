# Menu Food

**Descubra os melhores restaurantes perto de você**

Uma plataforma digital que resolve a frustração de encontrar informações completas e centralizadas sobre restaurantes. Desenvolvido como projeto acadêmico da disciplina SI800AB/TT910A – Empreendedorismo e Inovação da UNICAMP.

## 🎯 Sobre o Projeto

O Menu Food nasceu da experiência frustrante de precisar alternar entre múltiplos aplicativos para tomar uma simples decisão sobre onde comer. Nossa pesquisa revelou que:

- **80%** dos usuários já desistiram de ir a um restaurante por falta de informações
- **65%** estão insatisfeitos com as ferramentas atuais
- **Principal dor**: ausência de cardápios com preços transparentes

## ✨ Funcionalidades

- 🔍 **Busca inteligente** com filtros avançados
- 📋 **Cardápios completos** com preços transparentes
- ⭐ **Avaliações reais** de outros usuários
- 📍 **Localização e distância** dos restaurantes
- 🏷️ **Categorias diversas** de culinária
- ❤️ **Sistema de favoritos** para salvar restaurantes

## 🚀 Tecnologias

- **Next.js 15** - Framework React para produção
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Lucide React** - Ícones modernos

## 📦 Instalação e Uso

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

Acesse http://localhost:3000 no seu navegador.

## 📁 Estrutura do Projeto

```
menufood/
├── app/                    # Páginas do Next.js (App Router)
│   ├── busca/             # Página de busca com filtros
│   ├── restaurante/[id]/  # Página individual do restaurante
│   ├── categorias/        # Explorar por categorias
│   ├── sobre/             # Informações do projeto
│   └── favoritos/         # Restaurantes favoritos
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes UI base
│   ├── layout/           # Header, Footer
│   └── home/             # Componentes da home
├── data/                 # Dados mockados
├── hooks/                # React hooks customizados
├── lib/                  # Utilitários e tipos
├── docs/                 # Documentação do projeto
└── public/               # Assets estáticos
```

## 👥 Equipe

- **Celio Benhami Junior** (RA: 246625) - Liderança
- **Yoon Soon Jung** (RA: 213087) - Design
- **Tammy Kojima** (RA: 213792) - Pesquisa
- **Pedro dos Santos Conceição** (RA: 195514) - Estratégia
- **Roberto Kendy Hassobe** (RA: 224141) - Desenvolvimento

## 🎓 Contexto Acadêmico

**Disciplina**: SI800AB/TT910A – Empreendedorismo e Inovação
**Instituição**: UNICAMP - Universidade Estadual de Campinas
**Período**: 2º Semestre de 2024

### Metodologias Aplicadas

- **Lean Canvas** - Modelagem ágil do negócio
- **Customer Development** - Validação com 35 usuários
- **Design Thinking** - Solução centrada no usuário
- **MVP** - Desenvolvimento iterativo

## 🚀 Deploy

O projeto está pronto para deploy na Vercel:

1. Crie uma conta em https://vercel.com
2. Conecte seu repositório GitHub
3. A Vercel detectará automaticamente o Next.js
4. Deploy automático a cada push

Ou via CLI:

```bash
npm i -g vercel
vercel
```

## 📝 Licença

Este é um projeto acadêmico desenvolvido para fins educacionais.

---

**Menu Food** - Transformando a forma como você descobre restaurantes 🍽️
