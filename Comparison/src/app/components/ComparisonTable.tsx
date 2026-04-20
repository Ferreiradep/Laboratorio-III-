import { Check, X, Heart } from 'lucide-react';
import { useComparison } from '../context/ComparisonContext';

interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

interface Feature {
  name: string;
  values: (boolean | string)[];
}

interface ComparisonTableProps {
  products: Product[];
  features: Feature[];
}

export function ComparisonTable({ products, features }: ComparisonTableProps) {
  const { isFavorite, toggleFavorite } = useComparison();

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#F3F3F3]">
            <th className="border border-gray-300 p-4 text-left font-bold">Características</th>
            {products.map((product) => (
              <th key={product.id} className="border border-gray-300 p-4 text-center font-bold">
                <div className="flex flex-col items-center gap-2">
                  <span>{product.name}</span>
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                      isFavorite(product.id)
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                    title={isFavorite(product.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isFavorite(product.id) ? 'fill-white text-white' : 'text-gray-600'
                      }`}
                    />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <tr
              key={feature.name}
              className={index % 2 === 0 ? 'bg-white' : 'bg-[#EAEDED]'}
            >
              <td className="border border-gray-300 p-4 font-bold">{feature.name}</td>
              {feature.values.map((value, i) => (
                <td key={i} className="border border-gray-300 p-4 text-center">
                  {typeof value === 'boolean' ? (
                    value ? (
                      <Check className="mx-auto h-6 w-6 text-[#007600]" />
                    ) : (
                      <X className="mx-auto h-6 w-6 text-gray-400" />
                    )
                  ) : (
                    <span>{value}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
          
          {/* Price Row */}
          <tr className={features.length % 2 === 0 ? 'bg-white' : 'bg-[#EAEDED]'}>
            <td className="border border-gray-300 p-4 font-bold">Preço</td>
            {products.map((product) => (
              <td key={product.id} className="border border-gray-300 p-4 text-center">
                <p className="text-2xl font-bold text-[#131921]">R$ {product.price.toFixed(2)}</p>
              </td>
            ))}
          </tr>
          
          {/* Stock Status Row */}
          <tr className={(features.length + 1) % 2 === 0 ? 'bg-white' : 'bg-[#EAEDED]'}>
            <td className="border border-gray-300 p-4 font-bold">Disponibilidade</td>
            {products.map((product) => (
              <td key={product.id} className="border border-gray-300 p-4 text-center">
                {product.inStock ? (
                  <span className="font-bold text-[#007600]">Em Estoque</span>
                ) : (
                  <span className="font-bold text-red-600">Fora de Estoque</span>
                )}
              </td>
            ))}
          </tr>
          
          {/* Add to Cart Row */}
          <tr className={(features.length + 2) % 2 === 0 ? 'bg-white' : 'bg-[#EAEDED]'}>
            <td className="border border-gray-300 p-4"></td>
            {products.map((product) => (
              <td key={product.id} className="border border-gray-300 p-4">
                <button className="w-full rounded-full bg-[#FF9900] py-3 font-bold text-white hover:bg-[#FF9900]/90">
                  Adicionar ao Carrinho
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
