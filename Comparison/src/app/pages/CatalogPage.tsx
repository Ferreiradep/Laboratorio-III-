import { Header } from '../components/Header';
import { CatalogProductCard } from '../components/CatalogProductCard';
import { ComparisonBar } from '../components/ComparisonBar';
import { allProducts } from '../data/products';
import { useComparison } from '../context/ComparisonContext';
import { Heart } from 'lucide-react';

export function CatalogPage() {
  const { favorites } = useComparison();
  const favoriteProducts = allProducts.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F3F3F3] pb-24">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-[#131921]">Catálogo de Notebooks</h1>
          <p className="text-[#131921]/70">
            Selecione até 4 produtos para comparar suas características e fazer a melhor escolha
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-6 rounded-lg border-2 border-[#FF9900] bg-[#FF9900]/10 p-4">
          <p className="text-sm text-[#131921]">
            <strong>💡 Dica:</strong> Clique em "Adicionar à Comparação" nos produtos que você deseja comparar. 
            Use o botão de ❤️ para marcar seus produtos favoritos!
          </p>
        </div>

        {/* Favorites Section */}
        {favoriteProducts.length > 0 && (
          <div className="mb-8 rounded-lg bg-white p-6 shadow-md">
            <div className="mb-4 flex items-center gap-2">
              <Heart className="h-6 w-6 fill-red-600 text-red-600" />
              <h2 className="text-2xl font-bold text-[#131921]">
                Meus Favoritos ({favoriteProducts.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-3 rounded-lg border-2 border-red-200 bg-red-50 p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-16 w-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-[#131921]">{product.name}</h4>
                    <p className="text-sm font-bold text-[#131921]">R$ {product.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-[#131921]">Todos os Produtos</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <ComparisonBar />
    </div>
  );
}