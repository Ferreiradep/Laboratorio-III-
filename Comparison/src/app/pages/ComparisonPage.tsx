import { useNavigate } from 'react-router';
import { ArrowLeft, Trash2, Share2 } from 'lucide-react';
import { Header } from '../components/Header';
import { ComparisonTable } from '../components/ComparisonTable';
import { useComparison } from '../context/ComparisonContext';
import { useState } from 'react';
import { ShareModal } from '../components/ShareModal';

export function ComparisonPage() {
  const { comparisonList, clearComparison } = useComparison();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);

  // Preparar features para a tabela
  const features = comparisonList.length > 0 ? [
    {
      name: 'Processador',
      values: comparisonList.map((p) => p.processor),
    },
    {
      name: 'Memória RAM',
      values: comparisonList.map((p) => p.ram),
    },
    {
      name: 'Armazenamento',
      values: comparisonList.map((p) => p.storage),
    },
    {
      name: 'Tamanho da Tela',
      values: comparisonList.map((p) => p.screenSize),
    },
    {
      name: 'Placa de Vídeo',
      values: comparisonList.map((p) => p.graphics),
    },
    {
      name: 'Autonomia da Bateria',
      values: comparisonList.map((p) => p.battery),
    },
    {
      name: 'Peso',
      values: comparisonList.map((p) => p.weight),
    },
    {
      name: 'Tela Sensível ao Toque',
      values: comparisonList.map((p) => p.touchscreen),
    },
    {
      name: 'Teclado Retroiluminado',
      values: comparisonList.map((p) => p.backlit),
    },
    {
      name: 'Garantia',
      values: comparisonList.map((p) => p.warranty),
    },
  ] : [];

  const handleShare = () => {
    setShowShareModal(true);
  };

  const productIds = comparisonList.map((p) => p.id).join(',');
  const productNames = comparisonList.map((p) => p.name).join(', ');
  const shareUrl = `${window.location.origin}/comparacao?produtos=${productIds}`;

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-[#007185] hover:underline"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar ao Catálogo
        </button>

        {/* Page Title */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-[#131921]">Comparação de Produtos</h1>
            <p className="text-[#131921]/70">
              {comparisonList.length === 0
                ? 'Nenhum produto selecionado para comparação'
                : `Comparando ${comparisonList.length} produto${comparisonList.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          {comparisonList.length > 0 && (
            <div className="flex gap-3">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 rounded-md border-2 border-[#007185] bg-white px-4 py-2 font-bold text-[#007185] hover:bg-[#007185]/10"
              >
                <Share2 className="h-5 w-5" />
                Compartilhar
              </button>
              <button
                onClick={clearComparison}
                className="flex items-center gap-2 rounded-md border-2 border-red-600 bg-white px-4 py-2 font-bold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-5 w-5" />
                Limpar
              </button>
            </div>
          )}
        </div>

        {comparisonList.length === 0 ? (
          /* Empty State */
          <div className="rounded-lg bg-white p-12 text-center shadow-md">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#F3F3F3]">
              <svg
                className="h-12 w-12 text-[#131921]/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h2 className="mb-2 text-xl font-bold text-[#131921]">
              Sua lista de comparação está vazia
            </h2>
            <p className="mb-6 text-[#131921]/70">
              Adicione produtos do catálogo para começar a comparar
            </p>
            <button
              onClick={() => navigate('/')}
              className="rounded-full bg-[#FF9900] px-6 py-3 font-bold text-white hover:bg-[#FF9900]/90"
            >
              Ir para o Catálogo
            </button>
          </div>
        ) : (
          <>
            {/* Share Info Banner */}
            <div className="mb-6 rounded-lg border-2 border-[#007185] bg-[#007185]/10 p-4">
              <div className="flex items-start gap-3">
                <Share2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#007185]" />
                <div>
                  <p className="font-bold text-[#131921]">
                    Compartilhe sua comparação
                  </p>
                  <p className="text-sm text-[#131921]/70">
                    Clique no botão "Compartilhar" para enviar esta comparação para amigos ou salvar para depois
                  </p>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="rounded-lg bg-white p-6 shadow-md">
              <h2 className="mb-6 text-2xl font-bold text-[#131921]">Comparação Detalhada</h2>
              <ComparisonTable products={comparisonList} features={features} />
            </div>

            {/* Additional Info */}
            <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
              <h3 className="mb-4 text-xl font-bold text-[#131921]">Por Que Comparar?</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="mb-2 font-bold text-[#131921]">Economize Tempo</h4>
                  <p className="text-sm text-[#131921]/70">
                    Visualize todas as especificações dos produtos em um só lugar sem alternar entre páginas
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-bold text-[#131921]">Tome Melhores Decisões</h4>
                  <p className="text-sm text-[#131921]/70">
                    Identifique facilmente quais recursos são mais importantes para você e encontre o melhor valor
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-bold text-[#131921]">Visão Geral Clara</h4>
                  <p className="text-sm text-[#131921]/70">
                    Indicadores com códigos de cores e layout organizado ajudam você a identificar diferenças rapidamente
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        shareUrl={shareUrl}
        productNames={productNames}
      />

      {/* Footer */}
      <footer className="mt-12 bg-[#131921] py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm">
            © 2026 CompraFácil. Todos os direitos reservados. |{' '}
            <a href="#" className="text-[#007185] hover:underline">
              Política de Privacidade
            </a>{' '}
            |{' '}
            <a href="#" className="text-[#007185] hover:underline">
              Termos de Serviço
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}