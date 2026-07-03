import { X } from 'lucide-react';
import type { Holding } from '../../types';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import './HarvestModal.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedHoldings: Holding[];
  savings: number | null;
}

export function HarvestModal({ isOpen, onClose, onConfirm, selectedHoldings, savings }: Props) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal__header">
          <span className="modal__title">Confirm Harvesting Strategy</span>
          <button className="modal__close" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="modal__body">
          {/* Summary Box */}
          <div className="modal__summary">
            <div className="modal__summary-title">Summary</div>
            <div className="modal__summary-list">
              <div className="modal__summary-item">
                <span className="modal__summary-label">Assets to Sell</span>
                <span className="modal__summary-value">{selectedHoldings.length}</span>
              </div>
              <div className="modal__summary-item">
                <span className="modal__summary-label">Estimated Tax Savings</span>
                <span className="modal__summary-value gain" style={{ color: 'var(--color-gain)' }}>
                  {savings != null && savings > 0 ? formatCurrency(savings) : '₹0.00'}
                </span>
              </div>
            </div>
          </div>

          {/* Asset List */}
          <div className="modal__assets-title">Assets to Sell</div>
          <div className="modal__assets-list">
            {selectedHoldings.map((holding, i) => (
              <div key={`${holding.coin}-${i}`} className="modal__asset-row">
                <div className="modal__asset-info">
                  <img
                    src={holding.logo}
                    alt={holding.coin}
                    className="modal__asset-logo"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                      const fallback = (e.target as HTMLElement).nextSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="modal__asset-logo-fallback" style={{ display: 'none' }}>
                    {holding.coin.slice(0, 2)}
                  </div>
                  <span className="modal__asset-symbol">{holding.coin}</span>
                </div>
                <span className="modal__asset-amount">
                  Sell: {formatNumber(holding.totalHolding)} {holding.coin}
                </span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="modal__actions">
            <button className="modal__btn modal__btn--cancel" onClick={onClose}>
              Cancel
            </button>
            <button className="modal__btn modal__btn--confirm" onClick={onConfirm}>
              Confirm Execution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
