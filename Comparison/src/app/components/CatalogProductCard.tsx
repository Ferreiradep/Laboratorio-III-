import { Check, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../data/products';
import { useComparison } from '../context/ComparisonContext';

interface CatalogProductCardProps {
  product: Product;
}

export function CatalogProductCard({ product }: CatalogProductCardProps) {
  const { addToComparison, removeFromComparison, isInComparison, toggleFavorite, isFavorite } = useComparison();
  const inComparison = isInComparison(product.id);
  const favorite = isFavorite(product.id);

  const handleToggleComparison = () => {
    if (inComparison) {
      removeFromComparison(product.id);
    } else {
      addToComparison(product);
    }
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg">
      <div className="relative">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover"
        />
        <div className="absolute right-2 top-2 flex gap-2">
          {/* Favorite Button */}
          <button
            onClick={handleToggleFavorite}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
              favorite
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-white/90 hover:bg-white'
            }`}
            title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            <Heart
              className={`h-5 w-5 ${favorite ? 'fill-white text-white' : 'text-[#131921]'}`}
            />
          </button>
          
          {/* Comparison Check */}
          {inComparison && (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#007600]">
              <Check className="h-5 w-5 text-white" />
            </div>
          )}
        </div>
      </div>
      
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 font-bold text-[#131921]">{product.name}</h3>
        
        <div className="mb-2 flex items-center gap-1 text-sm">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? 'text-[#FF9900]' : 'text-gray-300'}>
                ★
              </span>
            ))}
          </div>
          <span className="text-[#007185]">({product.reviews})</span>
        </div>

        <p className="mb-2 text-2xl font-bold text-[#131921]">R$ {product.price.toFixed(2)}</p>
        
        {product.inStock ? (
          <p className="mb-3 text-sm text-[#007600]">Em Estoque</p>
        ) : (
          <p className="mb-3 text-sm text-red-600">Fora de Estoque</p>
        )}

        <div className="mb-4 space-y-1 text-sm text-[#131921]/70">
          <p>• {product.processor}</p>
          <p>• {product.ram} RAM</p>
          <p>• {product.storage}</p>
        </div>

        <div className="mt-auto space-y-2">
          <button
            onClick={handleToggleComparison}
            className={`w-full rounded-md border-2 py-2 font-bold transition-colors ${
              inComparison
                ? 'border-[#007600] bg-[#007600] text-white hover:bg-[#007600]/90'
                : 'border-[#FF9900] bg-white text-[#FF9900] hover:bg-[#FF9900]/10'
            }`}
          >
            {inComparison ? 'Na Comparação' : 'Adicionar à Comparação'}
          </button>
          
          <button className="w-full rounded-full bg-[#FF9900] py-2 font-bold text-white hover:bg-[#FF9900]/90">
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}