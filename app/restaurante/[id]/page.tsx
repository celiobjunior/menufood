import { notFound } from 'next/navigation';
import Image from 'next/image';
import { MapPin, Clock, Phone, Share2, Heart } from 'lucide-react';
import { mockRestaurants } from '@/data/mock';
import StarRating from '@/components/ui/StarRating';
import PriceRange from '@/components/ui/PriceRange';
import Badge from '@/components/ui/Badge';
import { formatPrice, formatDistance } from '@/lib/utils';

export default async function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const restaurant = mockRestaurants.find((r) => r.id === id);

  if (!restaurant) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Gallery */}
      <div className="relative h-96 bg-gray-900">
        <Image
          src={restaurant.images?.[0] || restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover opacity-90"
        />
        <Badge
          variant={restaurant.isOpen ? 'success' : 'default'}
          className="absolute top-6 left-6"
        >
          {restaurant.isOpen ? 'Aberto agora' : `Abre às ${restaurant.openTime}`}
        </Badge>
      </div>

      {/* Restaurant Info */}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6 -mt-20 relative z-10">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-3">{restaurant.name}</h1>
              <div className="flex items-center gap-4 mb-3">
                <StarRating rating={restaurant.rating} count={restaurant.reviewCount} showCount size="lg" />
                <span className="text-gray-500">•</span>
                <span className="text-gray-700">{restaurant.category}</span>
                <span className="text-gray-500">•</span>
                <PriceRange level={restaurant.priceRange} />
              </div>
              <p className="text-gray-600 mb-4">{restaurant.description}</p>
              <div className="flex gap-2 flex-wrap">
                {restaurant.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-3 rounded-full hover:bg-gray-100 transition">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-3 rounded-full hover:bg-gray-100 transition">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Menu */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-bold mb-6">Cardápio</h2>

              {restaurant.menu && restaurant.menu.length > 0 ? (
                restaurant.menu.map((category) => (
                  <div key={category.id} className="mb-8 last:mb-0">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded"></span>
                      {category.name}
                      <span className="text-sm text-gray-500 font-normal">({category.items.length} opções)</span>
                    </h3>
                    <div className="space-y-4">
                      {category.items.map((item) => (
                        <div key={item.id} className="flex justify-between items-start gap-4 pb-4 border-b last:border-0">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{item.name}</h4>
                              {item.popular && (
                                <Badge variant="warning" className="text-xs">Popular</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                            {item.rating && (
                              <div className="mt-2">
                                <StarRating rating={item.rating} count={item.reviewCount} size="sm" showCount />
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary text-lg">{formatPrice(item.price)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">Cardápio não disponível</p>
              )}
            </div>

            {/* Reviews */}
            {restaurant.reviews && restaurant.reviews.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-6">Avaliações</h2>
                <div className="space-y-6">
                  {restaurant.reviews.map((review) => (
                    <div key={review.id} className="pb-6 border-b last:border-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-gray-600">{review.userName[0]}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold">{review.userName}</p>
                              <p className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
                            </div>
                            <StarRating rating={review.rating} size="sm" />
                          </div>
                          {review.title && <p className="font-medium mb-1">{review.title}</p>}
                          <p className="text-gray-700">{review.text}</p>
                          {review.helpful && (
                            <p className="text-sm text-gray-500 mt-2">{review.helpful} pessoas acharam útil</p>
                          )}
                          {review.restaurantReply && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                              <p className="text-sm font-medium mb-1">Resposta do restaurante:</p>
                              <p className="text-sm text-gray-700">{review.restaurantReply}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Info Box */}
            <div className="bg-white rounded-lg shadow p-6 sticky top-24 space-y-6">
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Localização
                </h3>
                <p className="text-gray-700">{restaurant.fullAddress || restaurant.address}</p>
                <p className="text-sm text-gray-500 mt-1">{formatDistance(restaurant.distance)} de você</p>
              </div>

              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Horário
                </h3>
                {restaurant.hours ? (
                  <div className="text-sm text-gray-700 space-y-1">
                    <div className="flex justify-between">
                      <span>Segunda a Sexta:</span>
                      <span>{restaurant.hours.monday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado:</span>
                      <span>{restaurant.hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Domingo:</span>
                      <span>{restaurant.hours.sunday}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600">Consulte o restaurante</p>
                )}
              </div>

              <div>
                <h3 className="font-semibold mb-3">Faixa de preço</h3>
                <p className="text-gray-700">
                  {formatPrice(restaurant.averagePrice.min)} - {formatPrice(restaurant.averagePrice.max)} por pessoa
                </p>
              </div>

              {restaurant.features && (
                <div>
                  <h3 className="font-semibold mb-3">Facilidades</h3>
                  <div className="space-y-2 text-sm">
                    {restaurant.features.delivery && <p className="text-gray-700">✓ Delivery</p>}
                    {restaurant.features.reservation && <p className="text-gray-700">✓ Aceita reserva</p>}
                    {restaurant.features.parking && <p className="text-gray-700">✓ Estacionamento</p>}
                    {restaurant.features.wifi && <p className="text-gray-700">✓ WiFi gratuito</p>}
                    {restaurant.features.airConditioning && <p className="text-gray-700">✓ Ar condicionado</p>}
                  </div>
                </div>
              )}

              <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-hover transition font-semibold">
                Fazer Reserva
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
