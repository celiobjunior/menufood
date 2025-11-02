import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">MF</span>
              </div>
              <span className="font-semibold text-xl">Menu Food</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              A plataforma que conecta você aos melhores restaurantes com cardápios completos e preços transparentes.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Para Usuários */}
          <div>
            <h4 className="font-semibold mb-4">Para Usuários</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Como funciona</Link></li>
              <li><Link href="/busca" className="hover:text-white transition">Buscar restaurantes</Link></li>
              <li><Link href="/categorias" className="hover:text-white transition">Explorar categorias</Link></li>
              <li><Link href="/favoritos" className="hover:text-white transition">Meus favoritos</Link></li>
            </ul>
          </div>

          {/* Para Restaurantes */}
          <div>
            <h4 className="font-semibold mb-4">Para Restaurantes</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Cadastre seu restaurante</Link></li>
              <li><Link href="#" className="hover:text-white transition">Planos e preços</Link></li>
              <li><Link href="#" className="hover:text-white transition">Central do parceiro</Link></li>
              <li><Link href="#" className="hover:text-white transition">Recursos</Link></li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/sobre" className="hover:text-white transition">Sobre nós</Link></li>
              <li><Link href="#" className="hover:text-white transition">Carreiras</Link></li>
              <li><Link href="#" className="hover:text-white transition">Imprensa</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contato</Link></li>
            </ul>
          </div>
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
