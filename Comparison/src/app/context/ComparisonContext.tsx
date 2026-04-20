import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product } from '../data/products';

interface ComparisonContextType {
  comparisonList: Product[];
  addToComparison: (product: Product) => void;
  removeFromComparison: (productId: string) => void;
  isInComparison: (productId: string) => boolean;
  clearComparison: () => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  loadComparisonFromIds: (ids: string[]) => void;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [comparisonList, setComparisonList] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Carregar produtos da URL ao montar o componente
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idsParam = urlParams.get('produtos');
    
    if (idsParam) {
      const ids = idsParam.split(',');
      loadComparisonFromIds(ids);
    }
  }, []);

  const loadComparisonFromIds = (ids: string[]) => {
    // Importar produtos dinamicamente
    import('../data/products').then((module) => {
      const products = module.allProducts.filter((p) => ids.includes(p.id));
      setComparisonList(products);
    });
  };

  const addToComparison = (product: Product) => {
    setComparisonList((prev) => {
      // Verificar se o produto já está na lista
      if (prev.find((p) => p.id === product.id)) {
        return prev;
      }
      // Limitar a 4 produtos
      if (prev.length >= 4) {
        alert('Você pode comparar no máximo 4 produtos por vez.');
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromComparison = (productId: string) => {
    setComparisonList((prev) => prev.filter((p) => p.id !== productId));
  };

  const isInComparison = (productId: string) => {
    return comparisonList.some((p) => p.id === productId);
  };

  const clearComparison = () => {
    setComparisonList([]);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const isFavorite = (productId: string) => {
    return favorites.includes(productId);
  };

  return (
    <ComparisonContext.Provider
      value={{
        comparisonList,
        addToComparison,
        removeFromComparison,
        isInComparison,
        clearComparison,
        favorites,
        toggleFavorite,
        isFavorite,
        loadComparisonFromIds,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}