import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  name: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export function ProductCard({ name, image, price, rating, reviews, inStock }: ProductCardProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg bg-white p-4">
      <ImageWithFallback
        src={image}
        alt={name}
        className="h-48 w-full rounded object-cover"
      />
      <h3 className="text-center font-bold text-[#131921]">{name}</h3>
      <div className="flex items-center gap-1 text-sm">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < Math.floor(rating) ? 'text-[#FF9900]' : 'text-gray-300'}>
              ★
            </span>
          ))}
        </div>
        <span className="text-[#007185]">({reviews})</span>
      </div>
      <p className="text-2xl font-bold text-[#131921]">R$ {price.toFixed(2)}</p>
      {inStock ? (
        <p className="text-sm text-[#007600]">Em Estoque</p>
      ) : (
        <p className="text-sm text-red-600">Fora de Estoque</p>
      )}
      <button className="w-full rounded-full bg-[#FF9900] py-2 font-bold text-white hover:bg-[#FF9900]/90">
        Adicionar ao Carrinho
      </button>
    </div>
  );
}