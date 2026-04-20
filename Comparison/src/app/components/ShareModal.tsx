import { X, Check, Copy, Share2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl: string;
  productNames: string;
}

export function ShareModal({ isOpen, onClose, shareUrl, productNames }: ShareModalProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Selecionar o texto automaticamente quando o modal abre
      inputRef.current.select();
    }
  }, [isOpen]);

  const handleCopy = async () => {
    if (inputRef.current) {
      try {
        // Tentar usar a Clipboard API
        await navigator.clipboard.writeText(shareUrl);
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000);
      } catch (error) {
        // Fallback: selecionar o texto para o usuário copiar manualmente
        inputRef.current.select();
        inputRef.current.setSelectionRange(0, 99999); // Para dispositivos móveis
        
        try {
          // Tentar comando execCommand (deprecado mas ainda funciona)
          document.execCommand('copy');
          setCopyStatus('copied');
          setTimeout(() => setCopyStatus('idle'), 2000);
        } catch (execError) {
          // Se tudo falhar, apenas manter o texto selecionado
          alert('Por favor, copie o link manualmente usando Ctrl+C ou Cmd+C');
        }
      }
    }
  };

  const handleShare = async () => {
    // Tentar Web Share API apenas em contextos seguros
    if (navigator.share && navigator.canShare) {
      try {
        await navigator.share({
          title: 'Comparação de Notebooks - CompraFácil',
          text: `Confira minha comparação de notebooks: ${productNames}`,
          url: shareUrl,
        });
        onClose();
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.log('Web Share não disponível, usando fallback');
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="h-6 w-6 text-[#007185]" />
            <h3 className="text-xl font-bold text-[#131921]">Compartilhar Comparação</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-[#131921] hover:bg-gray-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm text-[#131921]/70">
          Compartilhe esta comparação copiando o link abaixo:
        </p>

        {/* Product Names */}
        <div className="mb-4 rounded-lg bg-[#F3F3F3] p-3">
          <p className="text-sm font-bold text-[#131921]">Produtos selecionados:</p>
          <p className="text-sm text-[#131921]/70">{productNames}</p>
        </div>

        {/* URL Input */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-bold text-[#131921]">
            Link de Compartilhamento:
          </label>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 rounded-md border-2 border-gray-300 bg-white px-3 py-2 text-sm text-[#131921] focus:border-[#007185] focus:outline-none"
              onClick={(e) => e.currentTarget.select()}
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-md bg-[#007185] px-4 py-2 font-bold text-white hover:bg-[#007185]/90"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="h-5 w-5" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" />
                  Copiar
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-[#131921]/60">
            Clique no campo para selecionar todo o link ou use o botão "Copiar"
          </p>
        </div>

        {/* Share Button (if available) */}
        {navigator.share && (
          <button
            onClick={handleShare}
            className="w-full rounded-full bg-[#FF9900] py-3 font-bold text-white hover:bg-[#FF9900]/90"
          >
            Compartilhar via Apps
          </button>
        )}

        {/* Alternative sharing methods */}
        <div className="mt-4 border-t pt-4">
          <p className="mb-3 text-sm font-bold text-[#131921]">Ou compartilhe diretamente:</p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Confira minha comparação de notebooks: ${productNames}\n${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md border-2 border-[#25D366] bg-white px-4 py-2 text-sm font-bold text-[#25D366] hover:bg-[#25D366]/10"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent('Comparação de Notebooks')}&body=${encodeURIComponent(`Confira minha comparação de notebooks:\n\n${productNames}\n\n${shareUrl}`)}`}
              className="flex items-center justify-center gap-2 rounded-md border-2 border-[#007185] bg-white px-4 py-2 text-sm font-bold text-[#007185] hover:bg-[#007185]/10"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
