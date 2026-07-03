import { useRef } from 'react';
import { Info } from 'lucide-react';
import type { Holding } from '../../types';
import { formatCurrency, formatNumber, formatPrice } from '../../utils/formatters';
import './HoldingsTable.css';

interface Props {
  holdings: Holding[];
  selectedIndices: Set<number>;
  isAllSelected: boolean;
  isSomeSelected: boolean;
  loading: boolean;
  onToggle: (index: number) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

function AssetLogo({ logo, coin }: { logo: string; coin: string }) {
  const ref = useRef<HTMLImageElement>(null);

  return (
    <img
      ref={ref}
      src={logo}
      alt={coin}
      className="holdings__asset-logo"
      onError={() => {
        if (ref.current) {
          ref.current.style.display = 'none';
          const fallback = ref.current.nextSibling as HTMLElement;
          if (fallback) fallback.style.display = 'flex';
        }
      }}
    />
  );
}

function GainCell({ gain, balance }: { gain: number; balance: number }) {
  if (Math.abs(gain) < 1e-10 && Math.abs(balance) < 1e-10) {
    return (
      <div className="holdings__gain-cell">
        <span className="holdings__gain-nil">—</span>
      </div>
    );
  }
  const isPositive = gain >= 0;
  return (
    <div className="holdings__gain-cell">
      <span className={`holdings__gain-value ${isPositive ? 'gain' : 'loss'}`}>
        {formatCurrency(gain)}
      </span>
      <span className="holdings__gain-balance">{formatNumber(balance)} coins</span>
    </div>
  );
}

function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <tr key={i} className="holdings__skeleton-row">
          <td><div className="skeleton-cell" style={{ width: 16, height: 16, borderRadius: 4 }} /></td>
          <td>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="skeleton-cell" style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0 }} />
              <div>
                <div className="skeleton-cell" style={{ width: 60, marginBottom: 6 }} />
                <div className="skeleton-cell" style={{ width: 100, height: 10 }} />
              </div>
            </div>
          </td>
          <td><div className="skeleton-cell" style={{ width: 80 }} /></td>
          <td><div className="skeleton-cell" style={{ width: 70 }} /></td>
          <td><div className="skeleton-cell" style={{ width: 80 }} /></td>
          <td><div className="skeleton-cell" style={{ width: 80 }} /></td>
          <td><div className="skeleton-cell" style={{ width: 60 }} /></td>
        </tr>
      ))}
    </>
  );
}

export function HoldingsTable({
  holdings,
  selectedIndices,
  isAllSelected,
  isSomeSelected,
  loading,
  onToggle,
  onSelectAll,
  onDeselectAll,
}: Props) {
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  if (headerCheckboxRef.current) {
    headerCheckboxRef.current.indeterminate = isSomeSelected;
  }

  const handleHeaderCheckbox = () => {
    if (isAllSelected || isSomeSelected) {
      onDeselectAll();
    } else {
      onSelectAll();
    }
  };

  return (
    <div className="holdings">
      {/* Header bar */}
      <div className="holdings__header">
        <h2 className="holdings__title">
          Holdings
          {!loading && (
            <span className="holdings__count">{holdings.length}</span>
          )}
        </h2>
        {!loading && selectedIndices.size > 0 && (
          <div className="holdings__selected-info">
            <span>{selectedIndices.size}</span> asset{selectedIndices.size > 1 ? 's' : ''} selected for harvesting
          </div>
        )}
      </div>

      {/* Table */}
      <div className="holdings__scroll">
        <table className="holdings__table">
          <thead className="holdings__thead">
            <tr>
              <th className="holdings__th holdings__th--checkbox">
                <div className="holdings__checkbox-wrapper">
                  <input
                    ref={headerCheckboxRef}
                    type="checkbox"
                    id="select-all-checkbox"
                    className="holdings__checkbox"
                    checked={isAllSelected}
                    onChange={handleHeaderCheckbox}
                    aria-label="Select all holdings"
                  />
                </div>
              </th>
              <th className="holdings__th">Asset</th>
              <th className="holdings__th">
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  Holdings
                  <span className="holdings__info-icon" title="Total holdings and average buy price">
                    <Info size={11} />
                  </span>
                </span>
              </th>
              <th className="holdings__th">Current Price</th>
              <th className="holdings__th holdings__th--right">Short-Term Gain</th>
              <th className="holdings__th holdings__th--right">Long-Term Gain</th>
              <th className="holdings__th holdings__th--right">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows />
            ) : holdings.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <div className="holdings__empty">
                    <div className="holdings__empty-icon">📊</div>
                    <p className="holdings__empty-text">No holdings found</p>
                  </div>
                </td>
              </tr>
            ) : (
              holdings.map((holding, index) => {
                const isSelected = selectedIndices.has(index);
                return (
                  <tr
                    key={`${holding.coin}-${index}`}
                    className={`holdings__row${isSelected ? ' holdings__row--selected' : ''}`}
                    onClick={() => onToggle(index)}
                  >
                    {/* Checkbox */}
                    <td className="holdings__td holdings__td--checkbox" onClick={(e) => e.stopPropagation()}>
                      <div className="holdings__checkbox-wrapper">
                        <input
                          type="checkbox"
                          id={`holding-checkbox-${index}`}
                          className="holdings__checkbox"
                          checked={isSelected}
                          onChange={() => onToggle(index)}
                          aria-label={`Select ${holding.coinName}`}
                        />
                      </div>
                    </td>

                    {/* Asset */}
                    <td className="holdings__td">
                      <div className="holdings__asset">
                        <AssetLogo logo={holding.logo} coin={holding.coin} />
                        <div
                          className="holdings__asset-logo-fallback"
                          style={{ display: 'none' }}
                        >
                          {holding.coin.slice(0, 2)}
                        </div>
                        <div className="holdings__asset-info">
                          <span className="holdings__asset-symbol">{holding.coin}</span>
                          <span className="holdings__asset-name" title={holding.coinName}>
                            {holding.coinName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Holdings */}
                    <td className="holdings__td">
                      <div className="holdings__cell-primary">
                        {formatNumber(holding.totalHolding)}
                      </div>
                      <div className="holdings__cell-secondary">
                        Avg: {formatPrice(holding.averageBuyPrice)}
                      </div>
                    </td>

                    {/* Current Price */}
                    <td className="holdings__td">
                      <div className="holdings__cell-primary">
                        {formatPrice(holding.currentPrice)}
                      </div>
                    </td>

                    {/* Short-Term Gain */}
                    <td className="holdings__td holdings__td--right">
                      <GainCell gain={holding.stcg.gain} balance={holding.stcg.balance} />
                    </td>

                    {/* Long-Term Gain */}
                    <td className="holdings__td holdings__td--right">
                      <GainCell gain={holding.ltcg.gain} balance={holding.ltcg.balance} />
                    </td>

                    {/* Amount to Sell */}
                    <td className="holdings__td holdings__td--right">
                      {isSelected ? (
                        <span className="holdings__amount-sell holdings__amount-sell--active">
                          {formatNumber(holding.totalHolding)}
                        </span>
                      ) : (
                        <span className="holdings__amount-sell holdings__amount-sell--empty">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {!loading && holdings.length > 0 && (
        <div className="holdings__footer">
          <span className="holdings__footer-text">
            Showing {holdings.length} assets · Sorted by impact
          </span>
          <span className="holdings__footer-text">
            {selectedIndices.size} of {holdings.length} selected
          </span>
        </div>
      )}
    </div>
  );
}
