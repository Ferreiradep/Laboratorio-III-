import { X, GitCompare } from 'lucide-react';
import { useComparison } from '../context/ComparisonContext';
import { useNavigate } from 'react-router';

export function ComparisonBar() {
  const { comparisonList, removeFromComparison, clearComparison } = useComparison();
  const navigate = useNavigate();

  if (comparisonList.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#131921] shadow-lg">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <GitCompare className="h-6 w-6 text-white" />
            <span className="font-bold text-white">
              {comparisonList.length} produto{comparisonList.length !== 1 ? 's' : ''} na comparação
            </span>
            <button
              onClick={clearComparison}
              className="text-sm text-[#007185] hover:underline"
            >
              Limpar tudo
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Mini product previews */}
            <div className="hidden items-center gap-2 md:flex">
              {comparisonList.map((product) => (
                <div
                  key={product.id}
                  className="relative flex h-12 w-12 items-center justify-center rounded bg-white"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full rounded object-cover"
                  />
                  <button
                    onClick={() => removeFromComparison(product.id)}
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/comparacao')}
              className="rounded-full bg-[#FF9900] px-6 py-2 font-bold text-white hover:bg-[#FF9900]/90"
            >
              Comparar Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
