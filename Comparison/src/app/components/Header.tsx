import { Search, ShoppingCart } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#131921] text-white shadow-md">
      <div className="mx-auto flex items-center gap-6 px-4 py-3">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-white">CompraFácil</h1>
        </div>

        {/* Search Bar */}
        <div className="flex flex-1 items-center">
          <div className="relative w-full max-w-3xl">
            <input
              type="text"
              placeholder="Buscar produtos..."
              className="w-full rounded-md bg-white py-2 pl-4 pr-12 text-[#131921] outline-none"
            />
            <button className="absolute right-0 top-0 h-full rounded-r-md bg-[#FF9900] px-4 hover:bg-[#FF9900]/90">
              <Search className="h-5 w-5 text-[#131921]" />
            </button>
          </div>
        </div>

        {/* Cart */}
        <button className="flex items-center gap-2 rounded px-3 py-2 hover:bg-white/10">
          <ShoppingCart className="h-6 w-6" />
          <div className="flex flex-col items-start">
            <span className="text-xs">Carrinho</span>
            <span className="font-bold">0</span>
          </div>
        </button>
      </div>
    </header>
  );
}