# Prompt Completo para Claude Code - Menu Food Next.js

## 📋 Contexto do Projeto

Crie uma aplicação web completa chamada Menu Food usando Next.js 14+ com App Router, TypeScript, e Tailwind CSS. O Menu Food é uma plataforma de descoberta de restaurantes focada em resolver a frustração de usuários que precisam de informações centralizadas sobre cardápios com preços e fotos.

Este é um projeto acadêmico da disciplina SI800AB/TT910A – Empreendedorismo e Inovação da UNICAMP, desenvolvido por 5 alunos. A aplicação deve ser um MVP funcional com foco em cardápios completos, fotos de qualidade e preços transparentes.

---

## 🎨 Design System e Componentes Base

### Paleta de Cores
```typescript
// tailwind.config.ts colors extension
colors: {
  primary: {
    DEFAULT: '#FF6B6B', // Coral/Vermelho para CTAs
    hover: '#FF5252',
    light: '#FFE5E5'
  },
  success: '#4CAF50', // Verde para "Aberto"
  warning: '#FF9800', // Laranja para alertas
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E0E0E0',
    300: '#C0C0C0',
    500: '#9E9E9E',
    700: '#616161',
    900: '#212121'
  }
}
```

### Componentes Reutilizáveis Necessários

```typescript
// components/ui/Badge.tsx
interface BadgeProps {
  variant: 'success' | 'warning' | 'default' | 'error';
  children: React.ReactNode;
}

// components/ui/StarRating.tsx
interface StarRatingProps {
  rating: number;
  total?: number;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

// components/ui/PriceRange.tsx
interface PriceRangeProps {
  level: 1 | 2 | 3 | 4; // $ | $$ | $$$ | $$$$
  color?: string;
}

// components/ui/Card.tsx
interface CardProps {
  hoverable?: boolean;
  className?: string;
  children: React.ReactNode;
}

// components/ui/Pill.tsx
interface PillProps {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}
```

---

## 📁 Estrutura de Pastas do Projeto

```
menu-food/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Home
│   ├── busca/
│   │   └── page.tsx                # Página de busca/lista
│   ├── restaurante/
│   │   └── [id]/
│   │       └── page.tsx            # Página individual
│   ├── categorias/
│   │   └── page.tsx                # Página de categorias
│   ├── sobre/
│   │   └── page.tsx                # Página sobre
│   └── api/
│       ├── restaurantes/
│       └── categorias/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Breadcrumb.tsx
│   ├── ui/                         # Componentes base
│   ├── restaurant/
│   │   ├── RestaurantCard.tsx
│   │   ├── RestaurantFilters.tsx
│   │   ├── MenuItemCard.tsx
│   │   └── ReviewCard.tsx
│   └── home/
│       ├── HeroSection.tsx
│       ├── CategoryGrid.tsx
│       └── PopularRestaurants.tsx
├── lib/
│   ├── types.ts                    # TypeScript interfaces
│   └── utils.ts                    # Funções auxiliares
├── hooks/
│   ├── useRestaurants.ts
│   └── useFilters.ts
└── data/
    └── mock.ts                     # Dados mockados
```

---

## 🏠 Página Home (app/page.tsx)

### Estrutura da Home
```tsx
export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Descubra os melhores restaurantes perto de você
          </h1>
          <p className="text-gray-600 mb-8">
            Encontre cardápios completos com preços transparentes e fotos deliciosas.
            Nunca mais deixe de um restaurante por falta de informações.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="O que você quer comer hoje?"
              className="w-full px-6 py-4 pr-32 rounded-full shadow-lg text-lg"
            />
            <button className="absolute right-2 top-2 bg-primary text-white px-8 py-2 rounded-full hover:bg-primary-hover transition">
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {['Italiana', 'Japonesa', 'Hambúrguer', 'Pizza', 'Brasileira'].map(cat => (
              <CategoryPill key={cat} name={cat} image={`/images/${cat.toLowerCase()}.jpg`} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Populares perto de você</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Restaurant cards */}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <HowItWorks />
      
      {/* CTA Section */}
      <CTASection />
    </>
  );
}
```

---

## 🔍 Página de Busca (app/busca/page.tsx)

### Interface de Dados
```typescript
interface Restaurant {
  id: string;
  name: string;
  category: string;
  priceRange: 1 | 2 | 3 | 4;
  rating: number;
  reviewCount: number;
  distance: number;
  address: string;
  image: string;
  description: string;
  tags: string[];
  isOpen: boolean;
  openTime?: string;
  averagePrice: { min: number; max: number };
}

interface Filters {
  categories: string[];
  priceRange: number[];
  distance: number;
  rating: number;
  features: {
    delivery: boolean;
    reservation: boolean;
    parking: boolean;
    openNow: boolean;
  };
}
```

### Componente de Busca
```tsx
'use client';
import { useState, useEffect } from 'react';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import FilterSidebar from '@/components/restaurant/FilterSidebar';

export default function SearchPage() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'relevance' | 'distance' | 'rating' | 'price'>('relevance');

  // Fetch restaurants based on filters
  useEffect(() => {
    fetchRestaurants(filters, sortBy);
  }, [filters, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm sticky top-16 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <input
                type="text"
                defaultValue={searchQuery}
                className="px-4 py-2 border rounded-lg"
                placeholder="Buscar restaurantes..."
              />
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg">
                <FilterIcon />
                Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
            </div>
            
            {/* Sort Pills */}
            <div className="flex gap-2">
              {['Relevância', 'Distância', 'Avaliação', 'Preço'].map(sort => (
                <button
                  key={sort}
                  onClick={() => setSortBy(sort.toLowerCase())}
                  className={`px-4 py-2 rounded-full ${
                    sortBy === sort.toLowerCase() 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {sort}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80">
            <FilterSidebar filters={filters} onChange={setFilters} />
          </aside>

          {/* Results */}
          <main className="flex-1">
            <p className="text-gray-600 mb-4">
              {restaurants.length} restaurantes encontrados
            </p>
            
            {loading ? (
              <RestaurantSkeleton count={3} />
            ) : (
              <div className="space-y-4">
                {restaurants.map(restaurant => (
                  <RestaurantCard key={restaurant.id} {...restaurant} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
```

### Componente RestaurantCard
```tsx
export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-4">
      <div className="flex gap-4">
        {/* Image */}
        <div className="relative w-32 h-32 flex-shrink-0">
          <Image src={restaurant.image} alt={restaurant.name} fill className="rounded-lg object-cover" />
          <Badge 
            variant={restaurant.isOpen ? 'success' : 'default'}
            className="absolute top-2 left-2"
          >
            {restaurant.isOpen ? 'Aberto agora' : `Abre às ${restaurant.openTime}`}
          </Badge>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">{restaurant.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={restaurant.rating} showCount count={restaurant.reviewCount} />
                <span className="text-gray-500">•</span>
                <span className="text-gray-600">{restaurant.category}</span>
                <span className="text-gray-500">•</span>
                <PriceRange level={restaurant.priceRange} />
              </div>
              <p className="text-gray-600 mt-2 line-clamp-2">{restaurant.description}</p>
              <div className="flex gap-2 mt-3">
                {restaurant.tags.map(tag => (
                  <Pill key={tag} size="sm">{tag}</Pill>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="text-right">
              <p className="text-sm text-gray-500">{restaurant.distance} km</p>
              <p className="text-sm font-medium">R$ {restaurant.averagePrice.min}-{restaurant.averagePrice.max}</p>
              <button className="mt-3 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover">
                Ver Cardápio
              </button>
              <button className="mt-2 p-2">
                <HeartIcon className="w-5 h-5 text-gray-400 hover:text-red-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 🍽️ Página do Restaurante (app/restaurante/[id]/page.tsx)

### Estrutura Principal
```tsx
export default async function RestaurantPage({ params }: { params: { id: string } }) {
  const restaurant = await getRestaurant(params.id);
  
  return (
    <>
      {/* Image Gallery */}
      <ImageGallery images={restaurant.images} />
      
      {/* Restaurant Info */}
      <div className="container mx-auto px-4 py-8">
        {/* Header Info */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">{restaurant.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <Pill>{restaurant.category}</Pill>
                <PriceRange level={restaurant.priceRange} />
                <StarRating rating={restaurant.rating} count={restaurant.reviewCount} size="lg" />
              </div>
              <p className="text-gray-600 mt-3">{restaurant.description}</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <ShareIcon />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <HeartIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <ActionCard icon={<LocationIcon />} title={`${restaurant.distance} km`} subtitle="Ver no mapa" />
          <ActionCard icon={<MoneyIcon />} title={`R$ ${restaurant.averagePrice}`} subtitle="Por pessoa" />
          <ActionCard icon={<PhoneIcon />} title="Fazer reserva" subtitle="ou ligar" primary />
        </div>

        {/* Info Box */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <OpeningHours hours={restaurant.hours} isOpen={restaurant.isOpen} />
            <Features features={restaurant.features} />
          </div>
          <Address address={restaurant.fullAddress} />
        </div>

        {/* Tabs Content */}
        <Tabs defaultValue="menu" className="mt-8">
          <TabsList className="sticky top-32 bg-white z-10">
            <TabsTrigger value="menu">Cardápio</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações ({restaurant.reviewCount})</TabsTrigger>
            <TabsTrigger value="photos">Fotos ({restaurant.photoCount})</TabsTrigger>
            <TabsTrigger value="about">Sobre</TabsTrigger>
          </TabsList>

          <TabsContent value="menu">
            <MenuSection menu={restaurant.menu} />
          </TabsContent>

          <TabsContent value="reviews">
            <ReviewsSection reviews={restaurant.reviews} />
          </TabsContent>

          <TabsContent value="photos">
            <PhotoGallery photos={restaurant.allPhotos} />
          </TabsContent>

          <TabsContent value="about">
            <AboutSection about={restaurant.about} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
```

### Componente de Menu
```tsx
function MenuSection({ menu }: { menu: MenuCategory[] }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        <Pill active={selectedCategory === 'all'} onClick={() => setSelectedCategory('all')}>
          Todos
        </Pill>
        {menu.map(category => (
          <Pill
            key={category.id}
            active={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </Pill>
        ))}
      </div>

      {/* Popular Items Carousel */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Mais Pedidos</h3>
        <div className="flex gap-4 overflow-x-auto">
          {popularItems.map(item => (
            <PopularItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Menu Items */}
      {menu.map(category => (
        <div key={category.id} className="mb-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded"></span>
            {category.name}
            <span className="text-sm text-gray-500 font-normal">({category.items.length} opções)</span>
          </h3>
          
          <div className="space-y-4">
            {category.items.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-white rounded-lg p-4 hover:bg-gray-50 transition cursor-pointer">
      <div className="flex gap-4">
        {item.image && (
          <Image 
            src={item.image} 
            alt={item.name} 
            width={120} 
            height={120} 
            className="rounded-lg object-cover"
          />
        )}
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-lg">{item.name}</h4>
              <p className="text-gray-600 mt-1 line-clamp-2">{item.description}</p>
              <div className="flex gap-3 mt-2">
                {item.tags?.map(tag => (
                  <span key={tag} className="text-sm text-gray-500">
                    {tag === 'spicy' && '🌶️ Picante'}
                    {tag === 'vegetarian' && '🌱 Vegetariano'}
                    {tag === 'serves2' && '🥢 Serve 2'}
                  </span>
                ))}
                {item.rating && (
                  <span className="text-sm">⭐ {item.rating} ({item.reviewCount})</span>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-xl font-bold text-primary">R$ {item.price.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="flex gap-2 mt-3">
            <button className="text-sm text-gray-500 hover:text-gray-700">
              ♡ Favoritar
            </button>
            <button className="text-sm text-primary hover:underline">
              Ver Detalhes →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 📂 Página de Categorias (app/categorias/page.tsx)

```tsx
export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'alphabetical' | 'restaurants'>('popular');
  
  const categories = useMemo(() => {
    return filterAndSortCategories(allCategories, searchTerm, sortBy);
  }, [searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Explore por Tipo de Cozinha</h1>
          <p className="text-gray-600 mb-8">
            Descubra sabores do mundo todo, encontre seu próximo restaurante favorito
          </p>
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Buscar tipo de cozinha..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 rounded-lg shadow"
            />
          </div>
        </div>
      </section>

      {/* Trending Categories */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          🔥 Categorias em Alta
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingCategories.map(cat => (
            <TrendingCategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* All Categories Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Todas as Categorias</h2>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="popular">Mais populares</option>
            <option value="alphabetical">A-Z</option>
            <option value="restaurants">Mais restaurantes</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/busca?category=${category.slug}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition group cursor-pointer">
        <div className="relative h-48">
          <Image 
            src={category.image} 
            alt={category.name} 
            fill 
            className="object-cover group-hover:scale-105 transition"
          />
          {category.isNew && (
            <Badge className="absolute top-2 right-2" variant="success">NEW</Badge>
          )}
          {category.promotion && (
            <div className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded text-sm">
              {category.promotion}
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg">{category.name}</h3>
          <p className="text-gray-500 text-sm">{category.restaurantCount} restaurantes</p>
          <PriceRange level={category.avgPrice} />
          {category.trending && (
            <span className="text-xs text-primary">🔥 Em alta esta semana</span>
          )}
        </div>
      </div>
    </Link>
  );
}
```

---

## 📝 Página Sobre (app/sobre/page.tsx)

```tsx
export default function AboutPage() {
  const team = [
    { name: "Celio Benhami Junior", ra: "246625", role: "Pesquisa" },
    { name: "Yoon Soon Jung", ra: "213087", role: "Design" },
    { name: "Tammy Kojima", ra: "213792", role: "Frontend" },
    { name: "Pedro dos Santos Conceição", ra: "195514", role: "Backend" },
    { name: "Roberto Kendy Hassobe", ra: "224141", role: "Estratégia" }
  ];

  return (
    <div>
      {/* Hero with Overlay */}
      <section className="relative h-96 bg-cover bg-center" style={{ backgroundImage: 'url(/images/about-hero.jpg)' }}>
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="relative z-10 h-full flex items-center justify-center text-white text-center">
          <div>
            <h1 className="text-5xl font-bold mb-4">Nossa História</h1>
            <p className="text-xl">Transformando a forma como você descobre restaurantes</p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Tudo começou com uma viagem...</h2>
            <p className="text-gray-600 mb-4">
              Imagine estar em uma cidade nova, com fome, tentando escolher onde jantar...
            </p>
            {/* Rest of content */}
          </div>
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="font-semibold mb-4">Dados da nossa pesquisa:</h3>
            {/* Statistics cards */}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Conheça Nossa Equipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map(member => (
              <TeamMemberCard key={member.ra} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Academic Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Projeto Acadêmico</h2>
          <p className="text-gray-700 mb-4">
            <strong>Disciplina:</strong> SI800AB/TT910A – Empreendedorismo e Inovação
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Instituição:</strong> UNICAMP - Universidade Estadual de Campinas
          </p>
          {/* Methodology cards */}
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <MissionCard 
            icon="🎯" 
            title="Nossa Missão" 
            text="Democratizar o acesso a informações gastronômicas completas..."
          />
          {/* Vision and Values cards */}
        </div>
      </section>
    </div>
  );
}
```

---

## 🎨 Componentes Globais

### Header (components/layout/Header.tsx)
```tsx
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">MF</span>
            </div>
            <span className="font-semibold text-xl">Menu Food</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/busca">Restaurantes</NavLink>
            <NavLink href="/categorias">Categorias</NavLink>
            <NavLink href="/sobre">Sobre</NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <HeartIcon className="w-5 h-5" />
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover">
              Entrar
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && <MobileMenu />}
    </header>
  );
}
```

### Footer (components/layout/Footer.tsx)
```tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">MF</span>
              </div>
              <span className="font-semibold text-xl">Menu Food</span>
            </div>
            <p className="text-gray-400 text-sm">
              A plataforma que conecta você aos melhores restaurantes com informações completas e confiáveis.
            </p>
          </div>

          {/* Links sections */}
          <div>
            <h4 className="font-semibold mb-4">Para Usuários</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/como-funciona">Como funciona</Link></li>
              <li><Link href="/busca">Buscar restaurantes</Link></li>
              <li><Link href="/categorias">Explorar categorias</Link></li>
            </ul>
          </div>

          {/* More sections... */}
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 Menu Food. Todos os direitos reservados.</p>
          <p className="mt-2">
            Projeto acadêmico - SI800AB/TT910A – Empreendedorismo e Inovação - UNICAMP
          </p>
        </div>
      </div>
    </footer>
  );
}
```

---

## 📦 Dados Mockados (data/mock.ts)

```typescript
export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Sakura Sushi',
    category: 'Japonesa',
    priceRange: 3,
    rating: 4.5,
    reviewCount: 234,
    distance: 1.2,
    address: 'Rua das Flores, 123 - Centro',
    image: '/images/restaurants/sakura.jpg',
    description: 'Autêntico sushi japonês com peixes frescos diariamente importados.',
    tags: ['Delivery', 'Aceita reserva', 'Estacionamento'],
    isOpen: true,
    averagePrice: { min: 80, max: 120 },
    hours: {
      monday: '11:30-15:00, 18:00-23:00',
      // ... other days
    },
    features: {
      delivery: true,
      reservation: true,
      parking: true,
      wifi: true,
      airConditioning: true,
      kidsArea: false,
      petFriendly: false
    },
    menu: [
      {
        id: 'cat1',
        name: 'Entradas',
        items: [
          {
            id: 'item1',
            name: 'Sunomono',
            description: 'Salada de pepino japonês com molho agridoce',
            price: 18.00,
            image: '/images/dishes/sunomono.jpg',
            tags: ['vegetarian'],
            rating: 4.7,
            reviewCount: 23
          },
          // ... more items
        ]
      },
      // ... more categories
    ],
    reviews: [
      {
        id: 'rev1',
        userName: 'João Silva',
        userAvatar: '/avatars/joao.jpg',
        rating: 5,
        date: '2024-11-28',
        title: 'Experiência incrível!',
        text: 'O salmão estava extremamente fresco e o atendimento foi impecável.',
        photos: ['/reviews/photo1.jpg'],
        helpful: 12,
        restaurantReply: 'Obrigado pela avaliação, João! Ficamos felizes...'
      }
    ]
  },
  // ... more restaurants
];

export const categories = [
  {
    id: '1',
    name: 'Italiana',
    slug: 'italiana',
    image: '/images/categories/italiana.jpg',
    restaurantCount: 32,
    avgPrice: 3,
    trending: true,
    isNew: false,
    promotion: null
  },
  // ... more categories
];
```

---

## 🔧 Configurações Importantes

### next.config.js
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  }
}

module.exports = nextConfig
```

### tailwind.config.ts
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B6B',
          hover: '#FF5252',
          light: '#FFE5E5'
        },
        success: '#4CAF50',
        warning: '#FF9800',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      }
    },
  },
  plugins: [],
}
export default config
```

---

## 🚀 Comandos para Iniciar

```bash
# Criar o projeto
npx create-next-app@latest menu-food --typescript --tailwind --app

# Instalar dependências adicionais
npm install clsx lucide-react @radix-ui/react-tabs @radix-ui/react-dialog framer-motion

# Estrutura inicial
mkdir -p components/{ui,layout,restaurant,home} lib hooks data app/{busca,restaurante,categorias,sobre,api}

# Rodar o projeto
npm run dev
```

---

## 📱 Responsividade

Certifique-se de que todos os componentes sejam responsivos:
- Mobile: 320px - 768px (grid 1-2 colunas, menu hamburguer)
- Tablet: 768px - 1024px (grid 2-3 colunas)
- Desktop: 1024px+ (grid 3-4 colunas, sidebar visível)

Use classes Tailwind responsivas:
- `sm:`, `md:`, `lg:`, `xl:` para breakpoints
- `container mx-auto px-4` para conteúdo centralizado
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` para grids adaptativas

---

## ⚡ Performance

1. Use `next/image` para todas as imagens com lazy loading
2. Implemente `loading.tsx` para cada rota
3. Use `Suspense` para componentes assíncronos
4. Adicione skeleton loaders durante carregamento
5. Minimize re-renders com `useMemo` e `useCallback`
6. Use Static Site Generation (SSG) onde possível

---

## 🎯 Checklist Final

- [ ] Home com hero, busca e restaurantes populares
- [ ] Página de busca com filtros funcionais
- [ ] Cards de restaurante com todas as informações
- [ ] Página individual do restaurante com tabs
- [ ] Menu completo com preços e fotos
- [ ] Sistema de avaliações
- [ ] Página de categorias visual
- [ ] Página sobre com informações da equipe
- [ ] Header/Footer consistentes
- [ ] Responsividade total
- [ ] Loading states e skeletons
- [ ] Favoritos (localStorage)
- [ ] Animações suaves com Framer Motion

---

*Este é um MVP focado em entregar valor com cardápios completos, fotos e preços transparentes. Mantenha o design clean, use o coral #FF6B6B como cor primária, e garanta que a experiência seja fluida em todos os dispositivos.*