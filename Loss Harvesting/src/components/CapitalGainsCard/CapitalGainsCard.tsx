import { TrendingDown, TrendingUp } from 'lucide-react';
import type { ComputedGains } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import './CapitalGainsCard.css';

interface Props {
  data: ComputedGains;
  savings?: number | null;
  variant: 'dark' | 'blue';
  loading?: boolean;
  onExecuteHarvest?: () => void;
  selectedCount?: number;
}

function GainValue({ value }: { value: number }) {
  const cls = value >= 0 ? 'gain' : 'loss';
  return (
    <span className={`gains-card__row-value ${cls}`}>
      {formatCurrency(value)}
    </span>
  );
}

function SkeletonCard({ variant }: { variant: 'dark' | 'blue' }) {
  return (
    <div className={`gains-card gains-card--${variant} gains-card--skeleton`}>
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          className="skeleton-line"
          style={{ width: `${60 + (i % 3) * 15}%`, marginBottom: 12 }}
        />
      ))}
    </div>
  );
}

export function CapitalGainsCard({
  data,
  savings,
  variant,
  loading,
  onExecuteHarvest,
  selectedCount = 0,
}: Props) {
  if (loading) return <SkeletonCard variant={variant} />;

  const isBlue = variant === 'blue';

  return (
    <div className={`gains-card gains-card--${variant} animate-fade-in-up`}>
      {/* Header */}
      <div className="gains-card__header">
        <span className="gains-card__title">
          {isBlue ? 'After Harvesting' : 'Pre Harvesting'}
        </span>
        <span className={`gains-card__badge gains-card__badge--${variant}`}>
          {isBlue ? (
            <>
              <TrendingDown size={11} />
              Optimised
            </>
          ) : (
            <>
              <TrendingUp size={11} />
              Current
            </>
          )}
        </span>
      </div>

      {/* Short-Term Section */}
      <div className="gains-card__section">
        <div className="gains-card__section-label">Short-Term</div>
        <div className="gains-card__rows">
          <div className="gains-card__row">
            <span className="gains-card__row-label">Profits</span>
            <GainValue value={data.stcg.profits} />
          </div>
          <div className="gains-card__row">
            <span className="gains-card__row-label">Losses</span>
            <GainValue value={-data.stcg.losses} />
          </div>
          <div className="gains-card__row gains-card__row--net">
            <span className="gains-card__row-label">Net Capital Gains</span>
            <GainValue value={data.netStcg} />
          </div>
        </div>
      </div>

      <div className="gains-card__divider" />

      {/* Long-Term Section */}
      <div className="gains-card__section">
        <div className="gains-card__section-label">Long-Term</div>
        <div className="gains-card__rows">
          <div className="gains-card__row">
            <span className="gains-card__row-label">Profits</span>
            <GainValue value={data.ltcg.profits} />
          </div>
          <div className="gains-card__row">
            <span className="gains-card__row-label">Losses</span>
            <GainValue value={-data.ltcg.losses} />
          </div>
          <div className="gains-card__row gains-card__row--net">
            <span className="gains-card__row-label">Net Capital Gains</span>
            <GainValue value={data.netLtcg} />
          </div>
        </div>
      </div>

      <div className="gains-card__divider" />

      {/* Realised Total */}
      <div className="gains-card__total">
        <span className="gains-card__total-label">Realised Capital Gains</span>
        <span
          className={`gains-card__total-value ${data.realisedGains >= 0 ? 'gain' : 'loss'}`}
        >
          {formatCurrency(data.realisedGains)}
        </span>
      </div>

      {/* Savings Banner (only on blue card) */}
      {isBlue && savings != null && savings > 0 && (
        <div className="gains-card__savings">
          <div className="gains-card__savings-icon">
            <TrendingDown size={14} />
          </div>
          <p className="gains-card__savings-text">
            You're going to save{' '}
            <span className="gains-card__savings-amount">
              {formatCurrency(savings)}
            </span>{' '}
            in taxes after harvesting!
          </p>
        </div>
      )}

      {/* Action Button (only on blue card) */}
      {isBlue && onExecuteHarvest && (
        <button
          className="gains-card__btn"
          onClick={onExecuteHarvest}
          disabled={selectedCount === 0}
        >
          Execute Harvesting ({selectedCount})
        </button>
      )}
    </div>
  );
}

