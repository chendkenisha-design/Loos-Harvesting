import { Wallet, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import './DashboardView.css';

interface Props {
  onNavigateToHarvesting: () => void;
}

export function DashboardView({ onNavigateToHarvesting }: Props) {
  const assets = [
    { name: 'Ethereum', symbol: 'ETH', pct: 45, color: '#627eea' },
    { name: 'Polygon', symbol: 'MATIC', pct: 25, color: '#8247e5' },
    { name: 'Solana', symbol: 'SOL', pct: 15, color: '#14f195' },
    { name: 'USDC', symbol: 'USDC', pct: 10, color: '#2775ca' },
    { name: 'Others', symbol: 'OTHER', pct: 5, color: '#f59e0b' },
  ];

  const transactions = [
    { type: 'Bought ETH', date: 'Jul 02, 2026', crypto: '0.042 ETH', fiat: '₹9,079.64', icon: ArrowDownRight, cls: 'loss' },
    { type: 'Deposited USDC', date: 'Jun 28, 2026', crypto: '100 USDC', fiat: '₹8,541.00', icon: ArrowUpRight, cls: 'gain' },
    { type: 'Sold SOL', date: 'Jun 20, 2026', crypto: '2.5 SOL', fiat: '₹36,895.00', icon: ArrowUpRight, cls: 'gain' },
  ];

  return (
    <div className="dashboard-view">
      {/* Balance Hero Card */}
      <div className="dashboard-view__hero">
        <div>
          <div className="dashboard-view__balance-label">Total Portfolio Balance</div>
          <div className="dashboard-view__balance-val">
            ₹2,45,830.40
            <span className="dashboard-view__balance-change">+5.24%</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Wallet size={24} className="muted" />
          </div>
        </div>
      </div>

      {/* Tax Harvest Opportunity Banner */}
      <div className="dashboard-view__cta-banner">
        <div className="dashboard-view__cta-text">
          💡 <strong>Tax Savings Alert:</strong> You have harvestable losses available in your portfolio. Sell underperforming assets to offset your capital gains liability.
        </div>
        <button className="dashboard-view__cta-btn" onClick={onNavigateToHarvesting}>
          Start Harvesting
        </button>
      </div>

      <div className="dashboard-view__grid">
        {/* Allocation Card */}
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <span className="dashboard-card__title">Asset Allocation</span>
            <span className="muted" style={{ fontSize: 12 }}>Distribution</span>
          </div>
          {/* Progress Bar Allocation */}
          <div className="allocation-bar">
            {assets.map((asset) => (
              <div
                key={asset.symbol}
                className="allocation-bar__segment"
                style={{ width: `${asset.pct}%`, backgroundColor: asset.color }}
              />
            ))}
          </div>
          {/* Legend Grid */}
          <div className="allocation-legend">
            {assets.map((asset) => (
              <div key={asset.symbol} className="allocation-legend__item">
                <div className="allocation-legend__color" style={{ backgroundColor: asset.color }} />
                <span className="allocation-legend__name">{asset.name}</span>
                <span className="allocation-legend__pct">{asset.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions Card */}
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <span className="dashboard-card__title">Recent Activity</span>
            <span className="muted" style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={12} /> Live
            </span>
          </div>
          <div className="recent-txs">
            {transactions.map((tx, idx) => (
              <div key={idx} className="recent-tx">
                <div className="recent-tx__info">
                  <span className="recent-tx__type">{tx.type}</span>
                  <span className="recent-tx__date">{tx.date}</span>
                </div>
                <div className="recent-tx__amount">
                  <span className="recent-tx__crypto">{tx.crypto}</span>
                  <span className="recent-tx__fiat">{tx.fiat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
